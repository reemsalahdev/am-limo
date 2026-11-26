import React, { useEffect, useRef, useState } from 'react';
import { MapPin, Navigation, Loader2 } from 'lucide-react';

const GEOAPIFY_API_KEY = import.meta.env.VITE_GEOAPIFY_API_KEY ?? '';
const GEOAPIFY_API_URL = 'https://api.geoapify.com/v1/geocode/autocomplete';
interface LocationInputProps {
  /** Optional DOM id used to identify this input in the form. */
  id?: string;
  name: string;
  placeholder: string;
  required?: boolean;
  allowGPS?: boolean;
  value?: string;
  onChange?: (val: string) => void;
}

const LocationInput: React.FC<LocationInputProps> = ({
  id,
  name,
  placeholder,
  required = true,
  allowGPS = false,
  value: initialValue = '',
  onChange,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isLocating, setIsLocating] = useState(false);
  const [inputValue, setInputValue] = useState(initialValue);
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState<any | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setSuggestions([]);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const query = inputValue.trim();
    if (query.length < 3) {
      setSuggestions([]);
      setIsLoading(false);
      return;
    }

    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setIsLoading(true);
      try {
        const url = new URL(GEOAPIFY_API_URL);
        url.searchParams.set('text', query);
        url.searchParams.set('limit', '50');
        url.searchParams.set('lang', 'en');
        url.searchParams.set('apiKey', GEOAPIFY_API_KEY);
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) throw new Error(`Geoapify request failed: ${response.status}`);
        const data = await response.json();
        setSuggestions(Array.isArray(data.features) ? data.features : []);
      } catch (error) {
        if ((error as DOMException).name !== 'AbortError') setSuggestions([]);
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    }, 300);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [inputValue]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    setSelectedLocation(null);
    if (onChange) onChange(e.target.value);
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      setSuggestions([]);
    }
  };

  const handleSuggestionClick = (feature: any) => {
    const properties = feature.properties || {};
    const address = properties.formatted || properties.name || '';
    setInputValue(address);
    setSelectedLocation(feature);
    setSuggestions([]);
    if (onChange) onChange(address);
  };

  const handleGetLocation = () => {
    if (!navigator.geolocation) return;

    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${coords.latitude}&lon=${coords.longitude}`
          );
          const data = await res.json();
          const locName = data?.display_name || `${coords.latitude.toFixed(4)}, ${coords.longitude.toFixed(4)}`;

          setInputValue(locName);
          setSelectedLocation(null);
          if (onChange) onChange(locName);
        } catch {
          const fallback = 'Current Location, Belgium';
          setInputValue(fallback);
          setSelectedLocation(null);
          if (onChange) onChange(fallback);
        } finally {
          setIsLocating(false);
        }
      },
      () => {
        alert('Unable to retrieve location.');
        setIsLocating(false);
      }
    );
  };

  const coordinates = selectedLocation?.geometry?.coordinates || [];
  const properties = selectedLocation?.properties || {};

  return (
    <div ref={containerRef} className="relative group w-full">
      {/* Left Icon */}
      <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-crimson-700 dark:text-champagne-400 transition-colors z-10" size={18} />

      {/* Main Input — exact same classes and structure as before */}
      <input
        ref={inputRef}
        id={id}
        type="text"
        name={name}
        required={required}
        value={inputValue}
        onChange={handleInputChange}
        onKeyDown={handleInputKeyDown}
        placeholder={placeholder}
        className="input-luxury"
        autoComplete="off"
      />

      {(isLoading || suggestions.length > 0) && (
        <div className="absolute left-0 right-0 top-full mt-2 z-[70] overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl dark:border-slate-700 dark:bg-[#352B30]">
          {isLoading && suggestions.length > 0 && (
            <div className="flex items-center gap-2 border-b border-slate-100 px-4 py-2 text-xs text-slate-500 dark:border-slate-700 dark:text-slate-300">
              <Loader2 size={14} className="animate-spin" /> Updating results...
            </div>
          )}
          {isLoading && suggestions.length === 0 ? (
            <div className="flex items-center gap-2 px-4 py-3 text-sm text-slate-500 dark:text-slate-300">
              <Loader2 size={16} className="animate-spin" /> Searching Europe...
            </div>
          ) : (
            <ul role="listbox" className="max-h-64 overflow-y-auto py-1">
              {suggestions.map((feature) => {
                const suggestionProperties = feature.properties || {};
                return (
                  <li key={feature.properties?.place_id || `${suggestionProperties.formatted}-${feature.geometry?.coordinates?.join(',')}`}>
                    <button
                      type="button"
                      role="option"
                      onClick={() => handleSuggestionClick(feature)}
                      className="flex w-full items-start gap-3 px-4 py-3 text-left hover:bg-slate-100 dark:hover:bg-white/10"
                    >
                      <MapPin size={16} className="mt-0.5 shrink-0 text-crimson-700 dark:text-champagne-400" />
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-medium text-slate-900 dark:text-white">{suggestionProperties.name || suggestionProperties.formatted}</span>
                        <span className="block truncate text-xs text-slate-500 dark:text-slate-300">
                          {suggestionProperties.formatted}
                          {suggestionProperties.category && ` - ${suggestionProperties.category.split(',').pop()?.replace(/_/g, ' ')}`}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}

      {/* GPS Button if enabled */}
      {allowGPS && (
        <button
          type="button"
          onClick={handleGetLocation}
          disabled={isLocating}
          title="Use Current Location"
          className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-crimson-700 dark:hover:text-champagne-400 transition-colors z-10"
        >
          {isLocating ? <Loader2 size={18} className="animate-spin text-crimson-600" /> : <Navigation size={18} />}
        </button>
      )}

      <input type="hidden" name={`${name}_place_id`} value={properties.place_id || ''} readOnly />
      <input type="hidden" name={`${name}_formatted_address`} value={properties.formatted || ''} readOnly />
      <input type="hidden" name={`${name}_lat`} value={coordinates[1] ?? ''} readOnly />
      <input type="hidden" name={`${name}_lng`} value={coordinates[0] ?? ''} readOnly />

    </div>
  );
};

export default LocationInput;
