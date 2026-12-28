// Run by the Pages workflow on the built _site folder, never on the skill itself:
// gives the demo pages link-preview tags and a small "made with claymation" link back to the repo,
// so someone who lands on the game from a shared link can find where it came from.
//   GITHUB_REPOSITORY=owner/name node site/share.mjs _site
import fs from 'node:fs';
import path from 'node:path';

const dir = process.argv[2] || '_site';
const [owner, name] = (process.env.GITHUB_REPOSITORY || 'sigco3111/claymation').split('/');
const site = `https://${owner.toLowerCase()}.github.io/${name}/`;
const repo = `https://github.com/${owner}/${name}`;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const PAGES = [
  { file: 'index.html', url: '', image: 'gallery/social-preview.jpg', badge: false,
    title: 'claymation: 그린 것이 점토가 되어 살아납니다',
    desc: '페이지에 그리면 그림이 점토가 되어 일어납니다. 코딩 에이전트가 필름으로 만들 수 있는 three.js용 무료 클레이 킷, claymation.' },
  { file: 'games/pad-hop/index.html', url: 'games/pad-hop/', image: 'gallery/pad-hop-card.jpg', badge: true,
    title: '패드 홉: 브라우저에서 바로 하는 점토 게임',
    desc: '점토 개구리가 떠다니는 수련잎을 디디며 연못을 건넙니다. 코딩 에이전트용 three.js 오픈소스 스킬 claymation으로 만들었습니다.' },
  { file: 'stage/index.html', url: 'stage/', image: 'gallery/social-preview.jpg', badge: true,
    title: 'three.js에서 실시간으로 도는 스톱모션 점토 장면',
    desc: 'three.js로 스톱모션 점토 장면과 웹 페이지, 게임을 만드는 오픈소스 에이전트 스킬 claymation으로 만들었습니다.' },
  { file: 'playground/index.html', url: 'playground/', image: 'gallery/social-preview.jpg', badge: false,
    title: 'claymation 플레이그라운드: 점토 장면을 실시간으로 고치기',
    desc: '스톱모션 점토 장면의 코드를 고치면 브라우저에서 다시 빚어 보여줍니다. 링크로 공유할 수도 있습니다.' },
  { file: 'pages/landing/index.html', url: 'pages/landing/', image: 'gallery/social-preview.jpg', bar: true },
];

const BADGE = `
  <a class="cm-made" href="${repo}" target="_blank" rel="noopener"><b>claymation</b>으로 만듦</a>
  <style>
    .cm-made { position: fixed; left: max(12px, env(safe-area-inset-left)); bottom: max(12px, env(safe-area-inset-bottom)); z-index: 50;
               font: 600 13px/1 ui-rounded, "SF Pro Rounded", system-ui, sans-serif; color: #4a3426; text-decoration: none;
               background: #fff6eaeb; padding: 8px 13px; border-radius: 999px; box-shadow: 0 2px 0 #0002; opacity: .8; transition: opacity .2s; }
    .cm-made:hover, .cm-made:focus-visible { opacity: 1; }
    .cm-made b { color: #c2703d; font-weight: 800; }
  </style>
`;

// Over the hero example: what it is, and the few lines that put the same island into a page of yours.
// The README's own snippet, so that there is one of it.
const hero = fs.readFileSync(new URL('../README.md', import.meta.url), 'utf8').match(/```html\n([\s\S]*?)```/)[1];
const BAR = `
  <div class="cm-bar"><span><a href="${site}">claymation</a>으로 만든 예제 페이지입니다.</span> <button type="button">섬 코드 복사</button> <a href="${repo}/blob/main/skills/claymation/assets/pages/landing/index.html">페이지 전체 코드 보기</a></div>
  <template id="cm-hero">${hero.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</template>
  <style>
    .cm-bar { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 4px 22px; padding: 8px 16px; background: #2b2422; color: #fbf5ea; font: 600 15px/1.4 system-ui, sans-serif; }
    .cm-bar a { color: inherit; } .cm-bar button { min-height: 40px; padding: 0 16px; border: 0; border-radius: 8px; background: #fbf5ea; color: #2b2422; font: inherit; font-weight: 800; cursor: pointer; }
  </style>
  <script>
    document.querySelector('.cm-bar button').onclick = async (e) => {
      const b = e.target, code = document.getElementById('cm-hero').content.textContent;
      try { await navigator.clipboard.writeText(code); b.textContent = '복사했어요. 페이지에 붙여 넣으세요'; } catch { prompt('코드', code); }
      setTimeout(() => { b.textContent = '섬 코드 복사'; }, 2600);
    };
  </script>
`;

for (const p of PAGES) {
  const file = path.join(dir, p.file);
  let html = fs.readFileSync(file, 'utf8');
  const title = p.title || (html.match(/<title>([^<]*)<\/title>/) || [])[1] || name;
  const desc = p.desc || (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '';
  html = html.replace(/\s*<meta (property|name)="(og|twitter):[^>]*>/g, '');
  const tags = [
    ['property', 'og:type', 'website'], ['property', 'og:url', site + p.url], ['property', 'og:title', title],
    ['property', 'og:description', desc], ['property', 'og:image', site + p.image],
    ['name', 'twitter:card', 'summary_large_image'], ['name', 'twitter:title', title],
    ['name', 'twitter:description', desc], ['name', 'twitter:image', site + p.image],
  ].map(([k, n, v]) => `  <meta ${k}="${n}" content="${esc(v)}">`).join('\n');
  if (!/<\/title>/.test(html)) throw new Error(`${p.file}: no <title>`);
  html = html.replace(/<\/title>/, `</title>\n${tags}`);
  if (p.bar) html = html.replace(/<body>/, `<body>${BAR}`);
  if (p.badge) {
    if (!/<\/body>/.test(html)) throw new Error(`${p.file}: no </body>`);
    html = html.replace(/<\/body>/, `${BADGE}</body>`);
  }
  fs.writeFileSync(file, html);
  console.log(`${p.file}: share tags${p.badge ? ' and badge' : ''}`);
}
