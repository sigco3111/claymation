<h1 align="center"><a href="https://sigco3111.github.io/claymation/"><img src="gallery/title.webp" width="640" alt="claymation"></a></h1>

<p align="center"><b>three.js와 코딩 에이전트를 위한 점토 킷.</b><br>무엇이든 그리면 점토가 되어 살아나고, 장면을 말로 설명하면 필름이 됩니다.</p>

<p align="center"><a href="https://sigco3111.github.io/claymation/"><img src="gallery/draw.webp" width="960" alt="종이 위에 빨간 점토 고양이가 서 있고, 손가락이 옆에 파란 원을 그리면 그 원이 점토로 부풀어 눈을 뜨고 다리와 팔이 뽑혀 나옵니다. 둘은 점토 연못과 떠 있는 섬, 점토 글자 HAPPY NEW YEAR 옆에 나타납니다"></a></p>

<p align="center"><a href="https://sigco3111.github.io/claymation/"><b>브라우저에서 직접 그려 보세요</b></a><br>설치할 것도, 업로드되는 것도 없고 휴대폰에서도 돌아가서 아이 손에 쥐여 줄 수 있습니다. 만든 생물을 점토 연못이나 떠 있는 섬, 내가 쓴 글자 옆에 세우고 필름으로 간직하세요.</p>

> **한국어판 안내** — 이 저장소는 [fournarin/claymation](https://github.com/fournarin/claymation)(MIT)의 비공식 한국어판입니다. 화면에 나오는 문구와 안내, 필름 페이지, 플레이그라운드, 패드 홉 게임을 한국어로 옮기고 한글 폰트(Noto Sans KR)를 넣었습니다. 코드·장면·스킬의 구조와 API는 원본 그대로이고, 원문 README는 [README.en.md](README.en.md)에 있습니다. 원작자와 기여자 표기는 아래에 그대로 남겼습니다.

claymation은 three.js용 점토 킷이고, 코딩 에이전트에게 이 킷을 쓰는 법을 가르치는 스킬을 함께 담고 있습니다. 장면을 설명하면 에이전트가 형태를 빚고, 조명을 넣고, 1초에 열두 포즈로 움직여 영상으로 렌더합니다. 모든 형체는 코드로 만들어지고, 내려받은 3D 모델도 영상 AI도 쓰지 않습니다.

런칭 루프, 페이지 히어로, 인사 영상, 타이틀 글자, 작은 게임에 잘 맞습니다.

```bash
npx skills add fournarin/claymation
```

Claude Code, Codex, Cursor와 [여러 다른 도구](https://github.com/vercel-labs/skills)에서 동작합니다. Node 22.20 이상이 필요하고, 영상을 만들려면 ffmpeg도 필요합니다. 그다음 이렇게 부탁하면 됩니다.

> 창턱에서 잠든 점토 고양이, 유리창으로 비가 흐르는 6초 루프.

[테스트 실행](evals/README.md)에서 장면 하나에 에이전트가 3분에서 21분쯤 걸렸습니다. 실패한 실행도 포함해 전부 공개돼 있습니다.

## 스크린샷

배포된 한국어판([sigco3111.github.io/claymation](https://sigco3111.github.io/claymation/))에서 PC 화면으로 직접 캡처했습니다.

| | |
| --- | --- |
| <img src="docs/shots/home.png" width="640" alt="한국어 랜딩: 무엇이든 그려 보세요. 점토가 되어 살아납니다."><br>**랜딩 · 그리기 앱** — 그린 것이 점토 생물이 되고, 연못·언덕·글자·종이 위에서 필름이 됩니다. | <img src="docs/shots/showcase.png" width="640" alt="필름 페이지: 문장 하나에서 나온 작품들"><br>**필름 페이지** — 문장 하나로 나온 작품과 손으로 다듬은 작품, 각 작품의 원문 프롬프트. |
| <img src="docs/shots/playground.png" width="640" alt="플레이그라운드: 코드를 고치면 점토 장면이 다시 빚어집니다"><br>**플레이그라운드** — 장면 코드를 고치면 오른쪽 미리보기가 다시 빚습니다. | <img src="docs/shots/pad-hop.png" width="640" alt="패드 홉: 점토 개구리 게임"><br>**패드 홉** — 수련잎을 디디며 연못을 건너는 미니 게임. |

## 함께 들어 있는 장면 네 편

| | |
| --- | --- |
| <img src="gallery/breakfast.webp" width="420" alt="점토 아침상: 토스트 위 달걀 프라이, 딸기, 김이 오르는 머그, 잼과 데이지"><br>*"A clay breakfast on a wooden table: fried egg on toast, strawberries, a mug of coffee with steam, jam and daisies."* | <img src="gallery/balloon-hill.webp" width="420" alt="작은 집이 있는 떠 있는 섬 옆의 빨강·크림색 열기구"><br>*"A hot-air balloon bobbing beside a little floating clay island with a cottage and a tree, birds and clouds drifting by. Loops."* |
| <img src="gallery/pad-hop.webp" width="420" alt="떠다니는 수련잎을 건너는 점토 개구리"><br>[직접 해 보기](https://sigco3111.github.io/claymation/games/pad-hop/): *"A frog crosses an endless pond by hopping onto drifting lily pads."* | <img src="gallery/clay-letters.webp" width="420" alt="HELLO 점토 글자가 차례로 폴짝이고 옆에서 점토 하트가 뜁니다"><br>*"Rolled clay letters spelling HELLO hop one after another on a craft table, then the clay heart cut from a sheet beside them beats twice. Loops."* |

네 편 모두 여러 라운드에 걸쳐 손으로 다듬었습니다. [필름 페이지](https://sigco3111.github.io/claymation/showcase/)에는 문장 하나에서 나온 작품도 걸려 있고, 각 작품에 걸린 시간이 적혀 있습니다.

## 에이전트 없이 쓰기

[플레이그라운드](https://sigco3111.github.io/claymation/playground/)에서 장면을 고치거나, npm에서 킷을 설치해 쓸 수 있습니다.

```bash
npm install claymation three@0.162.0
```

<img src="gallery/bunny.webp" align="right" width="300" alt="빨간 코를 가진 분홍 점토 토끼가 제자리에서 폴짝입니다">

```js
// bunny.js
export const meta = { seconds: 2, light: 'studio', set: { backdrop: 0xf3c871 }, lens: { vignette: 0, blur: 0 } };

export function build({ kit, scene, camera, aspect }) {
  const { sd, op, piece, eye } = kit;
  kit.frame(camera, aspect, { target: [0, 0.82, 0], dir: [0.12, 0.3, 1], width: 2.3, height: 2.3 });

  // kit.sd에 기본 도형이, kit.op에 도형을 합치는 연산이 있습니다. piece는 도형 하나와 그 도형이 들어가는 상자(두 모서리), 색입니다.
  const ear = (side) => sd.capsule([side * 0.15, 0.75, 0], [side * 0.22, 1.22, 0], 0.1, 0.075);
  const body = op.blend(0.08, sd.ellipsoid(0, 0.42, 0, 0.42, 0.42, 0.36), ear(-1), ear(1));
  const bunny = piece(body, [-0.6, -0.1, -0.5, 0.6, 1.4, 0.5], 0xf58aa5, { material: { hand: 1 } });
  scene.add(bunny);

  for (const side of [-1, 1]) {
    const e = eye(0.09); e.position.set(side * 0.13, 0.54, 0.33); e.rotation.x = -0.3; bunny.add(e);
  }
  const nose = piece(sd.sphere(0, 0, 0, 0.05), [-0.1, -0.1, -0.1, 0.1, 0.1, 0.1], 0xd8435f);
  nose.position.set(0, 0.42, 0.37); bunny.add(nose);

  // 1초에 열두 번, 초 단위 시간과 함께 호출됩니다.
  return {
    update(t) {
      const h = kit.hop(t, 1, 0.35);          // 1초에 한 번, 0.35 높이로 폴짝
      bunny.position.y = h.y; kit.squash(bunny, h.s);
      bunny.rotation.z = 0.08 * Math.sin(Math.PI * t);
    },
  };
}
```

```bash
npx claymation bunny.js --mp4      # 또는 --webp, --gif, --still 0.5 --size 4k, 블렌더용 --glb
```

명령줄 렌더는 three.js 0.162가 필요합니다. 내 페이지에서 쓸 때는 더 새로운 버전도 됩니다.

npm 12는 아직 승인하지 않은 패키지의 설치 스크립트를 건너뛰기 때문에 `gl`이 빌드되지 않고 "Could not locate the bindings file"로 렌더가 멈출 수 있습니다. 한 번 승인하고 빌드하세요.

```bash
npm install-scripts approve gl
npm rebuild gl
```

### 웹 페이지에 넣기

같은 파일이 웹 페이지에서 실시간으로 돕니다. 아래 코드는 열기구 섬을 페이지에 넣습니다([예제 페이지](https://sigco3111.github.io/claymation/pages/landing/)).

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

three.js를 포함해 210KB쯤 내려받고 브라우저에서 섬을 빚습니다. `clear`를 주면 종이 배경을 빼서 섬이 페이지의 어떤 색 위에도 뜹니다. 캔버스는 크기를 지키고, 화면에 보이는 동안만 재생하고, 움직임을 줄이도록 설정한 사람에게는 멈춰 있습니다.

번들러를 쓴다면 `npm install claymation three` 후 import하면 됩니다. React에서는 이렇게 씁니다.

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

내 코드에서 킷 쓰기(Vue, 점토 글자와 로고, 직접 그린 그림, 내보내기)는 [docs/library.md](docs/library.md)에 정리돼 있습니다.

## 점토처럼 보이는 이유

<p align="center"><img src="gallery/breakdown.jpg" width="960" alt="같은 개구리를 세 번: 매끈한 도형, 울퉁불퉁한 표면, 점토 질감과 조명과 렌즈를 넣은 모습"></p>

먼저 매끈한 도형을 만듭니다. 그다음 눌러 줍니다. 덩어리와 손자국, 서로 녹아 붙은 이음매가 생깁니다. 그 위에 손자국이 남은 왁스 같은 표면, 종이 배경 위의 따뜻한 조명, 한 뼘 크기처럼 보이게 하는 매크로 렌즈가 얹힙니다. 포즈는 1초에 열두 번 바뀌고, 그때마다 표면이 조금씩 달라져 누군가 손으로 만진 것처럼 보입니다.

## 영상 AI 대신 이걸 쓰는 이유

| | claymation | AI 영상 |
| --- | --- | --- |
| 한 군데 고치기 | 코드 한 줄을 고치면 나머지는 그대로입니다. | 다시 프롬프트를 씁니다. |
| 루프 | 첫 포즈와 마지막 포즈가 같습니다. | 자주 튑니다. |
| 웹 페이지 | 실시간으로 돌고 반응합니다. | 동영상 파일입니다. |

군중이나 실제 사람 얼굴, 도시를 가로지르는 카메라에는 영상 AI가 여전히 낫습니다. claymation은 작은 세트와 몇 캐릭터를 가까이서 보는 쪽에 맞습니다.

## 한계

에이전트는 브라우저도 화면도 없이 필름을 만듭니다. 그게 가능한 three.js의 마지막 버전이 0.162입니다. 내 페이지에서는 더 새로운 버전도 되고, 마지막으로 확인했을 때 0.188까지 동작했습니다. 장면이 복잡하면 첫 프레임 전에 빚는 데 몇 초가 걸립니다. 손과 사람 얼굴은 잘 만들기 어렵습니다.

## 이 한국어판에서 바꾼 것

원본 코드는 그대로 두고 화면에 보이는 층만 한국어로 옮겼습니다.

- **랜딩과 그리기 앱** — 제목·안내문·힌트, 점토 색 이름, 스티커 18종의 이름, 필름 저장 다이얼로그, 오류 문구까지 번역했습니다.
- **필름 페이지** — `site/showcase/build.mjs`와 `site/showcase/scenes.mjs`를 번역해 13편의 작품 페이지를 다시 생성했습니다. 카드 제목은 한국어이고, 작품을 만든 **원문 프롬프트 문장은 그대로 인용**으로 남겼습니다(복사 버튼도 원문을 복사합니다). 테스트가 원문 문장과 장면 파일의 첫 줄이 같은지 확인하기 때문입니다.
- **플레이그라운드** — 에디터 UI, 조명 이름, 콘솔과 토스트 메시지, GLB 내보내기 안내.
- **패드 홉** — 줄/최고 기록, 도움말, 결과 문구("첨벙!", "갈대밭으로!"), 소리 버튼.
- **폰트** — 원본의 Archivo는 라틴 문자만 담고 있어서, 한글용으로 Noto Sans KR(가변, OFL)을 `site/draw/fonts/noto/`에 서브셋 124개로 넣고 모든 페이지의 폰트 스택에 추가했습니다. 외부 폰트 CDN을 쓰지 않습니다.
- **공유 링크 인사말** — 원본에 7개 언어로 있던 인사말 사전에 한국어를 넣고 기본값도 한국어로 바꿨습니다.
- **바꾸지 않은 것** — 코드 식별자, 저장 키, 씬 ID, 스킬 파일(`skills/claymation/SKILL.md`)은 코딩 에이전트가 읽는 프롬프트라 영문 그대로입니다.

## 기술 상세

- **형태** — 점토는 메시를 조각해서가 아니라 SDF(부호 있는 거리 함수)로 만듭니다. `kit.sd`의 기본 도형(구, 캡슐, 상자 등)을 `kit.op`의 합치기·깎기·블렌드로 조합하고, `piece()`가 그 결과를 화면에 놓습니다. 폴리곤을 직접 다루지 않으므로 이음매가 자연스럽게 녹습니다.
- **질감** — `claypost.js`가 가장자리를 다듬고(FXAA 축약 구현), 표면에는 덩어리·홈·지문이 절차적으로 들어갑니다. 장면마다 종이 배경과 조명 리그를 함께 정의합니다.
- **애니메이션** — 장면은 `update(t)`를 돌려주고, 스테이지가 1초에 열두 번 호출합니다. 12fps 스톱모션 느낌을 그대로 살리려는 값입니다.
- **렌더** — 브라우저 밖에서는 `gl`(헤드리스 WebGL)로 프레임을 그리고 ffmpeg로 MP4를 만듭니다. 브라우저 안에서는 `mp4-muxer`(MIT)로 녹화합니다.
- **사이트** — 프레임워크 없는 정적 사이트입니다. `node site/build.mjs _site`가 스킬의 에셋, 갤러리, `site/`의 페이지를 한 폴더로 모으고, `site/share.mjs`가 링크 미리보기 태그와 배지를 붙입니다. three.js는 저장소가 직접 서빙합니다(`site/three.mjs`). GitHub Pages는 `.github/workflows/pages.yml`이 배포합니다.
- **플레이그라운드** — CodeMirror 6 에디터에서 장면 코드를 고치면 iframe 미리보기가 다시 빚습니다. 링크 공유는 장면 코드를 deflate-raw로 압축해 URL에 담습니다.
- **그리기 앱** — 캔버스에 그린 선을 단순화해 생물의 몸으로 만들고, 무거운 빚기 작업은 Web Worker에서 돌립니다(`site/draw/sculptor.js`). 결과는 링크 해시에 인코딩되어 공유됩니다.
- **테스트** — `npm test`(node:test)로 장면·스테이지·내보내기·플레이그라운드·쇼케이스 생성 결과를 검사합니다. 일부는 실제 Chrome에서 돌아갑니다.

## 함께 만들기

| | | |
| :---: | :---: | :---: |
| <img src="gallery/people/fournarin.webp" width="200" alt="고양이 귀가 달린 빨간 점토 생물이 손을 흔듭니다"><br><a href="https://github.com/fournarin"><img src="gallery/people/fournarin.png" width="36" align="absmiddle" alt=""></a> [fournarin](https://github.com/fournarin)<br>시작한 사람 | <img src="gallery/people/flaviomartil.webp" width="200" alt="비 오는 날 줄무늬 우산 아래의 초록 점토 개구리"><br><a href="https://github.com/flaviomartil"><img src="gallery/people/flaviomartil.png" width="36" align="absmiddle" alt=""></a> [flaviomartil](https://github.com/flaviomartil)<br>패드 홉의 소리, 비 오는 조명 | <img src="gallery/people/Song-d-s.webp" width="200" alt="머리 위로 금색 트로피를 든 파란 점토 생물"><br><a href="https://github.com/Song-d-s"><img src="gallery/people/Song-d-s.png" width="36" align="absmiddle" alt=""></a> [Song-d-s](https://github.com/Song-d-s)<br>패드 홉의 최고 기록 |
| <img src="gallery/people/MalcolmChen97.webp" width="200" alt="켜지는 전구를 든 보라색 점토 생물"><br><a href="https://github.com/MalcolmChen97"><img src="gallery/people/MalcolmChen97.png" width="36" align="absmiddle" alt=""></a> [MalcolmChen97](https://github.com/MalcolmChen97)<br>검은 화면 문제 해결 | <img src="gallery/people/yuvvalhushcoder.webp" width="200" alt="긴 귀를 가진 주황 점토 생물이 납작한 점토 위에 앉아 있고, 그 점토가 올려다봅니다"><br><a href="https://github.com/yuvvalhushcoder"><img src="gallery/people/yuvvalhushcoder.png" width="36" align="absmiddle" alt=""></a> [yuvvalhushcoder](https://github.com/yuvvalhushcoder)<br>잘못된 링크 페이지 | <img src="gallery/people/humoge7502.webp" width="200" alt="돋보기로 주위를 보는 청록색 점토 생물"><br><a href="https://github.com/humoge7502"><img src="gallery/people/humoge7502.png" width="36" align="absmiddle" alt=""></a> [humoge7502](https://github.com/humoge7502)<br>없는 장면 처리 |
| <img src="gallery/people/jay23606.webp" width="200" alt="좌우 화살표가 그려진 두 개의 큰 키를 번갈아 누르는 노란 점토 생물"><br><a href="https://github.com/jay23606"><img src="gallery/people/jay23606.png" width="36" align="absmiddle" alt=""></a> [jay23606](https://github.com/jay23606)<br>플레이그라운드의 Home·End | <img src="gallery/people/devkappiushon.webp" width="200" alt="목록을 들고 세 줄을 지우는 분홍 점토 생물"><br><a href="https://github.com/devkappiushon"><img src="gallery/people/devkappiushon.png" width="36" align="absmiddle" alt=""></a> [devkappiushon](https://github.com/devkappiushon)<br>생물이 할 수 있는 모든 동작 | <img src="gallery/people/AbdulJAbbarMahar.webp" width="200" alt="작은 섬이 떠 있는 웹 페이지를 들어 보이는 라임색 점토 생물"><br><a href="https://github.com/AbdulJAbbarMahar"><img src="gallery/people/AbdulJAbbarMahar.png" width="36" align="absmiddle" alt=""></a> [AbdulJAbbarMahar](https://github.com/AbdulJAbbarMahar)<br>Vue 페이지 위의 섬 |
| <img src="gallery/people/VSK-18.webp" width="200" alt="분홍 귀마개를 한 갈색 점토 생물 주위로 음표가 튑니다"><br><a href="https://github.com/VSK-18"><img src="gallery/people/VSK-18.png" width="36" align="absmiddle" alt=""></a> [VSK-18](https://github.com/VSK-18)<br>꺼진 채로 유지되는 음소거 | <img src="gallery/people/hansliu-dev.webp" width="200" alt="필름 조각을 들고 한 칸 앞뒤로 움직이는 하늘색 점토 생물"><br><a href="https://github.com/hansliu-dev"><img src="gallery/people/hansliu-dev.png" width="36" align="absmiddle" alt=""></a> [hansliu-dev](https://github.com/hansliu-dev)<br>한 프레임씩 이동 | <img src="gallery/people/you.webp" width="200" alt="눈을 뜨고 주위를 둘러보며 기대에 차 폴짝이는 점토 덩어리"><br>당신?<br>[작은 것부터 골라 보세요](https://github.com/fournarin/claymation/labels/good%20first%20issue) |

풀 리퀘스트가 병합되면 여기에 점토 생물이 하나 생깁니다. 무엇을 했는지도 함께 적힙니다. 번역처럼 준비가 필요 없는 일도 있고([CONTRIBUTING.md](CONTRIBUTING.md#something-small)), 나머지는 [CONTRIBUTING.md](CONTRIBUTING.md)에 있습니다. 궁금한 점이나 아이디어는 [여기서 물어보세요](https://github.com/fournarin/claymation/discussions).

## 라이선스

MIT 라이선스입니다(원저작자 Narinthon Yangngam, 2026). 전문은 [LICENSE](LICENSE)에 있습니다. 폰트(Archivo, Noto Sans KR)는 SIL Open Font License 1.1, `mp4-muxer`와 CodeMirror는 MIT이며 자세한 목록은 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)에 있습니다.

이 저장소는 원본을 포크해 한국어로 옮긴 비공식 판입니다. 원본: [fournarin/claymation](https://github.com/fournarin/claymation) · 원본 사이트: [fournarin.github.io/claymation](https://fournarin.github.io/claymation/)
