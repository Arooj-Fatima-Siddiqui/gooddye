// Check WooCommerce products
const WP_HOST = 'codexcel.wp1.host';
const WP_USER = 'af24402371@gmail.com';
const WP_APP_PASS = 'Dhu3 Z86x 4SNf TGmF dUS3 Fpts';

async function checkProducts() {
  const auth = Buffer.from(`${WP_USER}:${WP_APP_PASS}`).toString('base64');
  
  try {
    const response = await fetch(`https://${WP_HOST}/wp-json/wc/v3/products`, {
      headers: {
        'Authorization': `Basic ${auth}`,
        'Content-Type': 'application/json'
      }
    });

    const data = await response.json();
    console.log('Status:', response.status);
    console.log('Products Count:', Array.isArray(data) ? data.length : 'not an array');
    if (Array.isArray(data) && data.length > 0) {
      console.log('Sample Product:', JSON.stringify(data[0], null, 2));
    } else {
      console.log('Response:', data);
    }
  } catch (err) {
    console.error('Error:', err.message);
  }
}

checkProducts();
