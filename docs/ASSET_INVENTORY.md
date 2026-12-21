# Asset inventory

Every file supplied for this project, what it is, and where it is used.

## Videos (public/assets/video/)
| File | Details | Used in |
|---|---|---|
| `digital-marketing-video.mp4` | 1280x720, 10 s, 3.4 MB (re-muxed with faststart, no re-encode) | Digital Marketing showcase player |
| `video-editing-video.mp4` | 1280x720, 10 s, 2.8 MB (re-muxed with faststart, no re-encode) | Video Editing showcase player |

Only these two categories have real video. No other category shows a player.

## Cover images (originals in `source-assets/`, 2720x1530 PNG)
| Original filename (kept) | Category | Web copies (public/assets/img/) |
|---|---|---|
| `digital-marketing-cover.png` | Digital Marketing | `digital-marketing-cover-640/1280/2000.webp` |
| `graphic-design-cover.png` | Graphic Design & Creative Work | `graphic-design-cover-640/1280/2000.webp` |
| `video-editing-cover.png` | Video Editing & Content Creation | `video-editing-cover-640/1280/2000.webp` |
| `Create_web_development_portfolio__a1253112.png` | Web Development & Technical Skills | `Create_web_development_portfolio__a1253112-640/1280/2000.webp` |
| `cybersecurity-cover.png` | Cybersecurity Fundamentals | `cybersecurity-cover-640/1280/2000.webp` |
| `ai-automation-cover.png` | AI & Automation | `ai-automation-cover-640/1280/2000.webp` |
| `computer-operations-cover.png` | Computer & Office Operations | `computer-operations-cover-640/1280/2000.webp` |

**Name note:** the web-development cover was supplied as `Create_web_development_portfolio__a1253112.png`, not `web-development-cover.png`. It is the web-development artwork (checked visually), so it was NOT renamed or replaced; `src/data/categories.ts` points to it explicitly.

## Profile photo
No main profile photo was supplied with this brief. The transparent cut-out `zaidm4.png` from the earlier conversation was reused (web copies `zaidm4-600.webp`, `zaidm4-900.webp`). To change it: replace those two files and keep the same stem, or edit `portrait.stem` in `src/data/profile.ts`.

## Gallery photos
No extra gallery photos were supplied. Each category gallery shows its cover plus "detail views" (zoom regions of that same cover) and two clearly labelled, replaceable placeholder slots. No image was added to an unrelated category.

## Reference ZIP
`cybergenius.io-main.zip` was inspected for animation and layout ideas only. Nothing from it (branding, text, code, assets) is included.

## Generated
`public/assets/og-image.jpg` (1200x630 social preview, a capture of this site's hero) and `public/favicon.svg`.
