# Monkey Time!

[**Play Monkey Time in your browser**](https://pavelsimo.github.io/monkey/) · [Deployment status](https://github.com/pavelsimo/monkey/actions/workflows/pages.yml)

Tap the monkey to say hello, drag him sideways and let go, or turn on **Auto** for a continuous show. Switch to **Aprender** to hear Spanish words while the monkey points to each card.

[![Monkey Time in action, from dancing under a rainbow to Spanish flashcards and peekaboo](docs/monkey-time.gif)](https://pavelsimo.github.io/monkey/)

## Play

Pick **Swing**, **Bounce**, **Spin**, **Dance**, **Peekaboo** or **Magic**. Try Magic three times to see a rainbow, pop bubbles and make it rain bananas. You can also use the number keys 1–6 to choose a move.

## Learn Spanish

Select **Aprender** to start a guided tour through 287 cards with spoken Spanish. Swipe the category buttons or use the yellow arrows to browse the 14 lessons. Tap a card to hear it again, or turn off **Auto** and use the blue arrows to go at your own pace.

The vocabulary lessons use 140 photographs. Numbers and letters show the characters themselves, colors use solid swatches and shapes use simple outlines.

| Button | Lesson |
| --- | --- |
| **Números** | Count from 1 to 100 and see each number written out. |
| **Letras** | Hear the names of all 27 letters, including Ñ. |
| **Animales** | Learn 48 animal names with photographs. |
| **Colores** | See and hear 12 colors. |
| **Frutas y verduras** | Name 14 fruits and vegetables. |
| **Transportes** | Explore 10 ways to travel, from a bicycle to a rocket. |
| **Cuerpo** | Learn the names of 10 body parts. |
| **Formas** | Recognize 8 shapes. |
| **Emociones** | Match 8 facial expressions to feelings. |
| **Ropa** | Name 10 items of clothing and accessories. |
| **Casa** | Find 10 everyday objects around the home. |
| **Naturaleza** | Explore 12 words for weather, plants and landscapes. |
| **Instrumentos** | Recognize 10 musical instruments. |
| **Familia** | Learn 8 family words. |

Select any picture or color category to repeat just that lesson. Select **Números** or **Letras** to rejoin the full tour at that lesson. Choose **Jugar** to return to the playground. Sound, pause and fullscreen controls are available in both modes.

## Play offline

Right-click [the standalone HTML file](https://pavelsimo.github.io/monkey/index.html) and choose **Save link as**. Keep the `.html` extension, then double-click the saved file. The animation, font, photos and audio are all included.

## Build and test

Use Node.js 24 and npm. From the repository root, run

```sh
npm ci
npm run build
```

Open `Monkey Time.html` directly in a browser. The build uses esbuild to bundle the Three.js animation and assets into that single file.

Run `npm test` with Chromium installed at `/usr/bin/chromium`, or point the tests at another Chrome or Chromium executable.

```sh
CHROMIUM="/path/to/chrome" npm test
```

The tests run offline and check the controls, touch layouts, carousel, animation cycles, photos, shapes, color swatches and all 287 voice clips.

## Deployment

Every push to `main` triggers the [GitHub Pages workflow](.github/workflows/pages.yml). It builds the app, runs the browser tests and publishes the tested HTML as `index.html`. The same workflow can be started manually from the Actions tab.

## Credits

The monkey uses the original sprite sheet with hand-traced contours and a [Three.js](https://threejs.org/) skeleton. The jungle illustrations and Spanish voice clips were generated for this project. The app uses [Lilita One](https://fonts.google.com/specimen/Lilita+One) and photos from Unsplash. See the credits for [animals](src/animals/credits.txt) and [other vocabulary](src/photos/credits.txt). The standalone file includes the font and library licenses and the photo credits.

The category buttons include [Twemoji](https://github.com/jdecked/twemoji) graphics by Twitter and other contributors under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), optimized by [@twemoji/svg](https://github.com/boywithkeyboard/twemoji_svg).
