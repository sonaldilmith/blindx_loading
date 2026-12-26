# BLIND X Loading Screen

A clean, modern FiveM loading screen with video or animated background, music player, live
player handover and info panels (Rules, Keybinds, Staff, Updates).

Works on any framework — standalone, Qbox, ESX. No dependencies.

---

## Install

1. Put the `blindx_loading` folder in your `resources` folder
   (recommended: `resources/[blindx]/[script]/blindx_loading`).
2. Add to your `server.cfg`:
   ```cfg
   ensure blindx_loading
   ```
3. Restart the server.

---

## Logo

Set your logo in `html/config.js`:

```js
logo: "./assets/img/logo.png",
showLogo: true
```

The logo is shown twice: large on the boot splash and small in the top bar. It is scaled by
height, so the same file works in both places. Use a transparent background for the best
look on dark UI.

### Supported logo formats

| File | Type | Notes |
| --- | --- | --- |
| `.png` | Static image | Recommended. Transparent background supported. |
| `.gif` | Animated image | Loops automatically. Keep under 2 MB. |
| `.webm` | 3D / animated logo | VP9 with alpha transparency, looped, muted, autoplay. |
| `.jpg` | Static image | Solid background only (no transparency). |
| `.svg` | Vector | Sharp at any size. |

### Ratio & size

- Recommended aspect ratio: `1:1` (square) — e.g. `512 × 512`
- `16:9` is also fine (e.g. `800 × 450`); avoid logos wider than `3:1`
- Recommended size: `512 × 512` for PNG/GIF, max `1024 × 1024`
- 3D / animated WebM: `512 × 512` or `800 × 800`, 2–6 second seamless loop,
  VP9 with alpha, max ~10 MB
- Keep image files under 2 MB so the loading screen stays fast

Place your file in `html/assets/img/` (or any folder listed in `files` in `fxmanifest.lua`)
and point `logo` to that path.

---

## Configuration

Everything is in `html/config.js` — the only file you need to edit:

- Branding: server name, subtitle, badge, tagline, logo, welcome text
- Theme: accent, background, text and muted colors
- Background: `mode: "video"` (WebM) or `"clean"` (animated gradient), video list, poster,
  overlay darkness, sound/volume
- Music: playlist, autoplay, shuffle, default volume
- Loading: status lines, stages and rotating tips
- Panels: rules, keybinds, staff team, updates/changelog
- Socials: Discord, Tebex Store, YouTube, TikTok, Website and more

Background videos must be `.webm` (VP8/VP9) — FiveM does not play MP4 video here.

---

## Hotkeys

| Key | Action |
| --- | --- |
| `V` | Switch background (video / clean) |
| `H` | Cinema mode (hide UI) |
| `Space` | Play / pause music |
| `←` / `→` | Previous / next track |
| `M` | Mute / unmute |
| `Esc` | Close panel |

---

## Escrow

This resource is distributed with Cfx.re Asset Escrow. `html/config.js` is unlocked for
editing; the server script is protected. Do not modify or redistribute the resource.

---

## Credits

Created by BLIND X.
