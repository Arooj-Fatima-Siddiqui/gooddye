const fs = require('fs');
const path = require('path');

const query = process.argv[2] || '';
const targetPath = process.argv[3] || '.';

function checkFile(fullPath) {
  let content = '';
  try {
    const buf = fs.readFileSync(fullPath);
    if (buf.length >= 2 && buf[0] === 0xff && buf[1] === 0xfe) {
      content = buf.toString('utf16le');
    } else if (buf.length >= 2 && buf[0] === 0xfe && buf[1] === 0xff) {
      content = buf.toString('utf16be');
    } else {
      content = buf.toString('utf8');
    }
  } catch (e) {
    return;
  }
  
  if (content.toLowerCase().includes(query.toLowerCase())) {
    console.log(`Found in: ${fullPath}`);
    const lines = content.split(/\r?\n/);
    lines.forEach((line, idx) => {
      if (line.toLowerCase().includes(query.toLowerCase())) {
        console.log(`  Line ${idx + 1}: ${line.trim().substring(0, 120)}`);
      }
    });
  }
}

function searchPath(currentPath) {
  let stat;
  try {
    stat = fs.statSync(currentPath);
  } catch (e) {
    return;
  }
  if (stat.isDirectory()) {
    const files = fs.readdirSync(currentPath);
    for (const file of files) {
      const fullPath = path.join(currentPath, file);
      if (file === 'node_modules' || file === '.git' || file === '.github') continue;
      searchPath(fullPath);
    }
  } else if (stat.isFile()) {
    checkFile(currentPath);
  }
}

console.log(`Searching for "${query}" in ${targetPath}...`);
searchPath(targetPath);
