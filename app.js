(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const ideas = window.IDEAS || [];
  const videos = window.VIDEOS || [];
  const ideasById = new Map(ideas.map(item => [item.id, item]));
  const ideasByBvid = new Map();
  ideas.forEach(item => {
    const list = ideasByBvid.get(item.bvid) || [];
    list.push(item);
    ideasByBvid.set(item.bvid, list);
  });
  const videosByBvid = new Map(videos.map(video => [video.bvid, video]));
  const videosByHero = new Map();
  videos.forEach(video => {
    const hero = video.hero || '综合';
    const list = videosByHero.get(hero) || [];
    list.push(video);
    videosByHero.set(hero, list);
  });
  const comboKey = bvid => `combo:${bvid}`;
  const PAGE_SIZE = 24;
  const RECENT_KEY = 'talon-recent-heroes-v1';
  const GENERAL_HERO = '通用思路';
  const isListedHero = hero => Boolean(hero) && hero !== '综合' && hero !== GENERAL_HERO;
  const state = {
    view: 'ideas', category: '全部', hero: '全部', video: '全部', platform: '全部', query: '',
    saved: new Set(), current: null, letter: '', visible: PAGE_SIZE, heroPickerOpen: true
  };
  try {
    const ids = JSON.parse(localStorage.getItem('talon-saved-v1') || '[]');
    if (Array.isArray(ids)) state.saved = new Set(ids.filter(Boolean));
  } catch {}
  const names = { ideas: '思路图鉴', videos: '视频目录', saved: '我的收藏' };
  const normalize = value => String(value).normalize('NFKC').toLowerCase().replace(/[\s·:：_—–-]/g, '');
  const heroAliases = window.HeroAliases;
  const aliasText = parts => (heroAliases ? heroAliases.enrich(parts) : []);
  const queryVariants = term => {
    const base = normalize(term);
    const extra = heroAliases ? heroAliases.expandTerm(term).map(normalize) : [];
    return [...new Set([base, ...extra].filter(Boolean))];
  };
  const textMatchesTerm = (text, term) => {
    const raw = normalize(term);
    const champions = heroAliases ? heroAliases.championsForAlias(term) : [];
    if (/^[a-z0-9]{1,4}$/.test(raw) && champions.length) {
      const names = [...new Set(champions.flatMap(champion => champion.aliases))]
        .map(normalize)
        .filter(alias => alias && alias !== raw && (/[\u4e00-\u9fff]/.test(alias) ? alias.length >= 2 : alias.length >= 5));
      return names.some(alias => text.includes(alias));
    }
    return queryVariants(term).some(variant => text.includes(variant));
  };
  const escape = value => String(value).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[c]);
  const time = value => { const seconds = Math.max(0, Math.floor(value)); return `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`; };
  const sourceFor = item => videosByBvid.get(item.bvid);
  const platformName = source => source.platform || 'B站';
  const authorName = source => source.author || '太农712';
  const platforms = source => [platformName(source), ...(source.alsoSources || []).map(s => s.platform)];
  const sourceLink = item => { const source = sourceFor(item); return platformName(source) === 'B站' ? `${source.url}?t=${item.time}` : source.url; };
  const referenceLabel = item => platformName(sourceFor(item)) === 'B站' ? `▷ ${time(item.time)} 原片参考` : `▷ 小红书 · 参考 ${time(item.time)}`;
  const alternateLinks = source => (source.alsoSources || []).map(s => `<a href="${escape(s.url)}" target="_blank" rel="noopener noreferrer">${escape(s.platform)}${escape(s.relation || '同题出处')} ↗</a>`).join('');
  const isDone = video => ideasByBvid.has(video.bvid);
  const ideaSearchCache = new Map();
  const videoSearchCache = new Map();
  const comboSearchCache = new Map();
  const quickCache = new Map();
  const categoryNames = { 机制: '核心机制', 海克斯: '海克斯选择', 出装: '装备路线', 操作: '实战操作' };

  function cardsFor(bvid) { return ideasByBvid.get(bvid) || []; }
  function firstSentence(text) {
    const value = String(text || '').replace(/\s+/g, ' ').trim();
    if (!value) return '';
    const match = value.match(/^[^。！？!?]+[。！？!?]?/);
    return (match ? match[0] : value).trim();
  }
  function quotedNames(text) {
    return [...String(text || '').matchAll(/「([^」]+)」/g)].map(match => match[1].trim()).filter(Boolean);
  }
  function unique(list) {
    const seen = new Set();
    const out = [];
    list.forEach(item => {
      const value = String(item || '').trim();
      if (!value || seen.has(value)) return;
      seen.add(value);
      out.push(value);
    });
    return out;
  }
  function heroNoise(video, cards) {
    return new Set([video.hero, ...(video.aliases || []), ...cards.flatMap(card => [card.hero, ...(card.tags || []).filter(tag => tag === card.hero)])].filter(Boolean));
  }
  function deriveQuick(video) {
    if (quickCache.has(video.bvid)) return quickCache.get(video.bvid);
    if (video.quick && Array.isArray(video.quick.hexes) && Array.isArray(video.quick.build) && video.quick.corePlay) {
      quickCache.set(video.bvid, video.quick);
      return video.quick;
    }
    const cards = cardsFor(video.bvid);
    const noise = heroNoise(video, cards);
    const generic = new Set(['生命值', '法强', '护甲穿透', '护甲', '实战', '叠钢', 'W', 'E', 'Q', 'R']);
    const hexCards = cards.filter(card => card.category === '海克斯');
    const buildCards = cards.filter(card => card.category === '出装');
    const playCards = cards.filter(card => card.category === '操作');
    const mechCards = cards.filter(card => card.category === '机制');
    const hexText = hexCards.map(card => [card.title, card.summary, ...(card.sections || []).flatMap(section => [section.heading || '', section.text || '', ...(section.items || [])])].join(' ')).join(' ');
    const hexPool = unique([
      ...hexCards.flatMap(card => (card.sections || []).flatMap(section => {
        const lead = firstSentence(section.text || '').replace(/[。！？!?]$/, '');
        return [/S|核心/.test(section.heading || '') && lead.length <= 12 ? lead : '', ...quotedNames(`${section.text || ''} ${(section.items || []).join(' ')}`)];
      })),
      ...hexCards.flatMap(card => (card.tags || []).filter(tag => !noise.has(tag) && !generic.has(tag) && tag.length >= 2))
    ]);
    const hexes = hexPool.sort((a, b) => {
      const score = name => (/S 级|核心/.test(hexText) && hexText.indexOf(name) >= 0 && hexText.indexOf(name) < hexText.indexOf('A 级') ? 0 : 1);
      return score(a) - score(b) || hexText.indexOf(a) - hexText.indexOf(b);
    }).slice(0, 6);
    const hexSet = new Set(hexes);
    const buildText = buildCards.map(card => [card.summary, ...(card.sections || []).flatMap(section => [section.text || '', ...(section.items || [])])].join(' ')).join(' ');
    const build = unique(buildCards.flatMap(card => (card.tags || []).filter(tag => !noise.has(tag) && !generic.has(tag) && !hexSet.has(tag) && tag.length >= 2)))
      .sort((a, b) => {
        const ia = buildText.indexOf(a); const ib = buildText.indexOf(b);
        return (ia < 0 ? 9999 : ia) - (ib < 0 ? 9999 : ib);
      }).slice(0, 8);
    const play = playCards[0] || mechCards[0] || cards[0];
    const corePlay = firstSentence(play ? play.summary : video.title) || video.title;
    const pitfallPool = [...playCards, ...buildCards, ...mechCards].map(card => `${card.summary} ${(card.sections || []).map(section => `${section.text || ''} ${(section.items || []).join(' ')}`).join(' ')}`).join(' ');
    const pitfallMatch = pitfallPool.match(/[^。！？!?]*(不要|避免|别急|不出|不建议|不能|怕|注意|天敌|避坑|不适用)[^。！？!?]*[。！？!?]?/);
    const pitfalls = (pitfallMatch ? pitfallMatch[0].trim() : firstSentence((mechCards[0] || play || {}).summary || video.versionNote || '按原片适用条件与注意点查看展开拆解。'));
    const quick = {
      hexes: hexes.length ? hexes : ['详见展开拆解中的海克斯原文'],
      build: build.length ? build : ['详见展开拆解中的装备原文'],
      corePlay,
      pitfalls
    };
    quickCache.set(video.bvid, quick);
    return quick;
  }
  function searchableIdea(item) {
    if (ideaSearchCache.has(item.id)) return ideaSearchCache.get(item.id);
    const sections = (item.sections || []).map(s => [s.heading, s.text || '', ...(s.items || [])].join(' '));
    const source = sourceFor(item);
    const parts = [item.title, item.summary || '', item.category || '', item.hero || '', item.mode || '', source.title, source.hero || '', source.bvid || '', source.published || '', authorName(source), ...platforms(source), ...(source.alsoSources || []).flatMap(s => [s.author || '', s.title || '']), source.mode || '', ...(item.tags || []), ...(item.aliases || []), ...(source.aliases || []), ...sections];
    const text = normalize([...parts, ...aliasText([item.hero, source.hero, item.title, source.title, ...(item.aliases || []), ...(source.aliases || []), ...(item.tags || [])])].join(' '));
    ideaSearchCache.set(item.id, text);
    return text;
  }
  function videoSearchText(video) {
    if (videoSearchCache.has(video.bvid)) return videoSearchCache.get(video.bvid);
    const extras = (video.alsoSources || []).flatMap(s => [s.author || '', s.title || '', s.platform || '', s.published || '']);
    const quick = video.quick ? [...(video.quick.hexes || []), ...(video.quick.build || []), video.quick.corePlay || '', video.quick.pitfalls || ''] : [];
    const parts = [video.title, video.hero || '', video.bvid || '', video.published || '', video.publishedDisplay || '', authorName(video), platformName(video), ...(video.aliases || []), ...extras, ...quick];
    const text = normalize([...parts, video.published.slice(5,10), video.published.slice(0,10), ...aliasText([video.hero, video.title, ...(video.aliases || [])])].join(' '));
    videoSearchCache.set(video.bvid, text);
    return text;
  }
  function comboSearchText(video) {
    if (comboSearchCache.has(video.bvid)) return comboSearchCache.get(video.bvid);
    const text = normalize([videoSearchText(video), ...cardsFor(video.bvid).map(searchableIdea)].join(' '));
    comboSearchCache.set(video.bvid, text);
    return text;
  }
  function matchesText(text) {
    return state.query.trim().split(/\s+/).filter(Boolean).every(term => textMatchesTerm(text, term));
  }
  function matchesIdea(item) { return matchesText(searchableIdea(item)); }
  function matchesVideo(video) { return matchesText(videoSearchText(video)); }
  function matchesCombo(video) { return matchesText(comboSearchText(video)); }
  function videoLabel(video) {
    return video ? `${video.published.slice(5,10)} · ${video.title}` : '全部视频';
  }
  function videoPickerMatches(video, query) {
    const terms = query.trim().split(/\s+/).filter(Boolean);
    if (!terms.length) return true;
    const text = videoSearchText(video);
    return terms.every(term => textMatchesTerm(text, term) || normalize(video.published).includes(normalize(term)) || String(video.bvid).toLowerCase().includes(term.trim().toLowerCase()));
  }
  function toast(message) {
    $('#toast').textContent = message;
    $('#toast').classList.add('show');
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => $('#toast').classList.remove('show'), 2200);
  }
  function persistSaved() {
    try { localStorage.setItem('talon-saved-v1', JSON.stringify([...state.saved])); }
    catch { toast('浏览器暂时无法保存收藏，本次打开期间仍可使用'); }
  }
  function savedCount() {
    let count = 0;
    state.saved.forEach(id => {
      if (ideasById.has(id) || videosByBvid.has(id) || (String(id).startsWith('combo:') && videosByBvid.has(String(id).slice(6)))) count += 1;
    });
    return count;
  }
  function isComboSaved(video) {
    if (state.saved.has(comboKey(video.bvid)) || state.saved.has(video.bvid)) return true;
    return cardsFor(video.bvid).some(card => state.saved.has(card.id));
  }
  function readRecent() {
    try {
      const list = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]');
      return Array.isArray(list) ? list.filter(Boolean).slice(0, 8) : [];
    } catch { return []; }
  }
  function rememberHero(hero) {
    if (!hero || hero === '全部' || !isListedHero(hero)) return;
    const next = [hero, ...readRecent().filter(item => item !== hero)].slice(0, 8);
    try { localStorage.setItem(RECENT_KEY, JSON.stringify(next)); } catch {}
  }
  function catalogHeroes() {
    return [...videosByHero.keys()].filter(isListedHero);
  }
  function generalHeroCount() {
    return (videosByHero.get(GENERAL_HERO) || []).length;
  }
  function heroLetter(hero) {
    if (!heroAliases) return hero.slice(0, 1).toUpperCase();
    const found = heroAliases.championsInText(hero)[0] || heroAliases.championsForAlias(hero)[0];
    return (found && found.letter) || '其他';
  }
  function setQuery(query) {
    state.query = query;
    state.visible = PAGE_SIZE;
    $('#search').value = query;
    const guessed = catalogHeroes().find(hero => queryVariants(query).some(variant => normalize(hero) === variant || textMatchesTerm(normalize(hero), query)));
    if (guessed) rememberHero(guessed);
    render();
  }
  function setView(view, clear = false) {
    state.view = view;
    state.category = '全部';
    state.visible = PAGE_SIZE;
    if (clear) { state.query = ''; state.hero = '全部'; state.video = '全部'; state.platform = '全部'; state.letter = ''; $('#search').value = ''; }
    if (typeof closeVideoPicker === 'function') closeVideoPicker();
    render();
  }
  function save(id) {
    const removing = state.saved.has(id);
    if (removing) state.saved.delete(id); else state.saved.add(id);
    persistSaved();
    toast(removing ? '已从收藏移除' : '已收藏，可从「我的收藏」随时调取');
    render();
    const detailSave = document.querySelector('[data-detail-save]');
    if (detailSave && detailSave.dataset.save === id) detailSave.textContent = `${state.saved.has(id) ? '★ 已收藏' : '☆ 收藏思路'}`;
  }
  function saveCombo(bvid) {
    const id = comboKey(bvid);
    const childIds = cardsFor(bvid).map(card => card.id);
    const comboSaved = state.saved.has(id) || state.saved.has(bvid);
    const childSaved = childIds.some(cardId => state.saved.has(cardId));
    if (comboSaved || childSaved) {
      state.saved.delete(id);
      state.saved.delete(bvid);
      childIds.forEach(cardId => state.saved.delete(cardId));
      persistSaved();
      toast('已从收藏移除');
    } else {
      state.saved.add(id);
      persistSaved();
      toast('已收藏，可从「我的收藏」随时调取');
    }
    render();
  }
  function card(item, index) {
    const selected = state.saved.has(item.id);
    const source = sourceFor(item);
    const keywords = item.tags.filter(t => ![item.hero, ...(source.aliases || [])].includes(t)).slice(0,3);
    return `<article class="idea-card" data-id="${item.id}" id="idea-${escape(item.id)}">
      <button class="card-image-btn" data-image="${item.id}" aria-label="放大${escape(item.title)}原片截图"><img src="${escape(item.image)}" alt="${escape(item.title)}：原片截图" loading="lazy" decoding="async"><span class="image-zoom">↗ 原片截图</span><span class="card-time">${escape(item.timeLabel)}</span></button>
      <div class="card-body"><div class="card-meta"><span class="category-label">${escape(item.category)} / ${escape(item.hero || source.hero || '综合')}</span><span class="card-index">${String(index + 1).padStart(2,'0')}</span><button class="save-btn ${selected?'saved':''}" data-save="${item.id}" aria-label="${selected?'取消收藏':'收藏'}${escape(item.title)}" aria-pressed="${selected}">${selected?'★':'☆'}</button></div>
      <button class="card-title" data-detail="${item.id}">${escape(item.title)}</button><p class="card-summary">${escape(item.summary)}</p><div class="source-mini">${escape(platforms(source).join(' / '))} · ${escape(authorName(source))} · ${escape(source.published.slice(5,10))} · ${escape(source.title)}</div><div class="card-tags">${keywords.map(tag=>`<span>${escape(tag)}</span>`).join('')}</div><div class="card-footer"><a href="${escape(sourceLink(item))}" target="_blank" rel="noopener noreferrer">${referenceLabel(item)}</a><button data-detail="${item.id}">展开思路 <span>↗</span></button></div></div></article>`;
  }
  function comboCard(video, index) {
    const cards = cardsFor(video.bvid);
    const quick = deriveQuick(video);
    const selected = isComboSaved(video);
    const hero = video.hero || cards[0]?.hero || '综合';
    return `<article class="combo-card" data-bvid="${escape(video.bvid)}" data-combo="${escape(comboKey(video.bvid))}">
      <div class="combo-head">
        <div>
          <div class="category-label">${escape(hero)} · ${escape(platforms(video).join(' / '))} · ${escape(authorName(video))}</div>
          <h3>${escape(video.title)}</h3>
          <p class="source-mini">${escape(video.published.slice(0,10))} · ${escape(video.bvid)} · ${cards.length} 段拆解</p>
        </div>
        <button class="save-btn ${selected?'saved':''}" data-save-combo="${escape(video.bvid)}" aria-label="${selected?'取消收藏':'收藏'}这套套路" aria-pressed="${selected}">${selected?'★':'☆'}</button>
      </div>
      <div class="combo-quick">
        <section><h4>必拿 / 推荐海克斯</h4><div class="quick-tags">${quick.hexes.map(tag => `<span>${escape(tag)}</span>`).join('')}</div></section>
        <section><h4>出装顺序</h4><p class="quick-build">${quick.build.map(escape).join(' → ')}</p></section>
        <section><h4>核心操作</h4><p>${escape(quick.corePlay)}</p></section>
        <section><h4>避坑 / 注意</h4><p>${escape(quick.pitfalls)}</p></section>
      </div>
      <details class="combo-details">
        <summary>展开原片拆解、截图与时间戳</summary>
        <div class="combo-detail-list">${cards.map(item => {
          const selectedCard = state.saved.has(item.id);
          return `<section class="combo-detail" id="idea-${escape(item.id)}">
            <div class="combo-detail-head"><strong>${escape(categoryNames[item.category] || item.category)}</strong><button class="save-btn ${selectedCard?'saved':''}" data-save="${item.id}" aria-pressed="${selectedCard}">${selectedCard?'★':'☆'}</button></div>
            <button class="card-title" data-detail="${item.id}">${escape(item.title)}</button>
            <p class="card-summary">${escape(item.summary)}</p>
            ${(item.sections || []).map(section => `<div class="detail-section"><h3>${escape(section.heading)}</h3>${section.text?`<p>${escape(section.text)}</p>`:''}${section.items?`<ul>${section.items.map(line=>`<li>${escape(line)}</li>`).join('')}</ul>`:''}</div>`).join('')}
            <button class="card-image-btn combo-shot" data-image="${item.id}" aria-label="放大${escape(item.title)}原片截图"><img src="${escape(item.image)}" alt="${escape(item.title)}：原片截图" loading="lazy" decoding="async"><span class="image-zoom">↗ 点击放大</span><span class="card-time">${escape(item.timeLabel)}</span></button>
            <div class="card-footer"><a href="${escape(sourceLink(item))}" target="_blank" rel="noopener noreferrer">${referenceLabel(item)}</a><button data-detail="${item.id}">查看完整思路 <span>↗</span></button></div>
          </section>`;
        }).join('')}</div>
      </details>
      <div class="combo-foot"><a href="${escape(video.url)}" target="_blank" rel="noopener noreferrer">打开原片 ↗</a><span>${String(index + 1).padStart(2,'0')}</span></div>
    </article>`;
  }
  function videoCard(video) {
    const count = cardsFor(video.bvid).length;
    const done = count > 0;
    return `<article class="video-card"><a class="video-thumb" href="${escape(video.url)}" target="_blank" rel="noopener noreferrer"><img loading="lazy" decoding="async" src="${escape(video.thumbnail)}" alt="${escape(video.title)}封面"><span class="video-state ${done?'done':''}">${done?'已整理':'待整理'}</span><span class="card-time">${time(video.duration)}</span></a><div class="video-body"><h3>${escape(video.title)}</h3><div class="meta"><span>${escape(platforms(video).join(" / "))} · ${escape(authorName(video))}</span><span>${escape(video.published.slice(0,10))}</span><span>${escape(video.hero || '机制 / 综合')}</span></div>${video.alsoSources?.length ? `<div class="source-alternates">${alternateLinks(video)}</div>` : ''}<div class="video-actions"><a href="${escape(video.url)}" target="_blank" rel="noopener noreferrer">打开${escape(platformName(video))}原视频 ↗</a>${done?`<button data-open-video="${video.bvid}">查看 ${count} 个思路 →</button>`:'<span>待整理</span>'}</div></div></article>`;
  }
  function videoPassesFilters(video) {
    const cards = cardsFor(video.bvid);
    const heroOk = state.hero === '全部' || video.hero === state.hero || cards.some(card => card.hero === state.hero);
    const platformOk = state.platform === '全部' || platforms(video).includes(state.platform);
    const videoOk = state.video === '全部' || video.bvid === state.video;
    const categoryOk = state.view === 'videos' || state.category === '全部' || cards.some(card => card.category === state.category);
    return heroOk && platformOk && videoOk && categoryOk;
  }
  function filteredCombos() {
    return videos.filter(video => isDone(video) && videoPassesFilters(video) && matchesCombo(video) && (state.view !== 'saved' || isComboSaved(video) || cardsFor(video.bvid).some(card => state.saved.has(card.id))));
  }
  function filteredVideos() {
    return videos.filter(video => videoPassesFilters(video) && matchesVideo(video));
  }
  function filteredSavedIdeas() {
    return ideas.filter(item => state.saved.has(item.id) && matchesIdea(item) && videoPassesFilters(sourceFor(item)));
  }
  function renderHeroPicker() {
    const heroes = catalogHeroes().sort((a, b) => a.localeCompare(b, 'zh-CN'));
    const recent = readRecent().filter(hero => heroes.includes(hero));
    $('#recent-heroes').hidden = !recent.length;
    $('#recent-hero-chips').innerHTML = recent.map(hero => `<button type="button" class="hero-chip ${state.hero===hero?'active':''}" data-hero-pick="${escape(hero)}">${escape(hero)}</button>`).join('');
    const popular = [...videosByHero.entries()].filter(([hero]) => isListedHero(hero)).sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0], 'zh-CN')).slice(0, 10);
    const generalCount = generalHeroCount();
    const generalChip = generalCount ? `<button type="button" class="hero-chip hero-chip-general ${state.hero===GENERAL_HERO?'active':''}" data-hero-pick="${GENERAL_HERO}">通用思路 <small>${generalCount}</small></button>` : '';
    $('#popular-hero-chips').innerHTML = `<button type="button" class="hero-chip ${state.hero==='全部'?'active':''}" data-hero-pick="全部">全部</button>` + generalChip + popular.map(([hero, list]) => `<button type="button" class="hero-chip ${state.hero===hero?'active':''}" data-hero-pick="${escape(hero)}">${escape(hero)} <small>${list.length}</small></button>`).join('');
    const letters = ['全部', ...unique(heroes.map(heroLetter)).sort()];
    $('#hero-letters').innerHTML = letters.map(letter => `<button type="button" class="letter-btn ${state.letter===letter?'active':''}" data-letter="${escape(letter)}">${escape(letter)}</button>`).join('');
    const visible = !state.letter ? [] : heroes.filter(hero => state.letter === '全部' || heroLetter(hero) === state.letter);
    $('#hero-grid').hidden = !visible.length;
    $('#hero-grid').innerHTML = visible.map(hero => `<button type="button" class="hero-grid-btn ${state.hero===hero?'active':''}" data-hero-pick="${escape(hero)}">${escape(hero)}</button>`).join('');
    $('#hero-picker-body').hidden = !state.heroPickerOpen;
    $('#hero-picker-toggle').textContent = state.heroPickerOpen ? '收起' : '展开';
    $('#hero-picker-toggle').setAttribute('aria-expanded', String(state.heroPickerOpen));
  }
  let loadObserver = null;
  function bindLoadMore(total) {
    const more = $('#load-more');
    const sentinel = $('#load-sentinel');
    more.hidden = state.visible >= total;
    if (loadObserver) loadObserver.disconnect();
    if (state.visible >= total) return;
    loadObserver = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        state.visible += PAGE_SIZE;
        render();
      }
    }, { rootMargin: '240px' });
    loadObserver.observe(sentinel);
  }
  function render() {
    const isVideo = state.view === 'videos';
    const isSaved = state.view === 'saved';
    const combos = isVideo ? [] : filteredCombos();
    const videoResults = isVideo ? filteredVideos() : [];
    const leftoverSaved = isSaved ? filteredSavedIdeas().filter(item => !combos.some(video => video.bvid === item.bvid)) : [];
    const results = isVideo ? videoResults : combos;
    const shown = results.slice(0, state.visible);
    $('#section-title').innerHTML = `${isVideo ? names.videos : isSaved ? names.saved : '局内速查'} <span>${String(results.length).padStart(2,'0')}</span>`;
    $('#breadcrumb').textContent = names[state.view];
    const count = savedCount();
    $('#saved-count').textContent = String(count).padStart(2,'0');
    $('#thumb-saved-count').textContent = String(count);
    $('[data-view="ideas"] .count').textContent = String(ideas.length).padStart(2,'0');
    $('[data-view="videos"] .count').textContent = String(videos.length).padStart(2,'0');
    $('#clear-search').hidden = !state.query;
    $('#catalog-toggle').innerHTML = isVideo ? '返回思路图鉴 <span>↗</span>' : '查看全部视频 <span>↗</span>';
    $('#search').placeholder = isVideo ? '搜索视频标题、英雄名、拼音首字母或玩法关键词…' : '搜索英雄、拼音首字母、海克斯、装备或玩法…';
    document.querySelectorAll('[data-view]').forEach(button => button.classList.toggle('active', button.dataset.view === state.view));
    document.querySelector('.filters').hidden = isVideo;
    const videoCount = isVideo ? videoResults.length : combos.length;
    $('#result-caption').textContent = isVideo ? `${videoResults.length} 组视频 · ${videoResults.filter(isDone).length} 组已整理` : isSaved ? `${combos.length} 套收藏套路` : `${videoCount} 组套路 · ${combos.reduce((sum, video) => sum + cardsFor(video.bvid).length, 0)} 个拆解`;
    document.querySelector('.filter-bar').style.justifyContent = isVideo ? 'flex-end' : '';
    document.querySelectorAll('[data-category]').forEach(button => button.classList.toggle('active', button.dataset.category === state.category));
    $('[data-category="全部"] span').textContent = ideas.length;
    $('#hero-filter').value = state.hero;
    $('#video-filter').value = state.video;
    $('#video-picker-label').textContent = videoLabel(videosByBvid.get(state.video));
    $('#platform-filter').value = state.platform;
    $('#results').classList.toggle('video-grid', isVideo);
    $('#results').classList.toggle('combo-grid', !isVideo);
    $('#results').classList.toggle('idea-grid', true);
    renderHeroPicker();
    if (shown.length || leftoverSaved.length) {
      $('#results').innerHTML = (isVideo ? shown.map(videoCard) : shown.map(comboCard)).join('') + leftoverSaved.map((item, index) => card(item, index)).join('');
    } else {
      const emptySaved = isSaved && !savedCount();
      $('#results').innerHTML = `<div class="empty-state"><div class="empty-icon">${emptySaved?'☆':'⌕'}</div><h3>${emptySaved?'把想玩的套路留在这里':'没有匹配的思路'}</h3><p>${emptySaved?'点击套路卡或原拆解的星标，下次直接从这里调取。旧收藏的单卡 ID 仍会显示。':'可以换个英雄别名、拼音首字母、海克斯或装备名称，或重置英雄和视频筛选。'}</p><button data-empty-action="reset">查看全部思路</button></div>`;
    }
    bindLoadMore(results.length);
  }
  function enlarge(item) {
    $('#enlarged-image').src = item.fullImage;
    $('#enlarged-image').alt = `${item.title} · ${authorName(sourceFor(item))}原片截图`;
    $('#image-caption').textContent = `${authorName(sourceFor(item))} · ${platformName(sourceFor(item))} · 截图 ${time(Math.floor(item.imageTime ?? item.time))}`;
    $('#image-dialog').showModal();
  }
  function openDetail(id, updateHash = true) {
    const item = ideasById.get(id);
    if (!item) return;
    state.current = item;
    const source = sourceFor(item);
    $('#detail-content').innerHTML = `<div class="detail-header"><div class="eyebrow">${escape(item.hero || source.hero || '综合')} / ${escape(item.category)} <span>· 原片 ${escape(item.timeLabel)}</span></div><button class="close-btn" data-close-detail aria-label="关闭思路详情">×</button></div><div class="detail-layout"><div class="detail-visual"><button class="detail-img-btn" data-image="${item.id}" aria-label="查看完整原片截图"><img src="${escape(item.image)}" alt="${escape(item.title)}原片截图" loading="lazy" decoding="async"><span class="image-zoom">↗ 点击放大</span></button><p>原作：${escape(authorName(source))} · ${escape(platformName(source))}<br>${escape(source.published.slice(0,10))} · 视频 ${time(source.duration)}<br>${escape(source.title)}<br>截图取自对应片段，点击查看完整画面。</p><a class="source-action" href="${escape(sourceLink(item))}" target="_blank" rel="noopener noreferrer">${platformName(source) === 'B站' ? `▷ 跳到原片 ${time(item.time)} ↗` : `▷ 打开小红书 · 参考 ${time(item.time)} ↗`}</a></div><div class="detail-text"><h2>${escape(item.title)}</h2><p class="version-note">${escape(item.versionNote || source.versionNote || '按原片日期整理；未做当前版本游戏实测。')}</p><p class="detail-summary">${escape(item.summary)}</p>${item.sections.map(section=>`<section class="detail-section"><h3>${escape(section.heading)}</h3>${section.text?`<p>${escape(section.text)}</p>`:''}${section.items?`<ul>${section.items.map(line=>`<li>${escape(line)}</li>`).join('')}</ul>`:''}</section>`).join('')}<div class="reference-list"><h3>思路参考 · 回到原片核对</h3>${[...item.references, ...(source.alsoSources || []).map(s => ({label: `${s.platform}${s.relation || '补充出处'} · ${s.author} · ${s.published.slice(0,10)}`, url: s.url}))].map(ref=>`<a href="${escape(ref.url)}" target="_blank" rel="noopener noreferrer"><span>${Number.isFinite(ref.time) ? time(ref.time) : '出处'}</span> &nbsp; ${escape(ref.label.replace(/^\d{2}:\d{2}\s*/, ''))} ↗</a>`).join('')}</div></div></div><div class="detail-bottom"><button data-detail-save data-save="${item.id}">${state.saved.has(item.id)?'★ 已收藏':'☆ 收藏思路'}</button><button data-copy="${item.id}">复制思路摘要</button><button data-next="${item.id}">下一个思路 →</button></div>`;
    if (!$('#detail-dialog').open) $('#detail-dialog').showModal();
    $('#detail-dialog').scrollTop = 0;
    if (updateHash) history.replaceState(null, '', `#idea-${item.id}`);
  }
  function openInfo(sources = false) {
    $('#info-content').innerHTML = sources ? `<div class="eyebrow muted">SOURCES & NOTES</div><h2>每个思路，都有来处。</h2><h3>内容来源</h3><p>以<a href="https://space.bilibili.com/434873769/upload/video" target="_blank" rel="noopener noreferrer">太农712 的 B 站视频 ↗</a>为基础，补充用户指定的 B 站与小红书创作者视频。默认批量范围为 2026 年 10 月 13 日起；另按用户指定补录 10 月 9 日原片。截至 12 月 29 日，已核对 ${videos.length} 组公开视频（同主题与跨平台补充出处合并），共 ${ideas.length} 个图文拆解。</p><p>根据各原片配音、画面字幕、装备和海克斯画面归纳；每张思路卡都保留对应原视频、时间点与实际截图。未公开、已删除或未被索引的视频不在这份清单内。</p><h3>不同日期与模式</h3><p>作者评级、数值和机制均按原视频保留；本页未做当前版本游戏实测。自定义测试、版本改动、Bug 或触发限制会在对应思路中说明，请结合原片日期使用。</p><h3>图片与交互参考</h3><ul><li>截图与封面来自对应原视频，版权归原作者及相关权利方。</li><li>背景原画来自 <a href="https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Pantheon_0.jpg" target="_blank" rel="noopener noreferrer">Riot Games / Data Dragon ↗</a>。</li><li>检索与分类逻辑参考 <a href="https://www.bilibili.com/blackboard/era/bpQtFXp5di6uI4BZ.html" target="_blank" rel="noopener noreferrer">海斗活动页面 ↗</a>。</li></ul>` : `<div class="eyebrow muted">QUICK START</div><h2>想玩什么，直接搜。</h2><h3>快速调取</h3><p>按 ⌘ K、Ctrl K 或 / 聚焦搜索框。支持英雄别名、拼音首字母、海克斯和装备名称；用空格组合多个关键词。搜「ps」「潘森」「mw」「蛮王」「fn」「风女」都能对上同一英雄。</p><h3>先选英雄，再看搭配</h3><p>首屏英雄秒选格可按最近、热门和首字母定位。原有「全部视频」搜索面板和平台筛选收在折叠区。「视频目录」中的「查看思路」会直接筛出该条视频的套路卡。</p><h3>局内一屏速查</h3><p>主列表按视频合并为套路卡，首屏直接看到推荐海克斯、出装顺序、核心操作和避坑注意。展开后可看原拆解、截图和时间戳；旧链接 #idea-编号 仍会打开对应思路。</p><h3>常用思路留在手边</h3><p>点击 ☆ 可收藏整套套路或原来的单卡。收藏保存在当前浏览器的 talon-saved-v1 中，旧收藏继续可用。</p>`;
    $('#info-dialog').showModal();
  }
  document.addEventListener('click', async event => {
    const pick = event.target.closest('[data-hero-pick]');
    if (pick) {
      state.hero = pick.dataset.heroPick;
      state.video = '全部';
      state.visible = PAGE_SIZE;
      rememberHero(state.hero);
      render();
      return;
    }
    const letter = event.target.closest('[data-letter]');
    if (letter) { state.letter = letter.dataset.letter; renderHeroPicker(); return; }
    const thumb = event.target.closest('[data-thumb]');
    if (thumb) {
      if (thumb.dataset.thumb === 'search') { $('#search').focus(); $('#search').select(); $('#search-panel').scrollIntoView({ block: 'start' }); }
      if (thumb.dataset.thumb === 'heroes') { state.heroPickerOpen = true; renderHeroPicker(); $('#hero-picker').scrollIntoView({ block: 'start' }); }
      if (thumb.dataset.thumb === 'saved') setView('saved', false);
      if (thumb.dataset.thumb === 'top') window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const button = event.target.closest('button');
    if (!button) return;
    if (button.dataset.view) setView(button.dataset.view, true);
    if (button.dataset.category) { state.category = button.dataset.category; state.visible = PAGE_SIZE; render(); }
    if (button.dataset.query) setQuery(button.dataset.query);
    if (button.dataset.saveCombo) saveCombo(button.dataset.saveCombo);
    if (button.dataset.save) save(button.dataset.save);
    if (button.dataset.detail) openDetail(button.dataset.detail);
    if (button.dataset.image) enlarge(ideasById.get(button.dataset.image));
    if (button.hasAttribute('data-close-detail')) $('#detail-dialog').close();
    if (button.dataset.openVideo) {setView('ideas',true);state.video = button.dataset.openVideo;render();$('.workspace').scrollIntoView({block:'start'});}
    if (button.dataset.action === 'all') setView('ideas',true);
    if (button.dataset.emptyAction) { if (button.dataset.emptyAction === 'videos') setView('videos'); else setView('ideas', true); }
    if (button.dataset.next) { const visible = ideas.filter(matchesIdea); const list = visible.some(i=>i.id===button.dataset.next) ? visible : ideas; const n = (list.findIndex(i=>i.id===button.dataset.next)+1)%list.length; openDetail(list[n].id); }
    if (button.dataset.copy) {
      const item = ideasById.get(button.dataset.copy);
      const text = `${item.title}\n${item.summary}\n\n${item.sections.map(s=>s.heading+'\n'+(s.text||s.items.map(t=>'• '+t).join('\n'))).join('\n\n')}\n\n来源：${authorName(sourceFor(item))}（${platformName(sourceFor(item))}）《${sourceFor(item).title}》\n${item.references[0].url}${(sourceFor(item).alsoSources || []).map(s => `\n${s.platform}补充出处：${s.url}`).join('')}`;
      try { await navigator.clipboard.writeText(text); toast('已复制思路与原片链接'); }
      catch { const area = document.createElement('textarea'); area.value=text; area.style.cssText='position:fixed;inset:0;opacity:0'; document.body.append(area);area.select();const ok=document.execCommand('copy');area.remove();toast(ok?'已复制思路与原片链接':'复制不可用，可选择详情文字手动复制'); }
    }
  });
  $('#search').addEventListener('input', event => { state.query = event.target.value; state.visible = PAGE_SIZE; render(); });
  $('.brand').addEventListener('click', event => {event.preventDefault();setView('ideas',true);$('.brand').focus();});
  $('#clear-search').addEventListener('click',()=> {setQuery('');$('#search').focus();});
  $('#catalog-toggle').addEventListener('click',()=>setView(state.view==='videos'?'ideas':'videos',true));
  $('#help-btn').addEventListener('click',()=>openInfo());
  $('#sources-btn').addEventListener('click',()=>openInfo(true));
  $('#close-image').addEventListener('click',()=>$('#image-dialog').close());
  $('#close-info').addEventListener('click',()=>$('#info-dialog').close());
  $('#intro-toggle').addEventListener('click', () => {
    const hero = $('#hero-intro');
    const open = hero.hidden;
    hero.hidden = !open;
    $('#intro-toggle').setAttribute('aria-expanded', String(open));
  });
  $('#hero-picker-toggle').addEventListener('click', () => { state.heroPickerOpen = !state.heroPickerOpen; renderHeroPicker(); });
  $('#load-more').addEventListener('click', () => { state.visible += PAGE_SIZE; render(); });
  document.addEventListener('keydown', event => {
    const editing = event.target.matches('input,textarea,[contenteditable="true"]');
    if ((event.key.toLowerCase()==='k'&&(event.metaKey||event.ctrlKey)) || (event.key==='/'&&!editing)) {
      if (document.querySelector('dialog[open]')) return;
      event.preventDefault();$('#search').focus();$('#search').select();
    }
  });
  document.querySelectorAll('dialog').forEach(dialog => dialog.addEventListener('click',event=>{ if(event.target===dialog){const b=dialog.getBoundingClientRect();if(event.clientX<b.left||event.clientX>b.right||event.clientY<b.top||event.clientY>b.bottom)dialog.close();}}));
  $('#detail-dialog').addEventListener('close',()=>{if(location.hash.startsWith('#idea-'))history.replaceState(null,'',location.pathname+location.search);});
  window.addEventListener('hashchange',()=>{if(location.hash.startsWith('#idea-'))openDetail(location.hash.slice(6),false);});
  $('#hero-filter').innerHTML = '<option value="全部">全部英雄</option>' + (generalHeroCount() ? `<option value="${GENERAL_HERO}">通用思路（基石通用基础思路）</option>` : '') + catalogHeroes().map(hero=>`<option value="${escape(hero)}">${escape(hero)}</option>`).join('');
  const videoPicker = {
    open: false,
    query: '',
    active: 0,
    options: []
  };
  function closeVideoPicker() {
    videoPicker.open = false;
    $('#video-picker-panel').hidden = true;
    $('#video-picker-toggle').setAttribute('aria-expanded', 'false');
  }
  function renderVideoPickerList() {
    const query = videoPicker.query;
    const matched = videos.filter(video => videoPickerMatches(video, query));
    videoPicker.options = [{ value: '全部', label: '全部视频', meta: '不限视频' }, ...matched.map(video => ({ value: video.bvid, label: videoLabel(video), meta: `${video.hero || '综合'} · ${authorName(video)}` }))];
    if (videoPicker.active >= videoPicker.options.length) videoPicker.active = Math.max(0, videoPicker.options.length - 1);
    $('#video-picker-list').innerHTML = videoPicker.options.map((option, index) => `<li role="option" id="video-option-${index}" data-video-option="${escape(option.value)}" aria-selected="${option.value === state.video}" class="${index === videoPicker.active ? 'active' : ''} ${option.value === state.video ? 'selected' : ''}"><span>${escape(option.label)}</span><small>${escape(option.meta)}</small></li>`).join('');
    $('#video-picker-empty').hidden = matched.length > 0 || !query.trim();
    $('#video-picker-clear').hidden = !query;
    const active = $(`#video-option-${videoPicker.active}`);
    if (active) active.scrollIntoView({ block: 'nearest' });
  }
  function openVideoPicker() {
    videoPicker.open = true;
    videoPicker.query = '';
    $('#video-picker-query').value = '';
    videoPicker.active = Math.max(0, ['全部', ...videos.map(v => v.bvid)].indexOf(state.video));
    $('#video-picker-panel').hidden = false;
    $('#video-picker-toggle').setAttribute('aria-expanded', 'true');
    renderVideoPickerList();
    $('#video-picker-query').focus();
  }
  function chooseVideo(value) {
    state.video = value;
    state.hero = '全部';
    closeVideoPicker();
    render();
    $('#video-picker-toggle').focus();
  }
  $('#video-picker-toggle').addEventListener('click', event => {
    event.stopPropagation();
    if (videoPicker.open) closeVideoPicker(); else openVideoPicker();
  });
  $('#video-picker-query').addEventListener('input', event => {
    videoPicker.query = event.target.value;
    videoPicker.active = videoPicker.query.trim() ? 1 : 0;
    renderVideoPickerList();
    if (videoPicker.active >= videoPicker.options.length) videoPicker.active = 0;
    renderVideoPickerList();
  });
  $('#video-picker-clear').addEventListener('click', event => {
    event.stopPropagation();
    videoPicker.query = '';
    $('#video-picker-query').value = '';
    videoPicker.active = 0;
    renderVideoPickerList();
    $('#video-picker-query').focus();
  });
  $('#video-picker-list').addEventListener('click', event => {
    const option = event.target.closest('[data-video-option]');
    if (option) chooseVideo(option.dataset.videoOption);
  });
  $('#video-picker-panel').addEventListener('keydown', event => {
    if (event.key === 'Escape') { event.preventDefault(); closeVideoPicker(); $('#video-picker-toggle').focus(); }
    if (event.key === 'ArrowDown') { event.preventDefault(); videoPicker.active = Math.min(videoPicker.options.length - 1, videoPicker.active + 1); renderVideoPickerList(); }
    if (event.key === 'ArrowUp') { event.preventDefault(); videoPicker.active = Math.max(0, videoPicker.active - 1); renderVideoPickerList(); }
    if (event.key === 'Enter') { event.preventDefault(); const option = videoPicker.options[videoPicker.active]; if (option) chooseVideo(option.value); }
  });
  document.addEventListener('click', event => {
    if (videoPicker.open && !event.target.closest('#video-picker')) closeVideoPicker();
  });
  $('#hero-filter').addEventListener('change',e=>{state.hero=e.target.value;state.video='全部';state.visible=PAGE_SIZE;rememberHero(state.hero);closeVideoPicker();render();});
  $('#platform-filter').addEventListener('change',e=>{state.platform=e.target.value;state.visible=PAGE_SIZE;render();});
  $('#reset-filters').addEventListener('click',()=>{closeVideoPicker();setView(state.view,true);});
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }
  render();
  if (location.hash.startsWith('#idea-')) openDetail(location.hash.slice(6),false);
})();
