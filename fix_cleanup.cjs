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
  
  const fixIndex = content.indexOf('/* AUTO-FIX: Responsive Font Sizes */');
  if (fixIndex !== -1) {
    const cleanContent = content.substring(0, fixIndex).trim();
    fs.writeFileSync(file, cleanContent + '\n');
    console.log(`Cleaned ${path.basename(file)}`);
  }
});
