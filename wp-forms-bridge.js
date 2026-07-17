/**
 * WordPress Fluent Forms Bridge
 * 
 * This module handles the connection between the cloned Shopify frontend
 * and the WordPress Fluent Forms backend. It:
 * 
 * 1. Maps frontend form fields to Fluent Forms field keys
 * 2. Submits form data to the WordPress AJAX endpoint
 * 3. Returns success/error responses to the frontend
 * 
 * WordPress Backend: https://codexcel.wp1.host
 * Fluent Forms:
 *   - Contact Form Demo (ID 3): names[first_name], names[last_name], email, subject, message
 *   - GDY Newsletter Signup (ID 6): email
 */

const https = require('https');
const querystring = require('querystring');

const WP_HOST = 'codexcel.wp1.host';
const WP_AJAX_URL = `https://${WP_HOST}/wp-admin/admin-ajax.php`;

// Form ID mapping
const FORM_IDS = {
  contact: 3,
  newsletter: 6
};

/**
 * Submit data to Fluent Forms via WordPress admin-ajax.php
 * @param {number} formId - The Fluent Forms form ID
 * @param {object} formData - Key-value pairs matching the Fluent Forms field keys
 * @returns {Promise<object>} - Response from WordPress
 */
function submitToFluentForms(formId, formData) {
  return new Promise((resolve, reject) => {
    // Build the submission payload
    const payload = {
      action: 'fluentform_submit',
      form_id: formId,
      __fluent_form_embded_post_id: '0',
      _wp_http_referer: '/',
      data: querystring.stringify(formData),
      // Fluent Forms expects a serialized data string
      ...formData
    };

    const postData = querystring.stringify(payload);

    const options = {
      hostname: WP_HOST,
      path: '/wp-admin/admin-ajax.php',
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Content-Length': Buffer.byteLength(postData),
        'User-Agent': 'GDY-Headless-Bridge/1.0',
        'Origin': `https://${WP_HOST}`,
        'Referer': `https://${WP_HOST}/`,
      },
      timeout: 15000
    };

    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const parsed = JSON.parse(data);
          resolve({
            statusCode: res.statusCode,
            success: parsed.success !== undefined ? parsed.success : res.statusCode === 200,
            data: parsed
          });
        } catch (e) {
          resolve({
            statusCode: res.statusCode,
            success: false,
            data: { message: data, raw: true }
          });
        }
      });
    });

    req.on('timeout', () => {
      req.destroy();
      reject(new Error('WordPress API request timed out'));
    });

    req.on('error', (err) => {
      reject(err);
    });

    req.write(postData);
    req.end();
  });
}

/**
 * Submit contact form data
 * Maps the Shopify-style contact[name], contact[email], contact[body]
 * to Fluent Forms field keys for Contact Form Demo (ID 3)
 */
async function submitContactForm(shopifyFormData) {
  // Extract fields from Shopify-style form data
  const name = shopifyFormData['contact[name]'] || shopifyFormData['name'] || '';
  const email = shopifyFormData['contact[email]'] || shopifyFormData['email'] || '';
  const message = shopifyFormData['contact[body]'] || shopifyFormData['message'] || shopifyFormData['body'] || '';
  const subject = shopifyFormData['contact[subject]'] || shopifyFormData['subject'] || 'Website Contact Form';

  // Split name into first/last
  const nameParts = name.trim().split(/\s+/);
  const firstName = nameParts[0] || '';
  const lastName = nameParts.slice(1).join(' ') || '';

  // Map to Fluent Forms field keys
  const fluentData = {
    'names[first_name]': firstName,
    'names[last_name]': lastName,
    'email': email,
    'subject': subject,
    'message': message
  };

  console.log(`[WP-BRIDGE] Submitting contact form to WordPress (Form ID: ${FORM_IDS.contact})`);
  console.log(`[WP-BRIDGE] Data: ${JSON.stringify({ firstName, lastName, email, subject, messageLength: message.length })}`);

  try {
    const result = await submitToFluentForms(FORM_IDS.contact, fluentData);
    console.log(`[WP-BRIDGE] Contact form result: ${JSON.stringify(result)}`);
    return result;
  } catch (err) {
    console.error(`[WP-BRIDGE] Contact form error: ${err.message}`);
    throw err;
  }
}

/**
 * Submit newsletter signup data
 * Maps to Fluent Forms GDY Newsletter Signup (ID 6)
 */
async function submitNewsletterForm(formData) {
  const email = formData['email'] || formData['contact[email]'] || '';

  const fluentData = {
    'email': email
  };

  console.log(`[WP-BRIDGE] Submitting newsletter signup to WordPress (Form ID: ${FORM_IDS.newsletter})`);
  console.log(`[WP-BRIDGE] Email: ${email}`);

  try {
    const result = await submitToFluentForms(FORM_IDS.newsletter, fluentData);
    console.log(`[WP-BRIDGE] Newsletter result: ${JSON.stringify(result)}`);
    return result;
  } catch (err) {
    console.error(`[WP-BRIDGE] Newsletter error: ${err.message}`);
    throw err;
  }
}

/**
 * Generate the client-side JavaScript that intercepts form submissions
 * and routes them to our local API endpoint
 */
function getClientSideScript() {
  return `<script id="wp-forms-bridge">
(function() {
  'use strict';

  // Global error reporting to local dev server
  window.addEventListener('error', function(e) {
    fetch('/log-error?msg=' + encodeURIComponent('ERROR: ' + e.message + ' at ' + e.filename + ':' + e.lineno + ':' + e.colno));
  });
  window.addEventListener('unhandledrejection', function(e) {
    fetch('/log-error?msg=' + encodeURIComponent('UNHANDLED REJECTION: ' + (e.reason ? e.reason.message || e.reason : e)));
  });
  const originalConsoleError = console.error;
  console.error = function(...args) {
    fetch('/log-error?msg=' + encodeURIComponent('CONSOLE ERROR: ' + args.join(' ')));
    originalConsoleError.apply(console, args);
  };

  // API endpoints
  const FORM_API_BASE = '/api/wp-forms';
  const ACCOUNT_API_BASE = '/api/wp-accounts';

  // Track forms we've already intercepted
  const interceptedForms = new WeakSet();

  /**
   * Detect form type from a form element
   */
  function detectFormType(form) {
    const action = (form.getAttribute('action') || '').toLowerCase();
    const formTypeInput = form.querySelector('input[name="form_type"]');
    const formType = formTypeInput ? formTypeInput.value : '';

    // Contact form
    if (formType === 'contact' || action.includes('/contact') || form.classList.contains('contact-form')) {
      return 'contact';
    }

    // Login form
    if (formType === 'customer_login' || action.includes('/account/login') || (form.querySelector('input[name="customer[email]"]') && action.includes('login'))) {
      return 'login';
    }

    // Register form
    if (formType === 'create_customer' || (action.includes('/account') && form.querySelector('input[name="customer[first_name]"]'))) {
      return 'register';
    }

    // Newsletter / email signup
    if (formType === 'customer' || action.includes('/subscribe') || action.includes('/newsletter') ||
        form.classList.contains('newsletter-form') || (form.querySelector('input[name*="email"]') && !form.querySelector('textarea'))) {
      // Only classify as newsletter if it's a simple email-only form
      const inputs = form.querySelectorAll('input:not([type="hidden"]):not([type="submit"])');
      const hasOnlyEmail = inputs.length === 1 && inputs[0].type === 'email';
      if (hasOnlyEmail) return 'newsletter';
    }

    return null;
  }

  /**
   * Serialize form data to a plain object
   */
  function serializeForm(form) {
    const data = {};
    const formData = new FormData(form);
    for (const [key, value] of formData.entries()) {
      // Skip hidden Shopify fields
      if (['utf8', 'form_key', 'h-captcha-response', 'g-recaptcha-response', 'recaptcha-v3-token'].includes(key)) {
        continue;
      }
      data[key] = value;
    }
    return data;
  }

  /**
   * Show a success message near the form
   */
  function showSuccess(form, message, redirectUrl) {
    const existing = form.parentElement.querySelector('.wp-bridge-msg');
    if (existing) existing.remove();

    const msgEl = document.createElement('div');
    msgEl.className = 'wp-bridge-msg';
    msgEl.style.cssText = 'padding: 15px; margin: 15px 0; background: #d4edda; color: #155724; border: 1px solid #c3e6cb; border-radius: 6px; font-size: 14px; text-align: center; animation: fadeIn 0.3s ease;';
    msgEl.textContent = message || 'Success!';
    form.parentElement.insertBefore(msgEl, form);

    if (redirectUrl) {
      setTimeout(() => {
        window.location.href = redirectUrl;
      }, 1500);
    } else {
      form.style.display = 'none';
      setTimeout(() => {
        msgEl.remove();
        form.style.display = '';
        form.reset();
      }, 5000);
    }
  }

  /**
   * Show an error message near the form
   */
  function showError(form, message) {
    const existing = form.parentElement.querySelector('.wp-bridge-msg');
    if (existing) existing.remove();

    const msgEl = document.createElement('div');
    msgEl.className = 'wp-bridge-msg';
    msgEl.style.cssText = 'padding: 15px; margin: 15px 0; background: #f8d7da; color: #721c24; border: 1px solid #f5c6cb; border-radius: 6px; font-size: 14px; text-align: center;';
    msgEl.textContent = message || 'Something went wrong. Please try again.';
    form.parentElement.insertBefore(msgEl, form);

    setTimeout(() => msgEl.remove(), 5000);
  }

  /**
   * Submit form data to our API
   */
  async function submitToWordPress(formType, formData, form) {
    try {
      const submitBtn = form.querySelector('button[type="submit"], input[type="submit"]');
      const originalText = submitBtn ? (submitBtn.textContent || submitBtn.value) : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        if (submitBtn.tagName === 'BUTTON') submitBtn.textContent = 'Processing...';
        else submitBtn.value = 'Processing...';
      }

      let apiPath = '';
      let payload = {};

      if (formType === 'contact' || formType === 'newsletter') {
        apiPath = FORM_API_BASE + '/' + formType;
        payload = formData;
      } else if (formType === 'login') {
        apiPath = ACCOUNT_API_BASE + '/login';
        payload = {
          email: formData['customer[email]'],
          password: formData['customer[password]']
        };
      } else if (formType === 'register') {
        apiPath = ACCOUNT_API_BASE + '/register';
        payload = {
          email: formData['customer[email]'],
          password: formData['customer[password]'],
          first_name: formData['customer[first_name]'] || '',
          last_name: formData['customer[last_name]'] || ''
        };
      }

      const response = await fetch(apiPath, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const result = await response.json();

      if (submitBtn) {
        submitBtn.disabled = false;
        if (submitBtn.tagName === 'BUTTON') submitBtn.textContent = originalText;
        else submitBtn.value = originalText;
      }

      if (result.success) {
        const successMsg = formType === 'login' ? 'Login successful! Redirecting...' : 
                           formType === 'register' ? 'Registration successful! Redirecting...' :
                           result.message;
        const redirect = (formType === 'login' || formType === 'register') ? '/account' : null;
        showSuccess(form, successMsg, redirect);
      } else {
        showError(form, result.message || 'Submission failed. Please try again.');
      }
    } catch (err) {
      showError(form, 'Network error. Please check your connection.');
      console.error('[WP-Bridge] Network error:', err);
    }
  }

  /**
   * Update header account links based on login state
   */
  function updateHeaderLoginState() {
    let email = null;
    const cookies = document.cookie.split(';');
    for (let c of cookies) {
      const parts = c.split('=');
      if (parts[0].trim() === 'logged_in_user') {
        email = decodeURIComponent(parts.slice(1).join('='));
        break;
      }
    }

    if (email) {
      console.log('[WP-Bridge] Active login session found for:', email);
      
      // 1. Update text label on desktop
      const fallbackTexts = document.querySelectorAll('.site-nav__icons .icon__fallback-text');
      fallbackTexts.forEach(el => {
        if (el.textContent.trim().toLowerCase() === 'log in') {
          el.textContent = 'My Account';
        }
      });

      // 2. Change SVG user icon to a beautiful user avatar circle
      const userIcons = document.querySelectorAll('.site-nav__icons .icon-user');
      userIcons.forEach(svg => {
        const initial = email.split('@')[0].charAt(0).toUpperCase();
        const avatar = document.createElement('span');
        avatar.className = 'site-nav__user-avatar';
        avatar.style.cssText = 'display: inline-flex; align-items: center; justify-content: center; width: 28px; height: 28px; background: #ff4f33; color: #fff; border-radius: 50%; font-weight: 600; font-size: 13px; font-family: Outfit, sans-serif; text-transform: uppercase; vertical-align: middle; margin-top: -3px; margin-right: 4px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); transition: transform 0.2s;';
        avatar.textContent = initial;
        
        avatar.addEventListener('mouseenter', () => { avatar.style.transform = 'scale(1.1)'; });
        avatar.addEventListener('mouseleave', () => { avatar.style.transform = 'scale(1)'; });

        const parentA = svg.closest('a');
        if (parentA) {
          parentA.setAttribute('title', 'Logged in as ' + email);
          svg.style.display = 'none';
          const existingAvatar = parentA.querySelector('.site-nav__user-avatar');
          if (!existingAvatar) {
            parentA.insertBefore(avatar, svg);
          }
        }
      });

      // 3. Update mobile navigation link
      const mobileNavLinks = document.querySelectorAll('.mobile-nav__link');
      mobileNavLinks.forEach(link => {
        if (link.textContent.trim().toLowerCase() === 'log in') {
          link.textContent = 'My Account (' + email.split('@')[0] + ')';
        }
      });
    }
  }

  /**
   * Intercept a form's submit event
   */
  function interceptForm(form) {
    if (interceptedForms.has(form)) return;

    const formType = detectFormType(form);
    if (!formType) return;

    interceptedForms.add(form);
    console.log('[WP-Bridge] Intercepting form:', formType);

    form.addEventListener('submit', function(e) {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();

      const formData = serializeForm(form);
      submitToWordPress(formType, formData, form);
    }, true);
  }

  // --- Local Shopping Cart Count Badge ---
  function updateCartBubble(itemCount) {
    console.log('[WP-Bridge] Updating cart bubble to count:', itemCount);
    const bubbles = document.querySelectorAll('.cart-link__bubble');
    bubbles.forEach(bubble => {
      if (itemCount > 0) {
        bubble.textContent = itemCount;
        bubble.classList.add('cart-link__bubble--visible');
        bubble.style.setProperty('display', 'flex', 'important');
      } else {
        bubble.textContent = '';
        bubble.classList.remove('cart-link__bubble--visible');
        bubble.style.setProperty('display', 'none', 'important');
      }
    });
  }

  async function refreshCartBubble() {
    try {
      const response = await fetch('/cart.js');
      if (response.ok) {
        const cart = await response.json();
        updateCartBubble(cart.item_count || 0);
      }
    } catch (e) {
      console.error('[WP-Bridge] Failed to refresh cart bubble:', e);
    }
  }

  // Intercept fetch requests to update cart bubble on AJAX actions
  const originalFetch = window.fetch;
  window.fetch = async function(...args) {
    const response = await originalFetch.apply(this, args);
    const url = args[0];
    if (typeof url === 'string' && (
      url.includes('/cart/add') || 
      url.includes('/cart/change') || 
      url.includes('/cart/update') || 
      url.includes('/cart/clear')
    )) {
      setTimeout(refreshCartBubble, 150);
    }
    return response;
  };

  // Intercept XHR requests
  const originalOpen = XMLHttpRequest.prototype.open;
  const originalSend = XMLHttpRequest.prototype.send;
  XMLHttpRequest.prototype.open = function(method, url, ...rest) {
    this._url = url;
    return originalOpen.apply(this, [method, url, ...rest]);
  };
  XMLHttpRequest.prototype.send = function(...args) {
    this.addEventListener('load', function() {
      if (typeof this._url === 'string' && (
        this._url.includes('/cart/add') || 
        this._url.includes('/cart/change') || 
        this._url.includes('/cart/update') || 
        this._url.includes('/cart/clear')
      )) {
        setTimeout(refreshCartBubble, 150);
      }
    });
    return originalSend.apply(this, args);
  };

  function scanForForms() {
    document.querySelectorAll('form').forEach(interceptForm);
    updateHeaderLoginState();
    refreshCartBubble();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', scanForForms);
  } else {
    scanForForms();
  }

  const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      for (const node of mutation.addedNodes) {
        if (node.nodeType === 1) {
          if (node.tagName === 'FORM') interceptForm(node);
          node.querySelectorAll && node.querySelectorAll('form').forEach(interceptForm);
        }
      }
    }
  });
  observer.observe(document.body || document.documentElement, { childList: true, subtree: true });

  console.log('[WP-Bridge] WordPress Bridge fully loaded');
})();
</script>
<style>
@keyframes fadeIn { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }
.cart-link__bubble--visible {
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  position: absolute !important;
  top: -5px !important;
  right: -8px !important;
  width: 18px !important;
  height: 18px !important;
  min-width: 18px !important;
  background-color: #ff4f33 !important;
  background-color: var(--colorCartDot) !important;
  border: 2px solid #fff !important;
  border-color: var(--colorBody) !important;
  border-radius: 50% !important;
  color: #fff !important;
  font-size: 9px !important;
  font-weight: 600 !important;
  line-height: 1 !important;
  font-family: sans-serif !important;
}
</style>`;
}

module.exports = {
  submitToFluentForms,
  submitContactForm,
  submitNewsletterForm,
  getClientSideScript,
  FORM_IDS,
  WP_HOST
};
