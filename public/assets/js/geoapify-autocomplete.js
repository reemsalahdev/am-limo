/**
 * Geoapify Autocomplete integration for AM LIMO
 * Restricted to Belgium only.
 * Replaces Google Places Autocomplete.
 * Attaches to #from_input, #to_input and any input with [data-google-autocomplete].
 */

(function () {
  'use strict';

  // ---------------------------------------------------------------------------
  // 1. CONFIGURATION
  // ---------------------------------------------------------------------------

  const GEOAPIFY_API_KEY = 'YOUR_GEOAPIFY_API_KEY';
  const GEOAPIFY_API_URL = 'https://api.geoapify.com/v1/geocode/autocomplete';
  const DEBOUNCE_MS = 300;
  const MIN_CHARS = 2;

  // Validation flags requested by the task.
  let fromIsValid = false;
  let toIsValid = false;

  // Track which inputs already have an autocomplete instance bound.
  const initializedInputs = new WeakSet();

  // ---------------------------------------------------------------------------
  // 2. CATEGORY ICONS
  // ---------------------------------------------------------------------------

  const CATEGORY_ICONS = {
    catering: '🍽️',
    restaurant: '🍽️',
    accommodation: '🏨',
    airport: '✈️',
    commercial: '🏢',
    company: '🏢',
    education: '🎓',
    entertainment: '🎭',
    healthcare: '🏥',
    hospital: '🏥',
    pharmacy: '💊',
    leisure: '🎯',
    nightlife: '🍸',
    parking: '🅿️',
    pet: '🐾',
    service: '🔧',
    tourism: '📸',
    religion: '⛪',
    sport: '⚽',
    public: '🏛️',
    natural: '🌳',
    administrative: '📍',
    postal_code: '📮',
    street: '🛣️',
    suburb: '🏘️',
    district: '🏘️',
    locality: '🏘️',
    place: '📍',
    city: '🏙️',
    state: '🏛️',
    country: '🌍',
    default: '📍'
  };

  function getIcon(category) {
    if (!category) return CATEGORY_ICONS.default;
    const key = String(category).toLowerCase().split(',')[0].trim();
    return CATEGORY_ICONS[key] || CATEGORY_ICONS.default;
  }

  // ---------------------------------------------------------------------------
  // 3. UTILITY HELPERS
  // ---------------------------------------------------------------------------

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  /**
   * Highlight the matching portion of a suggestion.
   */
  function highlightText(text, query) {
    if (!query || !text) return escapeHtml(text || '');
    const safeQuery = escapeHtml(query).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp('(' + safeQuery + ')', 'gi');
    return escapeHtml(text).replace(regex, '<mark class="geoapify-match">$1</mark>');
  }

  function getHiddenField(input, suffix) {
    if (!input || !input.name) return null;
    const form = input.closest('form');
    if (!form) return null;
    return form.querySelector('input[type="hidden"][name="' + input.name + '_' + suffix + '"]');
  }

  function getErrorElement(input) {
    if (!input || !input.name) return null;
    const form = input.closest('form');
    if (!form) return null;
    return form.querySelector('[data-location-error="' + input.name + '"]');
  }

  function showError(input) {
    const el = getErrorElement(input);
    if (el) {
      el.classList.remove('hidden');
      el.textContent = 'Please select a location from the suggestions list in Belgium';
    }
  }

  function clearError(input) {
    const el = getErrorElement(input);
    if (el) el.classList.add('hidden');
  }

  function setValidity(input, isValid) {
    if (input.name === 'from') fromIsValid = isValid;
    if (input.name === 'to') toIsValid = isValid;
  }

  // ---------------------------------------------------------------------------
  // 4. GEOAPIFY API CALL
  // ---------------------------------------------------------------------------

  /**
   * Fetch autocomplete suggestions from Geoapify (Belgium only).
   */
  function fetchGeoapifySuggestions(query) {
    const url = new URL(GEOAPIFY_API_URL);
    url.searchParams.set('text', query);
    url.searchParams.set('filter', 'countrycode:be');
    url.searchParams.set('limit', '10');
    url.searchParams.set('apiKey', GEOAPIFY_API_KEY);

    return fetch(url.toString())
      .then(function (response) {
        if (!response.ok) {
          throw new Error('Geoapify API error: ' + response.status);
        }
        return response.json();
      })
      .then(function (data) {
        if (data && Array.isArray(data.features)) {
          return data.features;
        }
        return [];
      })
      .catch(function (error) {
        console.error('[Geoapify Autocomplete] Error fetching suggestions:', error);
        return [];
      });
  }

  // ---------------------------------------------------------------------------
  // 5. DROPDOWN MANAGEMENT
  // ---------------------------------------------------------------------------

  /**
   * Create or retrieve the custom dropdown for an input.
   */
  function getDropdown(input) {
    const key = input.id || input.name;
    let dropdown = document.querySelector('.geoapifydropdown[data-for="' + key + '"]');
    if (!dropdown) {
      dropdown = document.createElement('ul');
      dropdown.className = 'geoapifydropdown';
      dropdown.setAttribute('data-for', key);
      dropdown.setAttribute('role', 'listbox');
      dropdown.style.display = 'none';
      dropdown.hidden = true;
      dropdown.innerHTML = '';

      const parent = input.parentElement || document.body;
      parent.appendChild(dropdown);
    }
    return dropdown;
  }

  function hideDropdown(dropdown) {
    if (dropdown) {
      dropdown.style.display = 'none';
      dropdown.hidden = true;
      dropdown.innerHTML = '';
    }
  }

  function hideAllDropdowns(exceptInput) {
    const exceptKey = exceptInput ? (exceptInput.id || exceptInput.name) : null;
    document.querySelectorAll('.geoapifydropdown').forEach(function (dropdown) {
      const key = dropdown.getAttribute('data-for');
      if (!exceptKey || key !== exceptKey) {
        hideDropdown(dropdown);
      }
    });
  }

  function destroyDropdown(input) {
    const key = input.id || input.name;
    const dropdown = document.querySelector('.geoapifydropdown[data-for="' + key + '"]');
    if (dropdown) dropdown.remove();
  }

  /**
   * Position the dropdown directly below the input.
   * Uses fixed positioning so it is never clipped by overflow containers.
   */
  function positionDropdown(dropdown, input) {
    const rect = input.getBoundingClientRect();
    const parent = input.parentElement;

    if (parent && getComputedStyle(parent).position !== 'static') {
      dropdown.style.position = 'absolute';
      dropdown.style.left = '0';
      dropdown.style.top = 'calc(100% + 8px)';
      dropdown.style.width = input.offsetWidth + 'px';
      dropdown.style.zIndex = '60';
      return;
    }

    // Fallback to fixed positioning for standalone inputs.
    dropdown.style.position = 'fixed';
    dropdown.style.left = rect.left + 'px';
    dropdown.style.top = rect.bottom + 'px';
    dropdown.style.width = rect.width + 'px';
    dropdown.style.zIndex = '9999';
  }

  /**
   * Render Geoapify results into the custom dropdown.
   */
  function renderDropdown(results, targetList, input, query) {
    if (!query || query.trim().length < MIN_CHARS) {
      hideDropdown(targetList);
      return;
    }

    targetList.innerHTML = '';
    targetList.hidden = false;
    targetList.style.display = 'block';

    if (!results || results.length === 0) {
      hideDropdown(targetList);
      return;
    }

    results.forEach(function (feature, index) {
      const props = feature.properties || {};
      const name = props.name || props.formatted || 'Unknown location';
      const formatted = props.formatted || '';
      const category = props.category || 'default';
      const icon = getIcon(category);

      const li = document.createElement('li');
      li.className = 'geoapify-item';
      li.setAttribute('role', 'option');
      li.setAttribute('tabindex', '0');
      li.setAttribute('data-index', String(index));

      li.innerHTML =
        '<span class="geoapify-icon">' + icon + '</span>' +
        '<div class="geoapify-text">' +
        '<div class="geoapify-name">' + highlightText(name, query) + '</div>' +
        '<div class="geoapify-address">' + highlightText(formatted, query) + '</div>' +
        '</div>';

      li.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        handleSelection(feature, input.id || input.name);
      });

      li.addEventListener('touchstart', function (e) {
        // Required on some iOS Safari versions to register selection quickly.
        // Passive true keeps scrolling intact.
      }, { passive: true });

      li.addEventListener('touchend', function (e) {
        e.preventDefault();
        e.stopPropagation();
        handleSelection(feature, input.id || input.name);
      });

      li.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleSelection(feature, input.id || input.name);
        }
      });

      targetList.appendChild(li);
    });
  }

  // ---------------------------------------------------------------------------
  // 6. SELECTION & HIDDEN FIELDS
  // ---------------------------------------------------------------------------

  /**
   * Fill the visible input and hidden fields when a suggestion is selected.
   */
  function handleSelection(item, inputId) {
    const input = document.getElementById(inputId) || document.querySelector('[name="' + inputId + '"]');
    if (!input) return;

    const props = item.properties || {};
    const formatted = props.formatted || '';
    const placeId = props.place_id || '';
    const lat = typeof props.lat === 'number' ? props.lat : '';
    const lng = typeof props.lon === 'number' ? props.lon : '';

    input.value = formatted;

    const placeIdField = getHiddenField(input, 'place_id');
    const formattedField = getHiddenField(input, 'formatted_address');
    const latField = getHiddenField(input, 'lat');
    const lngField = getHiddenField(input, 'lng');

    if (placeIdField) placeIdField.value = placeId;
    if (formattedField) formattedField.value = formatted;
    if (latField) latField.value = lat !== '' ? lat.toString() : '';
    if (lngField) lngField.value = lng !== '' ? lng.toString() : '';

    setValidity(input, true);
    clearError(input);

    hideDropdown(getDropdown(input));
    input.focus();
  }

  /**
   * Clear hidden fields and mark the input as invalid again.
   */
  function clearPlaceDetails(input) {
    const placeIdField = getHiddenField(input, 'place_id');
    const formattedField = getHiddenField(input, 'formatted_address');
    const latField = getHiddenField(input, 'lat');
    const lngField = getHiddenField(input, 'lng');

    if (placeIdField) placeIdField.value = '';
    if (formattedField) formattedField.value = '';
    if (latField) latField.value = '';
    if (lngField) lngField.value = '';

    setValidity(input, false);
  }

  // ---------------------------------------------------------------------------
  // 7. AUTOCOMPLETE ATTACHMENT
  // ---------------------------------------------------------------------------

  /**
   * Bind Geoapify autocomplete behaviour to one input.
   */
  function attachAutocomplete(input) {
    if (!input || initializedInputs.has(input)) return;

    // Only enhance From / To inputs.
    const isTarget =
      input.id === 'from_input' ||
      input.id === 'to_input' ||
      input.id === 'hero_from_input' ||
      input.id === 'hero_to_input' ||
      input.id === 'modal_from_input' ||
      input.id === 'modal_to_input' ||
      input.getAttribute('data-google-autocomplete') === 'from' ||
      input.getAttribute('data-google-autocomplete') === 'to';

    if (!isTarget) return;

    const dropdown = getDropdown(input);
    hideDropdown(dropdown);
    let debounceTimer = null;

    function doSearch(query) {
      if (!query || query.length < MIN_CHARS) {
        hideDropdown(dropdown);
        return;
      }

      fetchGeoapifySuggestions(query).then(function (features) {
        // Ignore stale results if the input has changed.
        if (input.value.trim() !== query) return;
        renderDropdown(features, dropdown, input, query);
        positionDropdown(dropdown, input);
      });
    }

    input.addEventListener('input', function () {
      const query = input.value.trim();

      // Any manual edit invalidates the previous selection.
      clearPlaceDetails(input);
      clearError(input);

      if (debounceTimer) clearTimeout(debounceTimer);

      if (query.length < MIN_CHARS) {
        hideDropdown(dropdown);
        return;
      }

      debounceTimer = setTimeout(function () {
        doSearch(query);
      }, DEBOUNCE_MS);
    });

    input.addEventListener('focus', function () {
      clearError(input);
      hideAllDropdowns(input);
      const query = input.value.trim();
      if (query.length >= MIN_CHARS) {
        if (debounceTimer) clearTimeout(debounceTimer);
        debounceTimer = setTimeout(function () {
          doSearch(query);
        }, DEBOUNCE_MS);
      }
    });

    // Hide dropdown on blur, but allow click/touch events on items to fire first.
    input.addEventListener('blur', function () {
      setTimeout(function () {
        const active = document.activeElement;
        const startsOnDropdown = active && active.closest && active.closest('.geoapify-item');
        if (!dropdown.contains(active) && !startsOnDropdown) {
          hideDropdown(dropdown);
        }
      }, 200);
    });

    // Keep dropdown aligned when the page is resized, scrolled or keyboard appears.
    function reposition() {
      if (dropdown.style.display === 'block') {
        positionDropdown(dropdown, input);
      }
    }

    window.addEventListener('resize', reposition);
    window.addEventListener('scroll', reposition, true);
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', reposition);
      window.visualViewport.addEventListener('scroll', reposition);
    }

    initializedInputs.add(input);
  }

  /**
   * Discover every From/To input that should be enhanced.
   */
  function findLocationInputs() {
    return Array.prototype.slice.call(document.querySelectorAll(
      '#from_input, #to_input, #hero_from_input, #hero_to_input, #modal_from_input, #modal_to_input, [data-google-autocomplete="from"], [data-google-autocomplete="to"]'
    ));
  }

  function attachAll() {
    findLocationInputs().forEach(attachAutocomplete);
  }

  // ---------------------------------------------------------------------------
  // 8. FORM VALIDATION
  // ---------------------------------------------------------------------------

  /**
   * Validate a form containing From/To fields.
   * Uses both the explicit validity flags and the hidden place_id fields.
   */
  function validateForm(form) {
    if (!form) return true;

    const fromInput = form.querySelector('[name="from"]') ||
      form.querySelector('#from_input') ||
      form.querySelector('[data-google-autocomplete="from"]');
    const toInput = form.querySelector('[name="to"]') ||
      form.querySelector('#to_input') ||
      form.querySelector('[data-google-autocomplete="to"]');

    let valid = true;

    if (!fromInput || !fromIsValid || !getHiddenField(fromInput, 'place_id') || !getHiddenField(fromInput, 'place_id').value) {
      if (fromInput) showError(fromInput);
      fromIsValid = false;
      valid = false;
    } else {
      if (fromInput) clearError(fromInput);
    }

    if (!toInput || !toIsValid || !getHiddenField(toInput, 'place_id') || !getHiddenField(toInput, 'place_id').value) {
      if (toInput) showError(toInput);
      toIsValid = false;
      valid = false;
    } else {
      if (toInput) clearError(toInput);
    }

    return valid;
  }

  /**
   * Intercept form submissions to enforce forced selection.
   * Capture phase ensures this runs before React synthetic handlers.
   */
  function bindValidation() {
    document.addEventListener('submit', function (e) {
      const form = e.target;
      if (!form || !form.matches || !form.matches('form')) return;

      const hasLocationInput = form.querySelector('[name="from"], [name="to"], #from_input, #to_input, [data-google-autocomplete]');
      if (!hasLocationInput) return;

      if (!validateForm(form)) {
        e.preventDefault();
        e.stopImmediatePropagation();
      }
    }, true);
  }

  function bindFieldFocusCleanup() {
    document.addEventListener('focusin', function (event) {
      const target = event.target;
      if (!target || !target.closest || !target.closest('input')) return;

      const targetInput = target.closest('input');
      if (!targetInput || !targetInput.id && !targetInput.name) return;

      const targetKey = targetInput.id || targetInput.name;
      const isLocationField = targetKey === 'from' || targetKey === 'to' ||
        targetKey === 'from_input' || targetKey === 'to_input' ||
        targetKey === 'hero_from_input' || targetKey === 'hero_to_input' ||
        targetKey === 'modal_from_input' || targetKey === 'modal_to_input';

      if (!isLocationField) return;

      hideAllDropdowns(targetInput);
    });
  }

  // ---------------------------------------------------------------------------
  // 9. DYNAMIC DOM SUPPORT (React modal / route changes)
  // ---------------------------------------------------------------------------

  function observeDOM() {
    if (typeof MutationObserver === 'undefined') {
      setTimeout(attachAll, 1000);
      return;
    }

    const observer = new MutationObserver(function (mutations) {
      let shouldAttach = false;
      mutations.forEach(function (mutation) {
        for (let i = 0; i < mutation.addedNodes.length; i++) {
          const node = mutation.addedNodes[i];
          if (node.nodeType !== 1) continue;

          const selector = '#from_input, #to_input, #hero_from_input, #hero_to_input, #modal_from_input, #modal_to_input, [data-google-autocomplete]';
          if ((node.matches && node.matches(selector)) || (node.querySelector && node.querySelector(selector))) {
            shouldAttach = true;
          }
        }
      });
      if (shouldAttach) {
        setTimeout(attachAll, 50);
      }
    });

    observer.observe(document.body, { childList: true, subtree: true });
  }

  // ---------------------------------------------------------------------------
  // 10. CUSTOM DROPDOWN STYLES
  // ---------------------------------------------------------------------------

  /**
   * Inject CSS for .geoapifydropdown to match the AM LIMO luxury design.
   */
  function injectStyles() {
    if (document.getElementById('geoapify-autocomplete-styles')) return;

    const css =
      '.geoapifydropdown {' +
      'list-style: none;' +
      'margin: 0;' +
      'padding: 0.5rem 0;' +
      'background-color: #ffffff;' +
      'border-radius: 12px;' +
      'box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);' +
      'max-height: 300px;' +
      'overflow-y: auto;' +
      'overflow-x: hidden;' +
      'z-index: 9999;' +
      'font-family: inherit;' +
      'border: 1px solid rgba(158, 27, 50, 0.15);' +
      '-webkit-overflow-scrolling: touch;' +
      '}' +

      '.geoapify-item {' +
      'display: flex;' +
      'align-items: flex-start;' +
      'gap: 0.75rem;' +
      'padding: 0.75rem 1rem;' +
      'cursor: pointer;' +
      'transition: background-color 0.15s ease;' +
      'border-bottom: 1px solid rgba(0, 0, 0, 0.04);' +
      '}' +

      '.geoapify-item:last-child {' +
      'border-bottom: none;' +
      '}' +

      '.geoapify-item:hover,' +
      '.geoapify-item:focus {' +
      'background-color: #F9F6F0;' +
      'outline: none;' +
      '}' +

      '.geoapify-icon {' +
      'flex-shrink: 0;' +
      'font-size: 1.1rem;' +
      'line-height: 1.4;' +
      '}' +

      '.geoapify-text {' +
      'flex: 1;' +
      'min-width: 0;' +
      '}' +

      '.geoapify-name {' +
      'font-weight: 700;' +
      'font-size: 0.9rem;' +
      'color: #1e293b;' +
      'line-height: 1.3;' +
      'word-break: break-word;' +
      '}' +

      '.geoapify-address {' +
      'font-size: 0.75rem;' +
      'color: #64748b;' +
      'line-height: 1.3;' +
      'margin-top: 0.15rem;' +
      'word-break: break-word;' +
      '}' +

      '.geoapify-match {' +
      'color: #9E1B32;' +
      'background: transparent;' +
      'font-weight: 700;' +
      '}' +

      '.geoapify-empty {' +
      'padding: 0.9rem 1rem;' +
      'font-size: 0.85rem;' +
      'color: #64748b;' +
      'text-align: center;' +
      '}' +

      '@media (prefers-color-scheme: dark) {' +
      '.geoapifydropdown {' +
      'background-color: #2E2529;' +
      'border-color: rgba(198, 166, 118, 0.3);' +
      '}' +
      '.geoapify-item:hover,' +
      '.geoapify-item:focus {' +
      'background-color: #221C1E;' +
      '}' +
      '.geoapify-name {' +
      'color: #f1f5f9;' +
      '}' +
      '.geoapify-address {' +
      'color: #94a3b8;' +
      '}' +
      '.geoapify-match {' +
      'color: #F6C547;' +
      '}' +
      '}';

    const style = document.createElement('style');
    style.id = 'geoapify-autocomplete-styles';
    style.textContent = css;
    document.head.appendChild(style);
  }

  // ---------------------------------------------------------------------------
  // 11. PUBLIC API & INITIALISATION
  // ---------------------------------------------------------------------------

  window.geoapifyAutocomplete = {
    init: function () {
      injectStyles();
      attachAll();
      observeDOM();
      bindValidation();
      bindFieldFocusCleanup();
    },
    validateForm: validateForm
  };

  // Initialise when the DOM is ready.
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', window.geoapifyAutocomplete.init);
  } else {
    window.geoapifyAutocomplete.init();
  }
})();
