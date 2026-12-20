# Portfolio Lab

The Lab is intentionally separate from client and professional case studies. Its current studies are runnable explorations of portfolio interface patterns, not shipped client products.

## Add an experiment

1. Prepare the actual media or demo. Original design footage, Figma/Stitch experiments, and small apps can all fit here; don't publish a placeholder.
2. Add a record to `src/data/labExperiments.js` (unique slug, title, category, description, tools, exploration, approach and takeaways).
3. Set `published: true` only after its media and copy are ready. The gallery, detail route and sitemap consume the same published list.
4. For a live demo, add a matching component in `src/components/lab/LabDemo.jsx` and a preview in `LabPreview.jsx`. Media alternatives:
   - `{ type: "image", src, alt, width, height, caption }`
   - `{ type: "video", src, poster, alt, caption, captions, transcript }` (use accessible captions for spoken content; never autoplay).
   - Optionally use `cover: { src, alt }` on any media record for a custom gallery thumbnail.
5. Optionally add `links: [{ label, href }]` for a verified live demo, GitHub repository or LinkedIn post.
6. Run the production build, then the Lab audit below.

Only categories with published studies appear in the gallery. AI design and Apps are ready as categories when verified work is available. To add a Figma or Stitch study, use the actual demo/recording and the genuine prompt, iteration notes and limitations rather than invented results.

## Test

With a production build running, install Playwright as described in `scripts/audit-portfolio.mjs`, then run:

```sh
node scripts/audit-lab.mjs http://localhost:3000
node scripts/audit-visual-refinement.mjs http://localhost:3000
```

The Lab audit covers the gallery and detail routes, narrow and wide layouts, six-destination mobile navigation, active navigation, filter and demo controls, accessibility preferences and metadata. The existing visual refinement audit covers regressions on the wider portfolio.
