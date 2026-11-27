const fs = require('fs');
const path = require('path');

const filePath = '/Users/mega/working/cubix/skyhighdesignsofficial/skyhighdesigns/app/newsletter/templates/WebsiteDesignDark.jsx';
let content = fs.readFileSync(filePath, 'utf8');

// 1. Force explicit <br/> tags in titles to match Figma
content = content.replace(
  /const title1HtmlText = [\s\S]*?(?=const title2HtmlText)/,
  `const title1HtmlText = initialData.title1 ? initialData.title1.replace("Impress,", "Impress,<br/>") : "Designed To Impress,<br/>Built To Perform";\n\n    `
);

content = content.replace(
  /const title2HtmlText = [\s\S]*?(?=const title3HtmlText)/,
  `const title2HtmlText = initialData.title2 ? initialData.title2.replace("Your ", "Your<br/>") : "Tailored To Your<br/>Brand's Identity";\n\n    `
);

content = content.replace(
  /const title3HtmlText = [\s\S]*?(?=const headerBgStyle)/,
  `const title3HtmlText = initialData.title3 ? initialData.title3.replace("For ", "For<br/>") : "Built For<br/>Conversions";\n\n    `
);

// 2. Reduce font sizes to fit 2 lines
content = content.replace(/font-size: 91px;/g, 'font-size: 80px;');
content = content.replace(/font-size: 103px;/g, 'font-size: 72px;');

// 3. Ensure left alignment in Section 2 and 3 blocks
content = content.replace(
  /<td class="mobile-center mobile-title" style="([^"]*?font-size: 72px;[^"]*?)"/g, 
  '<td align="left" class="mobile-center mobile-title" style="$1 text-align: left;"'
);

content = content.replace(
  /<td class="mobile-center" style="([^"]*?font-size: 21px;[^"]*?)"/g, 
  '<td align="left" class="mobile-center" style="$1 text-align: left;"'
);

content = content.replace(
  /<td class="mobile-center" style="padding-bottom: 10px;">\s*<table border="0" cellpadding="0" cellspacing="0" class="mobile-center">/g, 
  '<td align="left" class="mobile-center" style="padding-bottom: 10px; text-align: left;">\n                      <table border="0" cellpadding="0" cellspacing="0" class="mobile-center" align="left" style="text-align: left;">'
);

fs.writeFileSync(filePath, content, 'utf8');
console.log('Fixed WebsiteDesignDark.jsx layout to exactly match Figma.');
