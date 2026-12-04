/* Tiny QR code generator (byte mode, error-correction level M, versions 1-6 = up to 106 characters).
   Written for this site, no external dependency. Usage: QR.draw(canvas, text, pixelsPerModule, quietZone, darkColor, lightColor) */
(function (g) {
  'use strict';
  // version: [total codewords, EC codewords per block, data codewords for each block]
  var EC = { 1: [26, 10, [16]], 2: [44, 16, [28]], 3: [70, 26, [44]], 4: [100, 18, [32, 32]], 5: [134, 24, [43, 43]], 6: [172, 16, [27, 27, 27, 27]] };
  var ALIGN = { 1: [], 2: [6, 18], 3: [6, 22], 4: [6, 26], 5: [6, 30], 6: [6, 34] };
  var EXP = new Array(512), LOG = new Array(256), i, x = 1;
  for (i = 0; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 256) x ^= 0x11d; }
  for (i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
  function gmul(a, b) { return a && b ? EXP[LOG[a] + LOG[b]] : 0; }
  function rsGen(n) {
    var p = [1], k, j;
    for (k = 0; k < n; k++) {
      var q = new Array(p.length + 1).fill(0);
      for (j = 0; j < p.length; j++) { q[j] ^= p[j]; q[j + 1] ^= gmul(p[j], EXP[k]); }
      p = q;
    }
    return p;
  }
  function rsEnc(data, n) {
    var gen = rsGen(n), res = new Array(n).fill(0), j;
    data.forEach(function (d) {
      var f = d ^ res.shift(); res.push(0);
      for (j = 0; j < n; j++) res[j] ^= gmul(gen[j + 1], f);
    });
    return res;
  }
  function utf8(s) { return Array.prototype.slice.call(new TextEncoder().encode(s)); }

  function make(text) {
    var bytes = utf8(text), v = 0;
    for (var t = 1; t <= 6; t++) {
      var cap = EC[t][2].reduce(function (a, b) { return a + b; }, 0);
      if (bytes.length + 2 <= cap) { v = t; break; }
    }
    if (!v) throw new Error('QR text too long');
    var info = EC[v], blocks = info[2], dataCw = blocks.reduce(function (a, b) { return a + b; }, 0);
    var bits = [];
    function put(val, len) { for (var k = len - 1; k >= 0; k--) bits.push((val >>> k) & 1); }
    put(4, 4); put(bytes.length, 8); bytes.forEach(function (b) { put(b, 8); });
    put(0, Math.min(4, dataCw * 8 - bits.length));
    while (bits.length % 8) bits.push(0);
    var cw = [];
    for (i = 0; i < bits.length; i += 8) cw.push(parseInt(bits.slice(i, i + 8).join(''), 2));
    for (var pad = 0xec; cw.length < dataCw; pad ^= 0xec ^ 0x11) cw.push(pad);
    // split into blocks, add EC, interleave
    var dBlocks = [], eBlocks = [], pos = 0;
    blocks.forEach(function (n) { var d = cw.slice(pos, pos + n); pos += n; dBlocks.push(d); eBlocks.push(rsEnc(d, info[1])); });
    var out = [], maxD = Math.max.apply(null, blocks);
    for (i = 0; i < maxD; i++) dBlocks.forEach(function (b) { if (i < b.length) out.push(b[i]); });
    for (i = 0; i < info[1]; i++) eBlocks.forEach(function (b) { out.push(b[i]); });

    var size = 17 + 4 * v, M = [], F = [], r, c;
    for (r = 0; r < size; r++) { M.push(new Array(size).fill(false)); F.push(new Array(size).fill(false)); }
    function setF(cx, cy, val) { M[cy][cx] = val; F[cy][cx] = true; }
    function finder(cx, cy) {
      for (var dy = -4; dy <= 4; dy++) for (var dx = -4; dx <= 4; dx++) {
        var xx = cx + dx, yy = cy + dy;
        if (xx < 0 || yy < 0 || xx >= size || yy >= size) continue;
        var d = Math.max(Math.abs(dx), Math.abs(dy));
        setF(xx, yy, d !== 2 && d !== 4);
      }
    }
    finder(3, 3); finder(size - 4, 3); finder(3, size - 4);
    for (i = 0; i < size; i++) { setF(6, i, i % 2 === 0); setF(i, 6, i % 2 === 0); }
    // re-draw finders over timing (timing was drawn after)
    finder(3, 3); finder(size - 4, 3); finder(3, size - 4);
    var al = ALIGN[v];
    al.forEach(function (ay) { al.forEach(function (ax) {
      if ((ax === 6 && ay === 6) || (ax === 6 && ay === al[al.length - 1]) || (ay === 6 && ax === al[al.length - 1])) return;
      for (var dy = -2; dy <= 2; dy++) for (var dx = -2; dx <= 2; dx++) setF(ax + dx, ay + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
    }); });
    // reserve format areas
    for (i = 0; i < 9; i++) { F[8][i] = true; F[i][8] = true; }
    for (i = 0; i < 8; i++) { F[8][size - 1 - i] = true; F[size - 1 - i][8] = true; }
    setF(8, size - 8, true);
    // place data
    var bi = 0, total = out.length * 8, up, yy2;
    for (var right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (var vert = 0; vert < size; vert++) for (var j = 0; j < 2; j++) {
        var xx2 = right - j; up = ((right + 1) & 2) === 0; yy2 = up ? size - 1 - vert : vert;
        if (!F[yy2][xx2] && bi < total) { M[yy2][xx2] = ((out[bi >>> 3] >>> (7 - (bi & 7))) & 1) === 1; bi++; }
      }
    }
    var MASKS = [
      function (x, y) { return (x + y) % 2 === 0; }, function (x, y) { return y % 2 === 0; },
      function (x, y) { return x % 3 === 0; }, function (x, y) { return (x + y) % 3 === 0; },
      function (x, y) { return (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0; },
      function (x, y) { return x * y % 2 + x * y % 3 === 0; },
      function (x, y) { return (x * y % 2 + x * y % 3) % 2 === 0; },
      function (x, y) { return ((x + y) % 2 + x * y % 3) % 2 === 0; }
    ];
    function applyMask(m) { for (var y = 0; y < size; y++) for (var x = 0; x < size; x++) if (!F[y][x] && MASKS[m](x, y)) M[y][x] = !M[y][x]; }
    function drawFormat(m) {
      var d = (0 << 3) | m, rem = d, k;           // level M = 00
      for (k = 0; k < 10; k++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
      var b = ((d << 10) | rem) ^ 0x5412;
      function bit(n) { return ((b >>> n) & 1) === 1; }
      for (k = 0; k <= 5; k++) M[k][8] = bit(k);
      M[7][8] = bit(6); M[8][8] = bit(7); M[8][7] = bit(8);
      for (k = 9; k < 15; k++) M[8][14 - k] = bit(k);
      for (k = 0; k < 8; k++) M[8][size - 1 - k] = bit(k);
      for (k = 8; k < 15; k++) M[size - 15 + k][8] = bit(k);
      M[size - 8][8] = true;
    }
    function penalty() {
      var p = 0, y, x, run, dark = 0;
      for (y = 0; y < size; y++) { run = 1; for (x = 1; x < size; x++) { if (M[y][x] === M[y][x - 1]) { run++; if (run === 5) p += 3; else if (run > 5) p++; } else run = 1; } }
      for (x = 0; x < size; x++) { run = 1; for (y = 1; y < size; y++) { if (M[y][x] === M[y - 1][x]) { run++; if (run === 5) p += 3; else if (run > 5) p++; } else run = 1; } }
      for (y = 0; y < size - 1; y++) for (x = 0; x < size - 1; x++) if (M[y][x] === M[y][x + 1] && M[y][x] === M[y + 1][x] && M[y][x] === M[y + 1][x + 1]) p += 3;
      for (y = 0; y < size; y++) for (x = 0; x < size; x++) if (M[y][x]) dark++;
      p += Math.floor(Math.abs(dark * 20 - size * size * 10) / (size * size)) * 10;
      return p;
    }
    var best = 0, bestP = Infinity;
    for (var m = 0; m < 8; m++) { applyMask(m); drawFormat(m); var pn = penalty(); if (pn < bestP) { bestP = pn; best = m; } applyMask(m); }
    applyMask(best); drawFormat(best);
    return { size: size, version: v, get: function (x, y) { return M[y][x]; } };
  }

  function draw(canvas, text, px, quiet, dark, light) {
    var q = make(text), n = q.size + quiet * 2;
    canvas.width = canvas.height = n * px;
    var ctx = canvas.getContext('2d');
    ctx.fillStyle = light || '#fff'; ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = dark || '#000';
    for (var y = 0; y < q.size; y++) for (var x = 0; x < q.size; x++) if (q.get(x, y)) ctx.fillRect((x + quiet) * px, (y + quiet) * px, px, px);
    return q;
  }
  g.QR = { make: make, draw: draw };
})(window);
