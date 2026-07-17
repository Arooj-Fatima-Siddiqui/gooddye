const http = require('http');

function post(url, data, headers = {}) {
  return new Promise((resolve, reject) => {
    const u = new URL(url);
    const options = {
      hostname: u.hostname,
      port: u.port,
      path: u.pathname + u.search,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...headers
      }
    };
    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => resolve({ statusCode: res.statusCode, headers: res.headers, body }));
    });
    req.on('error', reject);
    req.write(typeof data === 'string' ? data : JSON.stringify(data));
    req.end();
  });
}

function get(url, headers = {}) {
  return new Promise((resolve, reject) => {
    const u = new URL(url);
    const options = {
      hostname: u.hostname,
      port: u.port,
      path: u.pathname + u.search,
      method: 'GET',
      headers
    };
    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => resolve({ statusCode: res.statusCode, headers: res.headers, body }));
    });
    req.on('error', reject);
    req.end();
  });
}

async function test() {
  console.log('--- Testing Adding to Cart ---');
  const addRes = await post('http://localhost:3001/cart/add.js', {
    id: '42454838444168',
    quantity: 1
  });
  console.log('Add response status:', addRes.statusCode);
  console.log('Add response body:', addRes.body);
  console.log('Set-Cookie header:', addRes.headers['set-cookie']);

  const cookie = addRes.headers['set-cookie'] ? addRes.headers['set-cookie'][0].split(';')[0] : '';
  console.log('Using cookie:', cookie);

  console.log('--- Testing Getting Cart ---');
  const cartRes = await get('http://localhost:3001/cart.js', {
    Cookie: cookie
  });
  console.log('Cart response status:', cartRes.statusCode);
  console.log('Cart response body:', cartRes.body);
}

test().catch(console.error);
