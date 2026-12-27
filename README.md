# Monkey Time!

[**Play Monkey Time in your browser**](https://pavelsimo.github.io/monkey/) · [Deployment status](https://github.com/pavelsimo/monkey/actions/workflows/pages.yml)

Tap the monkey to say hello, drag him sideways and let go, or turn on **Auto** for a continuous show. Switch to **Learn** to hear the monkey’s flashcards in your chosen language.

[![Monkey Time in action, from dancing under a rainbow to Spanish flashcards and peekaboo](docs/monkey-time.gif)](https://pavelsimo.github.io/monkey/)

## Language settings

Tap the gear in the upper right to choose **Español**, **Deutsch**, **普通话** (Mandarin) or **English**. Spanish is the default. The language changes immediately in both modes and is saved in this browser when local storage is available. You can switch languages in the middle of a lesson to hear the same card in another language.

## Play

Pick **Swing**, **Bounce**, **Spin**, **Dance**, **Peekaboo** or **Magic**. Try Magic three times to see a rainbow, pop bubbles and make it rain bananas. You can also use the number keys 1–6 to choose a move.

## Learn

Select **Learn** (**Aprender** in Spanish) for a guided tour. The 14 lessons include 287 cards in Latin American Spanish, 290 in German, and 286 each in English and Mandarin. Noun cards include articles where appropriate, such as **la cabra**, **die Ziege** and **the goat**. Swipe the category buttons or use the yellow arrows to browse the lessons. Tap a card to hear it again, or turn off **Auto** and use the blue arrows to go at your own pace.

The vocabulary lessons use 140 photographs. Numbers and letters show the characters themselves, colors use solid swatches and shapes use simple outlines.

| Spanish button | Lesson |
| --- | --- |
| **Números** | Count from 1 to 100 with a matching card of dots beside each number. Tap either card to hear the number again. |
| **Letras** | Hear the 27 Spanish letters including Ñ, the English alphabet, or the German alphabet plus Ä, Ö, Ü and ß. Mandarin teaches 26 simplified Chinese characters with pinyin. |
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

Select any picture or color category to repeat just that lesson. Select **Numbers** or **Letters** to rejoin the full tour at that lesson. Choose **Play** to return to the playground. Sound, pause and fullscreen controls are available in both modes.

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

The tests run offline and check the controls, touch layouts, carousel, animation cycles, photos, shapes, color swatches and all four languages and their 1,149 voice clips.

## Deployment

Every push to `main` triggers the [GitHub Pages workflow](.github/workflows/pages.yml). It builds the app, runs the browser tests and publishes the tested HTML as `index.html`. The same workflow can be started manually from the Actions tab.

## Credits

The monkey uses the original sprite sheet with hand-traced contours and a [Three.js](https://threejs.org/) skeleton. The jungle illustrations and most voice clips were generated for this project. Mandarin vocabulary cards include pinyin with tone marks. The app uses [Lilita One](https://fonts.google.com/specimen/Lilita+One), a subset of Noto Sans CJK SC and photos from Unsplash. See the credits for [animals](src/animals/credits.txt) and [other vocabulary](src/photos/credits.txt). The standalone file includes the font and library licenses and the photo credits.

Mandarin pronunciation recordings include [Audio-CMN](https://github.com/hugolpz/audio-cmn) (2015) by Chen Wang, Yue Tan, Nicolas Vion and Hugo Pierre Lopez, licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The [adapted recordings](src/mandarin-credits.txt) retain that license.

The category buttons include [Twemoji](https://github.com/jdecked/twemoji) graphics by Twitter and other contributors under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), optimized by [@twemoji/svg](https://github.com/boywithkeyboard/twemoji_svg).
