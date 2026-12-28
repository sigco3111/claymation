// The scenes on the showcase page, in the order they are shown.
// `prompt` must be the exact sentence the scene was made from: for the skill's own examples it is the first line of
// the scene file, and tests/showcase.test.mjs checks that it still is. `from` says how the scene was made, and the
// page words each kind differently, so no example is passed off as one-shot output.
//   example: a worked example that ships with the skill, built up over many rounds while the skill was written
//   eval:    made from scratch from the sentence alone in an eval run, with no hand edits after it ended
// `media` names files in site/showcase/media: <media>.mp4 and <media>.jpg (the poster, or the image for a still).

export const INSTALL = 'npx skills add fournarin/claymation';

export const SCENES = [
  {
    id: 'balloon-festival', title: '열기구 축제', from: 'eval', media: 'balloons', aspect: '16 / 9',
    prompt: 'A hot air balloon festival over hills, wide 16:9 loop.',
    how: '새 에이전트가 이 문장과 스킬만 받고 만들었습니다. 5라운드, 11분.',
    off: '움직임이 잔잔한 흔들림뿐이고, 가운데 언덕이 초록 한 줄로 평평합니다.',
    file: 'evals/round2/blind/balloons/balloons.js', eval: 'evals/round2/blind/README.md',
  },
  {
    id: 'lighthouse', title: '밤의 등대', from: 'eval', media: 'lighthouse', aspect: '9 / 16',
    prompt: 'A lighthouse on a rock with waves rolling in, at night, 9:16 reel.',
    how: '새 에이전트가 이 문장과 스킬만 받고 만들었습니다. 6라운드, 19분.',
    off: '물보라가 동그란 공처럼 보이고 바위가 밋밋합니다.',
    file: 'evals/round2/blind/lighthouse/lighthouse.js', eval: 'evals/round2/blind/README.md',
  },
  {
    id: 'snail-turtle-race', title: '달팽이와 거북이', from: 'eval', media: 'race', aspect: '16 / 9',
    prompt: 'A snail racing a turtle across a garden path, 5 second loop.',
    how: '새 에이전트가 이 문장과 스킬만 받고 만들었습니다. 6라운드, 21분.',
    off: '먼지가 떠다니는 조약돌처럼 보이고 길이 텅 비어 있습니다.',
    file: 'evals/round2/blind/race/race.js', eval: 'evals/round2/blind/README.md',
  },
  {
    id: 'robot', title: '로봇과 화분', from: 'eval', media: 'robot', aspect: '1 / 1',
    prompt: 'A tiny robot watering a potted plant on a desk, 4 second loop, square.',
    how: '이 문장만으로 스킬을 따라 처음부터 만들었습니다. 4라운드, 3분.',
    off: '물줄기가 흐름이라기보다 구슬을 꿴 것 같습니다.',
    file: 'evals/scenes/robot-plant.js', eval: 'evals/README.md', small: true,
  },
  {
    id: 'ramen', title: '라멘', from: 'eval', media: 'ramen', aspect: '16 / 9',
    prompt: 'A bowl of ramen with steam, chopsticks lifting noodles, 3 second loop.',
    how: '이 문장만으로 스킬을 따라 처음부터 만들었습니다. 3라운드, 4분.',
    off: '젓가락이 손 없이 떠 있습니다.',
    file: 'evals/scenes/ramen.js', eval: 'evals/README.md', small: true,
  },
  {
    id: 'fox', title: '가을 낙엽 속 여우', from: 'eval', media: 'fox', aspect: '16 / 9', still: true,
    prompt: 'A red fox curled up under a tree in autumn leaves, golden light, 4K still.',
    how: '새 에이전트가 이 문장과 스킬만 받고 만들었습니다. 6라운드, 12분.',
    off: '낙엽이 콩처럼 보이고 나무는 줄기뿐입니다.',
    file: 'evals/round2/blind/fox/fox-tree.js', eval: 'evals/round2/blind/README.md',
  },
  {
    id: 'birthday-cake', title: '생일 케이크', from: 'eval', media: 'birthday-cake', aspect: '16 / 9', still: true,
    prompt: 'A birthday cake with candles flickering, still, studio light.',
    how: '이 문장만으로 스킬을 따라 처음부터 만들었습니다. 5라운드, 3분.',
    file: 'evals/scenes/birthday-cake.js', eval: 'evals/README.md',
  },
  {
    id: 'pad-hop', title: '패드 홉', from: 'example', media: 'pad-hop', aspect: '16 / 9',
    prompt: 'A frog crosses an endless pond by hopping onto drifting lily pads.',
    source: 'skills/claymation/assets/games/pad-hop/scene.js', file: 'skills/claymation/assets/games/pad-hop/scene.js',
    live: 'games/pad-hop/', liveLabel: '해 보기',
    note: '직접 해 볼 수 있는 게임입니다. 방향키나 탭으로 폴짝 뛰어요. 클립은 자동 조종 화면이고, 스킬에 함께 들어 있으며 여러 라운드에 걸쳐 다듬었습니다.',
  },
  {
    id: 'lily-pond', title: '수련 연못', from: 'example', media: 'lily-pond', aspect: '16 / 9',
    prompt: 'A frog hopping between lily pads on a little clay pond, stop-motion, seamless loop.',
    file: 'skills/claymation/assets/scenes/lily-pond.js', live: 'stage/?scene=../scenes/lily-pond.js',
  },
  {
    id: 'breakfast', title: '아침상', from: 'example', media: 'breakfast', aspect: '16 / 9',
    prompt: 'A clay breakfast on a wooden table: fried egg on toast, strawberries, a mug of coffee with steam, jam and daisies.',
    file: 'skills/claymation/assets/scenes/breakfast.js', live: 'stage/?scene=../scenes/breakfast.js',
  },
  {
    id: 'balloon-island', title: '열기구 섬', from: 'example', media: 'balloon-hill', aspect: '16 / 9',
    prompt: 'A hot-air balloon bobbing beside a little floating clay island with a cottage and a tree, birds and clouds drifting by. Loops.',
    file: 'skills/claymation/assets/scenes/balloon-hill.js', live: 'stage/?scene=../scenes/balloon-hill.js',
  },
  {
    id: 'snail-log', title: '통나무 위 달팽이', from: 'example', media: 'snail-log', aspect: '9 / 16',
    prompt: 'A clay snail on a mossy log in a little wood pokes out its eye stalks and looks around, then tucks them back. A 4 second loop for a reel.',
    file: 'skills/claymation/assets/scenes/snail-log.js', live: 'stage/?scene=../scenes/snail-log.js',
    note: '새로 설치한 스킬을 시험하려고 시작한 작품입니다. 에이전트가 이 문장만으로 다섯 라운드에 걸쳐 만들었고, 스킬에 함께 들어 있으며 그 뒤로도 다듬었습니다.',
  },
  {
    id: 'hello', title: '점토 글자 HELLO', from: 'example', media: 'clay-letters', aspect: '16 / 9',
    prompt: 'Rolled clay letters spelling HELLO hop one after another on a craft table, then the clay heart cut from a sheet beside them beats twice. Loops.',
    file: 'skills/claymation/assets/scenes/clay-letters.js', live: 'stage/?scene=../scenes/clay-letters.js',
  },
];
