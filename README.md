# ChestCounter

A browser-based Fortnite chest counter and beginner tips guide with Russian and English interfaces.
The tips page includes categorized advice, a seven-day checklist, and quizzes at
easy, medium, and hard difficulty levels. Tips can be saved to a favorites list
stored in the browser.
The separate `stats.html` page tracks match wins, top-10 finishes, and eliminations,
with a match history, a chart, period-based averages and rates, and all-time personal records.
Match history can also be exported as a CSV file, and personal records include the longest top-10 streak.
The `routes.html` page offers an original schematic mini-map with selectable drop and movement routes.

## Open online

[Open ChestCounter](https://sl4tel.github.io/ChestCounter/)

## Run

No build step or dependencies are required. Open `index.html` directly in a browser, or serve the directory locally:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

The counter and language preference are saved in browser local storage.

The all-time chest total can be changed manually: select **Изменить** / **Edit**
beside **Всего** / **All time**, enter the desired whole number, then select
**Сохранить** / **Save**.

## Keyboard shortcuts

While the app or overlay window is active:

- `N` — add a chest.
- `B` — decrease the count.
- `Ctrl+R` — reset the counter.
- `L` — switch between Russian and English.

Shortcuts use physical key positions, so they work regardless of the active keyboard layout.

## Automatic counting by chest sound

Open the app through a local HTTPS or `localhost` URL, select **Включить микрофон** / **Enable microphone**, and allow browser microphone access. Adjust the sensitivity slider if the counter reacts too often or misses a chest.

Sound detection is a browser-based estimate using microphone volume and has a 2.5-second cooldown. It cannot recognize Fortnite or identify an exact chest-opening animation reliably. Microphone quality, game volume, music, and room noise affect accuracy.

## Automatic counting by screen

Select **Начать захват экрана** / **Start screen capture** and choose the Fortnite window or your full screen. The app watches for newly appearing warm/golden pixels and large changes around them.

Screen detection is not an exact chest recognizer. It can react to other gold-colored objects or sudden scene changes. Keep the counter window visible and stop capture when you are not counting.

## Small overlay window

Select **Маленькое окно** / **Small window** to open a compact 280 × 220 browser window at the upper-left corner. The overlay and main window share saved counts.

Browsers cannot guarantee an "always on top" window when another application is fullscreen. For a true system overlay that stays above Fortnite, use a desktop wrapper or Windows app with the always-on-top API.