const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src', 'components');

function walkDir(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    const dirPath = path.join(dir, f);
    const isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? walkDir(dirPath, callback) : callback(path.join(dir, f));
  });
}

walkDir(srcDir, function(filePath) {
  if (filePath.endsWith('.module.css')) {
    let content = fs.readFileSync(filePath, 'utf8');

    // Remove old font-family declarations
    content = content.replace(/font-family:\s*[^;]+;/g, '');

    // For .headline in Hero
    if (filePath.includes('Hero')) {
      content = content.replace(/\.headline\s*\{[\s\S]*?\}/, match => {
        return match.replace(/letter-spacing:\s*[^;]+;/, 'letter-spacing: -2px;').replace(/font-weight:\s*\d+;/, 'font-weight: 600;').replace(/font-size:\s*[^;]+;/, 'font-size: 7.5rem;');
      });
      content = content.replace(/\.subtext\s*\{[\s\S]*?\}/, match => {
        return match.replace(/font-weight:\s*\d+;/, 'font-weight: 400;');
      });
    }

    // For ContentSection
    if (filePath.includes('ContentSection')) {
      content = content.replace(/\.heading\s*\{[\s\S]*?\}/, match => {
        return match.replace(/letter-spacing:\s*[^;]+;/, 'letter-spacing: -1.5px;').replace(/font-weight:\s*\d+;/, 'font-weight: 600;');
      });
      content = content.replace(/\.description\s*\{[\s\S]*?\}/, match => {
        return match.replace(/font-weight:\s*\d+;/, 'font-weight: 400;');
      });
    }

    // For Services
    if (filePath.includes('Services')) {
      content = content.replace(/\.heading\s*\{[\s\S]*?\}/, match => {
        return match.replace(/letter-spacing:\s*[^;]+;/, 'letter-spacing: -1.5px;').replace(/font-weight:\s*\d+;/, 'font-weight: 600;');
      });
      content = content.replace(/\.serviceTitle\s*\{[\s\S]*?\}/, match => {
        return match.replace(/letter-spacing:\s*[^;]+;/, 'letter-spacing: -1px;').replace(/font-weight:\s*\d+;/, 'font-weight: 500;');
      });
    }

    // For Testimonials
    if (filePath.includes('Testimonials')) {
      content = content.replace(/\.heading\s*\{[\s\S]*?\}/, match => {
        return match.replace(/letter-spacing:\s*[^;]+;/, 'letter-spacing: -1px;').replace(/font-weight:\s*\d+;/, 'font-weight: 600;');
      });
      content = content.replace(/\.testimonialText\s*\{[\s\S]*?\}/, match => {
        return match.replace(/font-weight:\s*\d+;/, 'font-weight: 400;').replace(/letter-spacing:\s*[^;]+;/, '');
      });
    }

    // For Newsletter
    if (filePath.includes('Newsletter')) {
      content = content.replace(/\.heading\s*\{[\s\S]*?\}/, match => {
        return match.replace(/letter-spacing:\s*[^;]+;/, 'letter-spacing: -1.5px;').replace(/font-weight:\s*\d+;/, 'font-weight: 600;');
      });
    }

    // For Footer
    if (filePath.includes('Footer')) {
      content = content.replace(/\.columnTitle\s*\{[\s\S]*?\}/, match => {
        return match.replace(/letter-spacing:\s*[^;]+;/, 'letter-spacing: 0px;').replace(/font-weight:\s*\d+;/, 'font-weight: 600;');
      });
    }

    fs.writeFileSync(filePath, content, 'utf8');
  }
});

console.log("Fonts updated successfully.");
