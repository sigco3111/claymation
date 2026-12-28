<h1 align="center"><a href="https://fournarin.github.io/claymation/"><img src="gallery/title.webp" width="640" alt="claymation"></a></h1>

<p align="center"><b>A clay kit for three.js and your coding agent.</b><br>Draw something and it comes alive. Describe a scene and it becomes a film.</p>

<p align="center"><a href="https://fournarin.github.io/claymation/"><img src="gallery/draw.webp" width="960" alt="A red clay cat stands on paper. A finger draws a blue circle beside it, which swells into clay and opens its eyes, then gets two legs and two arms pulled out of it. The pair turn up in a clay pond, on a floating island and beside HAPPY NEW YEAR in clay letters"></a></p>

<p align="center"><a href="https://fournarin.github.io/claymation/"><b>Draw your own in the browser</b></a><br>Nothing to install, nothing uploaded, and it works on a phone, so hand it to a child. Put your creature in a clay pond, on a floating island or beside your own words, and keep the film. Then <a href="https://github.com/fournarin/claymation/discussions/32">show us what came out</a>, the ugly ones too.</p>

claymation is a clay kit for three.js, with a skill that teaches your coding agent to use it. Describe a scene, and the agent sculpts it, lights it, animates it twelve poses a second and renders the video. Every shape is made in code, with no downloaded models and no video AI.

Good for launch loops, page heroes, greetings, title letters and small games.

```bash
npx skills add fournarin/claymation
```

It works in Claude Code, Codex, Cursor and [many others](https://github.com/vercel-labs/skills). You need Node 22.20 or newer, and ffmpeg for video. Then ask for something:

> A clay cat asleep on a windowsill while rain runs down the glass, as a 6 second loop.

In our [test runs](evals/README.md) a scene took an agent 3 to 21 minutes. Those runs are all published, misses included.

## Four scenes that ship with it

| | |
| --- | --- |
| <img src="gallery/breakfast.webp" width="420" alt="A clay breakfast: fried egg on toast, strawberries, a steaming mug, jam and daisies"><br>*"A clay breakfast on a wooden table: fried egg on toast, strawberries, a mug of coffee with steam, jam and daisies."* | <img src="gallery/balloon-hill.webp" width="420" alt="A red and cream hot-air balloon beside a floating island with a cottage"><br>*"A hot-air balloon bobbing beside a little floating clay island with a cottage and a tree, birds and clouds drifting by. Loops."* |
| <img src="gallery/pad-hop.webp" width="420" alt="A clay frog hopping across drifting lily pads"><br>[Play it](https://fournarin.github.io/claymation/games/pad-hop/): *"A frog crosses an endless pond by hopping onto drifting lily pads."* | <img src="gallery/clay-letters.webp" width="420" alt="Clay letters spelling HELLO hop one after another beside a beating clay heart"><br>*"Rolled clay letters spelling HELLO hop one after another on a craft table, then the clay heart cut from a sheet beside them beats twice. Loops."* |

We polished these by hand over many rounds. The [films page](https://fournarin.github.io/claymation/showcase/) also has the ones made from a single sentence, labelled with how long each took.

## Without an agent

Edit a scene in the [playground](https://fournarin.github.io/claymation/playground/), or use the kit from npm:

```bash
npm install claymation three@0.162.0
```

<img src="gallery/bunny.webp" align="right" width="300" alt="A pink clay bunny with a red nose hops on the spot">

```js
// bunny.js
export const meta = { seconds: 2, light: 'studio', set: { backdrop: 0xf3c871 }, lens: { vignette: 0, blur: 0 } };

export function build({ kit, scene, camera, aspect }) {
  const { sd, op, piece, eye } = kit;
  kit.frame(camera, aspect, { target: [0, 0.82, 0], dir: [0.12, 0.3, 1], width: 2.3, height: 2.3 });

  // kit.sd has the shapes and kit.op joins them. A piece is a shape, the box it fits in (two corners) and a colour.
  const ear = (side) => sd.capsule([side * 0.15, 0.75, 0], [side * 0.22, 1.22, 0], 0.1, 0.075);
  const body = op.blend(0.08, sd.ellipsoid(0, 0.42, 0, 0.42, 0.42, 0.36), ear(-1), ear(1));
  const bunny = piece(body, [-0.6, -0.1, -0.5, 0.6, 1.4, 0.5], 0xf58aa5, { material: { hand: 1 } });
  scene.add(bunny);

  for (const side of [-1, 1]) {
    const e = eye(0.09); e.position.set(side * 0.13, 0.54, 0.33); e.rotation.x = -0.3; bunny.add(e);
  }
  const nose = piece(sd.sphere(0, 0, 0, 0.05), [-0.1, -0.1, -0.1, 0.1, 0.1, 0.1], 0xd8435f);
  nose.position.set(0, 0.42, 0.37); bunny.add(nose);

  // Called twelve times a second with the time in seconds.
  return {
    update(t) {
      const h = kit.hop(t, 1, 0.35);          // one hop a second, 0.35 high
      bunny.position.y = h.y; kit.squash(bunny, h.s);
      bunny.rotation.z = 0.08 * Math.sin(Math.PI * t);
    },
  };
}
```

```bash
npx claymation bunny.js --mp4      # or --webp, --gif, --still 0.5 --size 4k, --glb for Blender
```

The command line needs three.js 0.162. In a page of your own, newer releases work too.

npm 12 skips the install scripts of packages you haven't approved, so `gl` is left unbuilt and the render stops with "Could not locate the bindings file". Approve it once and build it:

```bash
npm install-scripts approve gl
npm rebuild gl
```

### On a web page

The same files play live. This puts the balloon island into a page ([see one](https://fournarin.github.io/claymation/pages/landing/)):

```html
<script type="importmap">{ "imports": {
  "three": "https://cdn.jsdelivr.net/npm/three@0.162.0/build/three.module.min.js",
  "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.162.0/examples/jsm/"
} }</script>
<canvas id="hero" style="display: block; background: #9fd3ea; width: 100%; aspect-ratio: 16 / 9"></canvas>
<script type="module">
  const kit = 'https://cdn.jsdelivr.net/npm/claymation@1.5.0/skills/claymation/assets/';
  const { mountStage } = await import(kit + 'stage/stage.js');
  await mountStage({ scene: kit + 'scenes/balloon-hill.js', canvas: document.querySelector('#hero'), clear: true });
</script>
```

It downloads about 210 KB, three.js included, and sculpts the island in the browser. `clear` leaves the paper out, so the island floats on any colour of yours. The canvas keeps its size, plays while it is on screen, and holds still for people who ask for less motion.

With a bundler, `npm install claymation three` and import it. In React:

```jsx
import { useEffect, useRef } from 'react';
import { mountStage } from 'claymation/mount';
import * as island from 'claymation/scenes/balloon-hill.js';

export function Clay({ scene = island }) {
  const box = useRef(null);
  useEffect(() => {
    const canvas = box.current.appendChild(document.createElement('canvas'));
    canvas.style.cssText = 'display: block; width: 100%; height: 100%';
    const stage = mountStage({ scene, canvas, clear: true });
    return () => { canvas.remove(); stage.then((s) => s.dispose()); };
  }, [scene]);
  return <div ref={box} style={{ aspectRatio: '16 / 9' }} />;
}
```

[Using the kit in your own code](docs/library.md) covers Vue, clay letters and logos, drawings, and exporting.

## What makes it look like clay

<p align="center"><img src="gallery/breakdown.jpg" width="960" alt="One frog three times: plain smooth shapes, then with lumps and dents, then with the clay surface, light and lens"></p>

Smooth shapes come first. Then they are pressed: lumps, thumb dents, joins that melt together. Then come the waxy surface with its finger marks, a warm lamp over a paper backdrop, and a macro lens that makes it all look a hand's width tall. Poses change twelve times a second, and the surface shifts a little each time, as if somebody had touched it.

## Why not a video model?

| | claymation | AI video |
| --- | --- | --- |
| Change one thing | Edit a line. The rest stays put. | Prompt again. |
| Loop | The first and last pose are the same. | Often jumps. |
| On a web page | Runs live and reacts. | A video file. |

A video model is still the better choice for a crowd, a real face or a camera flying through a city. This is for small sets and a few characters, seen close.

## Limits

Your agent makes its films without a browser or a screen, and three.js 0.162 is the last release that can do that. In a page of your own, newer releases work too, up to 0.188 when we last looked. Detailed scenes take a few seconds to sculpt before the first frame. Hands and human faces are hard to do well.

## Come and help

| | | |
| :---: | :---: | :---: |
| <img src="gallery/people/fournarin.webp" width="200" alt="A red clay creature with cat ears, waving"><br><a href="https://github.com/fournarin"><img src="gallery/people/fournarin.png" width="36" align="absmiddle" alt=""></a> [fournarin](https://github.com/fournarin)<br>started it | <img src="gallery/people/flaviomartil.webp" width="200" alt="A green clay frog under a striped umbrella in the rain"><br><a href="https://github.com/flaviomartil"><img src="gallery/people/flaviomartil.png" width="36" align="absmiddle" alt=""></a> [flaviomartil](https://github.com/flaviomartil)<br>Pad Hop's sounds, the rainy light | <img src="gallery/people/Song-d-s.webp" width="200" alt="A blue clay creature hopping with a gold cup held over its head"><br><a href="https://github.com/Song-d-s"><img src="gallery/people/Song-d-s.png" width="36" align="absmiddle" alt=""></a> [Song-d-s](https://github.com/Song-d-s)<br>Pad Hop's best score |
| <img src="gallery/people/MalcolmChen97.webp" width="200" alt="A purple clay creature holding a light bulb that comes on"><br><a href="https://github.com/MalcolmChen97"><img src="gallery/people/MalcolmChen97.png" width="36" align="absmiddle" alt=""></a> [MalcolmChen97](https://github.com/MalcolmChen97)<br>no more black pictures | <img src="gallery/people/yuvvalhushcoder.webp" width="200" alt="An orange clay creature with long ears keeps sitting on a flat lump of clay, which looks up at it"><br><a href="https://github.com/yuvvalhushcoder"><img src="gallery/people/yuvvalhushcoder.png" width="36" align="absmiddle" alt=""></a> [yuvvalhushcoder](https://github.com/yuvvalhushcoder)<br>the page for wrong links | <img src="gallery/people/humoge7502.webp" width="200" alt="A teal clay creature looking round through a magnifying glass, one eye huge behind it"><br><a href="https://github.com/humoge7502"><img src="gallery/people/humoge7502.png" width="36" align="absmiddle" alt=""></a> [humoge7502](https://github.com/humoge7502)<br>scenes that aren't there |
| <img src="gallery/people/jay23606.webp" width="200" alt="A yellow clay creature pressing two big keys in turn, one with an arrow to the left and one with an arrow to the right"><br><a href="https://github.com/jay23606"><img src="gallery/people/jay23606.png" width="36" align="absmiddle" alt=""></a> [jay23606](https://github.com/jay23606)<br>Home and End in the playground | <img src="gallery/people/devkappiushon.webp" width="200" alt="A pink clay creature with long ears holding a list and ticking off three lines"><br><a href="https://github.com/devkappiushon"><img src="gallery/people/devkappiushon.png" width="36" align="absmiddle" alt=""></a> [devkappiushon](https://github.com/devkappiushon)<br>everything a creature can do | <img src="gallery/people/AbdulJAbbarMahar.webp" width="200" alt="A lime clay creature with cat ears holding up a web page with a small island floating in it"><br><a href="https://github.com/AbdulJAbbarMahar"><img src="gallery/people/AbdulJAbbarMahar.png" width="36" align="absmiddle" alt=""></a> [AbdulJAbbarMahar](https://github.com/AbdulJAbbarMahar)<br>the island on a Vue page |
| <img src="gallery/people/VSK-18.webp" width="200" alt="A brown clay creature in pink earmuffs, while music notes bounce off"><br><a href="https://github.com/VSK-18"><img src="gallery/people/VSK-18.png" width="36" align="absmiddle" alt=""></a> [VSK-18](https://github.com/VSK-18)<br>Mute that stays muted | <img src="gallery/people/hansliu-dev.webp" width="200" alt="A light blue clay creature holding a strip of film, moving it one picture on and one picture back"><br><a href="https://github.com/hansliu-dev"><img src="gallery/people/hansliu-dev.png" width="36" align="absmiddle" alt=""></a> [hansliu-dev](https://github.com/hansliu-dev)<br>one frame at a time | <img src="gallery/people/you.webp" width="200" alt="A plain lump of clay that opens its eyes, looks round and gives a hopeful bounce"><br>you?<br>[pick something small](https://github.com/fournarin/claymation/labels/good%20first%20issue) |

Get a pull request merged and you get a clay creature here too, with something from what you did.

Some of it needs no setup at all, like [a translation](CONTRIBUTING.md#something-small). The rest is in [CONTRIBUTING.md](CONTRIBUTING.md). Not sure about something, or have an idea? [Ask here](https://github.com/fournarin/claymation/discussions).

MIT licence.
