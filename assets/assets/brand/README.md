# Brand assets

Generated from the supplied logo (`source/logo_original.jpg`):
- `logo.png` — full logo, transparent (splash, light theme)
- `logo_dark.png` — same with light text for dark backgrounds
- `shield.png` — shield mark, transparent, 1024×1024 (in-app mark)
- `icon_1024.png` — app icon on white (iOS / stores)
- `icon_foreground.png` — Android adaptive icon foreground (safe zone)

Regenerate icons and splash after changing these:
`dart run flutter_launcher_icons && dart run flutter_native_splash:create`
