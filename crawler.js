const fs = require('fs');
const path = require('path');
const https = require('https');
const url = require('url');

const WORKSPACE_DIR = __dirname;
const SITE_DIR = path.join(WORKSPACE_DIR, 'gooddyeyoung.com');

const SITEMAP_URLS = [
  '/gooddyeyoung.com/sitemap_products_1.xml?from=6980451827848&to=8921053298824',
  '/gooddyeyoung.com/sitemap_pages_1.xml?from=87079649416&to=117567258760',
  '/gooddyeyoung.com/sitemap_collections_1.xml?from=272660693128&to=312313806984',
  '/gooddyeyoung.com/sitemap_blogs_1.xml'
];

// Helper to download content from a URL
function fetchUrl(targetUrl) {
  return new Promise((resolve, reject) => {
    const options = {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.5',
      }
    };
    https.get(targetUrl, options, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        console.log(`Following redirect from ${targetUrl} to ${res.headers.location}`);
        fetchUrl(res.headers.location).then(resolve).catch(reject);
        return;
      }
      if (res.statusCode !== 200) {
        reject(new Error(`Failed to fetch ${targetUrl}, status code: ${res.statusCode}`));
        return;
      }
      let chunks = [];
      res.on('data', chunk => chunks.push(chunk));
      res.on('end', () => resolve(Buffer.concat(chunks)));
    }).on('error', err => reject(err));
  });
}

// Simple XML parsing to extract <loc> tags
function extractLocUrls(xmlString) {
  const locRegex = /<loc>(https?:\/\/[^<]+)<\/loc>/g;
  const urls = [];
  let match;
  while ((match = locRegex.exec(xmlString)) !== null) {
    urls.push(match[1]);
  }
  return urls;
}

// Get known domain folders to do rewrites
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
    return ['gooddyeyoung.com', 'cdn.shopify.com'];
  }
}

const domains = getDomains();
const escapedDomains = domains.map(d => d.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&'));

function rewriteContent(content) {
  let rewritten = content;
  domains.forEach((domain, idx) => {
    const escapedDomain = escapedDomains[idx];
    const regex = new RegExp(`(?:https?:)?\\/\\/${escapedDomain}(?=\\/|['"\\s\\?\\)]|$)`, 'g');
    rewritten = rewritten.replace(regex, `/${domain}`);
  });
  return rewritten;
}

// Main crawl loop
async function startCrawling() {
  console.log('Fetching all page URLs from sitemaps...');
  const allUrls = [];
  
  for (const sitemapUrl of SITEMAP_URLS) {
    try {
      console.log(`Fetching sitemap: ${sitemapUrl}`);
      const xmlBuffer = await fetchUrl(sitemapUrl);
      const xmlStr = xmlBuffer.toString('utf8');
      const urls = extractLocUrls(xmlStr);
      console.log(`Found ${urls.length} URLs in sitemap.`);
      allUrls.push(...urls);
    } catch (err) {
      console.error(`Error loading sitemap ${sitemapUrl}:`, err.message);
    }
  }

  // Filter unique URLs and only keep gooddyeyoung.com ones
  const targetUrls = [...new Set(allUrls)]
    .filter(u => u.includes('gooddyeyoung.com'))
    .map(u => {
      const parsed = url.parse(u);
      return parsed.pathname;
    })
    .filter(pathname => {
      // Skip home, cart, and empty paths
      if (pathname === '/' || pathname === '' || pathname === '/cart') return false;
      return true;
    });

  console.log(`Total unique pages to download: ${targetUrls.length}`);

  let successCount = 0;
  let failCount = 0;

  for (let i = 0; i < targetUrls.length; i++) {
    const pathname = targetUrls[i];
    const liveUrl = `https://gooddyeyoung.com${pathname}`;
    
    // Determine local save path
    // e.g. /products/metalhead -> SITE_DIR/products/metalhead.html
    // If pathname has trailing slash, remove it
    let cleanPath = pathname;
    if (cleanPath.endsWith('/')) {
      cleanPath = cleanPath.slice(0, -1);
    }
    
    const localSavePath = path.join(SITE_DIR, cleanPath + '.html');

    // Skip if already exists and is non-empty
    if (fs.existsSync(localSavePath) && fs.statSync(localSavePath).size > 0) {
      console.log(`[${i+1}/${targetUrls.length}] Skipping (already exists): ${pathname}`);
      successCount++;
      continue;
    }

    console.log(`[${i+1}/${targetUrls.length}] Downloading: ${liveUrl}`);
    
    try {
      // Wait 300ms between requests to avoid rate limits
      await new Promise(r => setTimeout(r, 300));

      const htmlBuffer = await fetchUrl(liveUrl);
      let htmlContent = htmlBuffer.toString('utf8');
      
      // Rewrite links inside HTML
      htmlContent = rewriteContent(htmlContent);

      // Create target directory
      fs.mkdirSync(path.dirname(localSavePath), { recursive: true });
      fs.writeFileSync(localSavePath, htmlContent, 'utf8');
      
      successCount++;
      console.log(`  -> Saved to: ${localSavePath}`);
    } catch (err) {
      failCount++;
      console.error(`  -> Failed to download ${pathname}:`, err.message);
    }
  }

  console.log('\n--- Crawl Session Complete ---');
  console.log(`Successfully downloaded/verified: ${successCount} pages`);
  console.log(`Failed: ${failCount} pages`);
}

startCrawling();
