const fs = require('fs');
const path = require('path');

const templatesDir = '/Users/mega/working/cubix/skyhighdesignsofficial/skyhighdesigns/app/newsletter/templates';
const files = fs.readdirSync(templatesDir).filter(f => f.endsWith('.jsx'));

for (const file of files) {
  const filePath = path.join(templatesDir, file);
  let content = fs.readFileSync(filePath, 'utf8');

  // Fix font size for Section 1 Title
  content = content.replace(/font-size: 91px;/g, 'font-size: 80px;');
  
  // Fix font size for Section 2 & 3 Titles
  content = content.replace(/font-size: 103px;/g, 'font-size: 64px;');

  // Fix text alignment for Section 2 & 3 Titles
  content = content.replace(/<td class="mobile-center mobile-title" style="([^"]*?font-size: 64px;[^"]*?)"/g, 
    '<td align="left" class="mobile-center mobile-title" style="$1 text-align: left;"');

  // Fix text alignment for Section 2 & 3 Descriptions
  content = content.replace(/<td class="mobile-center" style="([^"]*?font-size: 21px;[^"]*?)"/g, 
    '<td align="left" class="mobile-center" style="$1 text-align: left;"');

  // Fix button alignment for Section 2 & 3
  content = content.replace(/<td class="mobile-center" style="padding-bottom: 10px;">\s*<table border="0" cellpadding="0" cellspacing="0" class="mobile-center">/g, 
    '<td align="left" class="mobile-center" style="padding-bottom: 10px; text-align: left;">\n                      <table border="0" cellpadding="0" cellspacing="0" class="mobile-center" align="left" style="text-align: left;">');

  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`Updated ${file}`);
}
