// Builds the showcase: one page with every clip and the sentence behind it, and one page per scene that can be
// shared on its own (with its poster as the link preview). The pages are written next to this file and committed,
// so a branch can be looked at before it is merged; tests/showcase.test.mjs fails when they are out of date.
// After changing scenes.mjs or this file:  npm run showcase
import fs from 'node:fs';
import path from 'node:path';
import { SCENES, INSTALL } from './scenes.mjs';

const here = import.meta.dirname;
const out = path.resolve(process.argv[2] || here);
const [owner, name] = (process.env.GITHUB_REPOSITORY || 'sigco3111/claymation').split('/');
const site = `https://${owner.toLowerCase()}.github.io/${name}/`;
const repo = `https://github.com/${owner}/${name}`;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function card(s, up) {
  const m = `${up}media/${s.media}`;
  const media = s.still
    ? `<img src="${m}.jpg" alt="${esc(s.title)}: 아래 문장으로 만든 스틸 이미지" loading="lazy">`
    : `<video muted loop playsinline preload="none" poster="${m}.jpg" data-src="${m}.mp4" aria-label="${esc(s.title)} 반복 재생 클립"></video>`;
  const how = s.from === 'example'
    ? esc(s.note || '여러 라운드에 걸쳐 손으로 다듬었습니다. 스킬에 함께 들어 있습니다.')
    : esc(s.how);
  // The still stands in while the browser sculpts the scene, and the playground opens the same file to change.
  const stage = s.live?.startsWith('stage/'), scene = stage && path.basename(s.live, '.js');
  const live = s.live ? `<a href="${up}../${s.live}${stage ? `&amp;poster=../showcase/media/${s.media}.jpg` : ''}">${esc(s.liveLabel || '라이브로 열기')}</a>${stage ? `<a href="${up}../playground/#example=${scene}">고쳐 보기</a>` : ''}` : '';
  return `
  <article class="card" id="${s.id}" data-from="${s.from}">
    <a class="media${s.still ? ' still' : ''}" href="${up}${s.id}/" style="aspect-ratio: ${s.aspect}" aria-label="${esc(s.title)} 자체 페이지">${media}</a>
    <div class="body">
      <h2><a href="${up}${s.id}/">${esc(s.title)}</a></h2>
      <p class="says">“${esc(s.prompt)}”</p>
      <p class="how">${how}</p>
      ${s.off ? `<p class="off">아직 아쉬운 점: ${esc(s.off[0].toLowerCase() + s.off.slice(1))}</p>` : ''}
      <div class="actions">
        <button type="button" data-copy="${esc(s.prompt)}">원문 문장 복사</button>
        <a href="${m}.${s.still ? 'jpg' : 'mp4'}" download="claymation-${s.id}.${s.still ? 'jpg' : 'mp4'}">${s.still ? 'JPG' : 'MP4'} 내려받기${s.small ? ' (640 px)' : ''}</a>
        ${live}<a href="${repo}/blob/main/${s.file}">코드</a>${s.eval ? `<a href="${repo}/blob/main/${s.eval}">테스트 방법</a>` : ''}
      </div>
    </div>
  </article>`;
}

const CSS = `
@import url(NOTO);
@font-face { font-family: Archivo; src: url(FONT) format('woff2'); font-weight: 100 900; font-stretch: 62% 125%; font-display: swap; }
:root { --paper: #f3e7d3; --edge: #e6d7be; --ink: #2b2422; --soft: #6d5f57; --side: 24px; }
* { box-sizing: border-box; }
body { margin: 0; background: var(--paper); color: var(--ink); font: 500 17px/1.5 Archivo, 'Noto Sans KR', system-ui, sans-serif; -webkit-font-smoothing: antialiased; }
a, button { color: inherit; font: inherit; } button { background: none; border: 0; padding: 0; cursor: pointer; } a { text-underline-offset: .2em; }
:focus-visible { outline: 3px solid var(--ink); outline-offset: 3px; border-radius: 4px; }
.bar { display: flex; align-items: center; gap: 4px 28px; flex-wrap: wrap; padding: 18px var(--side); font-weight: 700; }
.bar a { min-height: 44px; display: inline-flex; align-items: center; text-decoration: none; } .bar a:hover, .bar [aria-current] { text-decoration: underline; text-decoration-thickness: 2px; }
.bar .home { font-weight: 900; font-stretch: 75%; font-size: 25px; margin-right: auto; }
main { max-width: 1360px; margin: 0 auto; padding: 0 var(--side) 64px; }
h1, .part { font-stretch: 62.5%; font-weight: 900; line-height: .92; letter-spacing: -.01em; text-wrap: balance; margin: 0; }
h1 { font-size: clamp(56px, 9vw, 132px); padding: 40px 0 20px; } .part { font-size: clamp(38px, 5vw, 68px); padding-top: 72px; }
.lead, .legend { max-width: 58ch; color: var(--soft); margin: 0 0 24px; } .lead { font-size: 19px; } .legend { margin: 12px 0 32px; }
.install { display: flex; background: #fffaf0; border-radius: 10px; overflow: hidden; max-width: 560px; }
.install code { flex: 1; min-width: 0; padding: 14px 16px; font: 600 15px/1.5 ui-monospace, "SF Mono", Menlo, monospace; overflow-wrap: anywhere; }
.install button { flex: none; min-width: 84px; font-weight: 800; background: var(--ink); color: #fbf5ea; }
.grid { columns: 3 330px; column-gap: 24px; }
.card { break-inside: avoid; margin: 0 0 44px; scroll-margin-top: 20px; }
.media { display: block; background: var(--edge); border-radius: 6px; overflow: hidden; }
.media video, .media img { display: block; width: 100%; height: 100%; object-fit: cover; }
.card h2 { margin: 14px 0 0; font-size: 19px; font-weight: 700; line-height: 1.38; text-wrap: pretty; } .card h2 a { text-decoration: none; } .card h2 a:hover { text-decoration: underline; text-decoration-thickness: 2px; }
.says { margin: 6px 0 0; font-size: 15px; line-height: 1.45; color: var(--ink); } .how, .off { margin: 6px 0 0; font-size: 15px; line-height: 1.45; color: var(--soft); }
.actions { display: flex; flex-wrap: wrap; gap: 0 20px; margin: 4px 0 0; font-size: 15px; font-weight: 700; } .actions a, .actions button { min-height: 44px; display: inline-flex; align-items: center; text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: .25em; text-decoration-color: #2b242244; } .actions :hover { text-decoration-color: currentColor; }
.single { max-width: 860px; } .single .card { margin: 0; } .single .card h2 { font-size: 26px; } .single .says { font-size: 18px; } .single .media.tall { max-width: 440px; }
footer { margin-top: 64px; padding-top: 24px; border-top: 2px solid var(--edge); color: var(--soft); max-width: none; }
@media (max-width: 520px) { .bar { gap: 0 18px; } .bar .home { font-size: 23px; } }
`;

const JS = `
const copy = async (text) => {
  try { await navigator.clipboard.writeText(text); return true; }
  catch { const t = document.createElement('textarea'); t.value = text; document.body.append(t); t.select();
          const ok = document.execCommand('copy'); t.remove(); return ok; }
};
document.addEventListener('click', async (e) => {
  const b = e.target.closest('[data-copy]'); if (!b) return;
  if (!await copy(b.dataset.copy)) return;
  const was = b.dataset.label || (b.dataset.label = b.textContent);
  b.textContent = b.dataset.done || '복사됨';
  clearTimeout(b._t); b._t = setTimeout(() => { b.textContent = was; }, 1600);
});
// Clips load and play only while on screen, and not at all for people who ask for less motion (they can tap to play).
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const seen = new IntersectionObserver((rows) => rows.forEach(({ target: v, isIntersecting }) => {
  if (isIntersecting) { if (!v.src) v.src = v.dataset.src; if (!still) v.play().catch(() => {}); } else v.pause();
}), { rootMargin: '200px' });
document.querySelectorAll('video[data-src]').forEach((v) => {
  if (still) { v.controls = true; v.preload = 'none'; v.src = v.dataset.src; } else seen.observe(v);
});
`;

const page = ({ title, desc, image, video, url, body, up }) => `<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}">
  <link rel="canonical" href="${url}">
  <meta property="og:type" content="${video ? 'video.other' : 'website'}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(desc)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${image}">
  ${video ? `<meta property="og:video" content="${video}">\n  <meta property="og:video:type" content="video/mp4">` : ''}
  <meta name="twitter:card" content="summary_large_image">
  <style>${CSS.replace('FONT', `${up}../draw/fonts/archivo.woff2`).replace('NOTO', `${up}../draw/fonts/noto.css`)}</style>
</head>
<body>
<nav class="bar" aria-label="사이트"><a class="home" href="${up}../">claymation</a><a href="${up || './'}"${up ? '' : ' aria-current="page"'}>필름</a><a href="${up}../playground/">플레이그라운드</a><a href="${repo}">GitHub</a></nav>
<main${up ? ' class="single"' : ''}>
${body}
  <footer>클립과 코드는 MIT 라이선스라 어디에 올려도 됩니다. 올릴 때 <a href="${repo}">저장소</a> 링크를 함께 두면 사람들이 찾기 쉽습니다.
    모든 형체는 코드로 만들어지고, 내려받은 모델도 영상 AI도 쓰지 않습니다.</footer>
</main>
<script>${JS}</script>
</body>
</html>
`;

const installBox = `<div class="install"><code>${INSTALL}</code><button type="button" data-copy="${INSTALL}">복사</button></div>`;

fs.mkdirSync(out, { recursive: true });
if (out !== here) fs.cpSync(path.join(here, 'media'), path.join(out, 'media'), { recursive: true });

const made = (from) => SCENES.filter((s) => s.from === from);
const words = ['none', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'], count = (n) => words[n] ?? n, Count = (n) => String(count(n)).replace(/^./, (c) => c.toUpperCase());
fs.writeFileSync(path.join(out, 'index.html'), page({
  title: 'claymation 필름: 점토 클립과 그 뒤에 있던 문장',
  desc: '코딩 에이전트가 three.js로 만든 스톱모션 점토 클립. 하나하나에 원문 문장과 내려받을 MP4가 함께 있습니다.',
  image: `${site}gallery/social-preview.jpg`, url: `${site}showcase/`, up: '',
  body: `
  <header>
    <h1>필름</h1>
    <p class="lead">${made('eval').length}편은 문장 하나에서 나왔고, 아쉬운 점도 그대로 적었습니다. ${made('example').length}편은 손으로 다듬었고 그렇게 표시했습니다. 문장을 복사해 자기 에이전트에서 해 보세요.</p>
    ${installBox}
  </header>
  <h2 class="part">문장 하나에서</h2>
  <p class="legend">코딩 에이전트가 스킬을 따라 이 문장만으로 하나씩 만들었습니다. 나온 그대로 두었습니다.</p>
  <div class="grid">${made('eval').map((s) => card(s, '')).join('')}
  </div>
  <h2 class="part">손으로 다듬은 작품</h2>
  <p class="legend">스킬에 함께 들어 있는 작품이고 여러 라운드에 걸쳐 다듬었습니다. 같은 문장으로 새로 만들면 결과는 달라집니다.</p>
  <div class="grid">${made('example').map((s) => card(s, '')).join('')}
  </div>`,
}));

for (const s of SCENES) {
  const dir = path.join(out, s.id);
  fs.mkdirSync(dir, { recursive: true });
  const html = card(s, '../').replace('class="media', `class="media${s.aspect === '9 / 16' ? ' tall' : ''}`);
  fs.writeFileSync(path.join(dir, 'index.html'), page({
    title: `${s.title} — 점토로: “${s.prompt}”`,
    desc: s.from === 'eval'
      ? '코딩 에이전트가 이 문장 하나로 만들었습니다. three.js 스톱모션 점토 오픈소스 스킬 claymation 사용.'
      : 'claymation의 예제 작품입니다. three.js 스톱모션 점토 오픈소스 스킬.',
    image: `${site}showcase/media/${s.media}.jpg`, video: s.still ? null : `${site}showcase/media/${s.media}.mp4`,
    url: `${site}showcase/${s.id}/`, up: '../',
    body: `
${html}
  <p class="legend">코딩 에이전트로 직접 만들어 보세요:</p>
  ${installBox}`,
  }));
}
console.log(`showcase: ${SCENES.length} scenes in ${path.relative(process.cwd(), out) || out}`);
