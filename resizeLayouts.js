const fs = require('fs');
const path = require('path');

const templatesDir = '/Users/mega/working/cubix/skyhighdesignsofficial/skyhighdesigns/app/newsletter/templates';
const files = fs.readdirSync(templatesDir).filter(f => f.endsWith('.jsx'));

for (const file of files) {
  const filePath = path.join(templatesDir, file);
  let content = fs.readFileSync(filePath, 'utf8');

  // Replace text block sizes (mobile-order-2)
  content = content.replace(/width: 48%; max-width: 610px(;[^"]*"[^>]*class="[^"]*mobile-order-2")/g, 'width: 40%; max-width: 510px$1');
  // Or if class comes first:
  content = content.replace(/(class="[^"]*mobile-order-2"[^>]*style="[^"]*)width: 48%; max-width: 610px/g, '$1width: 40%; max-width: 510px');

  // Replace image block sizes (mobile-order-1)
  content = content.replace(/(class="[^"]*mobile-order-1"[^>]*style="[^"]*)width: 48%; max-width: 610px/g, '$1width: 56%; max-width: 710px');

  // Now replace the mso conditional tables which are trickier.
  // We can do a string replacement for the specific sections.
  
  // Section 2: Text is first (40%), Image is second (56%)
  // Section 3: Image is first (56%), Text is second (40%)

  // The easiest way is to split by "<!--[if mso]>" and then check what follows.
  const chunks = content.split('<!--[if mso]>');
  for (let i = 1; i < chunks.length; i++) {
    const chunk = chunks[i];
    if (chunk.includes('mobile-order-2') && chunk.indexOf('mobile-order-2') < chunk.indexOf('mobile-order-1') && chunk.indexOf('mobile-order-2') < 500) {
       // This chunk is followed by mobile-order-2 (Text)
       chunks[i] = chunk.replace(/width="48%"/, 'width="40%"');
    } 
    else if (chunk.includes('mobile-order-1') && chunk.indexOf('mobile-order-1') < 500) {
       // This chunk is followed by mobile-order-1 (Image)
       chunks[i] = chunk.replace(/width="48%"/, 'width="56%"');
    }
    // Handle the second part of the columns
    else if (chunk.includes('<td width="48%" valign="middle">')) {
       // Is the next div order-1 or order-2?
       const afterComment = chunk.split('<![endif]-->')[1];
       if (afterComment.includes('mobile-order-1')) {
          chunks[i] = chunk.replace(/width="48%"/, 'width="56%"');
       } else if (afterComment.includes('mobile-order-2')) {
          chunks[i] = chunk.replace(/width="48%"/, 'width="40%"');
       }
    }
  }
  content = chunks.join('<!--[if mso]>');

  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`Updated ${file}`);
}
