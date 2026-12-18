{
// ---------- helpers ----------
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const key = p => p.a + '|||' + p.l;
const YEARS = [...new Set(PICKS.map(p => p.y))].sort((a, b) => b - a);
const PIDS = Object.keys(PEOPLE);
const who = pid => `<span style="color:${PEOPLE[pid].color}">${esc(PEOPLE[pid].short)}</span>`;
const whoList = pids => pids.map(who).join(', ');
const cover = (a, l, cls = '') => {
  const al = ALBUMS[a + '|||' + l];
  if (al) return `<img class="${cls}" src="covers/${esc(al[0])}" alt="${esc(l)} by ${esc(a)}" loading="lazy" width="400" height="400">`;
  return `<div class="ph ${cls}">${esc(a.slice(0, 1))}</div>`;
};
const genreOf = p => (ALBUMS[key(p)] || [])[1];
const norm = s => s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/\(.*?\)|\[.*?\]|feat\..*$/g, '').replace(/[^a-z0-9]/g, '');

// ---------- derived data ----------
const byAlbum = {};
PICKS.forEach(p => {
  const k = key(p);
  (byAlbum[k] ||= {a: p.a, l: p.l, pp: [], yy: new Set(), picks: []});
  if (!byAlbum[k].pp.includes(p.p)) byAlbum[k].pp.push(p.p);
  byAlbum[k].yy.add(p.y); byAlbum[k].picks.push(p);
});
const ALBUMLIST = Object.values(byAlbum).map(x => ({...x, yy: [...x.yy].sort(), n: x.pp.length}));
const consensus = ALBUMLIST.filter(x => x.n > 1).sort((a, b) => b.n - a.n || a.yy[0] - b.yy[0]);
const pickersOf = p => byAlbum[key(p)].pp;

// every song: album tracks + songs named on their own (a standalone song that repeats an album track is folded in)
const ALLSONGS = (() => {
  const out = [], idx = {};
  PICKS.forEach(p => (p.tr || []).forEach(t => { const o = {y: p.y, p: p.p, s: t, a: p.a, from: p.l}; idx[p.y + p.p + norm(t)] = o; out.push(o); }));
  SONGS.forEach(s => { const h = idx[s.y + s.p + norm(s.s)]; if (h) { if (s.n) h.n = s.n; return; } out.push({...s}); });
  return out;
})();
const songCover = s => s.from ? cover(s.a, s.from) : (() => { const m = PICKS.find(p => p.a === s.a); return m ? cover(m.a, m.l) : `<div class="ph">♪</div>`; })();

// songs named by more than one person
const songGroups = (() => {
  const g = {};
  ALLSONGS.forEach(s => {
    const k = norm(s.s) + '|' + norm(s.a.split(/ & | \/ |,| ft\.| feat/)[0]);
    (g[k] ||= {s: s.s, a: s.a, from: s.from, pp: new Set(), yy: new Set()});
    g[k].pp.add(s.p); g[k].yy.add(s.y); if (s.from && !g[k].from) g[k].from = s.from;
  });
  return Object.values(g).map(x => ({...x, pp: [...x.pp], yy: [...x.yy].sort(), n: x.pp.size})).filter(x => x.n > 1).sort((a, b) => b.n - a.n || a.yy[0] - b.yy[0]);
})();

// artists
const artistMap = {};
PICKS.forEach(p => { const m = (artistMap[p.a] ||= {a: p.a, pp: new Set(), yy: new Set(), albums: new Set(), n: 0, first: {}}); m.pp.add(p.p); m.yy.add(p.y); m.albums.add(p.l); m.n++; if (!(p.p in m.first) || p.y < m.first[p.p]) m.first[p.p] = p.y; });
const ARTISTS = Object.values(artistMap).map(m => ({...m, pp: [...m.pp], yy: [...m.yy].sort(), albums: [...m.albums]}));

// overlap
const albumSet = pid => new Set(PICKS.filter(p => p.p === pid).map(key));
const OV = {}; PIDS.forEach(a => { OV[a] = {}; const A = albumSet(a); PIDS.forEach(b => { if (a === b) return; let c = 0; albumSet(b).forEach(k => A.has(k) && c++); OV[a][b] = c; }); });
const uniquePct = pid => { const mine = PICKS.filter(p => p.p === pid); return Math.round(100 * mine.filter(p => byAlbum[key(p)].pp.length === 1).length / mine.length); };

// tastemakers: picked an artist in an earlier year than someone else first picked them
const firsts = [];
ARTISTS.forEach(m => {
  const ent = Object.entries(m.first); if (ent.length < 2) return;
  const y0 = Math.min(...ent.map(e => e[1]));
  const early = ent.filter(e => e[1] === y0).map(e => e[0]);
  const late = ent.filter(e => e[1] > y0);
  if (late.length) firsts.push({a: m.a, y0, early, late});
});
const tasteCount = {}; firsts.forEach(f => f.early.forEach(p => tasteCount[p] = (tasteCount[p] || 0) + f.late.length));

// ---------- building blocks ----------
const ring = (n, cls = '') => `<div class="ring ${cls}" title="Picked by ${n}">${n}</div>`;
function albumCard(x, opts = {}) {
  return `<a class="card" href="#search" data-q="${esc(x.l)}">
    <div class="cv">${cover(x.a, x.l)}${x.n > 1 ? ring(x.n, x.n >= 4 ? 'red sm' : 'sm') : ''}</div>
    ${opts.year ? `<div class="yr">${x.yy.join(' / ')}</div>` : ''}
    <div class="ar">${esc(x.a)}</div><div class="al">${esc(x.l)}</div>
    <div class="who">${whoList(x.pp)}</div></a>`;
}
function pickRow(p, showWho) {
  const others = pickersOf(p).filter(q => q !== p.p);
  return `<div class="row">${cover(p.a, p.l)}<div>
    <div class="ar">${p.r ? `<span class="rk">${p.r}</span>` : ''}${esc(p.a)}${p.f ? '<span class="fav">Top 5</span>' : ''}</div>
    <div class="al">${esc(p.l)}</div>
    ${p.tr ? `<div class="tr"><b>Tracks</b>${p.tr.map(esc).join(' · ')}</div>` : ''}
    ${p.n ? `<div class="nt">“${esc(p.n)}”</div>` : ''}
    ${showWho ? `<div class="also">${who(p.p)} · ${p.y}</div>` : others.length ? `<div class="also">Also picked by ${whoList(others)}</div>` : ''}
  </div></div>`;
}
function extras(y, pid) {
  const ss = SONGS.filter(s => s.y === y && s.p === pid), sh = SHOWS.filter(s => s.y === y && s.p === pid);
  if (!ss.length && !sh.length) return '';
  return `<div class="extras">
    ${ss.length ? `<div><h4>Songs they called out</h4><ol>${ss.map(s => `<li><b>${esc(s.s)}</b>, ${esc(s.a)}${s.n ? ` <small>${esc(s.n)}</small>` : ''}</li>`).join('')}</ol></div>` : ''}
    ${sh.length ? `<div><h4>Favorite shows</h4><ul>${sh.map(s => `<li>${esc(s.v)}</li>`).join('')}</ul></div>` : ''}
  </div>`;
}
const sortPicks = arr => arr.slice().sort((a, b) => (a.r || 99) - (b.r || 99) || (b.f ? 1 : 0) - (a.f ? 1 : 0));

// ---------- pages ----------
function home() {
  const top = consensus[0];
  const latest = YEARS[0];
  let h = `<div class="hero"><div class="art">${cover(top.a, top.l)}</div><div>
    <p class="kick">The most-picked album in Music Nerds history</p>
    <h1>${esc(top.l)}</h1><p class="by">${esc(top.a)}, ${top.yy.join('')}</p>
    <div class="ringrow">${ring(top.n, 'red')}<p>${["","One","Two","Three","Four","Five","Six","Seven","Eight","Nine"][top.n]} of us put it on our list: ${whoList(top.pp)}. It's tied with ${consensus.filter(c => c.n === top.n && c !== top).map(c => `<i>${esc(c.l)}</i>`).join(' and ')}.</p></div>
    <p class="dek">${PICKS.length} album picks, ${ALLSONGS.length} songs and ${SHOWS.length} shows from ${PIDS.length} friends, six years of December emails, all in one place.</p>
    <a class="more" href="#charts">See all the charts</a></div></div>`;

  h += `<section><p class="kick">The consensus canon</p><h2>Albums more than one of us picked</h2><p class="dek">The number is how many people put it on their list. Red means four or more.</p>
    <div class="grid big">${consensus.slice(0, 12).map(x => albumCard(x, {year: 1})).join('')}</div>
    <p style="margin-top:28px"><a class="more" href="#charts">All ${consensus.length} shared albums</a></p></section>`;

  h += `<section><p class="kick">Year by year</p><h2>Every list, every December</h2><div class="years">${YEARS.map(y => {
    const yp = PICKS.filter(p => p.y === y), ppl = [...new Set(yp.map(p => p.p))];
    const best = ALBUMLIST.filter(a => a.yy.includes(y)).sort((a, b) => b.n - a.n).slice(0, 4);
    return `<a class="ycard" href="#y${y}"><div class="mini">${best.map(b => cover(b.a, b.l)).join('')}</div><div class="y">${y}</div><div class="s">${ppl.length} lists · ${yp.length} albums</div></a>`;
  }).join('')}</div></section>`;

  h += `<section><p class="kick">The nerds</p><h2>Who's who</h2>${peopleGrid()}</section>`;
  return h;
}

function peopleGrid() {
  return `<div class="people">${PIDS.map(pid => {
    const pp = PICKS.filter(p => p.p === pid), yrs = [...new Set(pp.map(p => p.y))].sort();
    const strip = sortPicks(pp.filter(p => p.y === Math.max(...yrs))).concat(pp).filter((p, i, a) => a.findIndex(q => key(q) === key(p)) === i).slice(0, 4);
    const first = (BLURBS[pid] || '').match(/[^.!?]+[.!?]+/g) || [''];
    return `<a class="pcard" href="#p-${pid}"><div class="strip">${strip.map(p => cover(p.a, p.l)).join('')}</div>
      <h3 style="color:${PEOPLE[pid].color}">${esc(PEOPLE[pid].name)}</h3>
      <div class="meta">${pp.length} albums · ${ALLSONGS.filter(s => s.p === pid).length} songs · ${yrs[0] === yrs.at(-1) ? yrs[0] : yrs[0] + '–' + yrs.at(-1)}</div>
      <p>${esc(first.slice(0, 2).join(''))}</p></a>`;
  }).join('')}</div>`;
}

function yearPage(y) {
  const yp = PICKS.filter(p => p.y === y), ppl = PIDS.filter(pid => yp.some(p => p.p === pid));
  const top = ALBUMLIST.filter(a => a.yy.includes(y)).map(a => ({...a, n: new Set(a.picks.filter(p => p.y === y).map(p => p.p)).size, pp: [...new Set(a.picks.filter(p => p.y === y).map(p => p.p))]})).filter(a => a.n > 1).sort((a, b) => b.n - a.n);
  let h = `<section style="border:0;padding-bottom:0"><p class="kick">The ${y} lists</p><h1>${y}</h1>
    <p class="dek">${ppl.length} lists, ${yp.length} albums, ${ALLSONGS.filter(s => s.y === y).length} songs. Jump to ${ppl.map(pid => `<a href="#y${y}-${pid}" style="color:${PEOPLE[pid].color}">${esc(PEOPLE[pid].short)}</a>`).join(', ')}.</p></section>`;
  if (top.length) h += `<section><p class="kick">Most chosen in ${y}</p><h2>What we agreed on</h2><div class="grid">${top.slice(0, 10).map(x => albumCard(x)).join('')}</div></section>`;
  h += `<section>${ppl.map(pid => {
    const pp = sortPicks(yp.filter(p => p.p === pid));
    return `<div class="pblock" id="y${y}-${pid}"><div class="phead"><h3 style="font-size:28px"><a href="#p-${pid}" style="color:${PEOPLE[pid].color}">${esc(PEOPLE[pid].name)}</a></h3><span>${pp.length} albums${pp.some(p => p.r) ? ', ranked' : ''}</span></div>
      <div class="list">${pp.map(p => pickRow(p)).join('')}</div>${extras(y, pid)}</div>`;
  }).join('')}</section>`;
  return h;
}

function personPage(pid) {
  const P = PEOPLE[pid]; if (!P) return home();
  const pp = PICKS.filter(p => p.p === pid), yrs = [...new Set(pp.map(p => p.y))].sort((a, b) => b - a);
  const mosaic = pp.filter(p => p.f || p.r === 1).concat(pp).filter((p, i, a) => a.findIndex(q => key(q) === key(p)) === i).slice(0, 9);
  const g = {}; pp.forEach(p => { const k = genreOf(p); if (k) g[k] = (g[k] || 0) + 1; });
  const topG = Object.entries(g).sort((a, b) => b[1] - a[1])[0];
  const twin = Object.entries(OV[pid]).sort((a, b) => b[1] - a[1])[0];
  const back = ARTISTS.filter(m => m.pp.includes(pid)).map(m => ({a: m.a, ys: [...new Set(pp.filter(p => p.a === m.a).map(p => p.y))]})).filter(m => m.ys.length > 1);
  let h = `<div class="prof"><div class="mosaic">${mosaic.map(p => cover(p.a, p.l)).join('')}</div><div>
    <p class="kick">Profile</p><h1 style="color:${P.color}">${esc(P.name)}</h1>
    <p class="blurb">${esc(BLURBS[pid] || '')}</p>
    <div class="figs"><div><b>${pp.length}</b>albums</div><div><b>${ALLSONGS.filter(s => s.p === pid).length}</b>songs named</div><div><b>${uniquePct(pid)}%</b>nobody else picked</div>
    ${topG ? `<div><b style="font-size:22px;padding-top:10px">${esc(GENRES[topG[0]][0])}</b>go-to genre</div>` : ''}
    ${twin && twin[1] ? `<div><b style="font-size:22px;padding-top:10px;color:${PEOPLE[twin[0]].color}">${esc(PEOPLE[twin[0]].short)}</b>taste twin, ${twin[1]} shared</div>` : ''}</div>
    ${back.length ? `<p style="font-size:15px;color:var(--mute);margin-top:18px">Keeps coming back to ${back.map(b => `<b style="color:var(--ink)">${esc(b.a)}</b> (${b.ys.sort().join(', ')})`).join(', ')}.</p>` : ''}
  </div></div>`;
  h += yrs.map(y => {
    const yy = sortPicks(pp.filter(p => p.y === y));
    return `<div class="pblock"><div class="phead"><h3 style="font-size:40px;font-stretch:75%"><a href="#y${y}">${y}</a></h3><span>${yy.length} albums${yy.some(p => p.r) ? ', ranked' : ''}</span></div>
      <div class="list">${yy.map(p => pickRow(p)).join('')}</div>${extras(y, pid)}</div>`;
  }).join('');
  return h;
}

function bars(rows, max) {
  max = max || Math.max(...rows.map(r => r.v));
  return `<div class="chart">${rows.map(r => `<div class="bar"><span>${r.label}</span><div class="t"><div class="f" style="width:${(100 * r.v / max).toFixed(1)}%;${r.c ? 'background:' + r.c : ''}"></div></div><span class="v">${r.vl ?? r.v}</span></div>`).join('')}</div>`;
}

function charts() {
  let h = `<section style="border:0;padding-bottom:0"><p class="kick">By the numbers</p><h1>The charts</h1><p class="dek">Everything we've agreed on, argued about and quietly loved alone since 2020.</p></section>`;

  // overall canon
  h += `<section><p class="kick">All-time</p><h2>The most-picked albums, ever</h2><p class="dek">Albums that made three or more people's lists, then every album two of us shared.</p>
    <div class="grid">${consensus.filter(x => x.n >= 3).map(x => albumCard(x, {year: 1})).join('')}</div>
    <h3 style="margin:40px 0 14px">Picked by two</h3><div class="grid sm">${consensus.filter(x => x.n === 2).map(x => albumCard(x, {year: 1})).join('')}</div>
    <div class="cols2" style="margin-top:40px"><div><h3 style="margin-bottom:8px">Most-picked artists</h3><ol class="numlist">${ARTISTS.slice().sort((a, b) => b.n - a.n || b.yy.length - a.yy.length).slice(0, 10).map(m => `<li><div><div class="t1">${esc(m.a)}</div><div class="t2">${m.yy.join(', ')} · ${whoList(m.pp)}</div></div><span class="c">${m.n}</span></li>`).join('')}</ol></div><div><h3 style="margin-bottom:8px">Artists the most people picked</h3><ol class="numlist">${ARTISTS.slice().sort((a, b) => b.pp.length - a.pp.length || b.n - a.n).slice(0, 10).map(m => `<li><div><div class="t1">${esc(m.a)}</div><div class="t2">${whoList(m.pp)}</div></div><span class="c">${m.pp.length}</span></li>`).join('')}</ol></div></div></section>`;

  // per year
  h += `<section><p class="kick">Year by year</p><h2>The most-chosen album of each year</h2><div class="grid">${YEARS.map(y => {
    const best = ALBUMLIST.filter(a => a.yy.includes(y)).map(a => ({...a, pp: [...new Set(a.picks.filter(p => p.y === y).map(p => p.p))]})).map(a => ({...a, n: a.pp.length, yy: [y]})).sort((a, b) => b.n - a.n);
    const n = best[0].n, tied = best.filter(b => b.n === n);
    return tied.map(x => albumCard(x, {year: 1})).join('');
  }).join('')}</div></section>`;

  // songs
  h += `<section><p class="kick">Songs</p><h2>The most-named songs</h2><p class="dek">Songs more than one person singled out, as a standout track or on its own.</p>
    <div class="songcols">${songGroups.map(s => `<div class="song">${songCover(s)}<div><div class="s1">${esc(s.s)} <span style="color:var(--red)">×${s.n}</span></div><div class="s2">${esc(s.a)} · ${whoList(s.pp)} · ${s.yy.join('/')}</div></div></div>`).join('')}</div></section>`;

  // genres by year
  const gk = Object.keys(GENRES);
  h += `<section><p class="kick">Sound</p><h2>What we listened to, by genre</h2><p class="dek">Share of each year's picks. Genres are our own tags, one per album.</p>
    <div class="legend">${gk.map(k => `<span><i style="background:${GENRES[k][1]}"></i>${esc(GENRES[k][0])}</span>`).join('')}</div>
    ${YEARS.slice().reverse().map(y => {
      const yp = PICKS.filter(p => p.y === y), c = {}; yp.forEach(p => { const g = genreOf(p); if (g) c[g] = (c[g] || 0) + 1; });
      const tot = Object.values(c).reduce((a, b) => a + b, 0);
      return `<div class="genre-row"><span>${y}</span><div class="stack">${gk.filter(k => c[k]).map(k => `<i style="width:${(100 * c[k] / tot).toFixed(2)}%;background:${GENRES[k][1]}" title="${esc(GENRES[k][0])}: ${c[k]} picks (${Math.round(100 * c[k] / tot)}%)"></i>`).join('')}</div></div>`;
    }).join('')}
    <div class="cols2" style="margin-top:30px"><div><h3 style="margin-bottom:10px">Everyone's go-to genre</h3>${bars(PIDS.map(pid => { const c = {}; const pp = PICKS.filter(p => p.p === pid); pp.forEach(p => { const g = genreOf(p); if (g) c[g] = (c[g] || 0) + 1; }); const [k, v] = Object.entries(c).sort((a, b) => b[1] - a[1])[0]; return {label: `${who(pid)}`, v: Math.round(100 * v / pp.length), vl: Math.round(100 * v / pp.length) + '%', c: GENRES[k][1], g: k}; }).map(r => ({...r, label: r.label + ` <small style="color:var(--mute)">${esc(GENRES[r.g][0])}</small>`})), 100)}</div>
    <div><h3 style="margin-bottom:10px">Genre count, all years</h3>${bars(gk.map(k => ({label: esc(GENRES[k][0]), v: PICKS.filter(p => genreOf(p) === k).length, c: GENRES[k][1]})).sort((a, b) => b.v - a.v))}</div></div></section>`;

  // fun facts
  const lens = []; YEARS.forEach(y => PIDS.forEach(pid => { const n = PICKS.filter(p => p.y === y && p.p === pid).length; if (n) lens.push({y, pid, n}); }));
  lens.sort((a, b) => b.n - a.n);
  const pairs = []; PIDS.forEach((a, i) => PIDS.slice(i + 1).forEach(b => pairs.push({a, b, n: OV[a][b]}))); pairs.sort((x, y) => y.n - x.n);
  const lone = PIDS.map(pid => ({pid, v: uniquePct(pid)})).sort((a, b) => b.v - a.v);
  const tm = Object.entries(tasteCount).sort((a, b) => b[1] - a[1]);
  const longest = ALBUMLIST.slice().sort((a, b) => b.l.length - a.l.length)[0];
  const steady = ARTISTS.slice().sort((a, b) => b.yy.length - a.yy.length || b.n - a.n)[0];
  const showsBy = PIDS.map(pid => ({pid, n: SHOWS.filter(s => s.p === pid).length})).sort((a, b) => b.n - a.n)[0];
  const songsBy = PIDS.map(pid => ({pid, n: ALLSONGS.filter(s => s.p === pid).length})).sort((a, b) => b.n - a.n)[0];
  const geese = firsts.find(f => f.a === 'Geese');
  h += `<section><p class="kick">Fun facts</p><h2>Superlatives</h2><div class="facts">
    <div class="fact"><p class="kick">Taste twins</p><div class="big">${who(pairs[0].a)} + ${who(pairs[0].b)}</div><p>${pairs[0].n} albums in common, the most of any pair. Next: ${pairs.slice(1, 4).map(p => `${who(p.a)} + ${who(p.b)} (${p.n})`).join(', ')}.</p></div>
    <div class="fact"><p class="kick">Lone wolf</p><div class="big">${who(lone[0].pid)}</div><p>${lone[0].v}% of their picks showed up on nobody else's list. The most agreeable: ${who(lone.at(-1).pid)}, at ${lone.at(-1).v}%.</p></div>
    <div class="fact"><p class="kick">Tastemaker</p><div class="big">${who(tm[0][0])}</div><p>Got to an artist first, before someone else picked them in a later year, ${tm[0][1]} times.${geese ? ` Case in point: ${whoList(geese.early)} picked Geese in ${geese.y0}, two years before ${whoList(geese.late.map(l => l[0]))} caught up.` : ''}</p></div>
    <div class="fact"><p class="kick">Longest list</p><div class="big">${lens[0].n} albums</div><p>${who(lens[0].pid)} in ${lens[0].y}, who announced “I think I have 25” and apologized in advance.</p></div>
    <div class="fact"><p class="kick">Most loyal artist</p><div class="big">${esc(steady.a)}</div><p>On a list in ${steady.yy.length} different years (${steady.yy.join(', ')}), ${steady.n} picks in all.</p></div>
    <div class="fact"><p class="kick">Most songs named</p><div class="big">${songsBy.n} songs</div><p>${who(songsBy.pid)} has named more individual songs than anyone.</p></div>
    <div class="fact"><p class="kick">Goes to the most shows</p><div class="big">${who(showsBy.pid)}</div><p>${showsBy.n} favorite live shows written up across the years.</p></div>
    <div class="fact"><p class="kick">Longest album title</p><div class="big" style="font-size:22px;line-height:1.15">${esc(longest.l)}</div><p>${esc(longest.a)}, picked by ${whoList(longest.pp)}. ${longest.l.length} characters.</p></div>
  </div></section>`;

  // lists per year + overlap table
  h += `<section><div class="cols2"><div><p class="kick">Turnout</p><h2>Albums per year</h2>${bars(YEARS.slice().reverse().map(y => ({label: `<b>${y}</b> <small style="color:var(--mute)">${new Set(PICKS.filter(p => p.y === y).map(p => p.p)).size} lists</small>`, v: PICKS.filter(p => p.y === y).length})))}</div>
    <div><p class="kick">Overlap</p><h2>Shared picks, person by person</h2><div class="scroll"><table class="ov"><tr><th></th>${PIDS.map(p => `<th>${who(p)}</th>`).join('')}</tr>${PIDS.map(a => `<tr><th>${who(a)}</th>${PIDS.map(b => a === b ? '<td>–</td>' : `<td class="${OV[a][b] >= 10 ? 'h3' : OV[a][b] >= 4 ? 'h2' : OV[a][b] >= 1 ? 'h1' : ''}">${OV[a][b] || ''}</td>`).join('')}</tr>`).join('')}</table></div></div></div></section>`;
  return h;
}

let songFilter = null;
function songsPage() {
  const list = ALLSONGS.filter(s => !songFilter || s.p === songFilter);
  return `<section style="border:0"><p class="kick">The sampler</p><h1>Songs</h1><p class="dek">${ALLSONGS.length} songs the group called out: standout tracks from album picks, plus everything people listed on their own.</p>
  <div class="filters"><button data-f="" class="${!songFilter ? 'on' : ''}">Everyone</button>${PIDS.map(pid => `<button data-f="${pid}" class="${songFilter === pid ? 'on' : ''}">${esc(PEOPLE[pid].short)}</button>`).join('')}</div>
  ${YEARS.map(y => { const ys = list.filter(s => s.y === y); if (!ys.length) return ''; return `<div class="songcols"><h4>${y} <span style="color:var(--mute);font-weight:600;font-size:14px">${ys.length} songs</span></h4>${ys.map(s => `<div class="song">${songCover(s)}<div><div class="s1">${esc(s.s)}</div><div class="s2">${esc(s.a)}${s.from ? `, <i>${esc(s.from)}</i>` : ''} · ${who(s.p)}${s.n ? ` · ${esc(s.n)}` : ''}</div></div></div>`).join('')}</div>`; }).join('')}</section>`;
}

let lastQ = '';
function searchPage() {
  return `<section style="border:0"><p class="kick">Search</p><h1>Find anything</h1><input class="q" id="q" type="search" placeholder="Album, artist or song" value="${esc(lastQ)}" autocomplete="off"><div id="res"></div></section>`;
}
function runSearch() {
  const q = (document.getElementById('q')?.value || '').trim().toLowerCase(); lastQ = q;
  const el = document.getElementById('res'); if (!el) return;
  if (!q) { el.innerHTML = `<p style="color:var(--mute)">Type to search ${PICKS.length} picks and ${ALLSONGS.length} songs.</p>`; return; }
  const ps = PICKS.filter(p => (p.a + ' ' + p.l).toLowerCase().includes(q) || (p.tr || []).some(t => t.toLowerCase().includes(q)));
  const ss = ALLSONGS.filter(s => !s.from && (s.s + ' ' + s.a).toLowerCase().includes(q));
  el.innerHTML = `<p style="font:600 14px var(--sans);color:var(--mute)">${ps.length} album picks${ss.length ? `, ${ss.length} other songs` : ''}</p><div class="list">${ps.map(p => pickRow(p, true)).join('')}</div>
    ${ss.length ? `<h3 style="margin:26px 0 6px">Other songs</h3><div class="songcols">${ss.map(s => `<div class="song">${songCover(s)}<div><div class="s1">${esc(s.s)}</div><div class="s2">${esc(s.a)} · ${who(s.p)} · ${s.y}</div></div></div>`).join('')}</div>` : ''}`;
}

// ---------- routing ----------
const NAV = [['home', 'Home'], ...YEARS.map(y => ['y' + y, String(y)]), ['people', 'People'], ['charts', 'Charts'], ['songs', 'Songs'], ['search', 'Search']];
const nav = document.getElementById('nav');
nav.innerHTML = NAV.map(([id, t]) => `<a href="#${id}" data-id="${id}">${t}</a>`).join('');
const app = document.getElementById('app');
function route() {
  const hsh = (location.hash || '#home').slice(1);
  let base = hsh, html, anchor = null;
  if (/^y\d{4}-/.test(hsh)) { base = hsh.slice(0, 5); anchor = hsh; }
  if (/^y\d{4}$/.test(base) && YEARS.includes(+base.slice(1))) html = yearPage(+base.slice(1));
  else if (base.startsWith('p-')) { html = personPage(base.slice(2)); base = 'people'; }
  else if (base === 'people') html = `<section style="border:0"><p class="kick">The nerds</p><h1>People</h1><p class="dek">Nine friends, one email thread a year.</p>${peopleGrid()}</section>`;
  else if (base === 'charts') html = charts();
  else if (base === 'songs') html = songsPage();
  else if (base === 'search') html = searchPage();
  else { html = home(); base = 'home'; }
  app.innerHTML = html;
  nav.querySelectorAll('a').forEach(a => a.classList.toggle('on', a.dataset.id === base));
  nav.querySelector('a.on')?.scrollIntoView({block: 'nearest', inline: 'center'});
  if (base === 'search') { runSearch(); document.getElementById('q').focus(); }
  if (anchor) document.getElementById(anchor)?.scrollIntoView(); else window.scrollTo(0, 0);
}
app.addEventListener('click', e => {
  const c = e.target.closest('a.card[data-q]'); if (c) { lastQ = c.dataset.q; }
  const b = e.target.closest('.filters button'); if (b) { songFilter = b.dataset.f || null; app.innerHTML = songsPage(); }
});
app.addEventListener('input', e => { if (e.target.id === 'q') runSearch(); });
addEventListener('hashchange', route);
route();
}
