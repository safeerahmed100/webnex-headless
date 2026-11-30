# Editable content (developer notes)

Every piece of text, link, image, alt text and heading level in the section components is read through small helpers, with the original value written right next to it as the fallback:

```jsx
const ct = useCt();
<HeadingTag ck="seo-section/hero:1" tag="h1" className="…">
  {ct("seo-section/hero:2", "SEO Services")}
</HeadingTag>
<img src={ct("seo-section/hero:10", "/assets/hero.png")} alt={ct("seo-section/hero:11", "Hero")} />

const features = useContentList("seo-section/features:1", features__d);   // array of objects
const plans = useContentListGroup("lib/packagesData:1", packagesData__d);  // { logo: [...], seo: [...] }
```

- Keys are `<component file id>:<n>`. They are stable: never renumber them, or the text saved in WordPress for that key stops applying.
- `app/**/page.js` wraps the page in `<ContentProvider content={await getPageContentMap(PAGE_PATH)}>`; `app/layout.js` wraps the whole site with the values of the WordPress page `/site-content` (header, footer, pop-ups, packages, portfolio lists, tracking IDs).
- WordPress only sends values that differ from the code, so a build without WordPress (`NEXT_PUBLIC_WORDPRESS_URL` empty) renders exactly the original site.
- Lists: rows from WordPress replace the list. Rows past the original length are new items: they borrow icons/colours/images from the original items in turn, and their text starts empty. Fields named in the schema as `lines` (string arrays such as package features) are one-per-line text in WordPress.

## Adding or changing sections

1. Write the component as usual, with plain text in the JSX.
2. Run `npm run content:make-editable`. It converts new text, links, images, headings and module-level lists to the helpers, continuing the numbering. It is safe to run repeatedly (already-converted code is left alone).
3. `npm run build` regenerates `public/content-schema.json` (the `prebuild` step, also `npm run content:schema`). The schema lists every page's sections in render order with labels, kinds and defaults.
4. After the next publish, the WordPress plugin reads the new schema from the website folder and shows the new fields. Run **Import website content** to prefill them (optional: empty fields show the code text anyway).

Rules for what gets converted live in `scripts/content/content-rules.cjs` (skipped folders/files, which props count as content, shared data modules in `lib/`). Text that can't be converted safely (computed strings, lists used outside components) is reported by the codemod and stays in the code.

## Shared data

`lib/packagesData.js`, `lib/websitePortfolioData.js` and `lib/appPortfolioData.js` are edited once on the Site-wide content page and apply everywhere they are imported (see `DATA_MODULES` in `content-rules.cjs`).
