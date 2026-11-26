

/**
 * Google Places Autocomplete integration for AM LIMO
 * Restricted to Belgium only.
 * Attaches to #from_input, #to_input and any input with [data-google-autocomplete].
 */

(function () {
  'use strict';

  // ---------------------------------------------------------------------------
  // 1. CONFIGURATION
  // ---------------------------------------------------------------------------

  /**
   * Google Places Autocomplete options.
   * componentRestrictions.country = 'BE' forces Belgian results only.
   * types allows addresses, establishments and geocodes.
   */
  const AUTOCOMPLETE_OPTIONS = {
    componentRestrictions: { country: 'BE' },
    types: ['address', 'establishment', 'geocode']
  };

  // Track which inputs already have an Autocomplete instance bound.
  const initializedInputs = new WeakSet();

  // ---------------------------------------------------------------------------
  // 2. HIDDEN FIELD HELPERS
  // ---------------------------------------------------------------------------

  /**
   * Find a hidden sibling field inside the same form.
   * Naming convention: {input.name}_{suffix}
   */
  function getHiddenField(input, suffix) {
    if (!input || !input.name) return null;
    const form = input.closest('form');
    if (!form) return null;
    return form.querySelector('input[type="hidden"][name="' + input.name + '_' + suffix + '"]');
  }

  /**
   * Persist place details into hidden fields for WhatsApp / backend use.
   */
  function savePlaceDetails(input, place) {
    if (!place || !place.place_id) {
      clearPlaceDetails(input);
      return;
    }

    const placeIdField = getHiddenField(input, 'place_id');
    const formattedField = getHiddenField(input, 'formatted_address');
    const latField = getHiddenField(input, 'lat');
    const lngField = getHiddenField(input, 'lng');

    if (placeIdField) placeIdField.value = place.place_id;
    if (formattedField) formattedField.value = place.formatted_address || '';

    var lat = null;
    var lng = null;
    if (place.geometry && place.geometry.location) {
      lat = place.geometry.location.lat();
      lng = place.geometry.location.lng();
    }
    if (latField) latField.value = typeof lat === 'number' ? lat.toString() : '';
    if (lngField) lngField.value = typeof lng === 'number' ? lng.toString() : '';

    // Keep the visible input value equal to the official formatted address.
    if (place.formatted_address && input.value !== place.formatted_address) {
      input.value = place.formatted_address;
    }

    clearError(input);
  }

  /**
   * Clear hidden fields when the user starts typing again (free text invalidates selection).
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
  }

  // ---------------------------------------------------------------------------
  // 3. VALIDATION ERROR HELPERS
  // ---------------------------------------------------------------------------

  function getErrorElement(input) {
    if (!input || !input.name) return null;
    const form = input.closest('form');
    if (!form) return null;
    return form.querySelector('[data-location-error="' + input.name + '"]');
  }

  function showError(input) {
    const el = getErrorElement(input);
    if (el) el.classList.remove('hidden');
  }

  function clearError(input) {
    const el = getErrorElement(input);
    if (el) el.classList.add('hidden');
  }

  // ---------------------------------------------------------------------------
  // 4. AUTOCOMPLETE ATTACHMENT
  // ---------------------------------------------------------------------------

  /**
   * Create a Google Places Autocomplete instance for one input.
   */
  function hidePacContainers() {
    var containers = document.querySelectorAll('.pac-container');
    for (var i = 0; i < containers.length; i++) {
      var container = containers[i];
      container.style.display = 'none';
      container.style.visibility = 'hidden';
    }
  }

  function attachAutocomplete(input) {
    if (!input || initializedInputs.has(input)) return;
    if (!window.google || !window.google.maps || !window.google.maps.places) return;

    var autocomplete = new window.google.maps.places.Autocomplete(input, AUTOCOMPLETE_OPTIONS);

    autocomplete.addListener('place_changed', function () {
      var place = autocomplete.getPlace();
      savePlaceDetails(input, place);
      setTimeout(hidePacContainers, 50);
    });

    // If the user edits text after a selection, the previous place_id is no longer valid.
    input.addEventListener('input', function () {
      clearPlaceDetails(input);
    });

    // Hide error while the user is interacting with the field again.
    input.addEventListener('focus', function () {
      clearError(input);
      hidePacContainers();
    });

    input.addEventListener('blur', function () {
      clearError(input);
      setTimeout(function () {
        if (document.activeElement && document.activeElement !== input) {
          hidePacContainers();
        }
      }, 120);
    });

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        hidePacContainers();
      }
    });

    initializedInputs.add(input);
  }

  /**
   * Discover every From/To input that should be enhanced.
   */
  function findLocationInputs() {
    var selectors = [
      '#from_input',
      '#to_input',
      '#hero_from_input',
      '#hero_to_input',
      '#modal_from_input',
      '#modal_to_input',
      '[data-google-autocomplete="from"]',
      '[data-google-autocomplete="to"]'
    ];
    return Array.prototype.slice.call(document.querySelectorAll(selectors.join(',')));
  }

  function attachAll() {
    findLocationInputs().forEach(attachAutocomplete);
  }

  // ---------------------------------------------------------------------------
  // 5. FORM VALIDATION
  // ---------------------------------------------------------------------------

  /**
   * Validate a form containing From/To fields.
   * Both fields must have a saved place_id (i.e. user picked a suggestion).
   */
  function validateForm(form) {
    if (!form) return true;

    var fromInput = form.querySelector('[name="from"]') ||
      form.querySelector('#from_input') ||
      form.querySelector('[data-google-autocomplete="from"]');
    var toInput = form.querySelector('[name="to"]') ||
      form.querySelector('#to_input') ||
      form.querySelector('[data-google-autocomplete="to"]');

    var valid = true;

    if (!fromInput || !getHiddenField(fromInput, 'place_id') || !getHiddenField(fromInput, 'place_id').value) {
      if (fromInput) showError(fromInput);
      valid = false;
    } else {
      if (fromInput) clearError(fromInput);
    }

    if (!toInput || !getHiddenField(toInput, 'place_id') || !getHiddenField(toInput, 'place_id').value) {
      if (toInput) showError(toInput);
      valid = false;
    } else {
      if (toInput) clearError(toInput);
    }

    return valid;
  }

  /**
   * Intercept form submissions to enforce forced selection.
   * Uses capture so this runs before React synthetic event handlers.
   */
  function bindValidation() {
    document.addEventListener('submit', function (e) {
      var form = e.target;
      if (!form || !form.matches || !form.matches('form')) return;

      var hasLocationInput = form.querySelector('[name="from"], [name="to"], #from_input, #to_input, [data-google-autocomplete]');
      if (!hasLocationInput) return;

      if (!validateForm(form)) {
        e.preventDefault();
        e.stopImmediatePropagation();
      }
    }, true);
  }

  // ---------------------------------------------------------------------------
  // 6. DYNAMIC DOM SUPPORT (React modal / route changes)
  // ---------------------------------------------------------------------------

  function observeDOM() {
    if (typeof MutationObserver === 'undefined') {
      setTimeout(attachAll, 1000);
      return;
    }

    var observer = new MutationObserver(function (mutations) {
      var shouldAttach = false;
      mutations.forEach(function (mutation) {
        for (var i = 0; i < mutation.addedNodes.length; i++) {
          var node = mutation.addedNodes[i];
          if (node.nodeType !== 1) continue;

          var selector = '#from_input, #to_input, #hero_from_input, #hero_to_input, #modal_from_input, #modal_to_input, [data-google-autocomplete]';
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
  // 7. GOOGLE DROPDOWN STYLING
  // ---------------------------------------------------------------------------

  /**
   * Inject minimal CSS for .pac-container so it inherits the site look.
   * This avoids touching any project CSS files.
   */
  function injectPacStyles() {
    if (document.getElementById('google-pac-styles')) return;

    var css = [
      '.pac-container {',
      '  font-family: inherit !important;',
      '  border-radius: 0.75rem !important;',
      '  border: 1px solid rgba(158, 27, 50, 0.4) !important;',
      '  box-shadow: 0 10px 25px rgba(0,0,0,0.15) !important;',
      '  margin-top: 0.5rem !important;',
      '  overflow: hidden !important;',
      '  z-index: 99999 !important;',
      '}',
      '.pac-item {',
      '  padding: 0.65rem 1rem !important;',
      '  font-size: 0.85rem !important;',
      '  color: #1e293b !important;',
      '}',
      '.pac-item:hover,',
      '.pac-item-selected {',
      '  background-color: #F9F6F0 !important;',
      '  cursor: pointer !important;',
      '}',
      '.pac-icon {',
      '  margin-right: 0.75rem !important;',
      '}',
      '.pac-matched {',
      '  font-weight: 700 !important;',
      '  color: #9E1B32 !important;',
      '}',
      '@media (prefers-color-scheme: dark) {',
      '  .pac-container {',
      '    background-color: #2E2529 !important;',
      '    border-color: rgba(198, 166, 118, 0.4) !important;',
      '  }',
      '  .pac-item {',
      '    color: #f1f5f9 !important;',
      '  }',
      '  .pac-item:hover,',
      '  .pac-item-selected {',
      '    background-color: #221C1E !important;',
      '  }',
      '  .pac-matched {',
      '    color: #F6C547 !important;',
      '  }',
      '}'
    ].join('\n');

    var style = document.createElement('style');
    style.id = 'google-pac-styles';
    style.textContent = css;
    document.head.appendChild(style);
  }

  // ---------------------------------------------------------------------------
  // 8. PUBLIC API & GOOGLE CALLBACK
  // ---------------------------------------------------------------------------

  window.googleAutocomplete = {
    init: function () {
      injectPacStyles();
      attachAll();
      observeDOM();
      bindValidation();
    },
    validateForm: validateForm
  };

  // Global callback invoked by the Google Maps script URL (?callback=initAutocomplete).
  window.initAutocomplete = function () {
    if (window.googleAutocomplete) {
      window.googleAutocomplete.init();
    }
  };
})();
