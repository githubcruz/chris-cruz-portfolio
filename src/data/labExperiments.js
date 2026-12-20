// An experiment is public only when published is true. Add a new record and
// its verified demo/media; the gallery, static detail pages and sitemap update.
export const labCategories = ["AI design", "Creative coding", "Motion", "Experimental UI", "Apps"];

const experiments = [
  {
    slug: "type-in-motion",
    title: "Type in motion",
    category: "Motion",
    tools: ["React", "CSS", "Google Sans Flex"],
    published: true,
    description: "A closer look at how staggered text reveals change the feeling of a headline.",
    media: { type: "demo", key: "motion" },
    exploration: "How can text feel expressive without slowing down reading? This interactive study isolates the word-by-word reveal used throughout the portfolio.",
    approach: [
      "Compare the primary headline's measured stagger with a faster section-heading reveal.",
      "Keep the underlying text selectable and use the same blue accent in each variation.",
      "Provide replay on demand and honor the visitor's reduced-motion preference.",
    ],
    takeaways: [
      "Motion can emphasize a message, but the message should remain clear without it.",
      "Shorter delays suit smaller headings; longer reveals are best reserved for prominent moments.",
      "A static alternative should preserve the same hierarchy and visual intent.",
    ],
  },
  {
    slug: "dot-field",
    title: "A quieter canvas",
    category: "Creative coding",
    tools: ["CSS gradients", "React"],
    published: true,
    description: "Explore how density, contrast and a soft fade can make a background feel intentional.",
    media: { type: "demo", key: "dots" },
    exploration: "Can a background add a little character without competing with the work? This study turns the homepage's decorative dot field into a small adjustable canvas.",
    approach: [
      "Build a repeating dot pattern with a radial CSS gradient, rather than an image.",
      "Adjust the grid spacing and opacity to compare subtle and more visible treatments.",
      "Use a radial mask to fade the texture at the edges; remove it in forced-colors mode.",
    ],
    takeaways: [
      "Texture is most useful when it supports the content instead of becoming the focal point.",
      "CSS-only treatments avoid an additional image download.",
      "Decorative effects should never intercept input or convey necessary information.",
    ],
  },
  {
    slug: "responsive-patterns",
    title: "Responsive patterns",
    category: "Experimental UI",
    tools: ["CSS container queries", "React"],
    published: true,
    description: "Resize a component to see how its internal layout adapts to available space.",
    media: { type: "demo", key: "responsive" },
    exploration: "A component can appear in a wide dashboard, a small sidebar or a phone. This prototype explores how the same content can rearrange itself according to the space it receives.",
    approach: [
      "Use a container query instead of a viewport breakpoint to adapt the component.",
      "Preview a horizontal layout and a stacked layout with the same text and information.",
      "Keep the sample readable when it is placed inside a narrow page or on a phone.",
    ],
    takeaways: [
      "Reusable components should respond to their own surroundings, not just the device width.",
      "Layout can change without changing content order or semantics.",
      "Testing the narrowest supported container exposes problems that a desktop mockup can hide.",
    ],
  },
  {
    slug: "binary-signal",
    title: "Binary signal",
    category: "Creative coding",
    tools: ["CSS animation", "React"],
    published: true,
    description: "The original portfolio's drifting binary accent, reimagined as an adjustable motion study.",
    media: { type: "demo", key: "binary" },
    exploration: "An earlier version of the portfolio revealed this binary texture at the edges of the page during overscroll. Here it has its own space to explore the relationship between atmosphere and readability.",
    approach: [
      "Retain the deterministic binary rows and alternating motion of the original effect.",
      "Allow visitors to compare a still frame with drifting, shimmering rows and adjust the intensity.",
      "Keep the animation opt-in and disable movement when reduced motion is preferred.",
    ],
    takeaways: [
      "A decorative effect can be expressive in isolation without distracting from professional case studies.",
      "A repeating motif should cover its container at any screen width.",
      "Motion controls give visitors a choice while preserving the visual idea.",
    ],
  },
];

export const labExperiments = experiments.filter(experiment => experiment.published);
export const getLabExperiment = slug => labExperiments.find(experiment => experiment.slug === slug);
