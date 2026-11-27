const fs = require('fs');
const path = require('path');

const templatesDir = '/Users/mega/working/cubix/skyhighdesignsofficial/skyhighdesigns/app/newsletter/templates';
if (!fs.existsSync(templatesDir)) {
  fs.mkdirSync(templatesDir, { recursive: true });
}

const originalFile = '/Users/mega/working/cubix/skyhighdesignsofficial/skyhighdesigns/app/newsletter/[service]/NewsletterPreview.jsx';
const originalContent = fs.readFileSync(originalFile, 'utf8');

const generateComponent = (name, isFigmaDarkFlag) => {
  let contentHtmlBlock = '';
  
  if (isFigmaDarkFlag) {
    const start = originalContent.indexOf('    // ─── DARK FIGMA LAYOUT ───');
    const end = originalContent.indexOf('    } else {');
    contentHtmlBlock = originalContent.substring(start, end);
  } else {
    const start = originalContent.indexOf('    // ─── LIGHT ORIGINAL LAYOUT ───');
    const end = originalContent.indexOf('    const baseHtmlBottom');
    contentHtmlBlock = originalContent.substring(start, end).replace(/\s*\}\s*$/, '');
  }

  const variablesStart = originalContent.indexOf('const getHtmlContent = (absolute = false) => {') + 'const getHtmlContent = (absolute = false) => {'.length;
  const variablesEnd = originalContent.indexOf('let contentHtml = "";');
  let varsBlock = originalContent.substring(variablesStart, variablesEnd);

  varsBlock = varsBlock.replace(/const isFigmaDark = .*?;/, 'const isFigmaDark = ' + isFigmaDarkFlag + ';');

  const bottomStart = originalContent.indexOf('const baseHtmlBottom = `');
  const bottomEnd = originalContent.indexOf('return baseHtmlTop + contentHtml + baseHtmlBottom;');
  const bottomBlock = originalContent.substring(bottomStart, bottomEnd);

  const componentStr = `"use client";

import React from "react";
import PreviewWrapper from "../components/PreviewWrapper";

export default function ${name}({ initialData }) {
  const getHtml = (absolute = false) => {
${varsBlock}
    let contentHtml = "";
${contentHtmlBlock}
${bottomBlock}
    return baseHtmlTop + contentHtml + baseHtmlBottom;
  };

  return <PreviewWrapper getHtml={getHtml} />;
}
`;

  fs.writeFileSync(path.join(templatesDir, `${name}.jsx`), componentStr);
};

generateComponent('WebsiteDesignDark', true);
generateComponent('WebsiteDevelopment', false);
generateComponent('AppDevelopment', false);
generateComponent('LogoDesign', false);
generateComponent('SocialMedia', false);
generateComponent('SEO', false);
