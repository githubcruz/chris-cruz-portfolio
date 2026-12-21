// An experiment is public only when published is true. Add a new record and
// its verified demo/media, real tools, approach, constraints and takeaways;
// the gallery, static detail pages and sitemap update.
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
      "Compare a measured reveal (650ms duration, 65ms stagger per word) with a quicker section-heading reveal (500ms duration, 22ms stagger).",
      "Use CSS timing and the same blue accent to focus the comparison on the motion rather than changing the typography.",
    ],
    constraints: [
      "Keep text selectable and provide a static alternative, on-demand replay, and support for reduced motion.",
    ],
    takeaways: [
      "Motion can emphasize a message, but it should remain clear with or without animation. The static version preserves the same hierarchy.",
      "Shorter delays suit smaller headings; longer reveals are best reserved for prominent moments.",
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
      "Use a radial mask to fade the texture at the edges.",
    ],
    constraints: [
      "The CSS-only pattern requires no image download, ignores pointer input, and disappears in forced-colors mode.",
    ],
    takeaways: [
      "Texture is most useful when it supports the content instead of becoming the focal point.",
      "CSS-only decorative effects can avoid an image download; they should never intercept input or convey necessary information.",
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
      "Use a CSS container query instead of a viewport breakpoint: the component stacks below 360px.",
      "Preview a horizontal layout and a stacked layout with the same text and information, using the width slider or preset buttons.",
    ],
    constraints: [
      "Cap the preview at its available width, so it fits narrow pages and phones. Preserve content order and support keyboard operation of the native controls.",
    ],
    takeaways: [
      "Reusable components should respond to their own surroundings, not just the device width. Layout can change without changing content order or semantics.",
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
      "Retain deterministic binary rows and use alternating CSS keyframe animations to create drift and shimmer.",
      "Allow visitors to compare a still frame with moving rows and adjust the intensity.",
    ],
    constraints: [
      "Motion starts paused and remains still when reduced motion is preferred. The decorative field ignores pointer input and is hidden in forced-colors mode.",
    ],
    takeaways: [
      "A decorative effect can be expressive in isolation without distracting from professional case studies. Motion controls give visitors a choice while preserving the idea.",
      "A repeating motif should cover its container at any screen width.",
    ],
  },
];

export const labExperiments = experiments.filter(experiment => experiment.published);
export const getLabExperiment = slug => labExperiments.find(experiment => experiment.slug === slug);
