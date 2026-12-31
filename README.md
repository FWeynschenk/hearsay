# Hearsay

You draw the sea from what sailors tell you. Then they sail by what you drew. Amsterdam, 1655: Pieter Vos drew the sea for forty years and has now gone blind, so his daughter Maritge draws it instead. Neither of them has ever been on it. A story puzzle in seven chapters, about people who are each wrong in their own way.

![Hearsay](preview.jpg)

Mouse or touch, desktop or phone. Static files, no libraries, no build step. Run with `npm start` and open http://localhost:3017.

| Part | How it works |
| --- | --- |
| Tellers | Nobody lies and everybody is wrong, each in one way that stays the same. The cook counts suppers, the captain halves his days, the surgeon's compass sits next to his saws, the navigator keeps his canoe still and moves the islands. Learn the person and you can use everything they say. |
| Pencil | Drag from an island. Lines snap to sixteen winds and half days. Where two accounts cross, there is land. |
| Dividers | Some people know how far and not which way. A circle is every place that is so many days off. In the quarrel three men each know a part, any two of them leave two places open, and only all three together leave one. |
| Voyages | The ship sails by your chart through the real sea. Wrong costs time, a wrong reef costs the ship, and the names of the drowned stay in the lower edge of the chart. A teller who drowns leaves an empty chair and a supper book. |
| Colour | Hearsay is black line. Only what somebody has seen gets paint, and you paint it. |
| The corner | The last chapter asks what belongs on a chart. Three endings, told by a museum label. |

## The art

There are three hands in this house. No picture was made by an image model.

**What lies on the table is in colour.** Islands, ships and the cartouche are small sculptures written as distance fields in GLSL. A second shader engraves them the way a burin would, a third lays the watercolour slightly off register. The game prints those plates, so islands can draw themselves line by line and take colour under the brush.

**The people and the rooms are cut out of paper.** Amsterdam was good at that: Joanna Koerten cut portraits there later in the same century. Each person is a profile in one sheet of black paper, so the character has to be in the outline. The rest is slits and holes with coloured scraps behind them, and white paper on top for lace, ruffs and beards. What is cut out of a coat belongs to whoever wears it: the cook has fish and beans, the surgeon bones, and blind Pieter still has the sea in his beard. The rooms are a paper theatre, up to sixty-six sheets deep, each throwing its shadow on the one behind. On Nutmeg Island fifteen people were cut out of the ground and one of them is still there, because about one in fifteen was left.

**The title is Delft blue.** It is painted stroke by stroke with a brush written for it: a thin dark outline, then diluted cobalt that pools at the edge and dries in clouds, then the glaze, the chips and the tiles that never quite meet. Wouter's drawings and Pieter's city plan use the same hand with a pen and brown ink.

- `tools/studio/cut.mjs` the scissors and the pattern book; `paper.mjs` the people; `stage.mjs` the rooms, the harbour and the island
- `tools/studio/delft.mjs` the brush, the washes and the kiln; `tiles.mjs` small shapes; `panels.mjs` the title; `pen.mjs` the drawings and the plan. `node tools/studio/paint.mjs [name,...]` paints them into `assets/`
- `tools/studio/*.glsl` the islands, the engraver and the colourist. `bash tools/studio/bake.sh [name]` prints them
- `src/sheet.js` the paper: coast, rhumb lines, compass rose; `src/gl.js` paper, ink, wash and the light of the hour

## Files

- `src/story.js` the whole text, where everything really lies, and who says what
- `src/main.js` pencil, voyages, colouring, chapters, the ending
- `src/audio.js` all sound, made in code. The music is one tune, La Folia, and every teller gets it wrong the way they get the sea wrong

## Tools

- `npm test` plays every chapter, the wrecks and all three endings in a headless browser, with a real mouse. `node tools/play.mjs [case,...] [folder]` plays some and saves pictures
- `node tools/listen.mjs` measures how loud every song is

Fonts: IM Fell by Igino Marini (OFL, see `assets/fell-OFL.txt`).
