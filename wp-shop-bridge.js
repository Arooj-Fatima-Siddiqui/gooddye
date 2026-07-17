/**
 * WordPress E-commerce & Accounts Bridge
 * 
 * This module connects Shopify cart checkout, logins, and registrations
 * directly to WooCommerce and WordPress.
 */

const https = require('https');
const fs = require('fs');
const path = require('path');

const WP_HOST = 'codexcel.wp1.host';
const WP_USER = 'af24402371@gmail.com';
const WP_APP_PASS = 'Dhu3 Z86x 4SNf TGmF dUS3 Fpts';

let EXTRACTED_VARIANTS = {};
try {
  const jsonPath = path.join(__dirname, 'extracted_variants.json');
  if (fs.existsSync(jsonPath)) {
    EXTRACTED_VARIANTS = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
    console.log(`[WP-SHOP-BRIDGE] Successfully loaded ${Object.keys(EXTRACTED_VARIANTS).length} extracted variants.`);
  } else {
    console.log('[WP-SHOP-BRIDGE] Warning: extracted_variants.json not found in directory');
  }
} catch (e) {
  console.error('[WP-SHOP-BRIDGE] Failed to load extracted_variants.json:', e);
}

const PRODUCT_MAP = {
  'pink-puff': 526,
  'carry-your-pride-drop-kit': 540,
  'the-gdy-candle': 539,
  'gdy-hair-comb': 538,
  'the-gdy-shower-cap': 537,
  'steep-my-sunshine': 536,
  'ego-death-archieve-photo-tee': 529,
  'ex-girl-trio': 524,
  'the-wash-day-set': 521,
  'the-color-kind-routine': 520,
  'the-prep-prime-duo': 519,
  'the-essential-duo': 518,
  'pre-washscalp-wash': 517,
  'primehair-primer': 515,
  'rinseconditionr': 514,
  'washshampoo': 501,
  'dyeposit': 499,
  'lightening-kit-trio': 496,
  'lightening-kit-duo': 495,
  'lighten-and-tone-duo': 494,
  'gdy-hair-lightening-kit': 485,
  'ko': 468,
  'steal-my-sunshine': 461,
  'peach-fuzz': 456,
  'riot': 457,
  'baddie': 431,
  'ex-girl': 432,
  'ppl-eater': 423,
  'green': 411,
  'narwhal': 412,
  'kowabunga': 409,
  'devil-s-ivy': 401,
  'blue-ruin-trio': 400,
  'kill-switch': 399,
  'dream-big': 396,
  'blue-ruin': 338,
  'rock-lobster': 323
};

const PRODUCT_INFO = {
  'gdy-lighter-daze-pink-puff': { title: 'Pink Puff', price: 1800, image: '/cdn/shop/files/Overlay_PinkPuff_5oz_v1_720x.jpg' },
  'gdy-lighter-daze-peach-fuzz': { title: 'Peach Fuzz', price: 1800, image: '/cdn/shop/files/Overlay_PinkPuff_5oz_v1_720x.jpg' },
  'gdy-ex-girl': { title: 'Ex Girl', price: 1800, image: '/cdn/shop/files/Overlay_ExGirl_5oz_v2_a2422286-d5ac-4251-88ff-63f998d0cb78_720x.jpg' },
  'gdy-blue-ruin': { title: 'Blue Ruin', price: 1800, image: '/cdn/shop/files/Overlay_BlueRuin_5oz_v2_1f70cb61-994f-4ac7-8e85-6e7e7f59ded5_720x.jpg' },
  'gdy-riot': { title: 'Riot', price: 1800, image: '/cdn/shop/files/Overlay_Riot_5oz_v1_720x.jpg' },
  'gdy-rock-lobster': { title: 'Rock Lobster', price: 1800, image: '/cdn/shop/files/Overlay_RockLobster_5oz_v1_720x.jpg' },
  'gdy-kowabunga': { title: 'Kowabunga', price: 1800, image: '/cdn/shop/files/Overlay_Kowabunga_5oz_v1_720x.jpg' },
  'gdy-ppl-eater': { title: 'PPL Eater', price: 1800, image: '/cdn/shop/files/Overlay_PPLEater_5oz_v1_e812cd0c-0083-46b7-88dc-9b972de1e116_720x.jpg' },
  'gdy-narwhal': { title: 'Narwhal', price: 1800, image: '/cdn/shop/files/Overlay_Narwhal_5oz_v1_720x.jpg' },
  'gdy-none-more-black': { title: 'None More Black', price: 1800, image: '/cdn/shop/files/Overlay_PinkPuff_5oz_v1_720x.jpg' },
  'gdy-stoned-pony': { title: 'Stoned Pony', price: 1800, image: '/cdn/shop/files/Overlay_StonedPony_5oz_v1_720x.jpg' },
  'gdy-steal-my-sunshine': { title: 'Steal My Sunshine', price: 1800, image: '/cdn/shop/files/Overlay_SMS_5oz_v1_720x.jpg' },
  'steep-my-sunshine': { title: 'Steep My Sunshine', price: 1400, image: '/cdn/shop/files/Overlay_SMS_5oz_v1_720x.jpg' },
  'gdy-hair-comb': { title: 'Hair Comb', price: 1000, image: '/cdn/shop/files/gdy_robo_stacked_blck_1.png' },
  'the-gdy-candle': { title: 'GDY Candle', price: 2500, image: '/cdn/shop/files/gdy_robo_stacked_blck_1.png' },
  'the-gdy-shower-cap': { title: 'Shower Cap', price: 1500, image: '/cdn/shop/files/gdy_robo_stacked_blck_1.png' },
  'gdy-hair-lightening-kit': { title: 'Hair Lightening Kit', price: 1200, image: '/cdn/shop/files/Lightening_Kit-2026-Ecomm-3_360x.jpg' },
  'wash-color-kind-shampoo': { title: 'Wash Shampoo', price: 1600, image: '/cdn/shop/files/gdy_robo_stacked_blck_1.png' },
  'rinse-color-kind-conditioner': { title: 'Rinse Conditioner', price: 1600, image: '/cdn/shop/files/gdy_robo_stacked_blck_1.png' },
  'prime-color-kind-primer': { title: 'Prime Hair Primer', price: 1600, image: '/cdn/shop/files/gdy_robo_stacked_blck_1.png' },
  'pre-wash-weekly-detox-and-scalp-treatment': { title: 'Pre Wash Scalp Wash', price: 1600, image: '/cdn/shop/files/gdy_robo_stacked_blck_1.png' }
};

/**
 * Parses request cookie header
 */
function parseCookies(cookieHeader) {
  const list = {};
  if (!cookieHeader) return list;
  cookieHeader.split(';').forEach(cookie => {
    const parts = cookie.split('=');
    list[parts.shift().trim()] = decodeURIComponent(parts.join('='));
  });
  return list;
}

/**
 * Normalizes a string to match the product map key format
 */
function normalizeKey(str) {
  if (!str) return '';
  return str.toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

/**
 * Maps a Shopify product to a WooCommerce Product ID
 */
function mapProductToWooId(item) {
  // 1. Try direct handle match
  if (item.handle && PRODUCT_MAP[item.handle]) {
    return PRODUCT_MAP[item.handle];
  }

  // 2. Try normalized handle matching against keys
  if (item.handle) {
    const normHandle = normalizeKey(item.handle);
    for (const [key, id] of Object.entries(PRODUCT_MAP)) {
      if (normHandle === key || normHandle.includes(key) || key.includes(normHandle)) {
        return id;
      }
    }
  }

  // 3. Try normalized product title
  if (item.product_title) {
    const normTitle = normalizeKey(item.product_title);
    if (PRODUCT_MAP[normTitle]) {
      return PRODUCT_MAP[normTitle];
    }

    // Try direct string matching against keys
    for (const [key, id] of Object.entries(PRODUCT_MAP)) {
      if (normTitle.includes(key) || key.includes(normTitle)) {
        return id;
      }
    }
  }

  // Fallback to a default product ID (e.g. Pink Puff) if no match found
  return 526;
}

/**
 * Get local cart JSON structure
 */
function getCart(cookieHeader) {
  const cookies = parseCookies(cookieHeader);
  let cartItems = [];
  if (cookies.gdy_local_cart) {
    try {
      cartItems = JSON.parse(cookies.gdy_local_cart);
    } catch (e) {
      cartItems = [];
    }
  }

  // Calculate totals
  let totalPrice = 0;
  let itemCount = 0;
  const items = cartItems.map(item => {
    // Proactively resolve/correct product details from extracted_variants or PRODUCT_INFO
    let resolvedPrice = item.price;
    let resolvedTitle = item.title;
    let resolvedImage = item.image;
    let resolvedHandle = item.handle;

    const itemId = parseInt(item.id);
    if (itemId && EXTRACTED_VARIANTS[itemId]) {
      const ext = EXTRACTED_VARIANTS[itemId];
      resolvedPrice = ext.price;
      resolvedTitle = ext.title;
      resolvedImage = ext.image;
      resolvedHandle = ext.handle;
    }

    // Fallbacks
    if (!resolvedPrice || resolvedPrice === 0) {
      if (resolvedHandle && PRODUCT_INFO[resolvedHandle]) {
        resolvedPrice = PRODUCT_INFO[resolvedHandle].price;
      } else {
        resolvedPrice = 1900; // default standard price $19.00
      }
    }
    if (!resolvedTitle) {
      if (resolvedHandle && PRODUCT_INFO[resolvedHandle]) {
        resolvedTitle = PRODUCT_INFO[resolvedHandle].title;
      } else if (resolvedHandle) {
        resolvedTitle = resolvedHandle.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
      } else {
        resolvedTitle = 'Product';
      }
    }
    if (!resolvedImage) {
      if (resolvedHandle && PRODUCT_INFO[resolvedHandle]) {
        resolvedImage = PRODUCT_INFO[resolvedHandle].image;
      } else {
        resolvedImage = '/cdn/shop/files/gdy_robo_stacked_blck_1.png?v=1666970473';
      }
    }

    const linePrice = resolvedPrice * item.quantity;
    totalPrice += linePrice;
    itemCount += item.quantity;
    return {
      id: itemId || 1234567,
      properties: {},
      quantity: item.quantity,
      variant_id: itemId || 1234567,
      key: `${item.id}`,
      title: resolvedTitle,
      price: resolvedPrice,
      original_price: resolvedPrice,
      discounted_price: resolvedPrice,
      line_price: linePrice,
      original_line_price: linePrice,
      total_discount: 0,
      discounts: [],
      sku: resolvedHandle,
      grams: 100,
      vendor: "Good Dye Young",
      taxable: true,
      product_id: itemId || 1234567,
      product_has_only_default_variant: false,
      final_price: resolvedPrice,
      final_line_price: linePrice,
      url: `/products/${resolvedHandle}`,
      featured_image: {
        aspect_ratio: 1.0,
        alt: resolvedTitle,
        height: 720,
        url: resolvedImage,
        width: 720
      },
      image: resolvedImage,
      handle: resolvedHandle,
      requires_shipping: true,
      product_type: "Hair Product",
      product_title: resolvedTitle,
      variant_title: "",
      variant_options: []
    };
  });

  return {
    token: "local_cart_token",
    note: null,
    attributes: {},
    original_total_price: totalPrice,
    total_price: totalPrice,
    total_discount: 0,
    total_weight: 0.0,
    item_count: itemCount,
    items: items,
    requires_shipping: true,
    currency: "USD"
  };
}

/**
 * Adds an item to the local cart cookie
 */
function addToCart(cookieHeader, id, quantity, referer) {
  const currentCart = getCart(cookieHeader);
  const items = currentCart.items.map(i => ({
    id: i.id,
    handle: i.handle,
    title: i.title,
    price: i.price,
    image: i.image,
    quantity: i.quantity
  }));

  // Resolve product info from our extracted_variants map or fallback to referer
  let info = null;
  const itemId = parseInt(id);

  if (itemId && EXTRACTED_VARIANTS[itemId]) {
    info = EXTRACTED_VARIANTS[itemId];
  }

  // Parse handle from referer if variant not found
  let handle = info ? info.handle : '';
  if (!info && referer) {
    try {
      const parsed = new URL(referer);
      const parts = parsed.pathname.split('/');
      handle = parts[parts.length - 1] || '';
      if (handle.endsWith('.html')) {
        handle = handle.replace('.html', '');
      }
    } catch (e) { }
  }
  if (!handle) handle = 'gdy-lighter-daze-pink-puff';

  if (!info) {
    info = PRODUCT_INFO[handle];
  }
  if (!info) {
    const cleanTitle = handle.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
    info = {
      title: cleanTitle,
      price: 1800,
      image: '/cdn/shop/files/LighterDaze_PinkPuff_01_720x.jpg'
    };
  }

  const resolvedId = itemId || parseInt(info.id) || Math.floor(Math.random() * 10000000);
  const existing = items.find(i => i.id === resolvedId);
  const qty = parseInt(quantity) || 1;

  if (existing) {
    existing.quantity += qty;
  } else {
    items.push({
      id: resolvedId,
      handle: handle,
      title: info.title,
      price: info.price,
      image: info.image,
      quantity: qty
    });
  }

  const linePrice = info.price * qty;
  const addedItem = {
    id: resolvedId,
    properties: {},
    quantity: qty,
    variant_id: resolvedId,
    key: `${resolvedId}`,
    title: info.title,
    price: info.price,
    original_price: info.price,
    discounted_price: info.price,
    line_price: linePrice,
    original_line_price: linePrice,
    total_discount: 0,
    discounts: [],
    sku: handle,
    grams: 100,
    vendor: "Good Dye Young",
    taxable: true,
    product_id: resolvedId,
    product_has_only_default_variant: false,
    final_price: info.price,
    final_line_price: linePrice,
    url: `/products/${handle}`,
    featured_image: {
      aspect_ratio: 1.0,
      alt: info.title,
      height: 720,
      url: info.image,
      width: 720
    },
    image: info.image,
    handle: handle,
    requires_shipping: true,
    product_type: "Hair Product",
    product_title: info.title,
    variant_title: "",
    variant_options: []
  };

  return {
    cartList: items,
    addedItem: addedItem
  };
}

/**
 * Updates item quantities in the local cart cookie
 */
function updateCart(cookieHeader, updates) {
  const currentCart = getCart(cookieHeader);
  let items = currentCart.items.map(i => ({
    id: i.id,
    handle: i.handle,
    title: i.title,
    price: i.price,
    image: i.image,
    quantity: i.quantity
  }));

  if (updates) {
    for (const [idStr, qty] of Object.entries(updates)) {
      const id = parseInt(idStr);
      const item = items.find(i => i.id === id);
      if (item) {
        item.quantity = parseInt(qty);
      }
    }
    items = items.filter(i => i.quantity > 0);
  }

  return items;
}

/**
 * Generates the WooCommerce Direct Checkout link using local cart data
 */
async function getWooCommerceCheckoutUrl(cookieHeader) {
  console.log('[WP-SHOP-BRIDGE] Generating WooCommerce checkout link from local cart cookie...');

  try {
    const cart = getCart(cookieHeader);
    if (!cart.items || cart.items.length === 0) {
      return `https://${WP_HOST}/cart/`;
    }

    const wooItems = [];
    for (const item of cart.items) {
      const wooId = mapProductToWooId(item);
      console.log(`[WP-SHOP-BRIDGE] Mapping local item: "${item.product_title}" -> WooCommerce ID: ${wooId} (Qty: ${item.quantity})`);
      wooItems.push(`${wooId}:${item.quantity}`);
    }

    const fillCartQuery = wooItems.join(',');
    return `https://${WP_HOST}/?fill-cart=${fillCartQuery}`;
  } catch (err) {
    console.error('[WP-SHOP-BRIDGE] Error mapping local cart to WooCommerce:', err.message);
    return `https://${WP_HOST}/checkout/`;
  }
}

/**
 * Intercepts account login form data and authenticates against WordPress REST API
 */
async function loginUser(email, password) {
  console.log(`[WP-SHOP-BRIDGE] Attempting WordPress login for: ${email}`);

  try {
    const response = await fetch(`https://${WP_HOST}/wp-json/gdy-bridge/v1/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();
    return {
      success: response.status === 200,
      status: response.status,
      data
    };
  } catch (err) {
    console.error('[WP-SHOP-BRIDGE] Login API Error:', err.message);
    return { success: false, message: err.message };
  }
}

/**
 * Intercepts account registration form data and registers user in WordPress REST API
 */
async function registerUser(email, password, firstName = '', lastName = '') {
  console.log(`[WP-SHOP-BRIDGE] Registering WordPress user: ${email} (${firstName} ${lastName})`);

  try {
    const response = await fetch(`https://${WP_HOST}/wp-json/gdy-bridge/v1/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email, password, first_name: firstName, last_name: lastName })
    });

    const data = await response.json();
    return {
      success: response.status === 200,
      status: response.status,
      data
    };
  } catch (err) {
    console.error('[WP-SHOP-BRIDGE] Register API Error:', err.message);
    return { success: false, message: err.message };
  }
}

/**
 * Makes a WooCommerce REST API request (POST or PUT)
 */
function wooRequest(method, apiPath, payload = {}) {
  const credentials = Buffer.from(`${WP_USER}:${WP_APP_PASS}`).toString('base64');
  const hasBody = method.toUpperCase() !== 'GET' && method.toUpperCase() !== 'HEAD';
  const body = hasBody ? JSON.stringify(payload) : '';
  return new Promise((resolve) => {
    const headers = {
      'Authorization': `Basic ${credentials}`,
      'Content-Type': 'application/json'
    };
    if (hasBody) {
      headers['Content-Length'] = Buffer.byteLength(body);
    }
    const reqOptions = {
      hostname: WP_HOST,
      path: apiPath,
      method: method,
      headers: headers,
      timeout: 15000
    };
    const req = https.request(reqOptions, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const result = JSON.parse(data);
          if (res.statusCode >= 200 && res.statusCode < 300) {
            resolve({ success: true, data: result });
          } else {
            resolve({ success: false, error: result.message || `HTTP ${res.statusCode}` });
          }
        } catch (e) {
          resolve({ success: false, error: 'Failed to parse response' });
        }
      });
    });
    req.on('timeout', () => { req.destroy(); resolve({ success: false, error: 'Timeout' }); });
    req.on('error', (err) => resolve({ success: false, error: err.message }));
    if (hasBody && body) {
      req.write(body);
    }
    req.end();
  });
}


/**
 * Silently syncs cart to WooCommerce as a pending order.
 * Called when checkout page opens — allows abandoned cart plugin to track it.
 */
async function syncCartToWooCommerce(cookieHeader, email, existingOrderId) {
  try {
    const currentCart = getCart(cookieHeader);
    if (!currentCart.items || currentCart.items.length === 0) {
      return { success: false, error: 'Cart is empty' };
    }
    const lineItems = currentCart.items.map(item => ({
      product_id: mapProductToWooId(item),
      quantity: item.quantity
    }));

    let finalLineItems = [...lineItems];
    if (existingOrderId) {
      try {
        const existingOrderRes = await wooRequest('GET', `/wp-json/wc/v3/orders/${existingOrderId}`);
        if (existingOrderRes.success && existingOrderRes.data && Array.isArray(existingOrderRes.data.line_items)) {
          const existingItems = existingOrderRes.data.line_items;
          const updatedLineItems = [];
          const matchedCartIndices = new Set();
          existingItems.forEach(oldItem => {
            const matchIdx = lineItems.findIndex((item, idx) => !matchedCartIndices.has(idx) && Number(item.product_id) === Number(oldItem.product_id));
            if (matchIdx !== -1) {
              matchedCartIndices.add(matchIdx);
              updatedLineItems.push({
                id: oldItem.id,
                product_id: lineItems[matchIdx].product_id,
                quantity: lineItems[matchIdx].quantity
              });
            } else {
              updatedLineItems.push({ id: oldItem.id, quantity: 0 });
            }
          });
          lineItems.forEach((item, idx) => {
            if (!matchedCartIndices.has(idx)) updatedLineItems.push(item);
          });
          finalLineItems = updatedLineItems;
        }
      } catch (e) { }
    }

    const payload = {
      status: 'pending',
      billing: { email: email || '' },
      line_items: finalLineItems,
      customer_note: 'Cart opened on Good Dye Young store — tracking for abandoned cart'
    };
    const method = existingOrderId ? 'PUT' : 'POST';
    const apiPath = existingOrderId ? `/wp-json/wc/v3/orders/${existingOrderId}` : '/wp-json/wc/v3/orders';
    console.log(`[WP-SHOP-BRIDGE] ${existingOrderId ? 'Updating' : 'Syncing'} cart to WooCommerce (${finalLineItems.length} items)`);
    const result = await wooRequest(method, apiPath, payload);
    if (result.success) {
      console.log(`[WP-SHOP-BRIDGE] Cart synced as pending order #${result.data.id}`);
      return { success: true, order_id: result.data.id };
    }
    return result;
  } catch (err) {
    console.error('[WP-SHOP-BRIDGE] Sync cart error:', err.message);
    return { success: false, error: err.message };
  }
}

/**
 * Creates or updates a WooCommerce order with full customer data.
 * If sync_order_id is provided, updates that existing pending order.
 */
async function createOrder(customerData, cookieHeader) {
  const currentCart = getCart(cookieHeader);
  if (!currentCart.items || currentCart.items.length === 0) {
    return { success: false, error: 'Cart is empty' };
  }
  const lineItems = currentCart.items.map(item => ({
    product_id: mapProductToWooId(item),
    quantity: item.quantity
  }));
  const isCod = !customerData.payment_method || customerData.payment_method === 'cod';
  const orderPayload = {
    payment_method: isCod ? 'cod' : 'card',
    payment_method_title: customerData.payment_method_title || (isCod ? 'Cash on Delivery (COD)' : 'Credit / Debit Card'),
    set_paid: !isCod,
    status: 'processing',
    billing: {
      first_name: customerData.first_name || '',
      last_name: customerData.last_name || '',
      email: customerData.email || '',
      phone: customerData.phone || '',
      address_1: customerData.address || '',
      city: customerData.city || '',
      state: customerData.state || '',
      postcode: customerData.postcode || '',
      country: customerData.country || 'US'
    },
    shipping: {
      first_name: customerData.first_name || '',
      last_name: customerData.last_name || '',
      address_1: customerData.address || '',
      city: customerData.city || '',
      state: customerData.state || '',
      postcode: customerData.postcode || '',
      country: customerData.country || 'US'
    },
    line_items: lineItems,
    customer_note: 'Order placed via Good Dye Young store'
  };

  // If we already created a pending order during sync, UPDATE it instead of creating duplicate
  const syncOrderId = customerData.sync_order_id;
  let finalLineItems = [...lineItems];
  if (syncOrderId) {
    try {
      const existingOrderRes = await wooRequest('GET', `/wp-json/wc/v3/orders/${syncOrderId}`);
      if (existingOrderRes.success && existingOrderRes.data && Array.isArray(existingOrderRes.data.line_items)) {
        const existingItems = existingOrderRes.data.line_items;
        const updatedLineItems = [];
        const matchedCartIndices = new Set();
        existingItems.forEach(oldItem => {
          const matchIdx = lineItems.findIndex((item, idx) => !matchedCartIndices.has(idx) && Number(item.product_id) === Number(oldItem.product_id));
          if (matchIdx !== -1) {
            matchedCartIndices.add(matchIdx);
            updatedLineItems.push({
              id: oldItem.id,
              product_id: lineItems[matchIdx].product_id,
              quantity: lineItems[matchIdx].quantity
            });
          } else {
            updatedLineItems.push({ id: oldItem.id, quantity: 0 });
          }
        });
        lineItems.forEach((item, idx) => {
          if (!matchedCartIndices.has(idx)) updatedLineItems.push(item);
        });
        finalLineItems = updatedLineItems;
      }
    } catch (e) { }
  }
  orderPayload.line_items = finalLineItems;

  const apiPath = syncOrderId
    ? `/wp-json/wc/v3/orders/${syncOrderId}`
    : '/wp-json/wc/v3/orders';
  const method = syncOrderId ? 'PUT' : 'POST';

  console.log(`[WP-SHOP-BRIDGE] ${syncOrderId ? 'Updating' : 'Creating'} WooCommerce order for ${customerData.email}`);
  const result = await wooRequest(method, apiPath, orderPayload);
  if (result.success) {
    console.log(`[WP-SHOP-BRIDGE] Order #${result.data.id} saved`);
    return { success: true, order_id: result.data.id, order_number: result.data.number };
  }
  return { success: false, error: result.error };
}

/**
 * Fetches all orders for a customer by email from WooCommerce
 */
async function getCustomerOrders(email) {
  if (!email) return { success: false, error: 'Email required' };
  console.log(`[WP-SHOP-BRIDGE] Fetching WooCommerce orders for ${email}`);
  const result = await wooRequest('GET', `/wp-json/wc/v3/orders?search=${encodeURIComponent(email)}&per_page=100`);
  if (result.success && Array.isArray(result.data)) {
    const targetEmail = email.toLowerCase().trim();
    const filteredOrders = result.data.filter(order => {
      const billingEmail = (order.billing && order.billing.email || '').toLowerCase().trim();
      const shippingEmail = (order.shipping && order.shipping.email || '').toLowerCase().trim();
      return billingEmail === targetEmail || shippingEmail === targetEmail;
    });
    console.log(`[WP-SHOP-BRIDGE] Found ${filteredOrders.length} orders for ${email} (filtered from ${result.data.length} total fetched)`);
    return { success: true, orders: filteredOrders };
  }
  return { success: false, error: result.error || 'Failed to fetch orders' };
}

/**
 * Fetches a single order by ID from WooCommerce
 */
async function getOrder(orderId) {
  if (!orderId) return { success: false, error: 'Order ID required' };
  console.log(`[WP-SHOP-BRIDGE] Fetching WooCommerce order #${orderId}`);
  const result = await wooRequest('GET', `/wp-json/wc/v3/orders/${orderId}`);
  if (result.success && result.data) {
    return { success: true, order: result.data };
  }
  return { success: false, error: result.error || 'Failed to fetch order' };
}

/**
 * Cancels a WooCommerce order by setting status to 'cancelled'
 */
async function cancelOrder(orderId) {
  if (!orderId) return { success: false, error: 'Order ID required' };
  console.log(`[WP-SHOP-BRIDGE] Cancelling WooCommerce order #${orderId}`);
  const result = await wooRequest('PUT', `/wp-json/wc/v3/orders/${orderId}`, { status: 'cancelled' });
  if (result.success && result.data) {
    return { success: true, order: result.data };
  }
  return { success: false, error: result.error || 'Failed to cancel order' };
}

/**
 * Refunds a WooCommerce order by setting status to 'refunded'
 */
async function refundOrder(orderId) {
  if (!orderId) return { success: false, error: 'Order ID required' };
  console.log(`[WP-SHOP-BRIDGE] Refunding WooCommerce order #${orderId}`);
  const result = await wooRequest('PUT', `/wp-json/wc/v3/orders/${orderId}`, { status: 'refunded' });
  if (result.success && result.data) {
    return { success: true, order: result.data };
  }
  return { success: false, error: result.error || 'Failed to refund order' };
}

module.exports = {
  getCart,
  addToCart,
  updateCart,
  getWooCommerceCheckoutUrl,
  syncCartToWooCommerce,
  createOrder,
  loginUser,
  registerUser,
  getCustomerOrders,
  getOrder,
  cancelOrder,
  refundOrder,
  WP_HOST
};

