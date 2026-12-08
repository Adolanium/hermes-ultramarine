# Ultramarine

A Hermes Desktop theme with warm near-black greys and one loud ultramarine blue. It uses light Inter headlines over Mona Sans text, with IBM Plex
Mono for labels, has tight 5px corners, and keeps every panel flat.

The look comes from the "Hermes Desktop" design references for the app's redesign. Colours and type were taken from
that source.

Unofficial; not affiliated with Nous Research.

![The app's wing, reprinted as an ultramarine dither as wide as the composer, stands above it on a new chat, with red along its top edges and green below, over a faint dotted mist](media/wing.png)

## Install

From the plugin catalog:

```
hermes plugins install hermes-ultramarine
```

Or by hand: copy `desktop/plugin.js` to `%LOCALAPPDATA%\hermes\desktop-plugins\ultramarine\plugin.js` (on
macOS, to `~/.hermes/desktop-plugins/ultramarine/plugin.js`). Hermes Desktop loads disk plugins on its own and
reloads them when the file changes.

Then type `/skin ultramarine` in the message box and press Enter.

Most of the theme is written for Hermes Desktop's redesigned interface, which ships in builds after v0.23.6 (canary
builds at the time of writing; this was built against hermes-agent `d66d7495aa`, 2026-12-04). On an earlier build,
or in the classic interface, the theme applies its palette, fonts and corner radius only.

To switch back, run `/skin` with any other theme name.

## What it changes

| Part | How |
|---|---|
| **Palette, light and dark** | The reference's greys: `#141412` ground, `#171715` chat column, `#2F2F2C` dividers, `#F3F3EE` / `#C9C9C2` / `#A6A69E` text. Filled buttons and the Send button use `#0000F2` in both modes. In dark, links and focus rings use `#7FA2FF`, because `#0000F2` is only 2:1 on the ground. The light palette is not in the reference; it is derived by flipping the same greys. |
| **Type** | Light Inter for headlines, replacing the app's condensed Oswald, as in the reference. Body text and controls stay in Mona Sans, the face the app bundles, so they work offline. IBM Plex Mono is used where the app uses its mono face: section captions, statuses, code, and every key cap, the command palette's included (the app gives those the system face). A font picked in Settings › Appearance still takes precedence. |
| **Shape** | 5px controls, 6px cards and chat surfaces, 8px popovers and frame. |
| **Flat panels** | No film grain, no texture or shadow on the agent cards, no workspace shadow, no recessed shadow in form fields. The grainy art band at the top of an agent's page, Account & Plan and Machines is taken off; its space stays, so nothing moves. |
| **Blocking marker** | Status "attention" is the reference's `#EDFF45` in dark, and warning badges wear it on a dim tint of itself. |
| **Danger** | Delete items, danger buttons and error text use the theme's reds: `#FF6B5E` in dark, `#C8322F` in light. The app's own `#FF7373` is a dark-mode ink and is only 2.6:1 on a light ground. |
| **Status bar** | Its chips are solid tiles, like the theme's other controls. |
| **The wing** | A new chat with the intro on (the app's centred landing) shows the app's own wing (the redesign's "Wing" window art) just above the composer, as wide as it; it follows the composer's width as the window resizes. When the room above the composer is too short for that (a first-run landing puts its greeting in the same box), the wing is drawn smaller, centred over the composer, so its tip stays inside the stage; below 280px wide it is left out. With the intro off, the app treats a new chat as an empty conversation, and there is no wing. It is reprinted as a fine ordered dither (one device pixel per dot) in the theme's blue, with red passes misregistered along its top edges and green below, like a riso print, over a faint mist of the same dots that drifts across the whole stage. The wing breathes and a slow wave runs out along its feathers. Near the pointer the dots fill in and the inks split apart, and while it moves the mist thickens around it, settling once it rests; a quick sweep or a click sends a ripple through the feathers; the wing tip lifts or dips a little toward the pointer. With reduced motion on, it holds still. |
| **Page titles** | 48px light Inter with tighter tracking, over a 2px blue rule that is solid for its first stretch and then breaks into the wing's dots. |
| **Selected rows** | The selected nav item and chat row are printed in one layer of fine blue halftone, in place of the grey slab. Lighter in light mode, so the text keeps its contrast. |
| **Your messages** | A light blue dot over the bubble, so your turns differ from the agent's in texture as well as position. Kept faint in both modes. |
| **Misregistration** | The wing's red-above, green-below offset marks what is active: the selected tab's underline (now blue) and the filled button in a page header. |
| **Composer** | On the centred landing it sits 6rem below the middle (at most 12% of the stage, so short windows keep their balance), under the wing. |
| **No window art** | The shell's artwork layer stays empty, so every other screen shows its plain ground. |
| **Terminal** | Its own ANSI palettes for light and dark. |

The dots are the wing's 8×8 ordered dither, one device pixel per dot, in the theme's blue or the accent you picked.

Mona Sans ships inside the app. Inter and IBM Plex Mono load from Google Fonts in one stylesheet request when the
theme is applied. Offline, headlines fall back to Mona Sans and labels to the system mono. The wing's art is the app's own file, read from the app; the theme does not carry a copy.

## How it is built

`desktop/plugin.js` is one file with no build step. Nearly everything is CSS custom properties:

- the SDK theme fields (`colors`, `darkColors`, `typography`, `terminal`);
- the redesigned shell's `--portal-*` tokens;
- its `--artwork-*` layer.

A few rules depend on app markup, all by class or plain attribute:

- `.portal-page-hero`, which takes the art band off;
- `.portal-page-header-*`, for the title size and the rule;
- `.portal-nav-row` and `.portal-session-row` with `aria-current="page"`, for the selected rows;
- `.composer-human-message`, for your messages;
- `.portal-page-tabs-indicator` and `.portal-page-header-actions [data-variant="default"]`, for the red/green offset.

If an update renames one, that detail goes back to the app's look and nothing else changes.

A second small script draws the dot tiles and the rule as tiny PNGs, because CSS cannot know the device pixel ratio or
the accent. It hands them to the CSS as `--ultramarine-*` variables in one `<style>` element and redraws them when the
mode, the accent or the zoom changes. Without it, the selected rows fall back to the app's grey, your messages to the
app's bubble, and the rule to a plain blue fade.

The wing is the plugin's main script: one WebGL canvas, made while the theme is on in the redesigned interface and
removed when it is not (and through `ctx.onDispose`). It finds the app's wing art by the URL the app's own stylesheet
gives it (`artwork-wing-<hash>.avif`), reads it once, crops it to the drawing and uploads it as a texture; a shader
then bends, ripples and dithers it at up to 30 fps.

The script puts nothing inside the app's markup and never looks it up. The canvas lives in the plugin's own layer, a
`<div>` it appends to `<body>`, with a second, empty `<div>` beside it. The theme's CSS names the new-chat surface
(`[data-chat-landing="true"]`) and its composer (`[data-redesigned-composer]`) as CSS anchors, and the two `<div>`s
follow them with CSS anchor positioning, so the layer lies over the stage and the empty box over the composer. The
script reads only the sizes of its own two boxes (a `ResizeObserver`, and a re-read a few times a second) to fit the
wing to the composer's width. The layer prints only ink, leaves the composer's rectangle clear, and sits under the
app's popovers and dialogs. With no new chat on screen, or while a page such as Library or Settings is painted over
the chat (`data-route-covered`), the anchors are gone, both boxes fall to 0 × 0 and the loop stops. The composer move
is one CSS rule on the same two attributes, inside the app's own `@container chat-stage` query. If an update renames
the art or either attribute, the wing or the move stops and nothing else changes. Listeners and the timer go through
`ctx.addEventListener` and `ctx.setInterval`, so they end with the plugin.

`hermes plugins validate` desktop-surface check (run on 2026-12-05, with the wing and the print details, and again on 2026-12-08 for 0.1.1): no refusals, no review cues.

## What it reads, loads and adds

- **Network:** applying the theme adds one stylesheet link to Google Fonts (`fonts.googleapis.com`, then font
  files from `fonts.gstatic.com`) for Inter and IBM Plex Mono, through the theme's `fontUrl`. Nothing else goes
  over the network.
- **The app's stylesheet:** the wing script reads the app's own CSS rules once to find the URL of its wing art, and
  loads that image from the app's bundle. It reads nothing else of the app's.
- **Elements:** while the theme is on, it adds two `<div>`s (the wing's layer with its canvas, and an empty box) to
  `<body>` and one `<style>` holding `--ultramarine-*` variables on `:root`. All three go when the theme is switched
  off or the plugin unloads.
- **Watching:** it watches `<html>`'s theme, shell, mode and accent attributes, and listens to pointer moves and
  clicks anywhere in the window to steer the wing. Pointer positions stay in memory; nothing is stored or sent.
- **Nothing else:** no storage, no files, no agent tools or hooks, no background processes, no telemetry.

In the classic interface the theme still applies its palette, fonts and corner radius. The shell-specific
parts (light Inter in place of the display face, the flat panels) belong to the redesigned interface
only.

## Checked

These were checked on 2026-12-05 in the running app (Windows, 1440 × 900, and again at 1360 × 816 after the consistency fixes), driven over CDP:

- **Dark:** new chat, a conversation, Library, Hermes Market, Settings › Appearance.
- **Light:** new chat and a conversation.
- **The print details, both modes, at 1360 × 816:** the page rule, selected rows, your messages and the red/green
  offset on Routines, Library, Hermes Market, a conversation and Settings › Appearance.
- **The wing, both modes, at 1360 × 816:** it appears on a new chat with the intro on, matches the composer's
  width (also at 1100 × 760), leaves when a conversation opens, stays off with the intro off, and reacts to pointer sweeps (lens, split, mist, ripple, turn).
- **The wing's placement, dark, at 1288 × 747 (after the move to CSS anchors):** its layer matched the new-chat
  surface and its box matched the composer to the pixel; the composer stayed clear; the model menu and the Settings
  menu drew over the wing; the layer fell to 0 × 0 on a conversation and under Library, Routines and Hermes Market,
  and came back on a new chat.
- **Both modes, computed styles:** 28 screens, settings pages and menus (command palette, context menu, model picker,
  tooltips) were swept for fonts, corner radii, off-palette colour, shadows and textures.

On 2026-12-08, for 0.1.1, on macOS (Apple GPU), hermes-agent main `2911cdc4`, 1440 × 900 and 900 × 800, driven over CDP:

- **The wing, both modes:** no stray dotted lines along the drawing's box (0.1.0 printed them on Apple GPUs); on a
  first-run landing with the greeting, the wing sits whole above the greeting at both sizes and the mist thins out
  toward the composer instead of stopping at a hard edge; on a returning landing it is as wide as the composer, as before.
- **Pages, both modes:** a conversation, Library, Agents, and the narrow navigation sheet at 620 px.
- **Classic interface, light:** palette, fonts and corners apply; the app's own wing shows, and the theme's stays off.
- No console errors from the theme.

Not checked:

- Window Glass (translucency);
- other accent picks (the dots and rule follow the accent in code, not checked on screen);
- other zoom levels than the app's 1.1 (the tiles are drawn per device pixel ratio, not checked on screen);
- the wing in real time. It was checked frame by frame on a stepped clock over CDP, not watched live on screen;
- the wing on a GPU without WebGL, where it is simply absent.

## Licence

MIT, see [LICENSE](LICENSE). It covers this repository's code and text. The wing is the app's own art, read from
the app at run time; `media/wing.png` is a picture of it as the theme prints it.
