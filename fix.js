const fs = require('fs');
const path = '/Users/mega/working/cubix/skyhighdesignsofficial/skyhighdesigns/app/newsletter/[service]/NewsletterPreview.jsx';
let content = fs.readFileSync(path, 'utf8');
content = content.replace(/\\\$/g, '$');
fs.writeFileSync(path, content);
