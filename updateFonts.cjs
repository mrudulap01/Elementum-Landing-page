const fs = require('fs');
const path = require('path');

function walk(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    let dirPath = path.join(dir, f);
    let isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? walk(dirPath, callback) : callback(path.join(dir, f));
  });
}

walk('./src', function(filePath) {
  if (filePath.endsWith('.css')) {
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Replace font families
    content = content.replace(/font-family:.*?;/g, "font-family: 'Space Grotesk', sans-serif;");
    
    // Replace font-weight: 200 with 300 (Space Grotesk doesn't have 200, 300 is its thin)
    content = content.replace(/font-weight:\s*200;/g, "font-weight: 300;");
    
    // Replace tight letter spacing with large tracking
    content = content.replace(/letter-spacing:\s*-[0-9.]+px;/g, "letter-spacing: 3px;");
    
    // Specifically target .heading and .headline to ensure large tracking
    content = content.replace(/\.heading\s*{[^}]*}/g, match => {
      if (!match.includes('letter-spacing')) {
        return match.replace('{', '{\n  letter-spacing: 3px;');
      }
      return match.replace(/letter-spacing:\s*.*?;/g, "letter-spacing: 3px;");
    });

    content = content.replace(/\.headline\s*{[^}]*}/g, match => {
      if (!match.includes('letter-spacing')) {
        return match.replace('{', '{\n  letter-spacing: 4px;');
      }
      return match.replace(/letter-spacing:\s*.*?;/g, "letter-spacing: 4px;");
    });

    content = content.replace(/\.serviceTitle\s*{[^}]*}/g, match => {
      if (!match.includes('letter-spacing')) {
        return match.replace('{', '{\n  letter-spacing: 2px;');
      }
      return match.replace(/letter-spacing:\s*.*?;/g, "letter-spacing: 2px;");
    });

    fs.writeFileSync(filePath, content);
  }
});
