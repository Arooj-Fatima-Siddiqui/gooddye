const fs = require('fs');

const filePath = process.argv[2];
const startLine = parseInt(process.argv[3]) || 1;
const endLine = parseInt(process.argv[4]) || 100;

try {
  const buf = fs.readFileSync(filePath);
  let content = '';
  if (buf.length >= 2 && buf[0] === 0xff && buf[1] === 0xfe) {
    content = buf.toString('utf16le');
  } else if (buf.length >= 2 && buf[0] === 0xfe && buf[1] === 0xff) {
    content = buf.toString('utf16be');
  } else {
    content = buf.toString('utf8');
  }
  
  const lines = content.split(/\r?\n/);
  console.log(`Showing lines ${startLine} to ${endLine} of ${filePath}:`);
  for (let i = startLine - 1; i < endLine && i < lines.length; i++) {
    console.log(`${i + 1}: ${lines[i]}`);
  }
} catch (err) {
  console.error(err);
}
