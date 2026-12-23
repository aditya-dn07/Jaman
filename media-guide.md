# Homepage media guide

The homepage opens with a short film made from Jaman’s own reels. Wide screens open beside the terracotta arch. Portrait phones open at the tea table. Each edit plays once and holds its final frame. The wide edit ends at Numaish, and the portrait edit ends as tea is poured. The entrance view shows the carved doors. Reduced-motion and data-saving preferences keep the hero still.

## Video slots

Each web edit has one H.264 video track and zero audio tracks. The original downloads retain their audio. The web edits and their first-frame WebP posters live in `public/media/reels/`.

| Section and key | Placement | Web video | Poster | Dimensions and ratio | Duration | File size | Trim start | Source |
| --- | --- | --- | --- | --- | --- | ---: | ---: | --- |
| Hero · `openingFilms.landscape` | Landscape and wide screens | `courtyard-overture.mp4` | `courtyard-overture.webp` | 1276 × 718 (638:359) | 8.25 s | 2,405,850 B | Multiple shots | [Courtyard](https://www.instagram.com/reel/DhCwMHqBt_w/) and [Numaish](https://www.instagram.com/reel/Dg-CGPnBBA4/) |
| Hero · `openingFilms.portrait` | Portrait at widths up to 760 px | `tea-overture.mp4` | `tea-overture.webp` | 720 × 1280 (9:16) | 8.37 s | 1,728,313 B | Multiple shots | [Tea](https://www.instagram.com/reel/DejRMihh73T/) and [kitchen](https://www.instagram.com/reel/Df13j1FPuHB/) |
| Opening doorway · `welcome` | Through the gate on scroll | `courtyard-light.mp4` | `courtyard-light.webp` | 1276 × 718 (638:359) | 8.00 s | 1,708,697 B | 4.25 s | [Reel](https://www.instagram.com/reel/DhCwMHqBt_w/) |
| Meet Jaman · `welcome` | Live | `courtyard-light.mp4` | `courtyard-light.webp` | 1276 × 718 (638:359) | 8.00 s | 1,708,697 B | 4.25 s | [Reel](https://www.instagram.com/reel/DhCwMHqBt_w/) |
| Home-Style Cooking · `kitchen` | Live | `family-kitchen.mp4` | `family-kitchen.webp` | 720 × 1280 (9:16) | 8.00 s | 1,443,621 B | 7.30 s | [Reel](https://www.instagram.com/reel/Df13j1FPuHB/) |
| Moments of Togetherness · `tea` | Live | `garden-tea.mp4` | `garden-tea.webp` | 720 × 1280 (9:16) | 6.21 s | 883,880 B | 18.10 s | [Reel](https://www.instagram.com/reel/DejRMihh73T/) |
| Live Music · `music` | Live | `music-under-the-trees.mp4` | `music-under-the-trees.webp` | 1280 × 720 (16:9) | 7.50 s | 1,046,678 B | 12.00 s | [Reel](https://www.instagram.com/reel/Dg-CGPnBBA4/) |

## Replacing a film

Keep the four original MP4s in `reference/reels/`. Put a new muted 6–10 second MP4 under 5 MB and its matching WebP poster in `public/media/reels/`. Update the corresponding video path, poster path and accessible description in [content/media.ts](content/media.ts). The media component reads those values directly. Preserve the source aspect ratio when trimming.

The tea reel shows tea service. A coffee-specific original was not confirmed. The [separate canopy candidate](https://www.instagram.com/reel/DcWRt_ZMgjf/) returned an empty public media response. The courtyard reel includes the mature trees.

## Entrance

Scroll into the hero to reveal Jaman’s official gate photograph, or select **Entrance** immediately. Selecting either view keeps that choice as you scroll. As the page scrolls, two masks follow the actual door leaves and reveal the original courtyard footage. The doorway still and its two responsive entrance images are in `doorway`. The glimpse through the doors uses `films.welcome`. The hero film and poster pairs live in `openingFilms` in [content/media.ts](content/media.ts).
