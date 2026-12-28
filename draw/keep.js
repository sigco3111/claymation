// Taking it home: a film, a picture, a link or the code. The file arrives after the page can be drawn on.
import { pageCode } from './recipe.js';
import { GIFT } from './gift.js';
import { PLACES, SHAPE, posed, sceneOf } from './places.js';

const $ = (s) => document.querySelector(s);
const SETS = { pond: 'lily-pond', hill: 'balloon-hill', hello: 'clay-letters' };
const THREAD = 'https://github.com/fournarin/claymation/discussions/32';      // where people post what they drew
const SCENES = { pond: '비 내리는 수련잎 위에', hill: '작은 집과 열기구가 있는 떠 있는 섬에', hello: '커다란 점토 글자 앞 공작대 위에', paper: '책상 위 종이 한 장, 크레용 옆에' };

export function keep({ finish, recipe, encode, sceneCode, kit, given, still, focus, setOpen }) {
  const shelf = $('#shelf'), note = $('#note'), screen = $('#screen'), filmButton = $('#saveFilm'), pictureButton = $('#savePicture'), calm = matchMedia('(prefers-reduced-motion: reduce)');
  const heading = $('#shelfName'), READY = heading.textContent, making = $('#making'), makingSay = $('#makingSay'), makingCount = $('#makingCount'), makingSlow = $('#makingSlow'), retry = $('#retry'), filmState = $('#filmState');
  const save = (blob, file) => { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = file; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 30000); };
  const sharable = (blob, file) => { const f = new File([blob], file, { type: blob.type }); return matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [f] }) ? f : null; };
  const handOver = async (blob, file) => {
    const f = sharable(blob, file);
    if (f) { try { await navigator.share({ files: [f] }); return tr('sent', '보냈어요.'); } catch (e) { if (e.name === 'AbortError') return '보내지 않았어요. 원하면 여기 그대로 있어요.'; } }
    save(blob, file); return tr('saved', `${file}(으)로 저장했어요.`);
  };
  const isGift = () => document.documentElement.classList.contains('gift'), tr = (key, english) => (isGift() && GIFT[navigator.language.slice(0, 2)]?.[key]) || english;
  const say = (t, before, after) => { note.textContent = t; if (before && !isGift()) { const a = document.createElement('a'); a.href = THREAD; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'GitHub 그림 게시판'; note.append(before, a, after); } };
  const linkTo = () => `${location.href.split('#')[0]}#${encode([...who].reverse())}.${place}${place === 'hello' ? '.' + encodeURIComponent($('#word').value.trim()).replace(/\./g, '%2E') : ''}`;
  const copy = async (text, done) => { try { await navigator.clipboard.writeText(text); return done; } catch { return `복사하지 못했어요. 여기 있습니다: ${text}`; } };
  // A fault in the code is no message for the person who drew: most likely a file did not arrive.
  const sorry = (e) => { if (!/^(Type|Syntax|Reference)Error$/.test(e.name)) return e.message; console.error(e); return tr('again', '잘 되지 않았어요. 페이지를 새로 고치세요. 그림은 그대로 남아 있습니다.'); };
  const films = {};                                                         // the films shot of this drawing, by place
  let who = [], place = 'pond', asked = false, set = null, turn = 0, busy = false, lost = 0, building = false, pending = null, slow = 0;
  const word = () => {
    const f = films[place], later = tr('later', '준비되면 저장합니다');
    filmButton.textContent = pending === 'film' ? later : f && sharable(f.blob, `x.${f.ext}`) ? tr('send', '필름 보내기') : tr('film', '필름 저장');
    pictureButton.textContent = pending === 'picture' ? later : tr('picture', '그림 저장'); $('#copyLink').textContent = tr('link', '링크 복사'); retry.textContent = tr('retry', '다시 해 보기');
  };

  // While the set is made the card says what is happening, counts the pieces as they come and never says ready before it
  // is. The heading belongs to a gift when there is one.
  const tell = (t) => { if (filmState.textContent !== t) filmState.textContent = t; };
  function waiting(step) {
    shelf.dataset.state = 'making'; shelf.dataset.step = step; making.hidden = false; retry.hidden = true; if (!isGift()) heading.textContent = tr('making', '필름 만드는 중');
    const words = step === 'clay' ? (isGift() ? window.gift[1] : tr('clay', '점토를 빚는 중')) : tr('light', '조명을 켜는 중');
    makingSay.lang = isGift() ? document.querySelector('.say h1').lang : '';
    makingSay.textContent = words; tell(words); if (step === 'light') makingCount.textContent = '';
  }
  const counted = (n) => { if (n > 1) makingCount.textContent = tr('pieces', '#개를 빚었어요').replace('#', n); };
  function ready() { clearTimeout(slow); shelf.dataset.state = 'ready'; making.hidden = true; makingCount.textContent = makingSlow.textContent = ''; if (!isGift()) heading.textContent = READY; tell(tr('ready', '필름이 완성됐어요.')); }
  function failed(why) { clearTimeout(slow); shelf.dataset.state = 'failed'; making.hidden = false; retry.hidden = false; makingSay.textContent = why; makingCount.textContent = makingSlow.textContent = ''; if (!isGift()) heading.textContent = tr('failed', '필름이 나오지 않았어요.'); tell(why); pending = null; word(); }
  retry.onclick = () => build();
  const strike = () => { set?.done(); set = null; };

  // Sculpting a whole set takes seconds, and the page would stand still for them, so a worker does it. It begins when
  // the hand has rested, so that the film is there when somebody asks for it. What it made is kept, and while the card
  // is open it goes on to the other places, so that picking one is quick.
  const jobOf = (where = place) => ({ place: where, who, say: where === 'hello' ? words() : undefined });
  let worker = null, order = null;                                          // the last order: { key, pieces, made, over }, pieces a promise
  const sculpted = new Map();                                               // finished lists, by job, the last few
  function ahead(job, spare = false) {
    const key = JSON.stringify(job); if (sculpted.has(key)) return Promise.resolve(sculpted.get(key)); if (order?.key === key) return order.pieces;
    if (order && !order.over) { if (spare) return null; worker?.terminate(); worker = null; order.drop(); }          // a spare job never pushes out one that is wanted
    const mine = order = { key, made: 0, tell() {} };
    mine.pieces = new Promise((done) => {
      mine.drop = () => { mine.over = true; done(null); };                                                           // no list, and the page sculpts for itself
      try { worker ??= new Worker(new URL(`../worker-${new URL(import.meta.url).searchParams.get('v')}/draw/sculptor.js`, import.meta.url), { type: 'module' }); } catch { return mine.drop(); }
      worker.onmessage = ({ data }) => {
        if (!Array.isArray(data)) { mine.made = data.made; return mine.tell(data.made); }
        mine.over = true; if (data.length) { sculpted.set(key, data); if (sculpted.size > 8) sculpted.delete(sculpted.keys().next().value); } done(data.length ? data : null);
      };
      worker.onerror = (e) => { e.preventDefault?.(); worker?.terminate(); worker = null; mine.drop(); };
      worker.postMessage(job);
    });
    return mine.pieces;
  }
  async function others() { for (const p of Object.keys(PLACES)) { if (p === place) continue; if (!shelf.open) { if (order?.over) { worker?.terminate(); worker = null; } return; } const next = ahead(jobOf(p), true); if (!next || !(await next)) return; } }
  const painted = () => new Promise((r) => { requestAnimationFrame(() => setTimeout(r, 0)); setTimeout(r, 120); });

  async function build() {
    const mine = ++turn; if (document.documentElement.classList.contains('gift')) screen.replaceChildren(); else if (!set) { const c = document.createElement('canvas'), from = still(), k = Math.min(from.width, from.height), [fx, fy] = focus?.() ?? [0.5, 1], at = (f, size) => Math.min(Math.max(f * size - k / 2, 0), size - k); c.width = c.height = 540; c.getContext('2d').drawImage(from, at(fx, from.width), at(fy, from.height), k, k, 0, 0, 540, 540); screen.replaceChildren(c); } strike(); busy = false; building = true; word(); say('');
    waiting('clay'); clearTimeout(slow); slow = setTimeout(() => { if (mine === turn) makingSlow.textContent = tr('slow', '아직 만드는 중이에요. 휴대폰에서는 30초쯤 걸릴 수 있어요.'); }, 12000);
    await new Promise((r) => setTimeout(r, 60));
    try {
      const job = jobOf(), pieces = ahead(job), key = JSON.stringify(job);
      if (order?.key === key && !order.over) { order.tell = (n) => { if (mine === turn) counted(n); }; if (order.made) counted(order.made); }
      const [{ studio }, show, from] = await Promise.all([import('./film.js'), PLACES[place]?.(), pieces]);
      if (mine !== turn) return; waiting('light'); await painted(); if (mine !== turn) return;                       // say so before the page is busy building it
      const made = await studio(sceneOf(job, show, kit, { from }), SHAPE); if (mine !== turn) return made.done();
      set = made; set.canvas.addEventListener('webglcontextlost', () => { if (mine === turn && lost++ < 3) build(); });        // a graphics card short of memory can drop a picture: make it again
      screen.replaceChildren(set.canvas); set.still(); if (!calm.matches) set.play(); building = false; ready();
      const wanted = pending; pending = null; word(); if (wanted) (wanted === 'film' ? filmButton : pictureButton).click();
      others();
    } catch (e) { if (mine === turn) failed(sorry(e)); } finally { if (mine === turn) building = false; }
  }

  // The last one drawn has the lead until somebody says otherwise. A green one starts on the table: in the pond it would be one more leaf.
  const startOf = (who) => (who[0].ops[0].color === 'leaf' ? 'hello' : 'pond');
  const lead = () => { $('#recast').hidden = who.length < 2 || place === 'paper'; $('#spell').hidden = place !== 'hello'; if (place !== 'hello') $('#lost').textContent = ''; };
  const stand = (p) => { place = p; document.querySelector(`[name=place][value=${p}]`).checked = true; };
  $('#recast').onclick = () => { who = [...who.slice(1), who[0]]; for (const k of Object.keys(films)) delete films[k]; $('#code').textContent = sceneCode(who); build(); };

  // Any word they type, in any language, on three rows at most. An emoji has no clay letter, and is said to be missing.
  const TWO = { ß: 'SS', '’': "'", '‘': "'", '“': '"', '”': '"', '–': '-', '—': '-', '…': '...', '❤': '♥', '💖': '♥', '💕': '♥' };
  const words = () => {
    const all = [...new Intl.Segmenter().segment($('#word').value.replace(/\uFE0F/g, '').replace(/[ß’‘“”–—…❤💖💕]/gu, (c) => TWO[c]).toUpperCase().normalize('NFC'))].map((s) => s.segment), good = (c) => c === ' ' || kit.canSpell(c), lost = [...new Set(all.filter((c) => !good(c)))], text = all.filter(good).join('').replace(/ +/g, ' ').trim();
    $('#lost').textContent = lost.length ? `점토 글자에 ${lost.slice(0, 6).join(' ')}가 아직 없어요.${text ? '' : ' 그동안은 HELLO로 나옵니다.'}` : ''; return text || 'HELLO';
  };
  const fileName = () => `my-clay-${place === 'hello' ? words().toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, '-').replace(/^-|-$/g, '') || 'words' : place}`;
  let typing = 0; $('#word').oninput = () => { clearTimeout(typing); typing = setTimeout(() => { delete films.hello; build(); }, 700); };
  $('#word').onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); e.target.blur(); } };

  let key = '';
  const show = () => {
    finish(); who = recipe(); if (!who.length) return; if (key !== encode(who)) { key = encode(who); for (const k of Object.keys(films)) delete films[k]; }
    setOpen(true); $('#code').textContent = sceneCode(who); shelf.showModal(); $('#shelfName').focus(); if (!asked) stand(startOf(who)); lead(); build();
  };
  $('#keep').onclick = show;
  let resting = 0;
  const drawnOn = () => { clearTimeout(resting); resting = setTimeout(() => {
    if (shelf.open || document.hidden) return; who = recipe(); if (!who.length) return; if (!asked) stand(startOf(who)); ahead(jobOf());
  }, 700); };
  // A link to a film opens on the film, words and all.
  if (given && Object.hasOwn(PLACES, given.place)) {
    asked = true; stand(given.place); if (given.words) $('#word').value = given.words.slice(0, 40);
    const [title, back] = [$('#shelfName'), $('#close')].map((el) => { const was = el.textContent; return (t) => { el.textContent = t ?? was; }; });
    title(window.gift?.[0]); back(tr('back', '하나 그려서 답하기')); shelf.addEventListener('close', () => { title(); back(); document.documentElement.classList.remove('gift'); word(); }, { once: true }); show();
  }
  for (const r of document.querySelectorAll('[name=place]')) r.onchange = () => { place = r.value; asked = true; lead(); build(); };
  shelf.addEventListener('close', () => { turn++; clearTimeout(slow); pending = null; building = false; strike(); setOpen(false); if (!order || order.over) { worker?.terminate(); worker = null; } });
  $('#close').onclick = $('#cross').onclick = () => shelf.close(); shelf.onclick = (e) => { if (e.target === shelf) shelf.close(); };
  // Pressed before the set is up, a button says it will do it then, rather than doing nothing.
  const later = (what) => { if (!building) return false; pending = pending === what ? null : what; word(); return true; };
  filmButton.onclick = async () => {
    if (later('film') || busy || !set) return; const mine = turn, ready = films[place]; busy = true; filmButton.setAttribute('aria-disabled', 'true');
    try {
      set.pause(); say('');
      const f = films[place] ??= await set.film((p) => { if (mine !== turn) throw new Error('stopped'); filmButton.style.setProperty('--done', `${p * 100}%`); filmButton.textContent = `${tr('shooting', '촬영')} ${Math.round(p * 100)}%`; });
      say(!ready && sharable(f.blob, `x.${f.ext}`) ? tr('tap', '준비됐어요. 한 번 더 누르면 보냅니다.') : await handOver(f.blob, `${fileName()}.${f.ext}`), ' 사람들은 자기 것을 ', '에 올려요.');   // the share sheet needs a fresh tap
    } catch (e) { if (mine === turn) say(sorry(e)); } finally { filmButton.style.setProperty('--done', '0%'); filmButton.removeAttribute('aria-disabled'); if (mine === turn) { busy = false; word(); if (!calm.matches) set?.play(); } }
  };
  pictureButton.onclick = async () => { if (later('picture') || busy || !set) return; set.pause(); try { say(await handOver(await set.picture(), `${fileName()}.png`)); } catch (e) { say(e.message); } if (!calm.matches) set?.play(); };
  $('#copyLink').onclick = async () => say(await copy(linkTo(), tr('copied', '복사했어요. 이 링크를 여는 사람은 이 필름을 봅니다.')));
  // The link is long, so it is copied the way a comment there shows it: a few words to press. Going there is a press of its own.
  $('#showOthers').onclick = async () => say(await copy(`[내 그림 열기](${linkTo().replace(/[()]/g, (c) => (c === '(' ? '%28' : '%29'))})`, '링크를 복사했어요.'), ' 여기에 붙여 넣으세요: ', ' 원하면 저장한 그림과 함께.');
  $('#copyPage').onclick = async () => { const p = posed(who, kit); say(await copy(place === 'paper' ? pageCode(p.who, null, `, tall: ${p.tall.toFixed(2)}, middle: ${p.middle.toFixed(2)}`) : pageCode(who, SETS[place], place === 'hello' ? `, say: ${JSON.stringify(words())}` : ''), '복사했어요. 통째로 한 페이지입니다. .html 파일로 저장하거나 필요한 부분만 가져가세요.')); };
  $('#copyCode').onclick = async () => say(await copy(`claymation 스킬(npx skills add fournarin/claymation)로 이 생물을 ${SCENES[place]} 6초 루프로 만들어 줘.\n\n내가 직접 그린 거야. creature.js로 저장해 줘. 스킬의 scenes/doodle.js에 있는 perform()이 이 코드로 만듭니다.\n\n\`\`\`js\n${sceneCode(who)}\`\`\`\n`, '복사했어요. 에이전트에게 붙여 넣고 장면은 원하는 대로 바꾸세요.'));
  return { drawnOn };
}
