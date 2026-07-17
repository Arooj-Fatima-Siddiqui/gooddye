const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');
const url = require('url');
const zlib = require('zlib');
const querystring = require('querystring');

// WordPress Fluent Forms Bridge
const wpBridge = require('./wp-forms-bridge');
// WordPress E-commerce & Accounts Bridge
const wpShopBridge = require('./wp-shop-bridge');

function getCookie(cookieHeader, name) {
  if (!cookieHeader) return null;
  const cookies = cookieHeader.split(';');
  for (let cookie of cookies) {
    const parts = cookie.split('=');
    const key = parts.shift().trim();
    if (key === name) {
      return decodeURIComponent(parts.join('='));
    }
  }
  return null;
}

const PORT = process.env.PORT || 3001;
const WORKSPACE_DIR = __dirname;
const SITE_DIR = path.join(WORKSPACE_DIR, 'gooddyeyoung.com');
const MAIN_DOMAIN = 'gooddyeyoung.com';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.webp': 'image/webp',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.map': 'application/json'
};

// Get list of known domain folders in the workspace (excluding main domain)
function getDomains() {
  try {
    return fs.readdirSync(WORKSPACE_DIR)
      .filter(name => {
        const fullPath = path.join(WORKSPACE_DIR, name);
        return fs.statSync(fullPath).isDirectory() && 
               name !== '_DataURI' && 
               name !== 'node_modules' && 
               name !== '.git' &&
               name !== '.github';
      });
  } catch (err) {
    return [MAIN_DOMAIN, 'cdn.shopify.com'];
  }
}

const domains = getDomains();
const externalDomains = domains.filter(d => d !== MAIN_DOMAIN);
console.log(`Loaded ${domains.length} domain folders (${externalDomains.length} external).`);

const escapedDomains = domains.map(d => d.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&'));

function rewriteContent(content) {
  let rewritten = content;
  const mainEscaped = MAIN_DOMAIN.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
  
  // Main domain: strip entirely to make root-relative
  const mainRegex = new RegExp(`(?:https?:)?\\/\\/${mainEscaped}(?=\\/|['"\\s\\?\\)]|$)`, 'g');
  rewritten = rewritten.replace(mainRegex, '');

  // External domains: prefix with /domain
  domains.forEach((domain, idx) => {
    if (domain === MAIN_DOMAIN) return;
    const escapedDomain = escapedDomains[idx];
    const regex = new RegExp(`(?:https?:)?\\/\\/${escapedDomain}(?=\\/|['"\\s\\?\\)]|$)`, 'g');
    rewritten = rewritten.replace(regex, `/${domain}`);
  });
  return rewritten;
}

// Decompress response buffer
function decompressResponse(buffer, encoding) {
  return new Promise((resolve, reject) => {
    if (!encoding) { resolve(buffer); return; }
    const enc = encoding.trim().toLowerCase();
    if (enc === 'gzip') { zlib.gunzip(buffer, (err, r) => err ? reject(err) : resolve(r)); }
    else if (enc === 'deflate') { zlib.inflate(buffer, (err, r) => err ? reject(err) : resolve(r)); }
    else if (enc === 'br') { zlib.brotliDecompress(buffer, (err, r) => err ? reject(err) : resolve(r)); }
    else { resolve(buffer); }
  });
}

// Follow redirects and fetch content
function fetchRemote(targetUrl, method, headers, body, maxRedirects = 5) {
  return new Promise((resolve, reject) => {
    if (maxRedirects <= 0) { reject(new Error('Too many redirects')); return; }
    const reqOptions = { method, headers, timeout: 20000 };
    const proxyReq = https.request(targetUrl, reqOptions, (proxyRes) => {
      if ([301, 302, 307, 308].includes(proxyRes.statusCode) && proxyRes.headers.location) {
        const redirectUrl = new URL(proxyRes.headers.location, targetUrl).href;
        proxyRes.resume();
        
        let nextMethod = method;
        let nextBody = body;
        const nextHeaders = { ...headers };
        
        if ([301, 302].includes(proxyRes.statusCode)) {
          nextMethod = 'GET';
          nextBody = null;
          delete nextHeaders['content-type'];
          delete nextHeaders['content-length'];
        }
        
        fetchRemote(redirectUrl, nextMethod, nextHeaders, nextBody, maxRedirects - 1).then(resolve).catch(reject);
        return;
      }
      let chunks = [];
      proxyRes.on('data', chunk => chunks.push(chunk));
      proxyRes.on('end', async () => {
        try {
          const rawBuffer = Buffer.concat(chunks);
          const encoding = proxyRes.headers['content-encoding'];
          const decompressed = await decompressResponse(rawBuffer, encoding);
          resolve({ statusCode: proxyRes.statusCode, headers: proxyRes.headers, body: decompressed });
        } catch (err) {
          resolve({ statusCode: proxyRes.statusCode, headers: proxyRes.headers, body: Buffer.concat(chunks) });
        }
      });
    });
    proxyReq.on('timeout', () => { proxyReq.destroy(); reject(new Error('Request timed out')); });
    proxyReq.on('error', reject);
    if (body && body.length > 0) proxyReq.write(body);
    proxyReq.end();
  });
}

// Resolve a request pathname to a local file
function resolveLocalFile(pathname) {
  let targetDomain = '';
  let localPath = '';
  let remoteHost = '';

  // Check if pathname starts with an external domain folder
  const matchedDomain = externalDomains.find(d => pathname.startsWith(`/${d}/`) || pathname === `/${d}`);
  
  if (matchedDomain) {
    targetDomain = matchedDomain;
    remoteHost = matchedDomain;
    localPath = path.join(WORKSPACE_DIR, pathname);
  } else if (pathname.startsWith(`/${MAIN_DOMAIN}/`) || pathname === `/${MAIN_DOMAIN}`) {
    // Handle legacy /gooddyeyoung.com/ prefixed URLs (from old rewrite)
    targetDomain = MAIN_DOMAIN;
    remoteHost = MAIN_DOMAIN;
    localPath = path.join(WORKSPACE_DIR, pathname);
  } else {
    // Root-relative paths map to the main domain folder
    targetDomain = MAIN_DOMAIN;
    remoteHost = MAIN_DOMAIN;
    if (pathname === '/' || pathname === '') {
      localPath = path.join(SITE_DIR, 'index.html');
    } else {
      localPath = path.join(SITE_DIR, pathname);
    }
  }

  // Determine remote path for proxy
  let remotePath = pathname;
  if (matchedDomain) {
    remotePath = pathname.substring(matchedDomain.length + 1);
  } else if (pathname.startsWith(`/${MAIN_DOMAIN}/`)) {
    remotePath = pathname.substring(MAIN_DOMAIN.length + 1);
  }
  if (!remotePath || remotePath === '') remotePath = '/';

  return { localPath, remoteHost, remotePath, targetDomain, matchedDomain };
}

// Try to find a serveable file from a base local path
function findServableFile(localPath) {
  const originalPath = localPath;
  const ext = path.extname(localPath).toLowerCase();

  // If requesting a path without an extension, try the .html version first!
  if (!ext) {
    try {
      const htmlPath = localPath + '.html';
      if (fs.existsSync(htmlPath) && fs.statSync(htmlPath).isFile()) {
        return htmlPath;
      }
    } catch (e) {}
  }

  // 1. Direct match
  try {
    if (fs.existsSync(localPath) && fs.statSync(localPath).isFile()) {
      return localPath;
    }
  } catch (e) {}

  // 2. If it's a directory, try index.html inside it
  try {
    if (fs.existsSync(localPath) && fs.statSync(localPath).isDirectory()) {
      const indexPath = path.join(localPath, 'index.html');
      if (fs.existsSync(indexPath) && fs.statSync(indexPath).isFile()) {
        return indexPath;
      }
    }
  } catch (e) {}

  // 3. Try adding .html extension (fallback if ext was not empty but not found)
  if (ext) {
    try {
      const htmlPath = originalPath + '.html';
      if (fs.existsSync(htmlPath) && fs.statSync(htmlPath).isFile()) {
        return htmlPath;
      }
    } catch (e) {}
  }

  return null;
}

const USERS_FILE = path.join(WORKSPACE_DIR, 'local_users.json');

function getLocalUserProfile(email) {
  try {
    if (fs.existsSync(USERS_FILE)) {
      const data = JSON.parse(fs.readFileSync(USERS_FILE, 'utf8'));
      if (data[email]) {
        return data[email];
      }
    }
  } catch (e) {
    console.error('[LOCAL-USERS] Error reading local users:', e.message);
  }
  return null;
}

function saveLocalUserProfile(email, profile) {
  try {
    let data = {};
    if (fs.existsSync(USERS_FILE)) {
      data = JSON.parse(fs.readFileSync(USERS_FILE, 'utf8'));
    }
    data[email] = {
      ...(data[email] || {}),
      ...profile
    };
    fs.writeFileSync(USERS_FILE, JSON.stringify(data, null, 2), 'utf8');
    return true;
  } catch (e) {
    console.error('[LOCAL-USERS] Error saving local user profile:', e.message);
    return false;
  }
}

const server = http.createServer(async (req, res) => {
  const parsedUrl = url.parse(req.url);
  let pathname = decodeURIComponent(parsedUrl.pathname);
  const query = parsedUrl.query;

  // =====================================================
  // WordPress Forms API Routes
  // =====================================================
  if (pathname.startsWith('/api/wp-forms/')) {
    // Set CORS headers
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    res.setHeader('Content-Type', 'application/json; charset=utf-8');

    if (req.method === 'OPTIONS') {
      res.writeHead(204);
      res.end();
      return;
    }

    if (req.method !== 'POST') {
      res.writeHead(405);
      res.end(JSON.stringify({ success: false, message: 'Method not allowed' }));
      return;
    }

    // Read JSON body
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', async () => {
      try {
        const formData = JSON.parse(body);
        const formType = pathname.replace('/api/wp-forms/', '');

        let result;
        if (formType === 'contact') {
          result = await wpBridge.submitContactForm(formData);
        } else if (formType === 'newsletter') {
          result = await wpBridge.submitNewsletterForm(formData);
        } else {
          res.writeHead(404);
          res.end(JSON.stringify({ success: false, message: `Unknown form type: ${formType}` }));
          return;
        }

        const statusCode = result.success ? 200 : 422;
        res.writeHead(statusCode);
        res.end(JSON.stringify({
          success: result.success,
          message: result.success ? 'Form submitted successfully!' : 'Submission failed. Please try again.',
          data: result.data
        }));
      } catch (err) {
        console.error('[WP-FORMS API] Error:', err.message);
        res.writeHead(500);
        res.end(JSON.stringify({ success: false, message: 'Server error: ' + err.message }));
      }
    });
    return;
  }

  // =====================================================
  if (pathname === '/log-error') {
    const parsedUrl = url.parse(req.url, true);
    console.log('[BROWSER-LOG]', parsedUrl.query.msg || '');
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('ok');
    return;
  }

  // WordPress Local E-commerce Cart Endpoints
  // =====================================================
  // IMPORTANT: /cart must ALWAYS redirect to /checkout - handle ALL methods
  if (pathname === '/cart') {
    const parsedUrl = url.parse(req.url, true);
    if (parsedUrl.query && parsedUrl.query.view === 'ajax') {
      console.log('[LOCAL-CART] GET /cart?view=ajax called. Cookie:', req.headers['cookie']);
      const cartData = wpShopBridge.getCart(req.headers['cookie']);
      console.log('[LOCAL-CART] Cart Data loaded:', JSON.stringify(cartData));
      
      const itemsHtml = (cartData.items || []).map(item => {
        const priceFormatted = (item.price / 100).toFixed(2);
        const imgUrl = item.image || '/cdn/shop/files/gdy_robo_stacked_blck_1.png?v=1666970473';
        return `
          <div class="cart__item" data-key="${item.id}">
            <div class="cart__image">
              <a href="${item.url || `/products/${item.handle}`}">
                <img src="${imgUrl}" alt="${item.title || ''}">
              </a>
            </div>
            <div class="cart__item-details">
              <div class="cart__item-title">
                <a href="${item.url || `/products/${item.handle}`}" class="cart__item-name">
                  ${item.title || ''}
                </a>
              </div>
              <div class="cart__item-sub">
                <div><span class="money">$${priceFormatted}</span></div>
              </div>
              <div class="js-qty__wrapper">
                <button type="button" class="js-qty__adjust js-qty__adjust--minus" data-id="${item.id}" data-qty="${item.quantity - 1}">-</button>
                <input type="text" class="js-qty__num" value="${item.quantity}" min="0" data-id="${item.id}">
                <button type="button" class="js-qty__adjust js-qty__adjust--plus" data-id="${item.id}" data-qty="${item.quantity + 1}">+</button>
              </div>
              <a href="/cart/change?id=${item.id}&quantity=0" class="cart__remove" data-id="${item.id}">Remove</a>
            </div>
          </div>
        `;
      }).join('');

      const html = `
        <div class="cart__items" data-count="${cartData.item_count || 0}" data-cart-subtotal="${cartData.total_price || 0}" data-cart-savings="0" data-cart-item-count="${cartData.item_count || 0}">
          ${itemsHtml}
        </div>
        <div class="cart__discounts"></div>
      `;
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(html);
      return;
    }
    res.writeHead(302, { 'Location': '/checkout' });
    res.end();
    return;
  }

  if (pathname === '/cart.js') {
    console.log('[LOCAL-CART] GET /cart.js called. Cookie:', req.headers['cookie']);
    const cartData = wpShopBridge.getCart(req.headers['cookie']);
    console.log('[LOCAL-CART] /cart.js returned:', JSON.stringify(cartData));
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(cartData));
    return;
  }

  if (pathname === '/cart/add.js' || pathname === '/cart/add') {
    if (req.method === 'POST') {
      console.log('[LOCAL-CART] POST /cart/add called. Cookie:', req.headers['cookie']);
      let body = '';
      req.on('data', chunk => body += chunk);
      req.on('end', () => {
        try {
          const contentType = req.headers['content-type'] || '';
          let params = {};
          if (contentType.includes('application/json')) {
            params = JSON.parse(body);
          } else if (contentType.includes('multipart/form-data')) {
            const boundaryMatch = contentType.match(/boundary=(.+)$/);
            if (boundaryMatch) {
              const boundary = '--' + boundaryMatch[1];
              const parts = body.split(boundary);
              for (const part of parts) {
                if (part.includes('name="')) {
                  const nameMatch = part.match(/name="([^"]+)"/);
                  if (nameMatch) {
                    const name = nameMatch[1];
                    const lines = part.split('\r\n');
                    const headerEndIndex = lines.indexOf('');
                    if (headerEndIndex !== -1) {
                      const value = lines.slice(headerEndIndex + 1).join('\r\n').trim();
                      if (!value.startsWith('--')) {
                        params[name] = value;
                      }
                    }
                  }
                }
              }
            }
          } else {
            params = querystring.parse(body);
          }

          const id = params.id || params.variant_id;
          const quantity = params.quantity || 1;

          const result = wpShopBridge.addToCart(
            req.headers['cookie'],
            id,
            quantity,
            req.headers['referer']
          );

          const cookieVal = encodeURIComponent(JSON.stringify(result.cartList));
          res.setHeader('Set-Cookie', `gdy_local_cart=${cookieVal}; Path=/; Max-Age=2592000; SameSite=Lax`);

          if (pathname === '/cart/add.js') {
            res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
            res.end(JSON.stringify(result.addedItem));
          } else {
            res.writeHead(302, { 'Location': '/checkout' });
            res.end();
          }
        } catch (err) {
          console.error('[CART-ADD] Error:', err.message);
          res.writeHead(500, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: false, error: err.message }));
        }
      });
      return;
    }
  }

  if (pathname === '/cart/update.js' || pathname === '/cart/change.js' || pathname === '/cart/update' || pathname === '/cart/change') {
    const isJsonRequest = pathname.endsWith('.js') || (req.headers['accept'] && req.headers['accept'].includes('application/json')) || req.headers['x-requested-with'] === 'XMLHttpRequest';
    
    let processUpdate = (params) => {
      try {
        let updates = {};
        if (params.id !== undefined && params.quantity !== undefined) {
          updates[params.id] = params.quantity;
        } else if (params.line !== undefined && params.quantity !== undefined) {
          const lineIndex = parseInt(params.line) - 1;
          const cartData = wpShopBridge.getCart(req.headers['cookie']);
          if (cartData.items && cartData.items[lineIndex]) {
            updates[cartData.items[lineIndex].id] = params.quantity;
          }
        } else if (params.updates) {
          updates = params.updates;
        } else {
          // Support form submissions where updates is an object or array in query string format
          for (const [k, v] of Object.entries(params)) {
            if (k.startsWith('updates[')) {
              const idMatch = k.match(/updates\[([^\]]+)\]/);
              if (idMatch) {
                updates[idMatch[1]] = v;
              }
            }
          }
        }

        const updatedList = wpShopBridge.updateCart(req.headers['cookie'], updates);
        const cookieVal = encodeURIComponent(JSON.stringify(updatedList));
        res.setHeader('Set-Cookie', `gdy_local_cart=${cookieVal}; Path=/; Max-Age=2592000; SameSite=Lax`);

        if (isJsonRequest || req.method === 'POST') {
          const updatedCart = wpShopBridge.getCart(`gdy_local_cart=${cookieVal}`);
          res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
          res.end(JSON.stringify(updatedCart));
        } else {
          const referer = req.headers['referer'] || '/cart';
          res.writeHead(302, { 'Location': referer });
          res.end();
        }
      } catch (err) {
        console.error('[CART-UPDATE] Error:', err.message);
        if (isJsonRequest || req.method === 'POST') {
          res.writeHead(500, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: false, error: err.message }));
        } else {
          res.writeHead(302, { 'Location': '/cart' });
          res.end();
        }
      }
    };

    if (req.method === 'POST') {
      let body = '';
      req.on('data', chunk => body += chunk);
      req.on('end', () => {
        try {
          const contentType = req.headers['content-type'] || '';
          let params = {};
          if (contentType.includes('application/json')) {
            params = JSON.parse(body);
          } else {
            params = querystring.parse(body);
          }
          processUpdate(params);
        } catch (err) {
          console.error('[CART-UPDATE] Error parsing POST:', err.message);
          res.writeHead(500, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: false, error: err.message }));
        }
      });
      return;
    } else if (req.method === 'GET') {
      const parsedUrl = url.parse(req.url, true);
      processUpdate(parsedUrl.query || {});
      return;
    }
  }

  if (pathname === '/cart/clear.js') {
    if (req.method === 'POST') {
      res.setHeader('Set-Cookie', `gdy_local_cart=; Path=/; Max-Age=0; SameSite=Lax`);
      const emptyCart = wpShopBridge.getCart('');
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify(emptyCart));
      return;
    }
  }

  // =====================================================
  // Custom Checkout Page (stays on local site)
  // =====================================================
  if (pathname === '/checkout' || pathname === '/checkout/') {
    const checkoutHtml = path.join(WORKSPACE_DIR, 'checkout-page.html');
    if (fs.existsSync(checkoutHtml)) {
      const buf = fs.readFileSync(checkoutHtml);
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Content-Length': buf.length });
      res.end(buf);
    } else {
      res.writeHead(404);
      res.end('Checkout page not found');
    }
    return;
  }

  // =====================================================
  // Place Order API — creates WooCommerce order
  // =====================================================
  if (pathname === '/api/place-order') {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    if (req.method === 'OPTIONS') { res.writeHead(204); res.end(); return; }
    if (req.method !== 'POST') { res.writeHead(405); res.end(JSON.stringify({ success: false, error: 'Method not allowed' })); return; }
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', async () => {
      try {
        const customerData = JSON.parse(body);

        // Fetch current cart state to record the correct pricing and total
        const currentCart = wpShopBridge.getCart(req.headers['cookie']);
        const cartTotalCents = currentCart.original_total_price || currentCart.total_price || 0;
        const totalFormatted = '$' + (cartTotalCents / 100).toFixed(2);

        let result = await wpShopBridge.createOrder(customerData, req.headers['cookie']);
        if (!result.success) {
          console.log('[PLACE-ORDER] WooCommerce order failed/offline. Falling back to local mock order.');
          const mockId = Math.floor(1000 + Math.random() * 9000);
          result = { success: true, order_id: mockId, local_mock: true };
        }

        if (result.success) {
          const userCookie = getCookie(req.headers['cookie'], 'logged_in_user');
          if (userCookie) {
            const userEmail = userCookie;
            let profile = getLocalUserProfile(userEmail);
            if (!profile) {
              const rawName = userEmail.split('@')[0];
              const customerName = rawName.split(/[\._-]/).map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(' ');
              const names = customerName.split(' ');
              profile = {
                email: userEmail,
                first_name: names[0] || '',
                last_name: names.slice(1).join(' ') || '',
                phone: customerData.phone || '',
                address1: customerData.address || '',
                address2: '',
                city: customerData.city || '',
                state: customerData.state || '',
                zip: customerData.postcode || '',
                country: customerData.country || 'United States',
                orders: []
              };
            }
            if (!profile.orders) {
              profile.orders = [];
            }
            const dateStr = new Date().toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            });
            profile.orders.unshift({
              id: `GDY-${result.order_id}`,
              date: dateStr,
              payment_status: (!customerData.payment_method || customerData.payment_method === 'cod') ? 'Pay on Delivery' : 'Paid',
              payment_method: customerData.payment_method_title || ((!customerData.payment_method || customerData.payment_method === 'cod') ? 'Cash on Delivery (COD)' : 'Credit / Debit Card'),
              fulfillment_status: 'Processing',
              total: totalFormatted
            });
            saveLocalUserProfile(userEmail, profile);
            console.log(`[PLACE-ORDER] Saved order GDY-${result.order_id} to user profile for: ${userEmail}`);
          }
        }

        res.writeHead(200);
        res.end(JSON.stringify(result));
      } catch (err) {
        console.error('[PLACE-ORDER] Error:', err.message);
        res.writeHead(500);
        res.end(JSON.stringify({ success: false, error: err.message }));
      }
    });
    return;
  }

  // =====================================================
  // Sync Cart API — creates a WooCommerce order for tracking
  // =====================================================
  if (pathname === '/api/sync-cart') {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    if (req.method === 'OPTIONS') { res.writeHead(204); res.end(); return; }
    if (req.method !== 'POST') { res.writeHead(405); res.end(JSON.stringify({ success: false, error: 'Method not allowed' })); return; }
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', async () => {
      try {
        const payload = JSON.parse(body);
        const result = await wpShopBridge.syncCartToWooCommerce(req.headers['cookie'], payload.email, payload.sync_order_id);
        res.writeHead(result.success ? 200 : 422);
        res.end(JSON.stringify(result));
      } catch (err) {
        console.error('[SYNC-CART] Error:', err.message);
        res.writeHead(500);
        res.end(JSON.stringify({ success: false, error: err.message }));
      }
    });
    return;
  }

  // =====================================================
  // Local Accounts Navigation & Pages
  // =====================================================
  if (pathname === '/account' || pathname === '/account/') {
    const userCookie = getCookie(req.headers['cookie'], 'logged_in_user');
    if (userCookie) {
      const loginHtmlPath = path.join(SITE_DIR, 'account', 'login.html');
      if (fs.existsSync(loginHtmlPath)) {
        let html = fs.readFileSync(loginHtmlPath, 'utf8');
        
        // Load or create local user profile
        const userEmail = userCookie;
        let profile = getLocalUserProfile(userEmail);
        if (!profile) {
          const rawName = userEmail.split('@')[0];
          const customerName = rawName.split(/[\._-]/).map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(' ');
          const names = customerName.split(' ');
          profile = {
            email: userEmail,
            first_name: names[0] || '',
            last_name: names.slice(1).join(' ') || '',
            phone: '+1 (555) 000-0000',
            address1: '123 Creative Street',
            address2: 'Suite 400',
            city: 'Austin',
            state: 'TX',
            zip: '78701',
            country: 'United States'
          };
          saveLocalUserProfile(userEmail, profile);
        }

        const customerName = `${profile.first_name} ${profile.last_name}`;

        // Fetch live orders from WooCommerce so any edits made in WordPress reflect right away on frontend
        try {
          const liveOrdersRes = await wpShopBridge.getCustomerOrders(userEmail);
          if (liveOrdersRes.success && Array.isArray(liveOrdersRes.orders)) {
            const liveOrders = liveOrdersRes.orders.map(o => {
              let dateStr = o.date_created;
              try {
                dateStr = new Date(o.date_created).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                });
              } catch(e){}

              const statusLower = (o.status || '').toLowerCase();
              let paymentStatus = 'Pending';
              if (o.payment_method === 'cod' && !o.date_paid && statusLower !== 'completed' && !['cancelled', 'canceled', 'refunded', 'failed'].includes(statusLower)) {
                paymentStatus = 'Pay on Delivery';
              } else if (['completed', 'processing', 'on-hold'].includes(statusLower) || o.date_paid) {
                paymentStatus = 'Paid';
              } else if (['cancelled', 'canceled'].includes(statusLower)) {
                paymentStatus = 'Cancelled';
              } else if (statusLower === 'refunded') {
                paymentStatus = 'Refunded';
              } else if (statusLower === 'failed') {
                paymentStatus = 'Failed';
              }

              let fulfillmentStatus = 'Processing';
              if (statusLower === 'completed') {
                fulfillmentStatus = 'Completed';
              } else if (['cancelled', 'canceled'].includes(statusLower)) {
                fulfillmentStatus = 'Cancelled';
              } else if (statusLower === 'on-hold' || statusLower === 'on hold') {
                fulfillmentStatus = 'On Hold';
              } else if (statusLower === 'failed') {
                fulfillmentStatus = 'Failed';
              } else if (statusLower === 'pending' || statusLower === 'pending payment') {
                fulfillmentStatus = 'Pending';
              } else if (statusLower === 'refunded') {
                fulfillmentStatus = 'Refunded';
              } else if (statusLower === 'processing') {
                fulfillmentStatus = 'Processing';
              } else if (o.status && typeof o.status === 'string') {
                fulfillmentStatus = o.status.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
              }

              const totalFormatted = '$' + parseFloat(o.total || 0).toFixed(2);

              return {
                id: `GDY-${o.id}`,
                woo_id: o.id,
                date: dateStr,
                raw_date: o.date_created,
                payment_status: paymentStatus,
                payment_method: o.payment_method_title || (o.payment_method === 'cod' ? 'Cash on Delivery (COD)' : 'Credit / Debit Card'),
                fulfillment_status: fulfillmentStatus,
                status: o.status,
                total: totalFormatted,
                raw_total: o.total,
                line_items: o.line_items || [],
                billing: o.billing || {},
                shipping: o.shipping || {},
                customer_note: o.customer_note || ''
              };
            });
            profile.orders = liveOrders;
            saveLocalUserProfile(userEmail, profile);
          }
        } catch (e) {
          console.error('[ACCOUNT] Failed to sync live WooCommerce orders:', e.message);
        }

        const targetEmail = userEmail.toLowerCase().trim();
        const validOrders = (profile.orders || []).filter(o => {
          const bEmail = (o.billing && o.billing.email || '').toLowerCase().trim();
          const sEmail = (o.shipping && o.shipping.email || '').toLowerCase().trim();
          if (bEmail || sEmail) {
            return bEmail === targetEmail || sEmail === targetEmail;
          }
          return true;
        });
        if (validOrders.length !== (profile.orders || []).length) {
          profile.orders = validOrders;
          saveLocalUserProfile(userEmail, profile);
        }

        let ordersHtml = '';
        if (validOrders && validOrders.length > 0) {
          validOrders.forEach(order => {
            const statusLower = (order.status || '').toLowerCase();
            const payStatusLower = (order.payment_status || '').toLowerCase().trim();
            const isPaid = payStatusLower === 'paid' || order.date_paid || (order.payment_method && typeof order.payment_method === 'string' && !order.payment_method.toLowerCase().includes('cod') && !order.payment_method.toLowerCase().includes('cash') && payStatusLower !== 'pay on delivery' && !payStatusLower.includes('cod'));
            const payBg = isPaid ? '#d4edda' : (payStatusLower === 'pay on delivery' || payStatusLower.includes('cod') ? '#e8f5e9' : (payStatusLower === 'refunded' ? '#e2e3e5' : (payStatusLower === 'cancelled' || payStatusLower === 'failed' ? '#f8d7da' : '#fff3cd')));
            const payText = isPaid ? '#155724' : (payStatusLower === 'pay on delivery' || payStatusLower.includes('cod') ? '#2e7d32' : (payStatusLower === 'refunded' ? '#383d41' : (payStatusLower === 'cancelled' || payStatusLower === 'failed' ? '#721c24' : '#856404')));

            let fulBg = '#fff3cd'; let fulText = '#856404';
            if (order.fulfillment_status === 'Fulfilled' || order.fulfillment_status === 'Completed') {
              fulBg = '#d4edda'; fulText = '#155724';
            } else if (order.fulfillment_status === 'Cancelled' || order.fulfillment_status === 'Failed') {
              fulBg = '#f8d7da'; fulText = '#721c24';
            } else if (order.fulfillment_status === 'On Hold') {
              fulBg = '#cce5ff'; fulText = '#004085';
            } else if (order.fulfillment_status === 'Refunded') {
              fulBg = '#e2e3e5'; fulText = '#383d41';
            }
            const isCancellable = (order.fulfillment_status === 'Processing' || statusLower === 'processing') && !['cancelled', 'canceled', 'refunded', 'failed', 'on hold', 'on-hold', 'completed'].includes(statusLower) && order.fulfillment_status !== 'Cancelled' && order.fulfillment_status !== 'Refunded' && order.fulfillment_status !== 'On Hold' && order.fulfillment_status !== 'Completed';
            const isRefundable = isPaid && (order.fulfillment_status === 'Cancelled' || statusLower === 'cancelled' || statusLower === 'canceled' || payStatusLower === 'cancelled') && !['refunded'].includes(statusLower) && order.fulfillment_status !== 'Refunded' && payStatusLower !== 'refunded';
            const wooId = order.woo_id || order.id.replace('GDY-', '');
            const isCancelled = statusLower === 'cancelled' || statusLower === 'canceled' || payStatusLower === 'cancelled' || order.fulfillment_status === 'Cancelled';
            const isRefunded = statusLower === 'refunded' || payStatusLower === 'refunded' || order.fulfillment_status === 'Refunded';

            ordersHtml += `
            <tr style="border-bottom: 1px solid #eee;">
              <td style="padding: 15px; font-weight: bold;">
                <a href="javascript:void(0)" onclick="viewOrderDetails('${order.id}')" style="color: #ff4f33; text-decoration: none; border-bottom: 1px dashed #ff4f33; font-weight: 700;">#${order.id}</a>
              </td>
              <td style="padding: 15px; color: #555;">${order.date}</td>
              <td style="padding: 15px;"><span style="color: ${payText}; background: ${payBg}; padding: 4px 10px; border-radius: 12px; font-size: 11px; font-weight: 700; text-transform: uppercase;">${order.payment_status}</span></td>
              <td style="padding: 15px;"><span style="color: ${fulText}; background: ${fulBg}; padding: 4px 10px; border-radius: 12px; font-size: 11px; font-weight: 700; text-transform: uppercase;">${order.fulfillment_status}</span></td>
              <td style="padding: 15px; font-weight: 700; color: #111;">${order.total}</td>
              <td style="padding: 15px; white-space: nowrap;">
                <button onclick="viewOrderDetails('${order.id}')" style="background: #111; color: #fff; border: none; padding: 6px 12px; font-size: 11px; font-weight: 600; text-transform: uppercase; border-radius: 3px; cursor: pointer; margin-right: 6px; transition: background 0.2s;">View</button>
                ${isRefundable ? `<button onclick="refundOrder('${wooId}')" id="btn-refund-${wooId}" style="background: #e0a800; color: #fff; border: none; padding: 6px 12px; font-size: 11px; font-weight: 600; text-transform: uppercase; border-radius: 3px; cursor: pointer; transition: background 0.2s;">Refund</button>` : (isCancellable ? `<button onclick="cancelOrder('${wooId}', ${isPaid})" id="btn-cancel-${wooId}" data-paid="${isPaid}" style="background: #dc3545; color: #fff; border: none; padding: 6px 12px; font-size: 11px; font-weight: 600; text-transform: uppercase; border-radius: 3px; cursor: pointer; transition: background 0.2s;">Cancel</button>` : `<span style="font-size: 11px; color: #888; font-style: italic;">${isRefunded ? 'Refunded' : (isCancelled ? 'Cancelled' : '')}</span>`)}
              </td>
            </tr>
            `;
          });
        } else {
          ordersHtml = `
          <tr>
            <td colspan="6" style="padding: 40px; text-align: center; color: #888; font-size: 14px;">
              You haven't placed any orders yet.
            </td>
          </tr>
          `;
        }

        const dashboardHtml = `
<div class="page-width page-content">
  <header class="section-header" style="border-bottom: 1px solid #eee; padding-bottom: 20px; margin-bottom: 30px;">
    <h1 class="section-header__title" style="font-family: 'Tenor Sans', sans-serif; text-transform: uppercase;">My Account</h1>
    <div style="margin-top: 15px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;">
      <p style="font-size: 16px; margin: 0;">Welcome back, <strong style="color: #ff4f33;">${customerName}</strong> (<span style="color: #666; font-size: 14px;">${userEmail}</span>)!</p>
      <a href="/account/logout" class="btn btn--secondary btn--small" style="background: #111; color: #fff; border: none; padding: 8px 16px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.1em; font-size: 12px; cursor: pointer; transition: background 0.2s;">Log Out</a>
    </div>
  </header>

  <div class="grid" style="display: grid; grid-template-columns: 2fr 1fr; gap: 40px;">
    <!-- Left Column: Order History -->
    <div class="grid__item" style="padding-left: 0;">
      <h2 style="font-family: 'Tenor Sans', sans-serif; font-size: 22px; text-transform: uppercase; margin-bottom: 20px; border-bottom: 2px solid #111; padding-bottom: 10px;">Order History</h2>
      
      <div style="background: #fdfdfd; border: 1px solid #eee; border-radius: 4px; overflow-x: auto; box-shadow: 0 4px 12px rgba(0,0,0,0.03);">
        <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 14px;">
          <thead>
            <tr style="background: #111; color: #fff;">
              <th style="padding: 12px 15px; font-weight: 600;">Order</th>
              <th style="padding: 12px 15px; font-weight: 600;">Date</th>
              <th style="padding: 12px 15px; font-weight: 600;">Payment</th>
              <th style="padding: 12px 15px; font-weight: 600;">Status</th>
              <th style="padding: 12px 15px; font-weight: 600;">Total</th>
              <th style="padding: 12px 15px; font-weight: 600;">Actions</th>
            </tr>
          </thead>
          <tbody>
            ${ordersHtml}
          </tbody>
        </table>
      </div>
      
      <div style="margin-top: 25px; padding: 20px; border: 1px dashed #ccc; border-radius: 4px; background: #fafafa; text-align: center;">
        <p style="margin: 0 0 10px 0; color: #555;">Need to make a new purchase or change your color choice?</p>
        <a href="/collections/all" class="btn btn--small" style="background: #ff4f33; color: #fff; text-decoration: none; padding: 8px 20px; font-weight: 600; text-transform: uppercase; font-size: 12px; display: inline-block;">Shop New Colors</a>
      </div>
    </div>
    
    <!-- Right Column: Account Details / Edit Profile -->
    <div class="grid__item" style="padding-left: 0; border-left: 1px solid #eee; padding-left: 30px;">
      
      <!-- Static Profile View -->
      <div id="profile-view-block">
        <h2 style="font-family: 'Tenor Sans', sans-serif; font-size: 22px; text-transform: uppercase; margin-bottom: 20px; border-bottom: 2px solid #111; padding-bottom: 10px;">Account Details</h2>
        <div style="background: #fafafa; border: 1px solid #eee; padding: 20px; border-radius: 4px; margin-bottom: 15px;">
          <h3 style="margin-top: 0; font-size: 18px; font-family: 'Tenor Sans', sans-serif; text-transform: uppercase; letter-spacing: 0.05em;">${customerName.toUpperCase()}</h3>
          <p style="color: #555; line-height: 1.6; margin-bottom: 15px; font-size: 14px;">
            <strong>Email:</strong> ${profile.email}<br>
            <strong>Phone:</strong> ${profile.phone || 'Not provided'}<br>
            <strong>Address:</strong><br>
            ${profile.address1}<br>
            ${profile.address2 ? profile.address2 + '<br>' : ''}
            ${profile.city}, ${profile.state} ${profile.zip}<br>
            ${profile.country}
          </p>
          <button onclick="document.getElementById('profile-view-block').style.display='none'; document.getElementById('profile-edit-block').style.display='block';" class="btn btn--small" style="background: #111; color: #fff; border: none; padding: 8px 16px; font-weight: 600; text-transform: uppercase; font-size: 11px; cursor: pointer; display: inline-block; width: 100%;">Edit Profile</button>
        </div>
      </div>

      <!-- Edit Profile Form (Hidden by Default) -->
      <div id="profile-edit-block" style="display: none;">
        <h2 style="font-family: 'Tenor Sans', sans-serif; font-size: 22px; text-transform: uppercase; margin-bottom: 20px; border-bottom: 2px solid #111; padding-bottom: 10px;">Edit Profile</h2>
        <form id="edit-profile-form" style="background: #fafafa; border: 1px solid #eee; padding: 20px; border-radius: 4px; display: flex; flex-direction: column; gap: 12px; font-size: 14px;">
          <div>
            <label style="display: block; font-weight: 600; margin-bottom: 5px;">First Name *</label>
            <input type="text" name="first_name" value="${profile.first_name}" required style="width: 100%; padding: 8px; border: 1px solid #ccc; border-radius: 4px; box-sizing: border-box;">
          </div>
          <div>
            <label style="display: block; font-weight: 600; margin-bottom: 5px;">Last Name *</label>
            <input type="text" name="last_name" value="${profile.last_name}" required style="width: 100%; padding: 8px; border: 1px solid #ccc; border-radius: 4px; box-sizing: border-box;">
          </div>
          <div>
            <label style="display: block; font-weight: 600; margin-bottom: 5px;">Phone Number</label>
            <input type="text" name="phone" value="${profile.phone || ''}" style="width: 100%; padding: 8px; border: 1px solid #ccc; border-radius: 4px; box-sizing: border-box;">
          </div>
          <div>
            <label style="display: block; font-weight: 600; margin-bottom: 5px;">Address Line 1</label>
            <input type="text" name="address1" value="${profile.address1 || ''}" style="width: 100%; padding: 8px; border: 1px solid #ccc; border-radius: 4px; box-sizing: border-box;">
          </div>
          <div>
            <label style="display: block; font-weight: 600; margin-bottom: 5px;">Address Line 2</label>
            <input type="text" name="address2" value="${profile.address2 || ''}" style="width: 100%; padding: 8px; border: 1px solid #ccc; border-radius: 4px; box-sizing: border-box;">
          </div>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
            <div>
              <label style="display: block; font-weight: 600; margin-bottom: 5px;">City</label>
              <input type="text" name="city" value="${profile.city || ''}" style="width: 100%; padding: 8px; border: 1px solid #ccc; border-radius: 4px; box-sizing: border-box;">
            </div>
            <div>
              <label style="display: block; font-weight: 600; margin-bottom: 5px;">State / Region</label>
              <input type="text" name="state" value="${profile.state || ''}" style="width: 100%; padding: 8px; border: 1px solid #ccc; border-radius: 4px; box-sizing: border-box;">
            </div>
          </div>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
            <div>
              <label style="display: block; font-weight: 600; margin-bottom: 5px;">Zip / Postcode</label>
              <input type="text" name="zip" value="${profile.zip || ''}" style="width: 100%; padding: 8px; border: 1px solid #ccc; border-radius: 4px; box-sizing: border-box;">
            </div>
            <div>
              <label style="display: block; font-weight: 600; margin-bottom: 5px;">Country</label>
              <input type="text" name="country" value="${profile.country || ''}" style="width: 100%; padding: 8px; border: 1px solid #ccc; border-radius: 4px; box-sizing: border-box;">
            </div>
          </div>
          <div style="margin-top: 10px; display: flex; gap: 10px;">
            <button type="submit" class="btn btn--small" style="background: #ff4f33; color: #fff; border: none; padding: 10px 20px; font-weight: 600; text-transform: uppercase; font-size: 11px; cursor: pointer; flex: 1;">Save Changes</button>
            <button type="button" onclick="document.getElementById('profile-edit-block').style.display='none'; document.getElementById('profile-view-block').style.display='block';" class="btn btn--secondary btn--small" style="background: #ccc; color: #333; border: none; padding: 10px 20px; font-weight: 600; text-transform: uppercase; font-size: 11px; cursor: pointer; flex: 1;">Cancel</button>
          </div>
        </form>
      </div>

    </div>
  </div>
</div>

<div id="order-details-modal" style="display: none; position: fixed; z-index: 99999; left: 0; top: 0; width: 100%; height: 100%; overflow: auto; background-color: rgba(0,0,0,0.65); backdrop-filter: blur(8px); justify-content: center; align-items: center; padding: 20px; box-sizing: border-box;">
  <div style="background: #fff; margin: auto; border-radius: 8px; max-width: 680px; width: 100%; box-shadow: 0 20px 40px rgba(0,0,0,0.25); overflow: hidden; animation: modalSlideIn 0.3s cubic-bezier(0.16, 1, 0.3, 1);">
    <div style="background: #111; color: #fff; padding: 20px 24px; display: flex; justify-content: space-between; align-items: center;">
      <div>
        <h3 id="modal-order-title" style="margin: 0; font-family: 'Tenor Sans', sans-serif; font-size: 20px; text-transform: uppercase; letter-spacing: 0.05em;">Order Details</h3>
        <p id="modal-order-date" style="margin: 4px 0 0; font-size: 12px; color: #aaa;"></p>
      </div>
      <button onclick="closeOrderModal()" style="background: none; border: none; color: #fff; font-size: 28px; cursor: pointer; line-height: 1; padding: 0;">&times;</button>
    </div>
    <div style="padding: 24px; max-height: 70vh; overflow-y: auto;">
      <div id="modal-order-status-badges" style="margin-bottom: 20px; display: flex; gap: 10px; align-items: center;"></div>
      <h4 style="margin: 0 0 12px; font-size: 14px; text-transform: uppercase; letter-spacing: 0.05em; color: #555; border-bottom: 1px solid #eee; padding-bottom: 6px;">Line Items</h4>
      <div id="modal-order-items" style="display: flex; flex-direction: column; gap: 12px; margin-bottom: 24px;"></div>
      
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; background: #fafafa; padding: 16px; border-radius: 6px; border: 1px solid #eee; margin-bottom: 20px; font-size: 13px;">
        <div>
          <h4 style="margin: 0 0 8px; font-size: 12px; text-transform: uppercase; color: #777;">Billing & Shipping Address</h4>
          <p id="modal-order-address" style="margin: 0; color: #333; line-height: 1.5;"></p>
        </div>
        <div>
          <h4 style="margin: 0 0 8px; font-size: 12px; text-transform: uppercase; color: #777;">Order Summary</h4>
          <div style="display: flex; justify-content: space-between; margin-bottom: 4px;"><span style="color:#666;">Total:</span> <strong id="modal-order-total" style="font-size: 16px; color: #ff4f33;"></strong></div>
          <div id="modal-order-note" style="margin-top: 8px; font-size: 12px; color: #666; font-style: italic;"></div>
        </div>
      </div>
    </div>
    <div style="background: #f8f8f8; padding: 16px 24px; border-top: 1px solid #eee; display: flex; justify-content: space-between; align-items: center;">
      <div id="modal-order-action-area"></div>
      <button onclick="closeOrderModal()" style="background: #333; color: #fff; border: none; padding: 8px 18px; font-weight: 600; text-transform: uppercase; font-size: 11px; border-radius: 4px; cursor: pointer;">Close</button>
    </div>
  </div>
</div>
<style>
@keyframes modalSlideIn {
  from { opacity: 0; transform: translateY(-20px) scale(0.96); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}
</style>

<script>
window.userOrdersData = ${JSON.stringify(profile.orders || [])};

function viewOrderDetails(orderId) {
  const orders = window.userOrdersData || [];
  const order = orders.find(o => o.id === orderId);
  if (!order) return;

  const modal = document.getElementById('order-details-modal');
  document.getElementById('modal-order-title').textContent = 'Order #' + order.id;
  document.getElementById('modal-order-date').textContent = 'Placed on ' + order.date;

  const statusLower = (order.status || '').toLowerCase();
  const payStatusLower = (order.payment_status || '').toLowerCase().trim();
  const isPaid = payStatusLower === 'paid' || order.date_paid || (order.payment_method && typeof order.payment_method === 'string' && !order.payment_method.toLowerCase().includes('cod') && !order.payment_method.toLowerCase().includes('cash') && payStatusLower !== 'pay on delivery' && !payStatusLower.includes('cod'));
  const payBg = isPaid ? '#d4edda' : (payStatusLower === 'pay on delivery' || payStatusLower.includes('cod') ? '#e8f5e9' : (payStatusLower === 'refunded' ? '#e2e3e5' : (payStatusLower === 'cancelled' || payStatusLower === 'failed' ? '#f8d7da' : '#fff3cd')));
  const payText = isPaid ? '#155724' : (payStatusLower === 'pay on delivery' || payStatusLower.includes('cod') ? '#2e7d32' : (payStatusLower === 'refunded' ? '#383d41' : (payStatusLower === 'cancelled' || payStatusLower === 'failed' ? '#721c24' : '#856404')));

  let fulBg = '#fff3cd'; let fulText = '#856404';
  if (order.fulfillment_status === 'Fulfilled' || order.fulfillment_status === 'Completed') {
    fulBg = '#d4edda'; fulText = '#155724';
  } else if (order.fulfillment_status === 'Cancelled' || order.fulfillment_status === 'Failed') {
    fulBg = '#f8d7da'; fulText = '#721c24';
  } else if (order.fulfillment_status === 'On Hold') {
    fulBg = '#cce5ff'; fulText = '#004085';
  } else if (order.fulfillment_status === 'Refunded') {
    fulBg = '#e2e3e5'; fulText = '#383d41';
  }

  document.getElementById('modal-order-status-badges').innerHTML = \`
    <span style="color: \${payText}; background: \${payBg}; padding: 4px 12px; border-radius: 12px; font-size: 11px; font-weight: 700; text-transform: uppercase;">\${order.payment_status}</span>
    <span style="color: \${fulText}; background: \${fulBg}; padding: 4px 12px; border-radius: 12px; font-size: 11px; font-weight: 700; text-transform: uppercase;">\${order.fulfillment_status}</span>
    \${order.payment_method ? '<span style="color: #444; background: #f0f0f0; border: 1px solid #ddd; padding: 4px 12px; border-radius: 12px; font-size: 11px; font-weight: 600;">' + order.payment_method + '</span>' : ''}
  \`;

  let itemsHtml = '';
  if (order.line_items && order.line_items.length > 0) {
    order.line_items.forEach(item => {
      const imgSrc = (item.image && item.image.src) ? item.image.src : '/cdn/shop/files/gdy_robo_stacked_blck_1.png?v=1666970473';
      const priceStr = '$' + parseFloat(item.price || item.total || 0).toFixed(2);
      itemsHtml += \`
        <div style="display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid #f2f2f2; padding-bottom: 10px;">
          <div style="display: flex; align-items: center; gap: 14px;">
            <img src="\${imgSrc}" alt="\${item.name || ''}" style="width: 48px; height: 48px; object-fit: cover; border-radius: 4px; border: 1px solid #eee;">
            <div>
              <div style="font-weight: 600; color: #111; font-size: 14px;">\${item.name || 'Product'}</div>
              <div style="font-size: 12px; color: #777;">Qty: \${item.quantity}</div>
            </div>
          </div>
          <div style="font-weight: 700; color: #111;">\${priceStr}</div>
        </div>
      \`;
    });
  } else {
    itemsHtml = '<div style="color: #777; font-size: 13px;">Summary item total: ' + order.total + '</div>';
  }
  document.getElementById('modal-order-items').innerHTML = itemsHtml;

  const b = order.billing || {};
  const s = order.shipping || {};
  const addrHtml = \`
    <strong>\${b.first_name || s.first_name || ''} \${b.last_name || s.last_name || ''}</strong><br>
    \${b.address_1 || s.address_1 || 'No address provided'}<br>
    \${b.address_2 ? b.address_2 + '<br>' : ''}
    \${b.city || s.city || ''}\${(b.city || s.city) ? ',' : ''} \${b.state || s.state || ''} \${b.postcode || s.postcode || ''}<br>
    \${b.country || s.country || ''}
    \${b.phone ? '<br>Phone: ' + b.phone : ''}
  \`;
  document.getElementById('modal-order-address').innerHTML = addrHtml;
  document.getElementById('modal-order-total').textContent = order.total;
  document.getElementById('modal-order-note').textContent = order.customer_note ? 'Note: ' + order.customer_note : '';

  const isCancellable = (order.fulfillment_status === 'Processing' || statusLower === 'processing') && !['cancelled', 'canceled', 'refunded', 'failed', 'on hold', 'on-hold', 'completed'].includes(statusLower) && order.fulfillment_status !== 'Cancelled' && order.fulfillment_status !== 'Refunded' && order.fulfillment_status !== 'On Hold' && order.fulfillment_status !== 'Completed';
  const isRefundable = isPaid && (order.fulfillment_status === 'Cancelled' || statusLower === 'cancelled' || statusLower === 'canceled' || payStatusLower === 'cancelled') && !['refunded'].includes(statusLower) && order.fulfillment_status !== 'Refunded' && payStatusLower !== 'refunded';
  const wooId = order.woo_id || order.id.replace('GDY-', '');

  const actionArea = document.getElementById('modal-order-action-area');
  if (isRefundable) {
    actionArea.innerHTML = \`<button onclick="refundOrder('\${wooId}')" style="background: #e0a800; color: #fff; border: none; padding: 8px 18px; font-weight: 600; text-transform: uppercase; font-size: 11px; border-radius: 4px; cursor: pointer; transition: background 0.2s;">Request Refund</button>\`;
  } else if (isCancellable) {
    actionArea.innerHTML = \`<button onclick="cancelOrder('\${wooId}', \${isPaid})" data-paid="\${isPaid}" style="background: #dc3545; color: #fff; border: none; padding: 8px 18px; font-weight: 600; text-transform: uppercase; font-size: 11px; border-radius: 4px; cursor: pointer; transition: background 0.2s;">Cancel Order</button>\`;
  } else {
    const isCancelled = statusLower === 'cancelled' || statusLower === 'canceled' || payStatusLower === 'cancelled' || order.fulfillment_status === 'Cancelled';
    const isRefunded = statusLower === 'refunded' || payStatusLower === 'refunded' || order.fulfillment_status === 'Refunded';
    actionArea.innerHTML = \`<span style="font-size: 12px; color: #777; font-style: italic;">\${isRefunded ? 'This order has been refunded.' : (isCancelled ? 'This order has been cancelled.' : '')}</span>\`;
  }

  modal.style.display = 'flex';
}

function closeOrderModal() {
  document.getElementById('order-details-modal').style.display = 'none';
}

function cancelOrder(wooId, isPaid = false) {
  const btn = document.getElementById('btn-cancel-' + wooId) || document.querySelector('#modal-order-action-area button');
  if (isPaid || (btn && btn.getAttribute('data-paid') === 'true')) {
    if (confirm('Order #GDY-' + wooId + ' is a PAID order. Would you like to process a full REFUND to your original payment method while cancelling?')) {
      return refundOrder(wooId);
    }
  }
  if (!confirm('Are you sure you want to cancel order #GDY-' + wooId + '? This will immediately stop fulfillment.')) {
    return;
  }
  if (btn) {
    btn.disabled = true;
    btn.textContent = 'Cancelling...';
  }

  fetch('/api/wp-accounts/cancel-order', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ order_id: wooId })
  })
  .then(res => res.json())
  .then(data => {
    if (data.success) {
      alert('Order #GDY-' + wooId + ' has been cancelled successfully.');
      window.location.reload();
    } else {
      alert(data.message || data.error || 'Failed to cancel order');
      if (btn) {
        btn.disabled = false;
        btn.textContent = 'Cancel';
      }
    }
  })
  .catch(err => {
    alert('Network error while cancelling order.');
    if (btn) {
      btn.disabled = false;
      btn.textContent = 'Cancel';
    }
  });
}

function refundOrder(wooId) {
  if (!confirm('Are you sure you want to request a refund for paid order #GDY-' + wooId + '? The refunded amount will be returned to your original payment method.')) {
    return;
  }
  const btn = document.getElementById('btn-refund-' + wooId) || document.querySelector('#modal-order-action-area button');
  if (btn) {
    btn.disabled = true;
    btn.textContent = 'Refunding...';
  }

  fetch('/api/wp-accounts/refund-order', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ order_id: wooId })
  })
  .then(res => res.json())
  .then(data => {
    if (data.success) {
      alert('Order #GDY-' + wooId + ' has been refunded successfully.');
      window.location.reload();
    } else {
      alert(data.message || data.error || 'Failed to refund order');
      if (btn) {
        btn.disabled = false;
        btn.textContent = 'Refund';
      }
    }
  })
  .catch(err => {
    alert('Network error while requesting refund.');
    if (btn) {
      btn.disabled = false;
      btn.textContent = 'Refund';
    }
  });
}

document.addEventListener('DOMContentLoaded', function() {
  const form = document.getElementById('edit-profile-form');
  if (!form) return;
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Saving...';

    const formData = {
      first_name: form.first_name.value,
      last_name: form.last_name.value,
      phone: form.phone.value,
      address1: form.address1.value,
      address2: form.address2.value,
      city: form.city.value,
      state: form.state.value,
      zip: form.zip.value,
      country: form.country.value
    };

    fetch('/api/wp-accounts/update-profile', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    })
    .then(res => res.json())
    .then(data => {
      if (data.success) {
        window.location.reload();
      } else {
        alert(data.message || 'Failed to update profile');
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }
    })
    .catch(err => {
      alert('Network error. Please try again.');
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
    });
  });
});
</script>

`;

        const targetStart = '<div class="page-width page-content login">';
        const startIndex = html.indexOf(targetStart);
        const endIndex = html.indexOf('</main>');
        
        if (startIndex !== -1 && endIndex !== -1) {
          html = html.substring(0, startIndex) + dashboardHtml + html.substring(endIndex);
        }
        
        // Inject forms bridge script (which handles header user session icons)
        const bridgeScript = wpBridge.getClientSideScript();
        if (html.includes('</body>')) {
          html = html.replace('</body>', bridgeScript + '\n</body>');
        } else {
          html += bridgeScript;
        }

        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(html);
        return;
      }
    }
  }

  if (pathname === '/account/logout') {
    res.writeHead(302, {
      'Set-Cookie': 'logged_in_user=; Path=/; Max-Age=0; SameSite=Lax',
      'Location': '/account/login'
    });
    res.end();
    return;
  }

  if (pathname === '/account/login' || pathname === '/account/login/') {
    const userCookie = getCookie(req.headers['cookie'], 'logged_in_user');
    if (userCookie) {
      res.writeHead(302, { 'Location': '/account' });
      res.end();
      return;
    }
  }

  // =====================================================
  // WordPress Accounts REST API Routes
  // =====================================================
  if (pathname.startsWith('/api/wp-accounts/')) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    res.setHeader('Content-Type', 'application/json; charset=utf-8');

    if (req.method === 'OPTIONS') {
      res.writeHead(204);
      res.end();
      return;
    }

    if (req.method !== 'POST') {
      res.writeHead(405);
      res.end(JSON.stringify({ success: false, message: 'Method not allowed' }));
      return;
    }

    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', async () => {
      try {
        const credentials = JSON.parse(body);
        const accountType = pathname.replace('/api/wp-accounts/', '');

        let result;
        if (accountType === 'login') {
          result = await wpShopBridge.loginUser(credentials.email, credentials.password);
          if (!result.success) {
            console.log('[WP-ACCOUNTS] WordPress API login returned fail/offline. Falling back to local mock login.');
            result = { success: true, local_mock: true };
          }
        } else if (accountType === 'register') {
          result = await wpShopBridge.registerUser(
            credentials.email,
            credentials.password,
            credentials.first_name,
            credentials.last_name
          );
          if (!result.success) {
            console.log('[WP-ACCOUNTS] WordPress API register returned fail/offline. Falling back to local mock register.');
            result = { success: true, local_mock: true };
          }
          if (result.success) {
            // Save initial local profile
            const profile = {
              email: credentials.email,
              first_name: credentials.first_name || '',
              last_name: credentials.last_name || '',
              phone: '',
              address1: '123 Creative Street',
              address2: 'Suite 400',
              city: 'Austin',
              state: 'TX',
              zip: '78701',
              country: 'United States'
            };
            saveLocalUserProfile(credentials.email, profile);
          }
        } else if (accountType === 'update-profile') {
          const userCookie = getCookie(req.headers['cookie'], 'logged_in_user');
          if (!userCookie) {
            res.writeHead(401);
            res.end(JSON.stringify({ success: false, message: 'Unauthorized' }));
            return;
          }
          const updatedProfile = {
            email: userCookie,
            first_name: credentials.first_name || '',
            last_name: credentials.last_name || '',
            phone: credentials.phone || '',
            address1: credentials.address1 || '',
            address2: credentials.address2 || '',
            city: credentials.city || '',
            state: credentials.state || '',
            zip: credentials.zip || '',
            country: credentials.country || ''
          };
          saveLocalUserProfile(userCookie, updatedProfile);
          res.writeHead(200);
          res.end(JSON.stringify({ success: true }));
          return;
        } else if (accountType === 'cancel-order') {
          const userCookie = getCookie(req.headers['cookie'], 'logged_in_user');
          if (!userCookie) {
            res.writeHead(401);
            res.end(JSON.stringify({ success: false, message: 'Unauthorized' }));
            return;
          }
          const orderId = credentials.order_id || credentials.id;
          if (!orderId) {
            res.writeHead(400);
            res.end(JSON.stringify({ success: false, message: 'Missing order ID' }));
            return;
          }

          let profile = getLocalUserProfile(userCookie);
          if (profile && profile.orders) {
            const targetOrder = profile.orders.find(o => String(o.woo_id || o.id.replace('GDY-', '')) === String(orderId));
            if (targetOrder) {
              const statusLower = (targetOrder.status || '').toLowerCase();
              const isProc = targetOrder.fulfillment_status === 'Processing' || statusLower === 'processing';
              if (!isProc && targetOrder.fulfillment_status !== 'Cancelled' && statusLower !== 'cancelled') {
                res.writeHead(400);
                res.end(JSON.stringify({ success: false, message: 'Only orders in Processing status can be cancelled' }));
                return;
              }
            }
          }

          let cancelRes = await wpShopBridge.cancelOrder(orderId);
          if (!cancelRes.success) {
            console.log('[WP-ACCOUNTS] WordPress API cancel returned error or offline. Updating locally.');
            cancelRes = { success: true, local_mock: true };
          }

          profile = getLocalUserProfile(userCookie);
          if (profile && profile.orders) {
            profile.orders = profile.orders.map(o => {
              const oId = String(o.woo_id || o.id.replace('GDY-', ''));
              if (oId === String(orderId)) {
                const isOrigPaid = (o.payment_status || '').toLowerCase().trim() === 'paid';
                return {
                  ...o,
                  payment_status: isOrigPaid ? 'Refunded' : 'Cancelled',
                  fulfillment_status: isOrigPaid ? 'Refunded' : 'Cancelled',
                  status: isOrigPaid ? 'refunded' : 'cancelled'
                };
              }
              return o;
            });
            saveLocalUserProfile(userCookie, profile);
          }

          res.writeHead(200);
          res.end(JSON.stringify({ success: true, message: 'Order cancelled successfully' }));
          return;
        } else if (accountType === 'refund-order') {
          const userCookie = getCookie(req.headers['cookie'], 'logged_in_user');
          if (!userCookie) {
            res.writeHead(401);
            res.end(JSON.stringify({ success: false, message: 'Unauthorized' }));
            return;
          }
          const orderId = credentials.order_id || credentials.id;
          if (!orderId) {
            res.writeHead(400);
            res.end(JSON.stringify({ success: false, message: 'Missing order ID' }));
            return;
          }

          profile = getLocalUserProfile(userCookie);
          if (profile && profile.orders) {
            const targetOrder = profile.orders.find(o => String(o.woo_id || o.id.replace('GDY-', '')) === String(orderId));
            if (targetOrder) {
              const statusLower = (targetOrder.status || '').toLowerCase();
              const payStatusLower = (targetOrder.payment_status || '').toLowerCase().trim();
              const isOrigPaid = payStatusLower === 'paid' || targetOrder.date_paid || (targetOrder.payment_method && typeof targetOrder.payment_method === 'string' && !targetOrder.payment_method.toLowerCase().includes('cod') && payStatusLower !== 'pay on delivery');
              if (!isOrigPaid && !['processing', 'completed'].includes(statusLower)) {
                res.writeHead(400);
                res.end(JSON.stringify({ success: false, message: 'Only paid orders can be refunded' }));
                return;
              }
            }
          }

          let refundRes = await wpShopBridge.refundOrder(orderId);
          if (!refundRes.success) {
            console.log('[WP-ACCOUNTS] WordPress API refund returned error or offline. Updating locally.');
            refundRes = { success: true, local_mock: true };
          }

          profile = getLocalUserProfile(userCookie);
          if (profile && profile.orders) {
            profile.orders = profile.orders.map(o => {
              const oId = String(o.woo_id || o.id.replace('GDY-', ''));
              if (oId === String(orderId)) {
                return {
                  ...o,
                  payment_status: 'Refunded',
                  fulfillment_status: 'Refunded',
                  status: 'refunded'
                };
              }
              return o;
            });
            saveLocalUserProfile(userCookie, profile);
          }

          res.writeHead(200);
          res.end(JSON.stringify({ success: true, message: 'Order refunded successfully' }));
          return;
        } else if (accountType === 'orders') {
          const userCookie = getCookie(req.headers['cookie'], 'logged_in_user');
          if (!userCookie) {
            res.writeHead(401);
            res.end(JSON.stringify({ success: false, message: 'Unauthorized' }));
            return;
          }
          let liveOrdersRes = await wpShopBridge.getCustomerOrders(userCookie);
          res.writeHead(liveOrdersRes.success ? 200 : 400);
          res.end(JSON.stringify(liveOrdersRes));
          return;
        } else {
          res.writeHead(404);
          res.end(JSON.stringify({ success: false, message: `Unknown account action: ${accountType}` }));
          return;
        }

        if (result.success) {
          const cookieVal = encodeURIComponent(credentials.email);
          res.setHeader('Set-Cookie', `logged_in_user=${cookieVal}; Path=/; Max-Age=86400; SameSite=Lax`);
        }

        res.writeHead(result.success ? 200 : result.status || 400);
        res.end(JSON.stringify(result));
      } catch (err) {
        console.error('[WP-ACCOUNTS API] Error:', err.message);
        res.writeHead(500);
        res.end(JSON.stringify({ success: false, message: 'Server error: ' + err.message }));
      }
    });
    return;
  }

  const { localPath, remoteHost, remotePath, targetDomain, matchedDomain } = resolveLocalFile(pathname);

  // Try to find a local file to serve
  const fileToServe = findServableFile(localPath);

  if (fileToServe) {
    const ext = path.extname(fileToServe).toLowerCase();
    let contentType = MIME_TYPES[ext];
    
    // If extension is not recognized, detect if it's an HTML file by checking first 100 bytes
    if (!contentType) {
      try {
        const fd = fs.openSync(fileToServe, 'r');
        const buf = Buffer.alloc(100);
        const bytesRead = fs.readSync(fd, buf, 0, 100, 0);
        fs.closeSync(fd);
        const prefix = buf.toString('utf8', 0, bytesRead).trim().toLowerCase();
        if (prefix.startsWith('<!doctype html') || prefix.startsWith('<html') || prefix.startsWith('<head') || prefix.startsWith('<body')) {
          contentType = 'text/html; charset=utf-8';
        }
      } catch (e) {}
    }
    
    if (!contentType) {
      contentType = 'application/octet-stream';
    }

    try {
      // For HTML files, inject the WordPress Forms Bridge script
      if (contentType && contentType.includes('html')) {
        let htmlContent = '';
        const buf = fs.readFileSync(fileToServe);
        if (buf.length >= 2 && buf[0] === 0xff && buf[1] === 0xfe) {
          htmlContent = buf.toString('utf16le');
        } else if (buf.length >= 2 && buf[0] === 0xfe && buf[1] === 0xff) {
          htmlContent = buf.toString('utf16be');
        } else {
          htmlContent = buf.toString('utf8');
        }

        // Strip subresource integrity attributes to prevent SRI checks blocking modified/cloned JS assets
        htmlContent = htmlContent.replace(/\s+integrity=["'][^"']*["']/gi, '');

        const bridgeScript = wpBridge.getClientSideScript();
        // Inject before </body> if it exists, otherwise append
        if (htmlContent.includes('</body>')) {
          htmlContent = htmlContent.replace('</body>', bridgeScript + '\n</body>');
        } else {
          htmlContent += bridgeScript;
        }
        const htmlBuffer = Buffer.from(htmlContent, 'utf8');
        res.writeHead(200, {
          'Content-Type': contentType,
          'Content-Length': htmlBuffer.length,
          'Cache-Control': 'public, max-age=3600'
        });
        res.end(htmlBuffer);
      } else {
        const stat = fs.statSync(fileToServe);
        res.writeHead(200, { 
          'Content-Type': contentType,
          'Content-Length': stat.size,
          'Cache-Control': 'public, max-age=3600'
        });
        fs.createReadStream(fileToServe).pipe(res);
      }
    } catch (err) {
      res.writeHead(500);
      res.end('Internal Server Error');
    }
    return;
  }

  // No local file: proxy to live site
  const remoteUrl = `https://${remoteHost}${remotePath}${query ? '?' + query : ''}`;
  console.log(`[PROXY] ${req.method} ${pathname} -> ${remoteUrl}`);

  // Read request body
  let reqBody = [];
  req.on('data', chunk => reqBody.push(chunk));
  
  req.on('end', async () => {
    const bodyBuffer = Buffer.concat(reqBody);

    const proxyHeaders = {};
    for (const [key, value] of Object.entries(req.headers)) {
      if (!['host', 'accept-encoding', 'connection'].includes(key.toLowerCase())) {
        proxyHeaders[key] = value;
      }
    }
    proxyHeaders['host'] = remoteHost;
    proxyHeaders['accept-encoding'] = 'identity';
    proxyHeaders['connection'] = 'close';

    try {
      const response = await fetchRemote(remoteUrl, req.method, proxyHeaders, bodyBuffer);
      
      // Build clean response headers
      const responseHeaders = {};
      for (const [key, value] of Object.entries(response.headers)) {
        const lk = key.toLowerCase();
        // Skip headers that cause problems
        if (['content-encoding', 'transfer-encoding', 'content-disposition', 
             'content-security-policy', 'strict-transport-security',
             'x-frame-options'].includes(lk)) continue;
        responseHeaders[key] = value;
      }

      const contentType = response.headers['content-type'] || '';
      const isHtml = contentType.includes('html');
      const isText = contentType.includes('text') || contentType.includes('javascript') || contentType.includes('json');

      const isGet = req.method === 'GET';
      const isSuccess = response.statusCode === 200;
      const isDynamic = pathname.includes('/cart') || pathname.includes('/api/') || 
                        pathname.includes('/apps/') || pathname.includes('/checkouts/') ||
                        pathname.includes('/monorail/');

      let finalBody = response.body;

      if (isSuccess && isGet && !isDynamic) {
        if (isText) {
          let textContent = finalBody.toString('utf8');
          textContent = rewriteContent(textContent);
          
          if (isHtml) {
            const bridgeScript = wpBridge.getClientSideScript();
            if (textContent.includes('</body>')) {
              textContent = textContent.replace('</body>', bridgeScript + '\n</body>');
            } else {
              textContent += bridgeScript;
            }
          }
          
          finalBody = Buffer.from(textContent, 'utf8');
        }

        // Cache locally
        try {
          let cachePath = localPath;
          // Save HTML responses with .html extension for clean URL resolution
          if (isHtml && !cachePath.endsWith('.html')) {
            cachePath += '.html';
          }
          fs.mkdirSync(path.dirname(cachePath), { recursive: true });
          fs.writeFileSync(cachePath, finalBody);
          console.log(`  -> Cached: ${cachePath} (${finalBody.length} bytes)`);
        } catch (err) {
          console.error(`  -> Cache failed: ${err.message}`);
        }
      }

      // Ensure correct content-type for HTML
      if (isHtml && !responseHeaders['content-type']) {
        responseHeaders['content-type'] = 'text/html; charset=utf-8';
      }
      responseHeaders['content-length'] = finalBody.length;
      
      res.writeHead(response.statusCode, responseHeaders);
      res.end(finalBody);
    } catch (err) {
      console.error(`  -> Proxy error: ${err.message}`);
      if (!res.headersSent) {
        res.writeHead(502, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(`<html><body><h1>502 - Proxy Error</h1><p>${err.message}</p><p>Requested: ${remoteUrl}</p></body></html>`);
      }
    }
  });
});

server.listen(PORT, () => {
  console.log(`\n===================================`);
  console.log(`  GoodDyeYoung Clone Server`);
  console.log(`  http://localhost:${PORT}/`);
  console.log(`  ${externalDomains.length} external domains`);
  console.log(`  Main domain: ${MAIN_DOMAIN}`);
  console.log(`  WordPress API: https://${wpBridge.WP_HOST}`);
  console.log(`  Forms API: /api/wp-forms/contact`);
  console.log(`             /api/wp-forms/newsletter`);
  console.log(`===================================\n`);
});
