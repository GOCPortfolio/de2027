/* =====================================================================
   ONE CONFIG OBJECT: everything you may want to change lives here.
   The app code below the CONFIG should never need editing.
   ===================================================================== */
const CONFIG = {
  site: {
    // TODO: replace with your real address once you know it (also update the 4 tags in index.html).
    url: 'https://gocportfolio.github.io/de2027/',
    guestParam: 'guest'
  },
  hashtag: '#DE2027',
  tagline: 'Two hearts, one journey, a lifetime of love',
  verse: { text: '“He has made everything beautiful in its time. Also, he has put eternity into man’s heart…”', ref: 'Ecclesiastes 3:11' },
  cardClosing: 'Your presence will make our day more special',
  seal: 'D&E',
  bride: {
    short: 'CID', title: 'Miss', given: 'Chinyere Dorothy', surname: 'Igodo',
    parents: 'Daughter of His Honour Agwu K. Igodo and Lady Theresa K. Igodo',
    origin: 'of Ibinaji Kingdom, Amaeke Abam, Abia State'
  },
  groom: {
    short: 'Nze', title: 'Mr', given: 'Chigbo Emmanuel', surname: 'Omumuawuike',
    parents: 'Son of the Late Mr Oliver Omumuawuike (Dr. Jim Brown) and Mrs Ezinne Gladys Okereke',
    origin: 'of Umunomo Ihitteaforukwu, Ahiazu Mbaise, Imo State'
  },
  date: {
    iso: '2027-01-06T10:00:00+01:00',          // exact start, with the Lagos (UTC+1) offset
    durationHours: 8,
    display: 'Wednesday, 6th January 2027',
    time: '10:00 AM',
    tz: 'Africa/Lagos',
    place: 'Ahiazu Mbaise & Amaeke Abam'
  },
  calendar: {
    title: "CID & Nze's Wedding",
    fileName: 'CID-and-Nze-wedding.ics',
    description: 'Join us as we celebrate our union in marriage. #DE2027'
  },
  venues: [
    {
      label: 'Church Wedding',
      name: 'St. James Anglican Church',
      sub: 'Ihitteaforukwu, Ahiazu Mbaise',
      when: 'Wednesday, 6th January 2027 · 10:00 AM',
      time: '10:00 AM',
      address: 'St. James Anglican Church, Ihitteaforukwu, Ahiazu Mbaise',
      mapQuery: 'St. James Anglican Church Ihitteaforukwu Ahiazu Mbaise', // TODO: paste the exact Google Maps address when you have it
      mapsUrl: ''                                                         // optional: paste a full Google Maps link here to override
    },
    {
      label: 'Traditional Wedding & Reception',
      name: "His Honour Igodo's Compound",
      sub: 'Amaeke Abam, Abia State',
      when: 'Wednesday, 6th January 2027 · 2:00 PM',
      time: '2:00 PM',
      address: 'HMVG+VWX, Amaeke Abam 442107, Abia',
      mapQuery: 'HMVG+VWX, Amaeke Abam 442107, Abia',
      mapsUrl: ''
    }
  ],
  colours: [
    { name: 'Emerald Green', hex: '#50C878' },
    { name: 'Ivory', hex: '#FFFFF0' },
    { name: 'Royal Gold', hex: '#F5BD02', metallic: true }
  ],
  hero: {
    interval: 6000,
    slides: [
      { src: 'assets/hero-1.webp', alt: 'CID and Nze standing together in a dark studio' },
      { src: 'assets/hero-2.webp', alt: 'CID and Nze seated close together in white tops and jeans' },
      { src: 'assets/hero-3.webp', alt: 'CID and Nze holding hands in matching blue outfits' }
    ]
  },
  footerPhoto: { src: 'assets/story-3.webp', alt: 'CID and Nze in an embrace against warm wood panelling' },
  gallery: [   // full photo, small thumbnail, size of the full photo, caption
    { src: 'assets/g1.webp', thumb: 'assets/g1-sm.webp', w: 1000, h: 1378, tw: 520, th: 716, alt: "CID playfully covering Nze's eyes" },
    { src: 'assets/g2.webp', thumb: 'assets/g2-sm.webp', w: 1000, h: 1407, tw: 520, th: 732, alt: "CID and Nze smiling together in a bright white studio" },
    { src: 'assets/g3.webp', thumb: 'assets/g3-sm.webp', w: 1000, h: 1389, tw: 520, th: 722, alt: "CID and Nze in black outfits against warm wood panelling" },
    { src: 'assets/g4.webp', thumb: 'assets/g4-sm.webp', w: 1000, h: 1250, tw: 520, th: 650, alt: "Nze standing beside CID, who is seated, in a dark studio" },
    { src: 'assets/g5.webp', thumb: 'assets/g5-sm.webp', w: 1000, h: 1499, tw: 520, th: 780, alt: "Portrait of CID in a blue gele and sequin dress" },
    { src: 'assets/g6.webp', thumb: 'assets/g6-sm.webp', w: 1000, h: 1428, tw: 520, th: 743, alt: "CID and Nze holding hands in matching blue outfits" },
    { src: 'assets/g7.webp', thumb: 'assets/g7-sm.webp', w: 1000, h: 1473, tw: 520, th: 766, alt: "CID and Nze seated close together in white tops and jeans" },
    { src: 'assets/g8.webp', thumb: 'assets/g8-sm.webp', w: 1000, h: 1282, tw: 520, th: 667, alt: "CID and Nze standing together in a dark studio" }
  ],
  father: { label: '', name: '', role: '' },   // leave empty to hide the "Father of the Day" section
  story: {
    intro: 'Our story began with nothing magical, just a simple hello, filled with fear, distance and uncertainty, yet somehow we found reasons to choose each other.',
    moments: [
      { label: 'The beginning', title: 'A simple hello', text: 'Started with a simple hello', photo: 'assets/story-1.webp' },
      { label: 'The friendship', title: 'From hello to friendship', text: 'That hello grew into conversations, conversations blossomed into friendship', photo: 'assets/story-2.webp' },
      { label: 'The love', title: 'A love built to last', text: 'and friendship gradually became a love built on thoughtfulness, sacrifices and difficult decisions.', photo: 'assets/story-3.webp' }
    ],
    closing: 'We may not have had a perfect journey, but we found something that felt right, and today, that love has brought us here, ready to turn our beautiful story into forever as husband and wife.'
  },
  toast: {
    title: 'A Toast To Our Love',
    lines: [
      'To the simple hello that started it all, the conversations that brought us closer, the friendship that gave us a foundation, and the love that made us choose each other despite the distance, fears and uncertainties.',
      'To the imperfect moments, the difficult decisions, the sacrifices, the laughter and every little thing that made our journey ours.',
      'May we never stop choosing each other, may our love grow deeper with every passing year, and may we always find friendship in our marriage, peace in our home and joy in our togetherness.',
      "Here's to us, to forever, and to a lifetime of writing our beautiful story together. Cheers to becoming husband and wife!"
    ]
  },
  rsvp: {
    endpoint: 'https://script.google.com/macros/s/AKfycbw-WDK5UXdHKQjorKCBmOzaGsV4SD963HJ8j_IXUOROZ5B2yL2dEgGi_FvlP4x6BIMp/exec',
    maxGuests: 10,
    qr: true,              // give every accepting guest a unique QR entry pass
    codePrefix: 'DE27'
  },
  contact: {
    phones: ['07039229960', '08030920002', '08038094818', '08141310637'],
    whatsapp: '2348038094818',        // international format, no +. Used by the WhatsApp RSVP button
    person: { label: 'Our wedding contact', phone: '08141310637' }
  },
  gifts: {
    message: 'Your presence is the greatest gift of all. Should you wish to bless us further, you may do so with the account below. Thank you for your love and generosity.',
    bank: 'Access Bank', name: 'Igodo Chinyere', number: '1560613897'
  },
  faq: [
    { q: 'What is the dress code?', type: 'dress' },
    { q: 'Where can I park?', a: 'Parking information will be shared closer to the day. Please call our wedding contact if you need help.' },   // TODO: confirm
    { q: 'Where can I stay?', a: 'Accommodation suggestions will be shared closer to the day. Please call our wedding contact if you need help.' }, // TODO: confirm
    { q: 'Who can I contact?', type: 'contact' },
    { q: 'Who created this beautiful wedding website?', type: 'creator',
      a: 'This website was proudly designed by G.O.C | Brand Strategist × AI, where we create beautiful, personalized digital wedding experiences.',
      a2: "Planning your wedding? Let's create yours too!",
      cta: 'Chat with us on WhatsApp (+2348027134537)', ctaUrl: 'https://wa.me/2348027134537' }
  ],
  vendors: [   // add more as: { role: 'Photography', name: 'Studio name' }
    { role: 'Cakes & Surprises', name: 'Kathy Cakes and Surprises' },
    { role: 'Master of Ceremonies', name: 'MC Achara Man' },
    { role: 'Live Band', name: 'Blessed Assurance Band, Port Harcourt' },
    { role: 'Catering', name: "Nk's Catering Services" },
    { role: 'Website Design', name: 'G.O.C | Brand Strategist × AI', url: 'https://wa.me/2348027134537' }
  ],
  footer: { thanks: 'Thank you for being part of our story. We cannot wait to celebrate with you.', values: 'Family · Tradition · Love · A Beautiful Beginning', motto: 'Rooted in Culture, United in Love Forever' },
  share: { message: 'You are invited to the wedding of CID & Nze, Wednesday, 6th January 2027. #DE2027' },
  music: { src: 'assets/music.mp3', volume: 0.6 }
};

/* =====================================================================
   APP CODE (no need to edit below this line)
   ===================================================================== */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { return null; } }
  function get(path) { return path.split('.').reduce(function (o, k) { return o == null ? o : o[k]; }, CONFIG); }
  function el(tag, cls, text, attrs) {
    var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text;
    if (attrs) for (var k in attrs) n.setAttribute(k, attrs[k]);
    return n;
  }
  var B = CONFIG.bride, G = CONFIG.groom;
  var names = B.short + ' & ' + G.short;
  var qs = new URLSearchParams(location.search);
  var guest = (qs.get(CONFIG.site.guestParam) || '').trim().slice(0, 60);
  var toastT;
  function toast(msg) { var t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove('show'); }, 2400); }
  function siteUrl() { var u = CONFIG.site.url; return u.replace(/\/?$/, '/'); }

  /* ---------- fill data-cfg text ---------- */
  $$('[data-cfg]').forEach(function (n) { var v = get(n.getAttribute('data-cfg')); if (v != null) n.textContent = v; });
  document.title = names + ' | ' + CONFIG.hashtag;
  if (!CONFIG.father.name) $('#father').hidden = true; else $('#father').hidden = false;

  /* ---------- seal artwork ---------- */
  var sealN = 0;
  function sealSVG(text) {
    var id = 'sg' + (++sealN), pts = [], i, a, r;
    for (i = 0; i < 180; i++) { a = i / 180 * Math.PI * 2; r = 45 + 3 * Math.cos(a * 24); pts.push((50 + r * Math.cos(a)).toFixed(2) + ',' + (50 + r * Math.sin(a)).toFixed(2)); }
    return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" focusable="false"><defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe9a0"/><stop offset=".5" stop-color="#f5bd02"/><stop offset="1" stop-color="#b98700"/></linearGradient></defs>' +
      '<polygon points="' + pts.join(' ') + '" fill="url(#' + id + ')"/><circle cx="50" cy="50" r="34" fill="none" stroke="#7a5a00" stroke-opacity=".55" stroke-width="1.2"/><circle cx="50" cy="50" r="31" fill="none" stroke="#fff4c4" stroke-opacity=".5" stroke-width=".8"/>' +
      '<text x="50" y="58" text-anchor="middle" font-family="Cinzel,Georgia,serif" font-size="' + (text.length > 3 ? 17 : 21) + '" font-weight="600" fill="#06301f">' + text.replace(/&/g, '&amp;') + '</text></svg>';
  }
  $$('.seal-half').forEach(function (h) { h.innerHTML = sealSVG(CONFIG.seal); });
  $('#footBadge').innerHTML = sealSVG(CONFIG.seal);

  /* ---------- guest greeting ---------- */
  if (guest) {
    ['#introGuest', '#cardGuest'].forEach(function (s) { var n = $(s); n.textContent = 'Dear ' + guest; n.hidden = false; });
    $('#fName').value = guest;
  }

  /* ---------- music ---------- */
  var audio = null, muted = store('de27-muted') === '1', fadeT;
  var sBtn = $('#soundBtn');
  function syncSound() { var on = !muted; sBtn.classList.toggle('is-off', !on); sBtn.setAttribute('aria-pressed', String(!on)); sBtn.setAttribute('aria-label', on ? 'Turn music off' : 'Turn music on'); }
  function fadeTo(v, done) {
    clearInterval(fadeT);
    fadeT = setInterval(function () {
      var d = v - audio.volume;
      if (Math.abs(d) < 0.04) { audio.volume = v; clearInterval(fadeT); if (done) done(); } else audio.volume = Math.max(0, Math.min(1, audio.volume + Math.sign(d) * 0.04));
    }, 80);
  }
  function playMusic() {
    if (!audio) { audio = new Audio(CONFIG.music.src); audio.loop = true; audio.preload = 'auto'; }
    audio.volume = 0;
    var p = audio.play();
    if (p && p.then) p.then(function () { fadeTo(CONFIG.music.volume); }).catch(function () {});
  }
  function startMusic() { if (!muted) playMusic(); }
  sBtn.addEventListener('click', function () {
    muted = !muted; store('de27-muted', muted ? '1' : '0'); syncSound();
    if (muted) { if (audio) fadeTo(0, function () { audio.pause(); }); } else playMusic();
  });
  syncSound();

  /* ---------- envelope intro ---------- */
  var intro = $('#intro'), seal = $('#seal'), env = $('#env'), card = $('#envCard'), site = $('#site');
  var opened = false, done = false;
  function lock(on) {
    document.documentElement.classList.toggle('intro-lock', on);
    if (on) site.setAttribute('inert', ''); else site.removeAttribute('inert');
  }
  function endIntro() {
    if (done) return; done = true;
    intro.classList.add('is-gone');
    setTimeout(function () { intro.hidden = true; lock(false); var m = $('#main'); m.setAttribute('tabindex', '-1'); m.focus({ preventScroll: true }); window.scrollTo(0, 0); }, reduce ? 300 : 550);
  }
  function burst() {
    var box = $('#sealSpark');
    for (var i = 0; i < 16; i++) {
      var s = el('i'), a = (i / 16) * Math.PI * 2 + Math.random() * 0.3, d = 50 + Math.random() * 70;
      box.appendChild(s);
      s.animate([{ transform: 'translate(0,0) scale(1)', opacity: 1 }, { transform: 'translate(' + Math.cos(a) * d + 'px,' + Math.sin(a) * d + 'px) scale(0)', opacity: 0 }], { duration: 700 + Math.random() * 300, easing: 'cubic-bezier(.2,.8,.3,1)', fill: 'forwards' });
    }
  }
  function openEnvelope() {
    if (opened) return; opened = true;
    startMusic();
    $('#introHint').style.display = 'none';
    if (reduce) { endIntro(); return; }
    var T = function (ms, fn) { setTimeout(fn, ms); };
    seal.classList.add('press'); seal.blur();
    T(200, function () { seal.classList.add('crack'); burst(); $('#envFlowers').classList.add('away'); });
    T(520, function () { env.classList.add('open'); });
    T(1350, function () {
      var h = card.offsetHeight, y = card.offsetTop + h * 0.1;
      card.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(' + (-y) + 'px)' }], { duration: 800, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'forwards' });
    });
    T(2200, function () {
      var w = card.offsetWidth, h = card.offsetHeight, r = card.getBoundingClientRect();
      intro.appendChild(card);
      card.style.cssText = 'position:fixed;left:' + r.left + 'px;top:' + r.top + 'px;width:' + w + 'px;height:' + h + 'px;margin:0;bottom:auto;z-index:20;';
      card.getAnimations().forEach(function (a) { a.cancel(); });
      var s = Math.min(innerWidth * 0.94 / w, innerHeight * 0.8 / h);
      var dx = innerWidth / 2 - (r.left + w / 2), dy = innerHeight / 2 - (r.top + h / 2);
      card.classList.add('flying');
      card.animate([{ transform: 'none' }, { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + s + ')' }], { duration: 750, easing: 'cubic-bezier(.5,0,.2,1)', fill: 'forwards' });
      env.animate([{ transform: 'translateY(0)', opacity: 1 }, { transform: 'translateY(' + innerHeight * 0.9 + 'px)', opacity: 0 }], { duration: 750, easing: 'ease-in', fill: 'forwards' });
      $('#introGuest').style.opacity = '0';
    });
    T(3000, endIntro);
  }
  seal.addEventListener('click', openEnvelope);
  $('#introSkip').addEventListener('click', function () { if (!opened) { opened = true; startMusic(); } endIntro(); });
  if (qs.has('nointro')) { intro.hidden = true; done = true; opened = true; }
  else { lock(true); }

  /* ---------- hero slider ---------- */
  (function () {
    var box = $('#heroMedia'), slides = [], dots = [], cur = 0, timer, n = CONFIG.hero.slides.length;
    CONFIG.hero.slides.forEach(function (s, i) {
      var im = el('img', 'slide' + (i === 0 ? ' is-on' : ''), null, { src: s.src, alt: s.alt, width: 960, height: 1200, decoding: 'async' });
      if (i > 0) im.loading = 'lazy'; else im.setAttribute('fetchpriority', 'high');
      box.appendChild(im); slides.push(im);
    });
    box.appendChild(el('div', 'hero-fade'));
    var dbox = el('div', 'hero-dots'); box.appendChild(dbox);
    function go(i) {
      slides[cur].classList.remove('is-on'); dots[cur].classList.remove('is-on'); dots[cur].removeAttribute('aria-current');
      cur = (i + n) % n; slides[cur].classList.add('is-on'); dots[cur].classList.add('is-on'); dots[cur].setAttribute('aria-current', 'true');
    }
    function start() { if (reduce || n < 2) return; clearInterval(timer); timer = setInterval(function () { if (!document.hidden) go(cur + 1); }, CONFIG.hero.interval); }
    slides.forEach(function (s, i) {
      var b = el('button', 'dot' + (i === 0 ? ' is-on' : ''), null, { type: 'button', 'aria-label': 'Show photo ' + (i + 1) });
      if (i === 0) b.setAttribute('aria-current', 'true');
      b.appendChild(el('span')); b.addEventListener('click', function () { go(i); start(); });
      dbox.appendChild(b); dots.push(b);
    });
    start();
  })();

  /* ---------- swatches ---------- */
  function swatches(ul) {
    CONFIG.colours.forEach(function (c) {
      var li = el('li', 'sw');
      var d = el('span', 'sw-dot' + (c.metallic ? ' metallic' : ''), null, { 'aria-hidden': 'true' }); d.style.setProperty('--c', c.hex);
      li.appendChild(d); li.appendChild(el('span', 'sw-name', c.name)); ul.appendChild(li);
    });
  }
  swatches($('#swatchesCard'));

  /* ---------- story ---------- */
  CONFIG.story.moments.forEach(function (m, i) {
    var li = el('li', 'tl reveal');
    li.appendChild(el('span', 'tl-mark', ['I', 'II', 'III', 'IV', 'V'][i] || String(i + 1), { 'aria-hidden': 'true' }));
    if (m.photo) { var f = el('div', 'tl-photo'); f.appendChild(el('img', null, null, { src: m.photo, alt: m.title, loading: 'lazy' })); li.appendChild(f); }
    li.appendChild(el('p', 'tl-label', m.label)); li.appendChild(el('h3', 'tl-title', m.title)); li.appendChild(el('p', 'tl-text', m.text));
    $('#timeline').appendChild(li);
  });

  /* ---------- toast lines ---------- */
  CONFIG.toast.lines.forEach(function (t, i, a) { $('#toastLines').appendChild(el('p', 'reveal' + (i === a.length - 1 ? ' hl' : ''), t)); });

  /* ---------- countdown ---------- */
  var startMs = new Date(CONFIG.date.iso).getTime();
  var endMs = startMs + CONFIG.date.durationHours * 3600000;
  var last = {};
  function setCell(id, v) {
    var n = $(id), s = String(v);
    if (last[id] !== s) { n.textContent = s; if (last[id] !== undefined && !reduce) { n.classList.remove('flip'); void n.offsetWidth; n.classList.add('flip'); } last[id] = s; }
  }
  function tick() {
    var diff = startMs - Date.now();
    if (diff <= 0) { $('#cd').hidden = true; $('#married').hidden = false; return false; }
    var s = Math.floor(diff / 1000);
    setCell('#cdD', Math.floor(s / 86400)); setCell('#cdH2', Math.floor(s % 86400 / 3600)); setCell('#cdM', Math.floor(s % 3600 / 60)); setCell('#cdS', s % 60);
    return true;
  }
  if (tick()) { var cdT = setInterval(function () { if (!tick()) clearInterval(cdT); }, 1000); }

  /* ---------- calendar ---------- */
  function utc(ms) { return new Date(ms).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, ''); }
  var v0 = CONFIG.venues[0], v1 = CONFIG.venues[1];
  var calDesc = CONFIG.calendar.description + '\n' + v0.label + ' (' + v0.time + '): ' + v0.name + ', ' + v0.address + '\n' + v1.label + ' (' + v1.time + '): ' + v1.name + ', ' + v1.address;
  $('#calGoogle').href = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(CONFIG.calendar.title) +
    '&dates=' + utc(startMs) + '/' + utc(endMs) + '&details=' + encodeURIComponent(calDesc) + '&location=' + encodeURIComponent(v0.name + ', ' + v0.address) + '&ctz=' + encodeURIComponent(CONFIG.date.tz);
  function icsEsc(s) { return String(s).replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;'); }
  function buildICS() {
    return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//' + names + ' Wedding//EN', 'CALSCALE:GREGORIAN', 'BEGIN:VEVENT',
      'UID:' + utc(startMs) + '-wedding@' + (location.hostname || 'invite'), 'DTSTAMP:' + utc(Date.now()), 'DTSTART:' + utc(startMs), 'DTEND:' + utc(endMs),
      'SUMMARY:' + icsEsc(CONFIG.calendar.title), 'LOCATION:' + icsEsc(v0.name + ', ' + v0.address), 'DESCRIPTION:' + icsEsc(calDesc), 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  }
  $('#calIcs').addEventListener('click', function () {
    var blob = new Blob([buildICS()], { type: 'text/calendar;charset=utf-8' }), a = el('a', null, null, { href: URL.createObjectURL(blob), download: CONFIG.calendar.fileName });
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
  });

  /* ---------- venues ---------- */
  CONFIG.venues.forEach(function (v) {
    var open = v.mapsUrl || 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(v.mapQuery);
    var dir = 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(v.mapQuery);
    var c = el('article', 'venue reveal');
    c.appendChild(el('p', 'venue-label', v.label)); c.appendChild(el('h3', 'venue-name', v.name)); c.appendChild(el('p', 'venue-sub', v.sub)); c.appendChild(el('p', 'venue-when', v.when)); c.appendChild(el('p', 'venue-addr', v.address));
    var row = el('div', 'btn-row');
    row.appendChild(el('a', 'btn', 'Open in Google Maps', { href: open, target: '_blank', rel: 'noopener' }));
    row.appendChild(el('a', 'btn btn-ghost', 'Get directions', { href: dir, target: '_blank', rel: 'noopener' }));
    c.appendChild(row); $('#venueList').appendChild(c);
  });

  /* ---------- gallery + lightbox ---------- */
  (function () {
    var list = CONFIG.gallery, grid = $('#galleryGrid'), lb = $('#lb'), img = $('#lbImg'), cap = $('#lbCap'), cnt = $('#lbCount'), cur = 0, opener = null;
    list.forEach(function (g, i) {
      var b = el('button', 'g-item reveal', null, { type: 'button', 'aria-label': 'Open photo ' + (i + 1) + ' of ' + list.length + ': ' + g.alt });
      b.appendChild(el('img', null, null, { src: g.thumb, alt: g.alt, width: g.tw, height: g.th, loading: 'lazy', decoding: 'async' }));
      b.addEventListener('click', function () { open(i, b); }); grid.appendChild(b);
    });
    function show(i) { cur = (i + list.length) % list.length; var g = list[cur]; img.src = g.src; img.alt = g.alt; img.width = g.w; img.height = g.h; cap.textContent = g.alt; cnt.textContent = (cur + 1) + ' / ' + list.length; }
    function open(i, from) { opener = from; show(i); lb.hidden = false; document.documentElement.classList.add('lb-open'); $('#lbClose').focus(); }
    function close() { lb.hidden = true; document.documentElement.classList.remove('lb-open'); if (opener) opener.focus(); }
    $('#lbClose').addEventListener('click', close); $('#lbPrev').addEventListener('click', function () { show(cur - 1); }); $('#lbNext').addEventListener('click', function () { show(cur + 1); });
    var swiped = false;
    lb.addEventListener('click', function (e) { if (swiped) { swiped = false; return; } if (e.target === lb || e.target.classList.contains('lb-stage')) close(); });
    document.addEventListener('keydown', function (e) {
      if (lb.hidden) return;
      if (e.key === 'Escape') close(); else if (e.key === 'ArrowLeft') show(cur - 1); else if (e.key === 'ArrowRight') show(cur + 1);
      else if (e.key === 'Tab') { var f = $$('button', lb), first = f[0], last = f[f.length - 1]; if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); } }
    });
    var sx = null;   // swipe
    $('.lb-stage', lb).addEventListener('pointerdown', function (e) { sx = e.clientX; });
    $('.lb-stage', lb).addEventListener('pointerup', function (e) { if (sx === null) return; var d = e.clientX - sx; sx = null; if (Math.abs(d) > 50) { swiped = true; setTimeout(function () { swiped = false; }, 50); show(cur + (d < 0 ? 1 : -1)); } });
    $('.lb-stage', lb).addEventListener('pointercancel', function () { sx = null; });
  })();

  /* ---------- FAQ ---------- */
  var contactPhone = CONFIG.contact.person.phone;
  CONFIG.faq.forEach(function (f, i) {
    var item = el('div', 'faq-item'), id = 'faq' + i;
    var h = el('h3'), b = el('button', 'faq-q', null, { type: 'button', 'aria-expanded': 'false', 'aria-controls': id + 'p', id: id });
    b.appendChild(el('span', null, f.q)); b.appendChild(el('i', 'faq-plus', null, { 'aria-hidden': 'true' })); h.appendChild(b);
    var p = el('div', 'faq-p', null, { id: id + 'p', role: 'region', 'aria-labelledby': id }); p.setAttribute('inert', '');
    var inn = el('div', 'faq-a');
    if (f.type === 'dress') {
      inn.appendChild(el('p', null, 'Please dress in our colours of the day: ' + CONFIG.colours.map(function (c) { return c.name; }).join(', ').replace(/, ([^,]*)$/, ' and $1') + '.'));
      var ul = el('ul', 'swatches small'); swatches(ul); inn.appendChild(ul);
    } else if (f.type === 'contact') {
      var pp = el('p'); pp.appendChild(document.createTextNode(CONFIG.contact.person.label + ': '));
      pp.appendChild(el('a', null, contactPhone, { href: 'tel:' + contactPhone }));
      pp.appendChild(document.createTextNode('. You can also reach us on WhatsApp at '));
      pp.appendChild(el('a', null, '0' + CONFIG.contact.whatsapp.replace(/^234/, ''), { href: 'https://wa.me/' + CONFIG.contact.whatsapp, target: '_blank', rel: 'noopener' }));
      pp.appendChild(document.createTextNode('.')); inn.appendChild(pp);
    } else if (f.type === 'creator') {
      inn.appendChild(el('p', null, f.a)); inn.appendChild(el('p', null, f.a2));
      inn.appendChild(el('a', 'btn btn-wa', f.cta, { href: f.ctaUrl, target: '_blank', rel: 'noopener' }));
    } else inn.appendChild(el('p', null, f.a));
    p.appendChild(inn); item.appendChild(h); item.appendChild(p); $('#faqList').appendChild(item);
    b.addEventListener('click', function () {
      var open = b.getAttribute('aria-expanded') === 'true';
      $$('.faq-q').forEach(function (x) { x.setAttribute('aria-expanded', 'false'); var pn = x.closest('.faq-item').querySelector('.faq-p'); pn.style.height = '0px'; pn.setAttribute('inert', ''); x.closest('.faq-item').classList.remove('is-open'); });
      if (!open) { b.setAttribute('aria-expanded', 'true'); p.removeAttribute('inert'); p.style.height = inn.scrollHeight + 'px'; item.classList.add('is-open'); }
    });
  });

  /* ---------- vendors ---------- */
  CONFIG.vendors.forEach(function (v) {
    var li = el('li', 'vendor'); li.appendChild(el('span', 'v-role', v.role));
    if (v.url) li.appendChild(el('a', 'v-name', v.name, { href: v.url, target: '_blank', rel: 'noopener' })); else li.appendChild(el('span', 'v-name', v.name));
    $('#vendorList').appendChild(li);
  });

  /* ---------- gifts ---------- */
  $('#copyAcc').addEventListener('click', function () {
    var t = CONFIG.gifts.number;
    function fallback() { var ta = el('textarea', null, t, { readonly: '', 'aria-hidden': 'true' }); ta.style.cssText = 'position:fixed;opacity:0;top:0'; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); toast('Account number copied'); } catch (e) { toast('Please copy the number manually'); } ta.remove(); }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(function () { toast('Account number copied'); }, fallback); else fallback();
  });

  /* ---------- footer + share ---------- */
  $('#footPhoto').src = CONFIG.footerPhoto.src; $('#footPhoto').alt = CONFIG.footerPhoto.alt;
  $('#shareWa').addEventListener('click', function () { window.open('https://wa.me/?text=' + encodeURIComponent(CONFIG.share.message + ' ' + siteUrl()), '_blank', 'noopener'); });

  /* ---------- RSVP ---------- */
  var form = $('#rsvpForm'), sel = $('#fGuests');
  for (var gi = 1; gi <= CONFIG.rsvp.maxGuests; gi++) sel.appendChild(el('option', null, String(gi), { value: String(gi) }));
  $$('input[name=attending]').forEach(function (r) { r.addEventListener('change', function () { $('#guestsField').hidden = form.attending.value === 'no'; }); });
  $('#callList').innerHTML = '';
  CONFIG.contact.phones.forEach(function (p) { $('#callList').appendChild(el('a', 'btn btn-ghost', 'Call ' + p, { href: 'tel:' + p })); });
  function waLink() {
    var nm = $('#fName').value.trim(), att = form.attending.value, g = sel.value;
    var msg = 'Hello! ' + (nm ? 'This is ' + nm + '. ' : '') + (att === 'no' ? 'I regret that I will not be able to attend' : 'I will be attending') + ' the wedding of ' + names + ' on ' + CONFIG.date.display + '.' + (att === 'no' ? '' : ' Number of guests: ' + g + '.');
    return 'https://wa.me/' + CONFIG.contact.whatsapp + '?text=' + encodeURIComponent(msg);
  }
  $('#waRsvp').href = waLink();
  $('#waRsvp').addEventListener('click', function () { this.href = waLink(); });

  function setErr(id, inputSel, msg) { var e = $(id), inp = inputSel && $(inputSel); e.textContent = msg || ''; if (inp) { if (msg) inp.setAttribute('aria-invalid', 'true'); else inp.removeAttribute('aria-invalid'); } return !msg; }
  function validate() {
    var first = null, ok;
    ok = setErr('#eName', '#fName', $('#fName').value.trim().length < 2 ? 'Please enter your full name.' : ''); if (!ok) first = first || $('#fName');
    var digits = $('#fPhone').value.replace(/\D/g, '');
    ok = setErr('#ePhone', '#fPhone', digits.length < 7 || digits.length > 15 ? 'Please enter a valid phone number.' : ''); if (!ok) first = first || $('#fPhone');
    ok = setErr('#eAtt', null, form.attending.value ? '' : 'Please choose one option.'); if (!ok) first = first || $('input[name=attending]');
    if (first) first.focus();
    return !first;
  }
  ['#fName', '#fPhone'].forEach(function (s) { $(s).addEventListener('input', function () { this.removeAttribute('aria-invalid'); $(s === '#fName' ? '#eName' : '#ePhone').textContent = ''; }); });

  function genCode() {
    var A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', b = new Uint8Array(8), s = '';
    (window.crypto || window.msCrypto).getRandomValues(b);
    for (var i = 0; i < 8; i++) s += A[b[i] % 32];
    return CONFIG.rsvp.codePrefix + '-' + s;
  }
  function qrText(code) {
    var t = siteUrl() + 'verify.html?c=' + code;
    return new TextEncoder().encode(t).length <= 104 ? t : code;
  }
  function pngPass(p) {
    var c = document.createElement('canvas'); c.width = 900; c.height = 1240; var x = c.getContext('2d');
    x.fillStyle = '#FFFFF0'; x.fillRect(0, 0, 900, 1240);
    x.strokeStyle = '#b88700'; x.lineWidth = 4; x.strokeRect(30, 30, 840, 1180); x.lineWidth = 1.5; x.strokeRect(46, 46, 808, 1148);
    x.textAlign = 'center'; x.fillStyle = '#8a6400'; x.font = '600 30px Cinzel, Georgia, serif'; x.fillText('WEDDING ENTRY PASS', 450, 130);
    x.fillStyle = '#0b5a3a'; x.font = 'italic 600 110px "Cormorant Garamond", Georgia, serif'; x.fillText(names, 450, 270);
    x.fillStyle = '#12352a'; x.font = 'italic 34px "Cormorant Garamond", Georgia, serif'; x.fillText(CONFIG.date.display + ' at ' + CONFIG.date.time, 450, 330);
    var q = document.createElement('canvas'); QR.draw(q, qrText(p.code), 12, 2, '#06301f', '#ffffff');
    var qs2 = 500; x.fillStyle = '#fff'; x.fillRect(200 - 10, 380 - 10, qs2 + 20, qs2 + 20); x.drawImage(q, 200, 380, qs2, qs2);
    x.fillStyle = '#12352a'; x.font = '600 50px "Cormorant Garamond", Georgia, serif'; x.fillText(p.name, 450, 970, 760);
    x.font = '34px "Cormorant Garamond", Georgia, serif'; x.fillText('Admits ' + p.guests + (p.guests === 1 ? ' guest' : ' guests'), 450, 1025);
    x.fillStyle = '#8a6400'; x.font = '600 34px Montserrat, Arial, sans-serif'; x.fillText(p.code, 450, 1100);
    x.fillStyle = '#12352a'; x.font = 'italic 26px "Cormorant Garamond", Georgia, serif'; x.fillText('Please show this QR code at the entrance', 450, 1150);
    return c;
  }
  function showPass(p, welcome) {
    var w = $('#passWrap'); w.innerHTML = ''; w.hidden = false;
    var box = el('div', 'pass');
    box.appendChild(el('p', 'pass-kicker', welcome || 'Your entry pass'));
    box.appendChild(el('p', 'pass-name script gold-text', p.name));
    var cv = el('canvas', 'pass-qr', null, { role: 'img', 'aria-label': 'Your personal QR code for entry. Code ' + p.code });
    QR.draw(cv, qrText(p.code), 8, 2, '#06301f', '#ffffff'); box.appendChild(cv);
    box.appendChild(el('p', 'pass-code', p.code));
    box.appendChild(el('p', 'pass-admit', 'Admits ' + p.guests + (p.guests === 1 ? ' guest' : ' guests')));
    box.appendChild(el('p', 'pass-note', 'Please save this pass: download it or take a screenshot, and show it at the entrance on the day.'));
    var row = el('div', 'btn-row');
    var dl = el('button', 'btn btn-solid', 'Download my pass', { type: 'button' });
    dl.addEventListener('click', function () {
      var c = pngPass(p);
      c.toBlob(function (bl) { var a = el('a', null, null, { href: URL.createObjectURL(bl), download: 'Wedding-pass-' + p.code + '.png' }); document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000); }, 'image/png');
    });
    var other = el('button', 'btn btn-ghost', 'RSVP for someone else', { type: 'button' });
    other.addEventListener('click', function () { w.hidden = true; $('#rsvpResult').hidden = true; form.hidden = false; form.reset(); $('#guestsField').hidden = false; $('#fName').focus(); });
    row.appendChild(dl); row.appendChild(other); box.appendChild(row); w.appendChild(box);
  }
  function showResult(kind, msg, sub) {
    var r = $('#rsvpResult'); r.hidden = false; r.className = 'rsvp-result ' + kind; r.innerHTML = '';
    if (kind === 'ok') r.innerHTML = '<svg class="check" viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="24" fill="none" stroke="#b88700" stroke-width="2"/><path d="M15 27l8 8 15-17" fill="none" stroke="#b88700" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    r.appendChild(el('p', 'res-h', msg)); if (sub) r.appendChild(el('p', 'res-s', sub));
  }
  var saved = null; try { saved = JSON.parse(store('de27-pass') || 'null'); } catch (e) { saved = null; }
  if (saved && saved.code && CONFIG.rsvp.qr) showPass(saved, 'Welcome back. Here is your entry pass');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (form.website.value) { showResult('ok', 'Thank you!'); return; }   // honeypot: bots only
    if (!validate()) return;
    if (!CONFIG.rsvp.endpoint) { showResult('info', 'Online RSVP is not switched on yet.', 'Please use the WhatsApp or Call buttons below to let us know. Thank you!'); return; }
    var att = form.attending.value, accept = att === 'yes';
    var payload = { code: genCode(), name: $('#fName').value.trim(), phone: $('#fPhone').value.trim(), attending: accept ? 'Joyfully accept' : 'Regretfully decline', guests: accept ? Number(sel.value) : 0, message: $('#fMsg').value.trim(), site: siteUrl() };
    var btn = $('#rsvpBtn'); btn.disabled = true; btn.textContent = 'Sending…';
    fetch(CONFIG.rsvp.endpoint, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload) }).then(function () {
      form.hidden = true; btn.disabled = false; btn.textContent = 'Send my RSVP';
      if (accept) {
        showResult('ok', 'Thank you, ' + payload.name.split(' ')[0] + '! We cannot wait to celebrate with you.', CONFIG.rsvp.qr ? 'Your personal entry pass is below.' : '');
        if (CONFIG.rsvp.qr) { var p = { code: payload.code, name: payload.name, guests: payload.guests }; store('de27-pass', JSON.stringify(p)); showPass(p); }
      } else { showResult('ok', 'Thank you for letting us know.', 'You will be missed and remembered with love.'); }
      $('#rsvpResult').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
    }).catch(function () {
      btn.disabled = false; btn.textContent = 'Send my RSVP';
      showResult('err', 'We could not send your RSVP.', 'Please check your connection and try again, or use the WhatsApp or Call buttons below.');
    });
  });
  /* ---------- reveal on scroll ---------- */
  function initReveal() {
    var items = $$('.reveal');
    if (reduce || !('IntersectionObserver' in window)) { items.forEach(function (n) { n.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });
    items.forEach(function (n) { io.observe(n); });
  }
  initReveal();
})();
