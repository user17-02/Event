const fs = require('fs');
const path = require('path');

const cssFiles = [];
const walkSync = (dir) => {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      walkSync(fullPath);
    } else if (fullPath.endsWith('.css')) {
      cssFiles.push(fullPath);
    }
  }
};

walkSync(path.join(__dirname, 'src'));

cssFiles.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  
  // Look for any CSS rule with font-size >= 50px
  const regex = /([\.a-zA-Z0-9_>-][^{]*?)\s*\{\s*[^}]*?font-size\s*:\s*([5-9][0-9]|1[0-9]{2})px\s*;/g;
  
  let matches;
  let overrides = [];
  while ((matches = regex.exec(content)) !== null) {
    let selector = matches[1].trim();
    // remove media queries that might have been matched if they contain font-size
    if (selector.includes('@media')) continue;
    
    // Split selector by commas to handle multiple selectors
    let individualSelectors = selector.split(',').map(s => s.trim());
    
    let size = parseInt(matches[2]);
    let newSize = Math.max(32, Math.floor(size * 0.5));
    
    individualSelectors.forEach(s => {
       overrides.push(`${s} { font-size: ${newSize}px !important; word-break: break-word; }`);
    });
  }
  
  // deduplicate overrides
  overrides = [...new Set(overrides)];
  
  if (overrides.length > 0) {
    const appendStr = `\n\n/* AUTO-FIX: Responsive Font Sizes */\n@media (max-width: 768px) {\n  ${overrides.join('\n  ')}\n}\n`;
    fs.appendFileSync(file, appendStr);
    console.log(`Updated ${file} with ${overrides.length} overrides.`);
  }
});
