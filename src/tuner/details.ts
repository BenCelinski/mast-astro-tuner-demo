/**
 * The Details phase of the tuner: which tokens get a visual control.
 *
 * Unlike dials, these controls edit tokens.css directly. Save rewrites
 * each changed `--token: value;` line in its editable top half. Keep
 * this list to the essentials — anything richer (gradients, shadows,
 * animated states, new webfonts, new variants) is quicker for a person
 * or an agent to write in the CSS itself, and each group's `beyond`
 * line says so in the panel.
 *
 * Adding a control: append it to a group. `token` must be a custom
 * property defined in the top half of tokens.css.
 */

/** Theme roles offered wherever a control picks a color by reference. */
export const THEME_REFS = [
  "--theme-accent",
  "--theme-accent-dark",
  "--theme-text",
  "--theme-background",
  "--theme-border",
] as const;

export type DetailControl =
  /** Every --color-* swatch in the raw palette, editable, plus "Add". */
  | { type: "palette"; label: string }
  /** `var(--x)`: a palette color, or a theme role if `theme`. */
  | { type: "ref"; token: string; label: string; theme?: boolean }
  /**
   * One palette color for light mode and one for dark:
   * `light-dark(var(--a), var(--b))`, or `var(--a)` when they match.
   */
  | { type: "pair"; token: string; label: string }
  /** A font stack. */
  | { type: "font"; token: string; label: string }
  /** A length with a unit; several tokens move together if listed. */
  | {
      type: "length";
      token: string | string[];
      label: string;
      unit: "px" | "rem" | "em" | "vw";
      min: number;
      max: number;
      step: number;
    }
  /** A unitless number, e.g. a font weight. */
  | {
      type: "number";
      token: string | string[];
      label: string;
      min: number;
      max: number;
      step: number;
    }
  /**
   * A radius that either follows the Softness dial
   * (`calc(<full> * var(--dial-softness))`) or is fixed.
   */
  | { type: "radius"; token: string; label: string; full: string }
  /**
   * A unitless rem number (a fluid min/max pair, --fluid-max) shown and
   * dragged in px. Stored as px / 16, so tokens.css keeps its format.
   */
  | {
      type: "px";
      token: string | string[];
      label: string;
      min: number;
      max: number;
      step: number;
      /** Store as `<px/16>rem` instead of a unitless number. */
      suffix?: "rem";
    }
  /** A spacing rule: picks one step of the --space-* scale. */
  | { type: "step"; token: string; label: string }
  /** A choice dial from src/dials.ts that belongs to this phase. */
  | { type: "dial"; name: string };

export interface DetailGroup {
  group: string;
  controls: DetailControl[];
  /** What to do for anything past these controls. */
  beyond: string;
}

/** Font stacks offered in the font menus. Any stack can be typed in. */
export const FONT_STACKS = [
  { label: "General Sans", value: '"General Sans", Arial, sans-serif' },
  { label: "System sans", value: "system-ui, sans-serif" },
  {
    label: "Helvetica",
    value: '"Helvetica Neue", Helvetica, Arial, sans-serif',
  },
  { label: "Georgia", value: 'Georgia, "Times New Roman", serif' },
  { label: "System serif", value: "ui-serif, Georgia, serif" },
  { label: "Monospace", value: "ui-monospace, Menlo, Consolas, monospace" },
];

export const details: DetailGroup[] = [
  {
    group: "Colours: palette",
    controls: [{ type: "palette", label: "Palette" }],
    beyond:
      "Gradients, tints, or a color that only some sections use are better as tokens your agent adds to tokens.css.",
  },
  {
    group: "Colours: roles",
    controls: [
      { type: "pair", token: "--theme-background", label: "Background" },
      { type: "pair", token: "--theme-text", label: "Text" },
      { type: "pair", token: "--theme-border", label: "Border" },
      {
        type: "pair",
        token: "--theme-background-alt",
        label: "Alt section background",
      },
      { type: "pair", token: "--theme-accent", label: "Accent" },
      { type: "pair", token: "--theme-accent-dark", label: "Accent, darker" },
    ],
    beyond:
      "Components color themselves from these roles, so a palette change shows up everywhere. A new role (a success color, a second accent) is a token for your agent to add.",
  },
  {
    group: "Typography: fonts & weights",
    controls: [
      { type: "font", token: "--font-heading", label: "Heading font" },
      { type: "font", token: "--font-body", label: "Body font" },
      {
        type: "number",
        token: [
          "--h1-weight",
          "--h2-weight",
          "--h3-weight",
          "--h4-weight",
          "--h5-weight",
          "--h6-weight",
        ],
        label: "Heading weight",
        min: 300,
        max: 800,
        step: 100,
      },
      {
        type: "number",
        token: "--paragraph-weight",
        label: "Body weight",
        min: 300,
        max: 700,
        step: 100,
      },
    ],
    beyond:
      "Sizes are in the next group. A new webfont, or weights the font files don't include yet, means adding the files: ask your agent.",
  },
  {
    group: "Typography: sizes",
    controls: [
      {
        type: "px",
        token: "--h1-size-min",
        label: "H1, mobile (320px)",
        min: 24,
        max: 120,
        step: 1,
      },
      {
        type: "px",
        token: "--h1-size-max",
        label: "H1, desktop (1440px)",
        min: 24,
        max: 120,
        step: 1,
      },
      {
        type: "px",
        token: "--h2-size-min",
        label: "H2, mobile (320px)",
        min: 20,
        max: 96,
        step: 1,
      },
      {
        type: "px",
        token: "--h2-size-max",
        label: "H2, desktop (1440px)",
        min: 20,
        max: 96,
        step: 1,
      },
      {
        type: "px",
        token: "--h3-size-min",
        label: "H3, mobile (320px)",
        min: 16,
        max: 64,
        step: 1,
      },
      {
        type: "px",
        token: "--h3-size-max",
        label: "H3, desktop (1440px)",
        min: 16,
        max: 64,
        step: 1,
      },
      {
        type: "px",
        token: "--h4-size-min",
        label: "H4, mobile (320px)",
        min: 14,
        max: 48,
        step: 1,
      },
      {
        type: "px",
        token: "--h4-size-max",
        label: "H4, desktop (1440px)",
        min: 14,
        max: 48,
        step: 1,
      },
      {
        type: "px",
        token: "--h5-size-min",
        label: "H5, mobile (320px)",
        min: 12,
        max: 36,
        step: 1,
      },
      {
        type: "px",
        token: "--h5-size-max",
        label: "H5, desktop (1440px)",
        min: 12,
        max: 36,
        step: 1,
      },
      {
        type: "px",
        token: "--h6-size-min",
        label: "H6, mobile (320px)",
        min: 10,
        max: 28,
        step: 1,
      },
      {
        type: "px",
        token: "--h6-size-max",
        label: "H6, desktop (1440px)",
        min: 10,
        max: 28,
        step: 1,
      },
      {
        type: "px",
        token: "--paragraph-xl-size-min",
        label: "Text XL, mobile (320px)",
        min: 14,
        max: 32,
        step: 1,
      },
      {
        type: "px",
        token: "--paragraph-xl-size-max",
        label: "Text XL, desktop (1440px)",
        min: 14,
        max: 32,
        step: 1,
      },
      {
        type: "px",
        token: "--paragraph-lg-size-min",
        label: "Text LG, mobile (320px)",
        min: 13,
        max: 28,
        step: 1,
      },
      {
        type: "px",
        token: "--paragraph-lg-size-max",
        label: "Text LG, desktop (1440px)",
        min: 13,
        max: 28,
        step: 1,
      },
      {
        type: "px",
        token: "--paragraph-size-min",
        label: "Text, mobile (320px)",
        min: 12,
        max: 24,
        step: 1,
      },
      {
        type: "px",
        token: "--paragraph-size-max",
        label: "Text, desktop (1440px)",
        min: 12,
        max: 24,
        step: 1,
      },
      {
        type: "px",
        token: "--paragraph-sm-size-min",
        label: "Text SM, mobile (320px)",
        min: 10,
        max: 20,
        step: 1,
      },
      {
        type: "px",
        token: "--paragraph-sm-size-max",
        label: "Text SM, desktop (1440px)",
        min: 10,
        max: 20,
        step: 1,
      },
      {
        type: "px",
        token: "--eyebrow-size-min",
        label: "Eyebrow, mobile (320px)",
        min: 9,
        max: 18,
        step: 1,
      },
      {
        type: "px",
        token: "--eyebrow-size-max",
        label: "Eyebrow, desktop (1440px)",
        min: 9,
        max: 18,
        step: 1,
      },
    ],
    beyond:
      "Set each style in px at the smallest screen (320px) and the largest (1440px); it scales fluidly in between (the clamp() maths is generated in tokens.css).",
  },
  {
    group: "Spacing scale",
    controls: [
      {
        type: "px",
        token: "--space-1",
        label: "space-1",
        min: 0,
        max: 16,
        step: 1,
        suffix: "rem",
      },
      {
        type: "px",
        token: "--space-2",
        label: "space-2",
        min: 0,
        max: 24,
        step: 1,
        suffix: "rem",
      },
      {
        type: "px",
        token: "--space-3",
        label: "space-3",
        min: 4,
        max: 32,
        step: 1,
        suffix: "rem",
      },
      {
        type: "px",
        token: "--space-4",
        label: "space-4",
        min: 4,
        max: 40,
        step: 1,
        suffix: "rem",
      },
      {
        type: "px",
        token: "--space-5",
        label: "space-5",
        min: 8,
        max: 56,
        step: 1,
        suffix: "rem",
      },
      {
        type: "px",
        token: "--space-6",
        label: "space-6",
        min: 8,
        max: 72,
        step: 1,
        suffix: "rem",
      },
      {
        type: "px",
        token: "--space-7",
        label: "space-7",
        min: 16,
        max: 96,
        step: 1,
        suffix: "rem",
      },
      {
        type: "px",
        token: "--space-8",
        label: "space-8",
        min: 24,
        max: 128,
        step: 1,
        suffix: "rem",
      },
      {
        type: "px",
        token: "--space-9",
        label: "space-9",
        min: 32,
        max: 200,
        step: 1,
        suffix: "rem",
      },
    ],
    beyond:
      "The only raw spacing values in the system. Rules, grid gaps and margin utilities (u-mt-*, u-mb-*) all pick a step from here, so changing a step moves everything that uses it.",
  },
  {
    group: "Spacing rules",
    controls: [
      { type: "step", token: "--gap-eyebrow-heading", label: "Eyebrow → heading" },
      { type: "step", token: "--gap-heading-text", label: "Heading → text" },
      { type: "step", token: "--gap-text-text", label: "Text → text" },
      { type: "step", token: "--gap-text-buttons", label: "Text → buttons, intro → content" },
      { type: "step", token: "--gap-buttons", label: "Between buttons" },
      { type: "step", token: "--grid-gap-main", label: "Grid gap, main" },
      { type: "step", token: "--grid-gap-md", label: "Grid gap, medium" },
      { type: "step", token: "--grid-gap-sm", label: "Grid gap, small" },
    ],
    beyond:
      "Each rule picks a step from the scale. Text → buttons is also the gap a medium Spacer leaves. A new rule (say, card → card) is a token in tokens.css: ask your agent.",
  },
  {
    group: "Layout",
    controls: [
      {
        type: "px",
        token: "--section-padding-min",
        label: "Section padding, mobile",
        min: 16,
        max: 160,
        step: 1,
      },
      {
        type: "px",
        token: "--section-padding-max",
        label: "Section padding, desktop",
        min: 16,
        max: 240,
        step: 1,
      },
      {
        type: "px",
        token: "--card-padding-min",
        label: "Card padding, mobile",
        min: 8,
        max: 64,
        step: 1,
      },
      {
        type: "px",
        token: "--card-padding-max",
        label: "Card padding, desktop",
        min: 8,
        max: 96,
        step: 1,
      },
      {
        type: "px",
        token: "--fluid-max",
        label: "Container max width",
        min: 960,
        max: 1920,
        step: 10,
      },
      {
        type: "length",
        token: "--container-gutter",
        label: "Container side gutter",
        unit: "vw",
        min: 2,
        max: 10,
        step: 0.5,
      },
    ],
    beyond:
      "Section and card padding are fluid between the mobile and desktop values. Container max width is also the screen width where fluid sizes stop growing.",
  },
  {
    group: "Components: buttons",
    controls: [
      {
        type: "radius",
        token: "--button-border-radius",
        label: "Radius",
        full: "1.25rem",
      },
      {
        type: "length",
        token: "--button-padding-vertical",
        label: "Padding, vertical",
        unit: "em",
        min: 0.3,
        max: 1.5,
        step: 0.05,
      },
      {
        type: "length",
        token: "--button-padding-horizontal",
        label: "Padding, horizontal",
        unit: "em",
        min: 0.5,
        max: 3,
        step: 0.1,
      },
      {
        type: "number",
        token: "--button-weight",
        label: "Weight",
        min: 300,
        max: 700,
        step: 100,
      },
      { type: "ref", token: "--button-bg", label: "Fill", theme: true },
      { type: "ref", token: "--button-text", label: "Label", theme: true },
      {
        type: "ref",
        token: "--button-bg-hover",
        label: "Fill on hover",
        theme: true,
      },
      {
        type: "ref",
        token: "--button-secondary-border",
        label: "Secondary outline",
        theme: true,
      },
    ],
    beyond:
      "Shadows, gradients, icon animations, or a new variant (cc-ghost, cc-large…) are better written in components.css. Ask your agent.",
  },
  {
    group: "Components: cards",
    controls: [
      {
        type: "radius",
        token: "--card-border-radius",
        label: "Radius",
        full: "1.25rem",
      },
    ],
    beyond: "Card padding is under Spacing & layout.",
  },
  {
    group: "Components: inputs",
    controls: [
      {
        type: "radius",
        token: "--input-border-radius",
        label: "Radius",
        full: "1.25rem",
      },
      {
        type: "ref",
        token: "--input-border-color",
        label: "Border",
        theme: true,
      },
      {
        type: "ref",
        token: "--input-border-focus",
        label: "Border on focus",
        theme: true,
      },
      {
        type: "number",
        token: "--input-label-weight",
        label: "Label weight",
        min: 300,
        max: 700,
        step: 100,
      },
    ],
    beyond:
      "Floating-label behavior, validation states, and custom selects are component work. Ask your agent.",
  },
  {
    group: "Components: focus",
    controls: [
      { type: "ref", token: "--focus-color", label: "Color", theme: true },
      {
        type: "length",
        token: "--focus-width",
        label: "Width",
        unit: "px",
        min: 1,
        max: 4,
        step: 1,
      },
      {
        type: "length",
        token: "--focus-offset",
        label: "Offset",
        unit: "px",
        min: 0,
        max: 6,
        step: 1,
      },
    ],
    beyond:
      "The ring is shared by every focusable component. Per-component focus styles belong in components.css.",
  },
  {
    group: "Components: icons",
    controls: [{ type: "dial", name: "iconWeight" }],
    beyond:
      "Icons are Phosphor, inlined at build time. A custom icon set is a change to Icon.astro: ask your agent.",
  },
];
