# Ultramarine

A Hermes Desktop theme with warm near-black greys and one loud ultramarine blue. It uses light Inter headlines over Mona Sans text, with IBM Plex
Mono for labels, has tight 5px corners, and keeps every panel flat.

The look comes from the "Hermes Desktop" design references for the app's redesign. Colours and type were taken from
that source.

Unofficial; not affiliated with Nous Research.

![The app's wing, reprinted as an ultramarine dither as wide as the composer, stands above it on a new chat, with red along its top edges and green below, over a faint dotted mist](media/wing.png)

## Install

You need Hermes Desktop with the redesigned interface. This was built against hermes-agent `d66d7495aa`
(2026-12-04).

1. Copy `desktop/plugin.js` to `%LOCALAPPDATA%\hermes\desktop-plugins\ultramarine\plugin.js` (on macOS, to
   `~/.hermes/desktop-plugins/ultramarine/plugin.js`). Hermes Desktop loads disk plugins on its own and
   reloads them when the file changes.
2. Type `/skin ultramarine` in the message box and press Enter.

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
| **The wing** | A new chat with the intro on (the app's centred landing) shows the app's own wing (the redesign's "Wing" window art) just above the composer, exactly as wide as it; it follows the composer's width as the window resizes. With the intro off, the app treats a new chat as an empty conversation, and there is no wing. It is reprinted as a fine ordered dither (one device pixel per dot) in the theme's blue, with red passes misregistered along its top edges and green below, like a riso print, over a faint mist of the same dots that drifts across the whole stage. The wing breathes and a slow wave runs out along its feathers. Near the pointer the dots fill in and the inks split apart, and while it moves the mist thickens around it, settling once it rests; a quick sweep or a click sends a ripple through the feathers; the wing tip lifts or dips a little toward the pointer. With reduced motion on, it holds still. |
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
then bends, ripples and dithers it at up to 30 fps. A few times a second it looks for the new-chat surface
(`[data-chat-landing="true"]`) and places the canvas under that surface's content, and a `ResizeObserver` on that
surface and on the composer (`[data-redesigned-composer]`) refits the wing to the composer's width the moment either
changes size. The composer move is one CSS rule on the same two attributes, inside the app's own
`@container chat-stage` query. If an update renames the art or either attribute, the wing or the move stops and
nothing else changes. The loop stops while the window is hidden, and when no new chat is on screen.

`hermes plugins validate` desktop-surface check (run on 2026-12-05, with the wing and the print details): no refusals, no review cues.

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
- **Both modes, computed styles:** 28 screens, settings pages and menus (command palette, context menu, model picker,
  tooltips) were swept for fonts, corner radii, off-palette colour, shadows and textures.

Not checked:

- macOS;
- Window Glass (translucency);
- other accent picks (the dots and rule follow the accent in code, not checked on screen);
- other zoom levels than the app's 1.1 (the tiles are drawn per device pixel ratio, not checked on screen);
- the classic interface;
- the wing in real time. It was checked frame by frame on a stepped clock over CDP, not watched live on screen;
- the wing on a GPU without WebGL, where it is simply absent.

## Licence

MIT, see [LICENSE](LICENSE). It covers this repository's code and text. The wing is the app's own art, read from
the app at run time; `media/wing.png` is a picture of it as the theme prints it.
