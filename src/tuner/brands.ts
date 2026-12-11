/**
 * Brand aesthetics: the Brand phase of the tuner.
 *
 * Each one is a named archetype from the brand application framework
 * (first associated feeling + rules) plus the token values that express
 * it. Clicking one in /tuner previews its values live; Save writes them
 * to tokens.css like any Details change, and records the choice in
 * `--brand-aesthetic` so agents (and the Training phase) know which
 * rules apply.
 *
 * The palettes are illustrative starting points, not client colours:
 * swap in the brand's real colours in Details afterwards.
 *
 * Adding one: copy an entry. Keys of `tokens` must be tokens in the
 * top half of tokens.css, or new `--color-*` palette colours. Sizes are
 * unitless rem (px / 16), like the fluid pairs in tokens.css.
 */

export interface Brand {
  /** Saved as --brand-aesthetic. Lowercase, dashes. */
  id: string;
  /** Archetype code + name, as in the framework. */
  name: string;
  /** First associated feeling. */
  feeling: string;
  /** One line: who it's for. */
  useFor: string;
  /** How colour, type, layout and buttons behave. Shown in the panel. */
  rules: string[];
  tokens: Record<string, string>;
}

const rem = (px: number) => String(Number((px / 16).toFixed(4)));

export const brands: Brand[] = [
  {
    id: "3a-minimal-premium",
    name: "3A · Minimal Premium",
    feeling: "Minimal: sharp, premium, elegant",
    useFor: "Premium landing pages, design and tech studios, authority brands.",
    rules: [
      "80–90% near-pure black and white in roughly equal parts.",
      "One accent colour only, for the remaining 5–10%: buttons on hover, highlighters, small accents. Its scarcity is the whole effect.",
      "Body black is a hair lighter than section black.",
      "Big, light headings with few sizes; strong hierarchy.",
      "Big spacing, big images. Must not look boxed or stripy.",
      "Buttons are black and white, or the single accent made very prominent.",
    ],
    tokens: {
      "--brand-aesthetic": "3a-minimal-premium",
      "--color-brand-base": "#fafafa",
      "--color-brand-ink": "#0f0f0f",
      "--color-brand-accent": "#c8ff55",
      "--color-brand-surface": "#ededea",
      "--color-brand-surface-dark": "#1a1a1a",
      "--color-brand-muted": "#737370",
      "--theme-background":
        "light-dark(var(--color-brand-base), var(--color-brand-ink))",
      "--theme-background-alt":
        "light-dark(var(--color-brand-surface), var(--color-brand-surface-dark))",
      "--theme-text": "light-dark(var(--color-brand-ink), var(--color-brand-base))",
      "--theme-accent": "light-dark(var(--color-brand-ink), var(--color-brand-base))",
      "--theme-accent-dark": "var(--color-brand-accent)",
      "--theme-border": "var(--color-brand-muted)",
      "--button-text": "light-dark(var(--color-brand-base), var(--color-brand-ink))",
      "--font-heading": '"Helvetica Neue", Helvetica, Arial, sans-serif',
      "--heading-transform": "none",
      "--h1-weight": "300",
      "--h2-weight": "300",
      "--h3-weight": "400",
      "--h1-size-min": rem(44),
      "--h1-size-max": rem(104),
      "--h2-size-min": rem(32),
      "--h2-size-max": rem(64),
      "--paragraph-size-min": rem(15),
      "--paragraph-size-max": rem(17),
      "--button-border-radius": "0rem",
      "--card-border-radius": "0rem",
      "--input-border-radius": "0rem",
      "--section-padding-min": rem(64),
      "--section-padding-max": rem(160),
    },
  },
  {
    id: "3d-warm-trustworthy",
    name: "3D-warm · Warm Trustworthy",
    feeling: "Warm and trustworthy: inviting, established",
    useFor: "Warm coaches, community and membership orgs, friendly-but-established services.",
    rules: [
      "One dominant brand hue in light, mid and dark shades, used proportionately: not scarce like 3A, not flooded like 4B.",
      "Tinted off-white base; some sections in the light brand shade, many in the dark one.",
      "Text can be the dark brand shade instead of black.",
      "Bold, uppercase, slightly funky headings; mix the main brand colour into parts of headings.",
      "Supporting accents share the brand's temperature.",
      "One clear CTA: buttons in the main brand colour or its dark shade.",
    ],
    tokens: {
      "--brand-aesthetic": "3d-warm-trustworthy",
      "--color-brand-base": "#f9f6f3",
      "--color-brand-ink": "#2a2139",
      "--color-brand-accent": "#9b4df5",
      "--color-brand-surface": "#c8a2f8",
      "--color-brand-surface-dark": "#3f0081",
      "--color-brand-muted": "#c8a2f8",
      "--theme-background":
        "light-dark(var(--color-brand-base), var(--color-brand-ink))",
      "--theme-background-alt":
        "light-dark(var(--color-brand-surface), var(--color-brand-surface-dark))",
      "--theme-text": "light-dark(var(--color-brand-surface-dark), var(--color-brand-base))",
      "--theme-accent": "var(--color-brand-accent)",
      "--theme-accent-dark": "var(--color-brand-surface-dark)",
      "--theme-border": "var(--color-brand-muted)",
      "--button-text": "#ffffff",
      "--font-heading": 'Impact, "Arial Narrow Bold", "Helvetica Neue", sans-serif',
      "--heading-transform": "uppercase",
      "--h1-weight": "400",
      "--h2-weight": "400",
      "--h3-weight": "400",
      "--h1-size-min": rem(44),
      "--h1-size-max": rem(96),
      "--h2-size-min": rem(34),
      "--h2-size-max": rem(64),
      "--paragraph-size-min": rem(15),
      "--paragraph-size-max": rem(17),
      "--button-border-radius": "0.375rem",
      "--card-border-radius": "1.25rem",
      "--input-border-radius": "0.375rem",
      "--section-padding-min": rem(56),
      "--section-padding-max": rem(112),
    },
  },
  {
    id: "4a-dark-mode-sharp",
    name: "4A · Dark-Mode Sharp",
    feeling: "Sharp: bold, often elegant",
    useFor: "Automotive, fitness, tech and design studios, developer tools.",
    rules: [
      "All-dark backgrounds, white and grey text.",
      "One bright brand colour, scarce (5–10%) but loud on the dark field. White + black + brand is enough.",
      "At most one or two greyscale supports.",
      "Big type: uppercase and bold mixed with regular.",
      "Sharp and spacious; interactions and assets are rewarded.",
      "Buttons are the bright brand colour.",
    ],
    tokens: {
      "--brand-aesthetic": "4a-dark-mode-sharp",
      "--color-brand-base": "#ffffff",
      "--color-brand-ink": "#0c0c0c",
      "--color-brand-accent": "#ff76a2",
      "--color-brand-surface": "#181818",
      "--color-brand-surface-dark": "#181818",
      "--color-brand-muted": "#3a3a3a",
      "--theme-background": "var(--color-brand-ink)",
      "--theme-background-alt": "var(--color-brand-surface)",
      "--theme-text": "var(--color-brand-base)",
      "--theme-accent": "var(--color-brand-accent)",
      "--theme-accent-dark": "var(--color-brand-base)",
      "--theme-border": "var(--color-brand-muted)",
      "--button-text": "var(--color-brand-ink)",
      "--font-heading": '"Helvetica Neue", Helvetica, Arial, sans-serif',
      "--heading-transform": "uppercase",
      "--h1-weight": "700",
      "--h2-weight": "700",
      "--h3-weight": "500",
      "--h1-size-min": rem(48),
      "--h1-size-max": rem(120),
      "--h2-size-min": rem(32),
      "--h2-size-max": rem(72),
      "--paragraph-size-min": rem(15),
      "--paragraph-size-max": rem(17),
      "--button-border-radius": "0.125rem",
      "--card-border-radius": "0.25rem",
      "--input-border-radius": "0.125rem",
      "--section-padding-min": rem(64),
      "--section-padding-max": rem(144),
    },
  },
];
