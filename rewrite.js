const fs = require('fs');
const path = require('path');

const WORKSPACE_DIR = __dirname;
const MAIN_DOMAIN = 'gooddyeyoung.com';

// Get all directories in the workspace to identify the domains
function getDomains() {
  return fs.readdirSync(WORKSPACE_DIR)
    .filter(name => {
      const fullPath = path.join(WORKSPACE_DIR, name);
      return fs.statSync(fullPath).isDirectory() && 
             name !== '_DataURI' && 
             name !== 'node_modules' && 
             name !== '.git' &&
             name !== '.github';
    });
}

// Recursively find all files with specific extensions
function findFiles(dir, extensions, fileList = []) {
  const files = fs.readdirSync(dir);
  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    if (stat.isDirectory()) {
      if (file !== 'node_modules' && file !== '.git' && file !== '.github') {
        findFiles(filePath, extensions, fileList);
      }
    } else {
      const ext = path.extname(file).toLowerCase();
      if (extensions.includes(ext)) {
        fileList.push(filePath);
      }
    }
  });
  return fileList;
}

function main() {
  const domains = getDomains();
  console.log('Found domains in workspace:', domains.length);

  const extensions = ['.html', '.css', '.js'];
  const files = findFiles(WORKSPACE_DIR, extensions);
  console.log(`Found ${files.length} files to process.`);

  // Escape domain names for regex
  const escapedDomains = domains.map(d => d.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&'));

  let rewrittenCount = 0;

  files.forEach(filePath => {
    // Skip the rewrite script itself and server
    if (filePath === __filename || filePath.endsWith('server.js') || filePath.endsWith('crawler.js')) return;

    let content;
    try {
      content = fs.readFileSync(filePath, 'utf8');
    } catch (err) {
      return;
    }

    let modified = false;
    let newContent = content;

    // STEP 1: For the MAIN domain (gooddyeyoung.com), convert to root-relative paths
    // e.g., https://gooddyeyoung.com/pages/X  ->  /pages/X
    //        //gooddyeyoung.com/pages/X        ->  /pages/X
    // But also handle already-rewritten /gooddyeyoung.com/pages/X -> /pages/X
    const mainEscaped = MAIN_DOMAIN.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');

    // Fix already-rewritten /gooddyeyoung.com/ prefix links (from previous run)
    const alreadyRewritten = new RegExp(`(?<=['"(\\s])\\/${mainEscaped}\\/`, 'g');
    if (alreadyRewritten.test(newContent)) {
      newContent = newContent.replace(alreadyRewritten, '/');
      modified = true;
    }

    // Fix full URLs:  https://gooddyeyoung.com/  or  //gooddyeyoung.com/
    const mainFullUrl = new RegExp(`(?:https?:)?\\/\\/${mainEscaped}(?=\\/|['"\\s\\?\\)]|$)`, 'g');
    if (mainFullUrl.test(newContent)) {
      newContent = newContent.replace(mainFullUrl, '');
      modified = true;
    }

    // STEP 2: For all OTHER domains (CDN, analytics, etc.), convert to /domain/path
    domains.forEach((domain, idx) => {
      if (domain === MAIN_DOMAIN) return; // already handled above
      const escapedDomain = escapedDomains[idx];
      const regex = new RegExp(`(?:https?:)?\\/\\/${escapedDomain}(?=\\/|['"\\s\\?\\)]|$)`, 'g');
      if (regex.test(newContent)) {
        newContent = newContent.replace(regex, `/${domain}`);
        modified = true;
      }
    });

    if (modified) {
      try {
        fs.writeFileSync(filePath, newContent, 'utf8');
        rewrittenCount++;
      } catch (err) {
        console.error(`Error writing ${filePath}:`, err.message);
      }
    }
  });

  console.log(`Successfully rewrote URLs in ${rewrittenCount} files.`);
}

main();
