/**
 * Ultramarine: warm near-black, one loud ultramarine blue, light Inter
 * headlines over Mona Sans text with IBM Plex Mono labels, tight corners,
 * flat panels, a dithered wing over a new chat, and the wing's dots and inks
 * on the rest of the app.
 *
 * One theme, light and dark, registered through the Desktop plugin SDK. The look
 * comes from the "Hermes Desktop" design references in
 * ../references/hermes-desktop (colours and type counted from that source).
 *
 * Nearly everything goes through the SDK's theme fields and the app's own CSS
 * variables: the redesigned shell's --portal-* tokens (type, shape, surfaces,
 * brand) and its artwork layer (--artwork-*), which it leaves empty. Some rules
 * lean on app markup by class, not SDK API: `.portal-page-hero` takes the grain
 * band off, and the "Print details" rules (page rule, selected rows, your
 * messages, red/green offset) use the page-header, nav-row, session-row,
 * user-message and tab-indicator classes. If a Desktop update renames one, that
 * detail goes back to the app's look and nothing else changes.
 *
 * Two scripts. The new-chat wing (see "The wing" below): the app's own wing art,
 * read once from the app's stylesheet, dithered on a WebGL canvas in the
 * plugin's own layer in <body>. The theme's CSS names the new chat and its
 * composer as CSS anchors and the layer follows them, so the script never looks
 * up or changes the app's markup. And the print inks (see "Print inks"), which
 * draw the dot tiles and the rule for the CSS. Built against Hermes Desktop at
 * hermes-agent d66d7495aa (2026-12-04).
 *
 * Mona Sans ships inside the app. Inter and IBM Plex Mono come from Google
 * Fonts (one stylesheet request when the theme is applied); offline, headlines
 * fall back to Mona Sans and labels to the system mono.
 */

import { THEMES_AREA } from '@hermes/plugin-sdk'

const PLUGIN = { id: 'ultramarine', name: 'Ultramarine' }

const NAME = 'ultramarine'

// The theme itself, or an accent retint of it: picking an accent colour renames the
// active theme to `ultramarine-accent-<hex>`.
const T = `:root:is([data-hermes-theme="${NAME}"], [data-hermes-theme^="${NAME}-accent-"])`

/* ── Palette ─────────────────────────────────────────────────────────────── */

// Dark is the reference. Light is derived from it: the same warm greys turned
// over, and the ultramarine used at full strength, which reads 8.3:1 on the
// light ground. In dark the brand blue is too deep for strokes (2.0:1 on the
// ground), so `primary` (links and refs), focus rings, the streaming cursor and
// selection use the reference's link blue there. Filled buttons keep the deep
// blue in both modes: the redesigned shell paints them from its own brand token
// (#0000F2), and the classic shell's loud fills deepen `primary` until white
// text clears AA.
const INK = {
  blue: '#0000F2',
  link: '#7FA2FF',
  linkHover: '#A9C0FF',
  attention: '#EDFF45'
}

const DARK = {
  background: '#141412',
  foreground: '#F3F3EE',
  card: '#1B1B19',
  cardForeground: '#F3F3EE',
  muted: '#232321',
  mutedForeground: '#A6A69E',
  popover: '#1B1B19',
  popoverForeground: '#F3F3EE',
  primary: INK.link,
  primaryForeground: '#0A0A14',
  secondary: '#232321',
  secondaryForeground: '#F3F3EE',
  accent: '#232321',
  accentForeground: '#F3F3EE',
  border: '#2F2F2C',
  input: '#3A3A36',
  ring: INK.link,
  midground: INK.link,
  midgroundForeground: '#0A0A14',
  composerRing: INK.link,
  destructive: '#FF6B5E',
  destructiveForeground: '#141412',
  sidebarBackground: '#171715',
  sidebarBorder: '#2F2F2C',
  userBubble: '#232321',
  userBubbleBorder: '#2F2F2C'
}

const LIGHT = {
  background: '#F4F4EF',
  foreground: '#141412',
  card: '#FBFBF8',
  cardForeground: '#141412',
  muted: '#EAEAE4',
  mutedForeground: '#5E5E57',
  popover: '#FBFBF8',
  popoverForeground: '#141412',
  primary: INK.blue,
  primaryForeground: '#FFFFFF',
  secondary: '#EAEAE4',
  secondaryForeground: '#141412',
  accent: '#E4E4DD',
  accentForeground: '#141412',
  border: '#DCDCD5',
  input: '#CFCFC7',
  ring: INK.blue,
  midground: INK.blue,
  midgroundForeground: '#FFFFFF',
  composerRing: INK.blue,
  destructive: '#C8322F',
  destructiveForeground: '#FFFFFF',
  sidebarBackground: '#EFEFEA',
  sidebarBorder: '#DCDCD5',
  userBubble: '#EAEAE4',
  userBubbleBorder: '#DCDCD5'
}

const DARK_TERMINAL = {
  foreground: '#F3F3EE',
  cursor: INK.link,
  selectionBackground: '#7FA2FF40',
  black: '#141412',
  red: '#FF6B5E',
  green: '#7ED79B',
  yellow: INK.attention,
  blue: INK.link,
  magenta: '#B9A2FF',
  cyan: '#6FD3E0',
  white: '#C9C9C2',
  brightBlack: '#6B6B65',
  brightRed: '#FF8F85',
  brightGreen: '#A2E6B7',
  brightYellow: '#F4FF8A',
  brightBlue: INK.linkHover,
  brightMagenta: '#CFC0FF',
  brightCyan: '#9BE2EC',
  brightWhite: '#F3F3EE'
}

const LIGHT_TERMINAL = {
  foreground: '#141412',
  cursor: INK.blue,
  selectionBackground: '#0000F226',
  black: '#141412',
  red: '#C8322F',
  green: '#18794E',
  yellow: '#8A6A00',
  blue: INK.blue,
  magenta: '#7A3FD1',
  cyan: '#00788A',
  white: '#6B6B65',
  brightBlack: '#4A4A45',
  brightRed: '#E0473F',
  brightGreen: '#1F9460',
  brightYellow: '#A88200',
  brightBlue: '#3A46FF',
  brightMagenta: '#9257E0',
  brightCyan: '#0592A8',
  brightWhite: '#141412'
}

/* ── Type ────────────────────────────────────────────────────────────────── */

// Text and controls: Mona Sans, the face the app bundles for its redesign, so
// it is there offline. Inter follows it for the classic shell's fallbacks.
const SANS = "'Mona Sans', 'Inter', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
const MONO = "'IBM Plex Mono', ui-monospace, 'SF Mono', 'Cascadia Mono', Consolas, monospace"

const TYPOGRAPHY = {
  fontSans: SANS,
  fontMono: MONO,
  fontUrl:
    'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Inter:wght@300;400;500;600&display=swap'
}

/* ── CSS ─────────────────────────────────────────────────────────────────── */

// The redesigned shell (<html data-shell="portal">) is painted from --portal-*
// tokens. A plugin theme is a "custom skin" there ([data-custom-skin]), and the
// shell's own custom-skin rules sit at the same specificity as a plain scoped
// rule, so this theme's rules carry :root twice to win without !important.
const P = `:root:root[data-shell='portal'][data-custom-skin]:is([data-hermes-theme="${NAME}"], [data-hermes-theme^="${NAME}-accent-"])`

const CSS = `
/* ═══ Variables only: the app's own knobs, no markup ═══════════════════════ */

${T} {
  /* Classic shell: 0.5rem x 0.625 = 5px for small controls. */
  --radius-scalar: 0.625;
  /* Key caps in the theme's mono, as the sidebar's and the reference's are;
     the app's default is the system face, which only the command palette kept. */
  --dt-font-kbd: ${MONO};
  /* Fields are flat like everything else: no recessed top shadow. */
  --dt-input-inset: none;
}

${P} {
  /* Type: light Inter for display, as the reference's 36-44px headlines are;
     Mona Sans for body text and controls; the theme's IBM Plex Mono for the
     signal voice. A face picked in Appearance still leads both. */
  --portal-font-display: var(--dt-font-chosen, 'Inter'), var(--dt-font-sans);
  --portal-font-body: var(--dt-font-chosen, 'Mona Sans'), var(--dt-font-sans);
  --portal-weight-display: 300;
  --portal-weight-light: 300;
  --portal-weight-regular: 400;
  --portal-weight-medium: 500;
  --portal-weight-semibold: 600;
  --font-weight-normal: 400;
  --font-weight-medium: 500;
  --portal-tracking-title: -0.02em;
  --portal-tracking-overview: -0.02em;
  --portal-tracking-display: -0.02em;
  --portal-tracking-caption: 0.08em;
  --portal-tracking-chip: 0.06em;
  --portal-sidebar-wordmark-tracking: -0.02em;
  /* The nav's brand line: Inter is wider than the display face it replaces,
     so one step down keeps "Hermes Agent" whole in the 200px rail. */
  --portal-type-display-sm-size: 1rem;
  --portal-sidebar-row-weight: 400;
  --portal-sidebar-action-weight: 500;

  /* Shape: the reference's 5px controls, 6px surfaces and cards, 8px floating. */
  --portal-radius-chip: 3px;
  --portal-radius-control: 5px;
  --portal-radius-card: 6px;
  --portal-radius-tile: 8px;
  --portal-radius-surface: 6px;
  --portal-radius-floating: 8px;
  --portal-radius-panel: 8px;
  --portal-radius-composer: 6px;
  --portal-radius-composer-control: 5px;
  --portal-radius-frame: 8px;
  --portal-radius-settings-link: 6px;
  --portal-radius-settings-nav-row: 5px;
  --portal-sidebar-machine-radius: 6px;
  --portal-sidebar-agent-radius: 6px;
  --portal-sidebar-popover-radius: 8px;
  --portal-sidebar-count-radius: 3px;

  /* Flat, as the reference is: no film grain on the panels, no CRT texture or
     drop shadow on the agent cards. */
  --artwork-panel-noise: linear-gradient(transparent);
  --artwork-stage-noise: linear-gradient(transparent);
  --portal-sidebar-agent-texture-opacity: 0;
  --portal-sidebar-agent-shadow: 0 0 transparent;
  --portal-shadow-workspace: none;
  --portal-shadow-workspace-highlight: none;

  /* The composer's one high-contrast button (Talk, Send, Stop) is the brand
     slab, as the reference's Send is. */
  --portal-composer-cta-fill: var(--portal-surface-brand);
  --portal-composer-cta-ink: var(--portal-text-on-brand);
  /* The composer's 2px focus edge and voice glow run brand to spectrum red to
     yellow; here they stay in the blues. */
  --portal-spectrum-red: #3A46FF;
  --portal-spectrum-yellow: var(--portal-text-brand);

  /* The window canvas is the stage's own ground, so rails and stage read as one
     surface and only the chat column and cards step up. */
  --portal-skin-window: var(--theme-background-seed);
  --portal-surface-stage: var(--theme-background-seed);

  /* No window art: the shell's artwork layer stays empty, so every screen,
     a new chat included, is its plain ground. */
  --artwork-image: linear-gradient(transparent);
  --portal-surface-stage-veil: transparent;
  --portal-surface-stage-veil-conversation: var(--theme-background-seed);
}

/* Pages with a hero band (an agent, Account & Plan, Machines) keep a flat top,
   as every page in the reference does: the band's grain is the texture this
   theme takes off everywhere else. Its box stays, so the layout is unchanged. */
${P} .portal-page-hero {
  background: none;
}

${P}.dark {
  /* The reference's three text greys, pinned instead of mixed. */
  --ui-text-primary: #F3F3EE;
  --ui-text-secondary: #C9C9C2;
  --ui-text-tertiary: #A6A69E;
  --ui-text-quaternary: #8E8E87;
  --portal-text-secondary: #C9C9C2;
  --portal-text-tertiary: #A6A69E;
  --portal-text-quaternary: #8E8E87;

  --portal-stroke-hairline: #2F2F2C;
  --portal-stroke-divider: #2F2F2C;
  --portal-stroke-control: #3A3A36;
  --portal-stroke-field: #3A3A36;

  --portal-sidebar-background: ${DARK.sidebarBackground};
  --portal-composer-fill: ${DARK.sidebarBackground};
  --portal-surface-card: ${DARK.card};
  --portal-surface-selected: #232321;

  /* The blocking marker, and the warning badge it inks: on its own dim tint,
     not the app's brown pill. */
  --portal-status-attention: ${INK.attention};
  --portal-badge-warn-fill: color-mix(in srgb, ${INK.attention} 14%, ${DARK.background});

  /* Danger in the theme's one red. */
  --portal-text-danger: ${DARK.destructive};
  --portal-status-error-ink: ${DARK.destructive};

  /* Status-bar chips are solid tiles, like the theme's other controls. */
  --portal-status-chip-fill: ${DARK.card};

  --ui-inline-code-background: #232321;
  --ui-inline-code-foreground: #F3F3EE;
  --ui-selection-background: color-mix(in srgb, ${INK.link} 34%, transparent);
}

/* Brand ink (thin rings, small brand text) on dark: the reference's link blue,
   unless the person picked another accent in "Make it yours". */
${P}.dark:not([data-portal-accent]) {
  --portal-raw-accent-ink-dark: ${INK.link};
}

${P}:not(.dark) {
  --ui-text-primary: #141412;
  --ui-text-secondary: #3B3B37;
  --ui-text-tertiary: #5E5E57;
  --ui-text-quaternary: #6E6E67;
  --portal-text-secondary: #3B3B37;
  --portal-text-tertiary: #5E5E57;
  --portal-text-quaternary: #6E6E67;

  --portal-stroke-hairline: ${LIGHT.border};
  --portal-stroke-divider: ${LIGHT.border};
  --portal-stroke-control: ${LIGHT.input};
  --portal-stroke-field: ${LIGHT.input};

  --portal-sidebar-background: ${LIGHT.sidebarBackground};
  --portal-composer-fill: ${LIGHT.card};
  --portal-surface-card: ${LIGHT.card};
  --portal-surface-selected: #E4E4DD;

  /* Danger in the theme's light red: the app's #FF7373 is a dark-mode ink and
     reads 2.6:1 on this ground. */
  --portal-text-danger: ${LIGHT.destructive};
  --portal-status-error-ink: ${LIGHT.destructive};

  --portal-status-chip-fill: ${LIGHT.card};

  --ui-inline-code-background: #EAEAE4;
  --ui-inline-code-foreground: #141412;
  --ui-selection-background: color-mix(in srgb, ${INK.blue} 22%, transparent);
}

/* A new chat: the composer sits below the middle, under the wing. Same query
   as the app's centring rule; the offset is capped at 12% of the stage so a
   short window keeps its balance. */
@container chat-stage (min-height: 34rem) {
  ${P} [data-chat-landing='true'] [data-redesigned-composer]:not([data-popped-out]) {
    top: calc(50% - 0.9375rem + min(6rem, 12cqh));
  }
}

/* The wing's anchors: its layer follows the new chat's stage and its composer
   by CSS anchor positioning (see "The wing"), so its script never looks them
   up. Not while a page (Library, Settings, …) is painted over the chat. */
${P}:not([data-route-covered]) [data-chat-landing='true'] {
  anchor-name: --ultramarine-stage;
}
${P}:not([data-route-covered]) [data-chat-landing='true'] [data-redesigned-composer]:not([data-popped-out]) {
  anchor-name: --ultramarine-composer;
}

/* ═══ Print details: the wing's dots and inks on the rest of the app ═════════
   The dot tiles and the rule come from the script ("Print inks" below) as
   --ultramarine-* variables, drawn in the theme's blue (or the picked accent)
   at one device pixel per dot. Without the script these rules fall back to
   the app's own fills. */

/* Page titles a step larger, over a blue rule that is solid for a third of its
   length and then breaks into dots. */
${P} .portal-page-header-title h1 {
  font-size: 3rem;
  letter-spacing: -0.035em;
}
${P} .portal-page-header-block {
  position: relative;
}
${P} .portal-page-header-block::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: -1rem;
  width: min(100%, calc(900 * var(--ultramarine-px, 1px)));
  height: calc(2 * var(--ultramarine-px, 1px));
  background: var(--ultramarine-rule, linear-gradient(90deg, var(--portal-text-brand) 35%, transparent)) 0 0 / 100% 100% no-repeat;
  image-rendering: pixelated;
  pointer-events: none;
}

/* The selected nav row and chat row: one layer of fine halftone, not a grey slab. */
${P} .portal-nav-row[aria-current='page'],
${P} .portal-session-row[aria-current='page'] {
  background: var(--ultramarine-dots-row, var(--portal-surface-selected)) 0 0 / calc(8 * var(--ultramarine-px, 1px)) repeat;
  image-rendering: pixelated;
  box-shadow: none;
}

/* Your own messages: a light blue dot over the bubble, so they differ from the
   agent's replies in texture as well as position. */
${P} .composer-human-message {
  background:
    var(--ultramarine-dots-message, linear-gradient(transparent)) 0 0 / calc(8 * var(--ultramarine-px, 1px)) repeat,
    var(--dt-user-bubble);
  image-rendering: pixelated;
}
${P} .composer-human-message * {
  image-rendering: auto;
}

/* Misregistration marks what is active: red a pixel above, green a pixel
   below, as on the wing. The selected tab's underline, and the filled button
   in a page header. */
${P} .portal-page-tabs-indicator {
  background: var(--ultramarine-ink, var(--portal-text-brand));
  box-shadow: 0 -1px 0 var(--ultramarine-red), 0 1px 0 var(--ultramarine-green);
}
${P} .portal-page-header-actions [data-variant='default'] {
  box-shadow: -1px -1px 0 var(--ultramarine-red), 1px 1px 0 var(--ultramarine-green);
}
${P}.dark {
  --ultramarine-red: #F0363E;
  --ultramarine-green: #2FD27A;
}
${P}:not(.dark) {
  --ultramarine-red: #F23A30;
  --ultramarine-green: #12A866;
}

${T} ::selection {
  background: var(--ui-selection-background);
}
`
/* ── The wing: the app's own wing, dithered, over a new chat ──────────────── */

// A new chat shows the app's own wing (the redesign's "Wing" window art) above
// the composer, exactly as wide as the composer and following it as the window
// resizes. It is reprinted in the theme's ultramarine as an ordered dither,
// with red and green misregistered a pixel along its outer edge like a
// two-pass riso print, over a faint dithered mist that fills the whole stage.
// The wing breathes and a slow wave runs out along its feathers; the pointer is
// a lens (dots fill in and the inks split apart around it; the mist thickens
// while it moves and settles when it rests),
// a fast move or a click sends a ripple through it, and its tip lifts or dips a
// little toward the pointer.
//
// The art is not copied into the theme: the app's stylesheet names its own
// file, which is read once into a WebGL texture. If an update renames or drops
// it, there is simply no wing. The canvas is in the plugin's own layer in
// <body>, which CSS anchor positioning lays over the new chat's stage; it is
// 0x0 whenever no new chat is on screen. The theme's CSS moves the composer
// down and names the two anchors.

const WING = {
  cell: 1, // CSS px per dither cell (snapped to whole device pixels)
  fps: 30,
  gap: 20, // CSS px between the wing and the composer
  minWidth: 280, // CSS px: a narrower composer gets no wing
  headroom: 16, // CSS px kept clear above the wing's tip
  texture: [1024, 512] // power of two, so the GPU can mipmap the art
}

// The composer's corner radius under this theme (--portal-radius-composer above).
const COMPOSER_RADIUS = 6

// Ink per mode. The blue follows an accent retint (`ultramarine-accent-<hex>`).
const WING_INKS = {
  dark: { ink: '#3A4BFF', red: '#F0363E', green: '#2FD27A', gain: 1 },
  light: { ink: INK.blue, red: '#F23A30', green: '#12A866', gain: 1.25 }
}

// The URL of the app's wing art, as its own stylesheet gives it (the build
// adds a hash to the name). Its ghost and thumbnail variants are skipped.
function findWingArt() {
  for (const sheet of document.styleSheets) {
    let rules
    try {
      rules = sheet.cssRules
    } catch {
      continue
    }
    const stack = [...rules]
    while (stack.length) {
      const rule = stack.pop()
      if (rule.cssRules) stack.push(...rule.cssRules)
      for (const match of rule.cssText.matchAll(/url\(["']?([^"')]*artwork-wing-[^"')]*\.avif)["']?\)/g)) {
        const file = match[1].split('/').pop()
        if (!/ghost|thumb/.test(file)) return new URL(match[1], sheet.href || document.baseURI).href
      }
    }
  }
  return null
}

// Read the art, crop it to the drawing, and find its shoulder (the drawing's
// lowest-left point), the pivot it breathes and turns on.
async function loadWingArt(url) {
  const image = new Image()
  image.src = url
  await image.decode()
  const w = image.naturalWidth
  const h = image.naturalHeight
  const probe = document.createElement('canvas')
  probe.width = w
  probe.height = h
  const g = probe.getContext('2d', { willReadFrequently: true })
  g.drawImage(image, 0, 0)
  const data = g.getImageData(0, 0, w, h).data
  let x0 = w, y0 = h, x1 = 0, y1 = 0, px = 0, py = 0, corner = -Infinity
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (data[(y * w + x) * 4 + 3] < 16) continue
      if (x < x0) x0 = x
      if (x > x1) x1 = x
      if (y < y0) y0 = y
      if (y > y1) y1 = y
      if (y - x > corner) {
        corner = y - x
        px = x
        py = y
      }
    }
  }
  if (x1 <= x0 || y1 <= y0) throw new Error('empty art')
  const bw = x1 - x0 + 1
  const bh = y1 - y0 + 1
  const [W, H] = WING.texture
  const scale = Math.min(W / bw, H / bh)
  const out = document.createElement('canvas')
  out.width = W
  out.height = H
  const o = out.getContext('2d')
  o.imageSmoothingQuality = 'high'
  o.drawImage(image, x0, y0, bw, bh, 0, 0, bw * scale, bh * scale)
  return {
    canvas: out,
    used: [(bw * scale) / W, (bh * scale) / H],
    aspect: bh / bw,
    pivot: [(px - x0) / bw, (py - y0) / bh]
  }
}

const WING_VERTEX = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`

const WING_FRAGMENT = `
precision highp float;
uniform sampler2D uArt;
uniform vec2 uRes;      // canvas px
uniform float uCell;    // CSS px per canvas px: the sizes below are in CSS px
uniform vec2 uAnchor;   // the shoulder, canvas px
uniform vec2 uWing;     // the drawing's size, canvas px
uniform vec2 uPivot;    // the shoulder, in the drawing's uv
uniform vec2 uUsed;     // the share of the texture the drawing fills
// Time enters only as phases and offsets wrapped in JS: a raw clock grows without
// bound, and after hours on screen sin() and the noise hash lose precision on the GPU.
uniform vec4 uPhase;    // breath, second breath, bend, feather wave (radians)
uniform float uRuffle;  // the ruffle's phase (radians)
uniform vec2 uDrift;    // the mist's drift
uniform float uTick;    // the dust's frame, six a second
uniform vec3 uPointer;  // canvas px, presence 0..1
uniform float uSpeed;   // eased pointer speed 0..1
uniform float uLean;    // turn toward the pointer
uniform vec2 uCentre;   // the middle of the feathers, canvas px
uniform float uReveal;  // 0..1 since the wing appeared
uniform vec4 uRipple[6];// x, y (canvas px), age (s), strength
uniform vec4 uDock;     // the composer, kept clear: x, y, width, height (canvas px)
uniform float uDockRadius; // its corner radius, canvas px
uniform vec3 uInk;
uniform vec3 uRed;
uniform vec3 uGreen;
uniform float uGain;    // ink weight: light ground needs more dots to read the same

float bayer2(vec2 a) { a = floor(a); return fract(dot(a, vec2(0.5, a.y * 0.75))); }
float bayer4(vec2 a) { return bayer2(0.5 * a) * 0.25 + bayer2(a); }
float bayer8(vec2 a) { return bayer4(0.5 * a) * 0.25 + bayer2(a); }
// Without sin: at large inputs sin loses precision on the GPU and the sin hash
// falls into diagonal bands of zeros, which print as streaks and discs of dust.
float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm(vec2 p) { return 0.55 * vnoise(p) + 0.3 * vnoise(p * 2.03 + 7.1) + 0.15 * vnoise(p * 4.1 + 3.3); }

vec2 turn(vec2 v, float a) { float c = cos(a), s = sin(a); return vec2(c * v.x - s * v.y, s * v.x + c * v.y); }

// Sampled on every pixel and masked after: a texture read inside a branch has
// no defined derivatives where neighbouring pixels take the other path, and some
// GPUs (Apple's, through ANGLE) then read a coarse mip there, which printed the
// drawing's box edges as dotted lines.
vec4 art(vec2 uv) {
  vec4 t = texture2D(uArt, clamp(uv, 0.0, 1.0) * uUsed);
  vec2 inside = step(vec2(0.0), uv) * step(uv, vec2(1.0));
  return t * inside.x * inside.y;
}

// Where a screen point lands on the art.
vec2 wingUv(vec2 p, float extra) {
  vec2 q = p - uAnchor;
  float r = length(q) / uWing.x;
  // Breath, a slow bend that travels out to the tips, and the turn toward the pointer.
  float breath = 0.035 * sin(uPhase.x) + 0.012 * sin(uPhase.y + 1.0);
  float bend = 0.05 * r * sin(uPhase.z - r * 3.2);
  q = turn(q, breath + bend + uLean + extra * r);
  vec2 uv = uPivot + q / uWing;
  // A slow wave runs out along the feathers, strongest toward the tip.
  uv.y += sin(uv.x * 9.0 - uPhase.w) * 0.006 * uv.x;
  return uv;
}

// The art's coverage is its ink: its engraved shading is in the alpha.
float density(vec4 t) { return t.a; }

// The three inks at a point, each sampled where its pass landed, and the
// blue pass's coverage.
vec4 inks(vec2 p, vec2 split) {
  // A fast pointer shakes the feathers, the tip most.
  float r = length(p - uAnchor) / uWing.x;
  float ruffle = r * r * 0.03 * uSpeed * sin(uRuffle - r * 18.0);
  vec2 base = wingUv(p, ruffle);
  vec2 s = split / uWing;
  vec4 blue = art(base);
  // Red lands above the blue pass and green below it, as in the app's own art.
  return vec4(density(art(base + s)), density(art(base - s * 0.8)), density(blue), blue.a);
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);

  // Ripples push the art outward as they pass and leave a ring of dust.
  vec2 push = vec2(0.0);
  float dust = 0.0;
  for (int i = 0; i < 6; i++) {
    vec4 rp = uRipple[i];
    if (rp.w <= 0.0) continue;
    vec2 v = p - rp.xy;
    float r = length(v);
    float front = rp.z * 380.0 / uCell;
    float ring = exp(-pow((r - front) * uCell / 48.0, 2.0)) * exp(-rp.z * 2.2) * rp.w;
    push += (v / max(r, 1.0)) * ring * (9.0 / uCell) * sin((r - front) * uCell * 0.088);
    dust += ring;
  }
  vec2 at = p - push;

  // The pointer lens: inks split apart radially around it and the dots fill in.
  vec2 toPointer = at - uPointer.xy;
  float near = uPointer.z * smoothstep(220.0, 0.0, length(toPointer) * uCell);
  vec2 split = (vec2(0.5, 1.5) + normalize(toPointer + 0.001) * near * 5.5 + vec2(uSpeed * 4.5, 0.0)) / uCell;
  // The pointer stirs the mist and dust only while it moves; at rest they settle, so no disc is left around it.
  float stir = near * smoothstep(0.0, 0.35, uSpeed);

  vec4 ink = inks(at, split);
  vec3 d = ink.rgb * uGain;

  // Grow out from the shoulder on arrival.
  float reach = length(at - uAnchor) / (uWing.x * 1.1);
  d *= clamp(uReveal * 1.6 - reach * 0.6, 0.0, 1.0);
  d += near * 0.22 * step(0.02, d);

  // The red and green passes show only where they overrun the blue one's
  // silhouette; inside it, the gaps between feathers stay dark.
  float outside = 1.0 - smoothstep(0.2, 0.7, ink.a);
  float red = clamp(d.r * 1.1, 0.0, 1.0) * outside;
  float green = clamp(d.g * 1.1, 0.0, 1.0) * outside;
  float th = bayer8(gl_FragCoord.xy);
  // The canvas lies over the stage, so it prints only ink: where no dot lands it stays clear.
  vec4 col = vec4(0.0);
  if (green > th) col = vec4(uGreen, 1.0);
  if (red > th) col = vec4(uRed, 1.0);
  if (d.b > th) col = vec4(uInk, 1.0);

  // A mist over the whole stage, in the same dither: slow drifting cloud, a
  // glow around the wing, and more of it where the pointer is moving.
  vec2 m = at / uRes.y;
  float cloud = smoothstep(0.4, 0.85, fbm(m * 2.4 + uDrift));
  float halo = exp(-pow(length((at - uCentre) / (uWing * vec2(0.55, 0.7))), 2.0));
  // Less than one dot in 64 is no dot: the ordered screen would otherwise
  // print a faint even grid over the empty stage.
  // The composer's box is kept clear (below); the mist thins out toward it
  // rather than stopping at a hard edge, which showed as a blank rectangle
  // when the box also holds the landing's greeting.
  vec2 q = abs(p - (uDock.xy + uDock.zw * 0.5)) - uDock.zw * 0.5 + uDockRadius;
  float dockDist = uDock.z > 0.0 ? length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uDockRadius : 1.0e4;
  float mist = max(0.0, cloud * 0.16 + halo * 0.08 + stir * 0.06 - 0.02) * clamp(uReveal * 1.5, 0.0, 1.0)
    * smoothstep(1.0, 1.0 + 32.0 / uCell, dockDist);
  // Blue dots read louder on the light ground, so its mist is paler.
  if (d.b <= th && mist > th && red <= th && green <= th) col = vec4(uInk, 0.62 / (uGain * uGain));

  // Loose dust behind a moving pointer and in a ripple's wake.
  float grain = hash(floor(gl_FragCoord.xy) + uTick * 17.0);
  if (d.b <= th && grain < stir * 0.03 + dust * 0.022) col = vec4(uInk, 0.7);

  // Nothing over the composer: the canvas is above the stage, and the composer is on it.
  if (dockDist < 1.0) col = vec4(0.0);

  gl_FragColor = col;
}
`

const hexRgb = hex => {
  const n = parseInt(hex.slice(1), 16)
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]
}

function wingPalette() {
  const root = document.documentElement
  const inks = WING_INKS[root.classList.contains('dark') ? 'dark' : 'light']
  const accent = /-accent-([0-9a-f]{6})$/i.exec(root.dataset.hermesTheme ?? '')
  return {
    uInk: hexRgb(accent ? `#${accent[1]}` : inks.ink),
    uRed: hexRgb(inks.red),
    uGreen: hexRgb(inks.green),
    uGain: inks.gain
  }
}

// The plugin's own elements, in <body>; none is put inside the app's markup.
// The theme's CSS names the new chat and its composer as CSS anchors
// (--ultramarine-stage, --ultramarine-composer), and these follow them by CSS
// anchor positioning, so the script never looks up the app's markup to place
// them. With no new chat on screen the anchors are gone and both are 0x0.
const anchored = name =>
  `position:fixed;position-anchor:${name};left:anchor(left,0px);top:anchor(top,0px);` +
  'width:anchor-size(width,0px);height:anchor-size(height,0px);pointer-events:none;'

function createWing(ctx) {
  // Over the new chat's stage and under the app's popovers and dialogs. It
  // prints only ink, and keeps the composer clear (see the shader).
  const layer = document.createElement('div')
  layer.setAttribute('aria-hidden', 'true')
  layer.dataset.ultramarineWing = ''
  layer.style.cssText = `${anchored('--ultramarine-stage')}z-index:0;overflow:hidden;opacity:0;transition:opacity .5s ease;`
  // An empty box on the composer, to read its place from.
  const dock = document.createElement('div')
  dock.setAttribute('aria-hidden', 'true')
  dock.style.cssText = `${anchored('--ultramarine-composer')}visibility:hidden;`
  const canvas = document.createElement('canvas')
  canvas.style.cssText = 'position:absolute;left:0;top:0;image-rendering:pixelated;image-rendering:crisp-edges;'
  layer.append(canvas)

  const gl = canvas.getContext('webgl', {
    alpha: true,
    premultipliedAlpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: 'low-power',
    // Kept, so a capture of a hidden window does not wait on a frame that never comes.
    preserveDrawingBuffer: true
  })

  if (!gl) {
    return { destroy() {}, refresh() {} }
  }
  document.body.append(layer, dock)

  const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
  let art = null
  let gone = false
  let program = null
  let at = {}
  let palette = wingPalette()
  let present = false
  let hiddenSince = 0
  let raf = 0
  let last = 0
  let born = performance.now()
  let lost = false
  let layout = null
  let dockBox = null
  const off = []
  // The pointer, in CSS px relative to the stage, eased toward where it is.
  const pointer = { x: 0, y: 0, tx: 0, ty: 0, presence: 0, target: 0, speed: 0, seen: 0, lx: 0, ly: 0, lt: 0 }
  let lean = 0
  let cellSize = WING.cell
  const ripples = []
  let lastRipple = { x: -1e4, y: -1e4, t: 0 }

  const compile = (type, source) => {
    const shader = gl.createShader(type)
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      console.warn(`[${PLUGIN.id}] wing shader:`, gl.getShaderInfoLog(shader))
      return null
    }
    return shader
  }

  // The art into the bound texture, with mipmaps so it shrinks cleanly.
  const upload = () => {
    if (!art || !program) return
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, art.canvas)
    gl.generateMipmap(gl.TEXTURE_2D)
  }

  const build = () => {
    const vs = compile(gl.VERTEX_SHADER, WING_VERTEX)
    const fs = compile(gl.FRAGMENT_SHADER, WING_FRAGMENT)
    if (!vs || !fs) return
    program = gl.createProgram()
    gl.attachShader(program, vs)
    gl.attachShader(program, fs)
    gl.bindAttribLocation(program, 0, 'aPos')
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.warn(`[${PLUGIN.id}] wing program:`, gl.getProgramInfoLog(program))
      program = null
      return
    }
    gl.useProgram(program)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    gl.enableVertexAttribArray(0)
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    upload()
    const names = ['uArt', 'uRes', 'uCell', 'uAnchor', 'uWing', 'uPivot', 'uUsed', 'uPhase', 'uRuffle', 'uDrift', 'uTick', 'uPointer', 'uSpeed', 'uLean', 'uCentre', 'uReveal', 'uRipple', 'uDock', 'uDockRadius', 'uInk', 'uRed', 'uGreen', 'uGain']
    at = Object.fromEntries(names.map(n => [n, gl.getUniformLocation(program, n)]))
    gl.uniform1i(at.uArt, 0)
  }

  // Size the canvas to the stage, and the wing to the composer: as wide as it,
  // standing on it with a small gap.
  const measure = () => {
    const box = layer.getBoundingClientRect()
    present = box.width > 0 && box.height > 0
    if (!present) {
      layout = null
      return
    }
    const composer = dock.getBoundingClientRect()
    const docked = composer.width > 0 && composer.height > 0 ? composer : null
    // Whole device pixels per cell, so every dot is the same size.
    const dpr = window.devicePixelRatio || 1
    const cell = (cellSize = Math.max(1, Math.round(WING.cell * dpr)) / dpr)
    const columns = Math.max(1, Math.ceil(box.width / cell))
    const rows = Math.max(1, Math.ceil(box.height / cell))
    if (canvas.width !== columns || canvas.height !== rows) {
      canvas.width = columns
      canvas.height = rows
      canvas.style.width = `${columns * cell}px`
      canvas.style.height = `${rows * cell}px`
    }
    dockBox = docked && { x: docked.left - box.left, y: docked.top - box.top, width: docked.width, height: docked.height }
    if (!art || !docked || docked.width < WING.minWidth) {
      layout = null
      return
    }
    // As wide as the composer, unless the room above it is too short (a
    // newcomer's landing puts its greeting in the same box): then smaller and
    // centred over it, so the tip is never cut off by the top of the stage.
    const room = docked.top - box.top - WING.gap - WING.headroom
    const width = Math.min(docked.width, room / art.aspect)
    if (width < WING.minWidth) {
      layout = null
      return
    }
    const height = width * art.aspect
    const left = docked.left - box.left + (docked.width - width) / 2
    const top = docked.top - box.top - WING.gap - height
    layout = {
      x: left + art.pivot[0] * width,
      y: top + art.pivot[1] * height,
      cx: left + width / 2,
      cy: top + height / 2,
      width,
      height,
      box
    }
  }

  const draw = now => {
    if (!program || lost || !layout) return
    const still = motion.matches
    const elapsed = Math.max(0, (now - (pointer.lt || now)) / 1000)
    const dt = Math.min(0.1, elapsed)
    pointer.lt = now
    const k = still ? 1 : 1 - Math.pow(0.0015, dt) // ~eased in a quarter second
    pointer.x += (pointer.tx - pointer.x) * k
    pointer.y += (pointer.ty - pointer.y) * k
    pointer.presence += ((still ? 0 : pointer.target) - pointer.presence) * k * 0.6
    // On real elapsed time, so the stir has settled after a stall too.
    pointer.speed *= Math.pow(0.08, elapsed)

    const { x, y, cx, cy, width, height } = layout
    const cell = cellSize
    // The wing turns toward the pointer's bearing from its shoulder, a little:
    // the tip lifts when the pointer is above the wing's line, dips below it.
    const bearing = Math.atan2(pointer.y - y, pointer.x - x)
    const want = still ? 0 : Math.max(-0.5, Math.min(0.5, -0.35 - bearing)) * 0.1 * pointer.presence
    lean += (want - lean) * k * 0.5

    const t = still ? 12 : (now - born) / 1000
    const reveal = still ? 1 : Math.min(1, t / 1.8)
    while (ripples.length && t - ripples[0].t > 3) ripples.shift()
    const rip = new Float32Array(24)
    ripples.forEach((r, i) => rip.set([r.x / cell, r.y / cell, t - r.t, r.s], i * 4))

    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.uniform2f(at.uRes, canvas.width, canvas.height)
    gl.uniform1f(at.uCell, cell)
    gl.uniform2f(at.uAnchor, x / cell, y / cell)
    gl.uniform2f(at.uWing, width / cell, height / cell)
    gl.uniform2f(at.uPivot, art.pivot[0], art.pivot[1])
    gl.uniform2f(at.uUsed, art.used[0], art.used[1])
    // Wrapped here, in double precision, so the shader's inputs stay small however long the wing is up.
    const phase = f => (t * f) % (2 * Math.PI)
    gl.uniform4f(at.uPhase, phase(0.55), phase(1.31), phase(0.9), phase(1.3))
    gl.uniform1f(at.uRuffle, phase(9))
    // The start is a calm patch of the cloud, so a new chat does not open in a thick one.
    gl.uniform2f(at.uDrift, (328 + t * 0.018) % 2048, -((196.8 + t * 0.011) % 2048))
    gl.uniform1f(at.uTick, Math.floor(t * 6) % 4096)
    gl.uniform3f(at.uPointer, pointer.x / cell, pointer.y / cell, pointer.presence)
    gl.uniform1f(at.uSpeed, still ? 0 : Math.min(1, pointer.speed))
    gl.uniform1f(at.uLean, lean)
    gl.uniform2f(at.uCentre, cx / cell, cy / cell)
    gl.uniform1f(at.uReveal, reveal)
    gl.uniform4fv(at.uRipple, rip)
    const d = dockBox ?? { x: 0, y: 0, width: 0, height: 0 }
    gl.uniform4f(at.uDock, d.x / cell, d.y / cell, d.width / cell, d.height / cell)
    gl.uniform1f(at.uDockRadius, COMPOSER_RADIUS / cell)
    for (const key of ['uInk', 'uRed', 'uGreen']) gl.uniform3fv(at[key], palette[key])
    gl.uniform1f(at.uGain, palette.uGain)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }

  const tick = now => {
    raf = requestAnimationFrame(tick)
    if (now - last >= 1000 / WING.fps - 2) {
      last = now
      draw(now)
    }
  }

  const play = () => {
    cancelAnimationFrame(raf)
    raf = 0
    if (!present || lost) return
    if (!motion.matches && !document.hidden) raf = requestAnimationFrame(tick)
    else draw(performance.now())
  }

  // Re-fit when the stage or the composer changes size (the anchored boxes
  // follow them), so the wing keeps the composer's width as the window resizes.
  const show = () => {
    layer.style.opacity = present && layout ? '1' : '0'
  }
  const refit = () => {
    const was = present
    measure()
    if (present && !was) {
      // Back after a while away: grow in again.
      if (performance.now() - hiddenSince > 1200) born = performance.now()
      play()
    } else if (!present && was) {
      hiddenSince = performance.now()
      play()
    }
    show()
  }
  const sizes = new ResizeObserver(() => {
    refit()
    draw(performance.now())
  })
  sizes.observe(layer)
  sizes.observe(dock)

  const onMove = event => {
    if (!layout) return
    const { box } = layout
    const x = event.clientX - box.left
    const y = event.clientY - box.top
    const now = performance.now()
    const inside = x >= 0 && y >= 0 && x <= box.width && y <= box.height
    pointer.target = inside ? 1 : 0
    if (!pointer.seen) {
      pointer.x = x
      pointer.y = y
      pointer.seen = 1
    }
    const dt = Math.max(8, now - (pointer.mt || now - 16))
    const v = Math.hypot(x - pointer.tx, y - pointer.ty) / dt // px per ms
    pointer.mt = now
    pointer.tx = x
    pointer.ty = y
    pointer.speed = Math.min(1.2, Math.max(pointer.speed, v / 2.2))
    if (!raf) draw(now)
    // A quick sweep sends a ripple from where the pointer is.
    const t = (now - born) / 1000
    if (inside && v > 0.9 && Math.hypot(x - lastRipple.x, y - lastRipple.y) > 90 && t - lastRipple.t > 0.12) {
      lastRipple = { x, y, t }
      ripples.push({ x, y, t, s: Math.min(1, v / 3) })
      if (ripples.length > 6) ripples.shift()
    }
  }

  const onDown = event => {
    if (!layout) return
    const x = event.clientX - layout.box.left
    const y = event.clientY - layout.box.top
    if (x < 0 || y < 0 || x > layout.box.width || y > layout.box.height) return
    const t = (performance.now() - born) / 1000
    ripples.push({ x, y, t, s: 1 })
    if (ripples.length > 6) ripples.shift()
  }

  const onLeave = () => {
    pointer.target = 0
  }

  const onLost = event => {
    event.preventDefault()
    lost = true
    cancelAnimationFrame(raf)
  }

  const onRestored = () => {
    lost = false
    build()
    play()
  }

  // A resize clears the canvas; paint it again even when no loop is running.
  const onResize = () => {
    measure()
    draw(performance.now())
  }

  off.push(
    ctx.addEventListener(canvas, 'webglcontextlost', onLost),
    ctx.addEventListener(canvas, 'webglcontextrestored', onRestored),
    ctx.addEventListener(window, 'pointermove', onMove, { passive: true }),
    ctx.addEventListener(window, 'pointerdown', onDown, { passive: true }),
    ctx.addEventListener(document.documentElement, 'pointerleave', onLeave),
    ctx.addEventListener(window, 'resize', onResize),
    ctx.addEventListener(document, 'visibilitychange', play),
    ctx.addEventListener(motion, 'change', play)
  )

  build()
  refit()
  // A move of the composer that keeps its size (the window grows taller) fires
  // no ResizeObserver, so re-read the two boxes a few times a second as well.
  off.push(ctx.setInterval(refit, 400))

  // The art arrives once; until then (or if the app has none) there is no wing.
  const url = findWingArt()
  if (url) {
    loadWingArt(url)
      .then(loaded => {
        if (gone) return
        art = loaded
        gl.activeTexture(gl.TEXTURE0)
        upload()
        born = performance.now()
        measure()
        show()
        play()
      })
      .catch(error => console.warn(`[${PLUGIN.id}] wing art:`, error))
  } else {
    console.warn(`[${PLUGIN.id}] wing: the app's wing art was not found, so there is no wing`)
  }

  return {
    // Mode or accent changed: read the colours again.
    refresh() {
      palette = wingPalette()
      draw(performance.now())
    },
    destroy() {
      gone = true
      sizes.disconnect()
      cancelAnimationFrame(raf)
      for (const dispose of off.splice(0)) dispose()
      gl.getExtension('WEBGL_lose_context')?.loseContext()
      layer.remove()
      dock.remove()
    }
  }
}

const isUltramarine = id => id === NAME || id.startsWith(`${NAME}-accent-`)

// Run the wing while this theme is active in the redesigned shell, and only then.
function wingBackdrop(ctx) {
  const root = document.documentElement
  let wing = null
  let pending = 0

  const sync = () => {
    pending = 0
    const active = isUltramarine(root.dataset.hermesTheme ?? '') && root.dataset.shell === 'portal'
    if (active && !wing) {
      wing = createWing(ctx)
    } else if (!active && wing) {
      wing.destroy()
      wing = null
    } else if (wing) {
      wing.refresh()
    }
  }

  // Theme, shell, mode (the `dark` class) and accent all land on <html>.
  const observer = new MutationObserver(() => {
    pending ||= requestAnimationFrame(sync)
  })
  observer.observe(root, { attributes: true, attributeFilter: ['data-hermes-theme', 'data-shell', 'class', 'style'] })
  sync()

  return () => {
    observer.disconnect()
    cancelAnimationFrame(pending)
    wing?.destroy()
    wing = null
  }
}

/* ── Print inks: the dot tiles and the rule for the CSS ──────────────────── */

// The print details in the CSS use the wing's dot: an 8x8 ordered dither, one
// device pixel per dot, in the wing's blue (or the picked accent). CSS cannot
// know the device pixel ratio or the accent, so this draws the tiles and the
// rule as small PNGs and hands them over as --ultramarine-* variables in one
// style element, redrawn when the mode, the accent or the zoom changes.
// [share of dots lit, ink strength] for the selected nav and chat rows and for
// your own messages. Dark blue dots on a light ground read far stronger than
// blue dots on near-black, so light mode prints thinner and paler.
const PRINT = {
  dark: { row: [0.3, 1], message: [0.14, 0.6] },
  light: { row: [0.16, 0.45], message: [0.1, 0.35] },
  rule: [900, 340] // rule length and its solid part, in device pixels
}

const BAYER = [
  0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26, 12, 44, 4, 36, 14, 46, 6, 38, 60, 28, 52, 20, 62, 30, 54, 22,
  3, 35, 11, 43, 1, 33, 9, 41, 51, 19, 59, 27, 49, 17, 57, 25, 15, 47, 7, 39, 13, 45, 5, 37, 63, 31, 55, 23, 61, 29, 53, 21
]

const png = (width, height, lit) => {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const g = canvas.getContext('2d')
  const image = g.createImageData(width, height)
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const a = lit(x, y)
      if (a) image.data.set([...printInk.rgb, Math.round(a * 255)], (y * width + x) * 4)
    }
  }
  g.putImageData(image, 0, 0)
  return `url(${canvas.toDataURL('image/png')})`
}

const printInk = { hex: '', rgb: [0, 0, 0] }

const dots = (share, ink = 1) => png(8, 8, (x, y) => (BAYER[y * 8 + x] < share * 64 ? ink : 0))

// Solid, then thinning out along the same dither: the rule's dots fall away
// toward its end.
const rule = () => {
  const [width, solid] = PRINT.rule
  return png(width, 2, (x, y) => {
    const v = x < solid ? 1 : Math.pow(1 - (x - solid) / (width - solid), 1.6)
    return v * 64 > BAYER[((y * 3) % 8) * 8 + (x % 8)] + 0.5 ? 1 : 0
  })
}

function printInks() {
  const root = document.documentElement
  const style = document.createElement('style')
  style.dataset.ultramarine = 'print'
  let drawn = ''

  const sync = () => {
    const active = isUltramarine(root.dataset.hermesTheme ?? '') && root.dataset.shell === 'portal'
    if (!active) {
      style.remove()
      return
    }
    const dark = root.classList.contains('dark')
    const accent = /-accent-([0-9a-f]{6})$/i.exec(root.dataset.hermesTheme ?? '')
    const hex = accent ? `#${accent[1]}` : WING_INKS[dark ? 'dark' : 'light'].ink
    const dpr = window.devicePixelRatio || 1
    const key = `${hex} ${dpr} ${dark}`
    if (key !== drawn) {
      drawn = key
      printInk.hex = hex
      printInk.rgb = hexRgb(hex).map(c => Math.round(c * 255))
      const print = PRINT[dark ? 'dark' : 'light']
      style.textContent = `:root {
  --ultramarine-px: ${1 / dpr}px;
  --ultramarine-ink: ${hex};
  --ultramarine-dots-row: ${dots(...print.row)};
  --ultramarine-dots-message: ${dots(...print.message)};
  --ultramarine-rule: ${rule()};
}`
    }
    if (!style.isConnected) document.head.append(style)
  }

  const observer = new MutationObserver(sync)
  observer.observe(root, { attributes: true, attributeFilter: ['data-hermes-theme', 'data-shell', 'class'] })
  // Zoom changes the device pixel ratio and fires a resize.
  window.addEventListener('resize', sync)
  sync()

  return () => {
    observer.disconnect()
    window.removeEventListener('resize', sync)
    style.remove()
  }
}

/* ── The theme ───────────────────────────────────────────────────────────── */

const THEME = {
  name: NAME,
  label: 'Ultramarine',
  description: 'Warm near-black and one loud ultramarine, with Inter, Mona Sans and IBM Plex Mono',
  colors: LIGHT,
  darkColors: DARK,
  typography: TYPOGRAPHY,
  terminal: LIGHT_TERMINAL,
  darkTerminal: DARK_TERMINAL,
  customCSS: CSS
}

export default {
  id: PLUGIN.id,
  name: PLUGIN.name,
  register(ctx) {
    ctx.register({ id: NAME, area: THEMES_AREA, data: THEME })
    ctx.onDispose(wingBackdrop(ctx))
    ctx.onDispose(printInks())
  }
}
