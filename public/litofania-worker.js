/* Taller3D Panel · Bolas litofanía: construye la bola (STL binario) en segundo plano. */
// Motor de generación de esfera litofanía. gray: Float32Array (0=negro,1=blanco) de gw x gh.
function generarEsfera(p, gray, gw, gh) {
  const R = p.diam / 2, res = p.res, tmin = p.tmin, tmax = p.tmax, tbase = p.tmax;
  const D2R = Math.PI / 180;
  const N = Math.max(64, Math.round(2 * Math.PI * (R + tmax) / res));
  const rc = p.cylDiam / 2, ri = rc - p.cylWall;
  if (ri <= 0.5) throw new Error('El grosor del cuello es demasiado grande para su diámetro.');
  if (rc >= R) throw new Error('El cuello es más ancho que la esfera.');
  const Ro = R + tbase;
  const latTopO = Math.acos(rc / Ro);            // anillo exterior del cuello (arriba)
  const latTopI = Math.acos(ri / R);             // anillo interior del cuello
  const hb = (p.hole || 0) / 2;
  const prueba = p.prueba > 0;
  const hasHole = prueba || hb > 0.3;
  if (hasHole && hb >= R * 0.8) throw new Error('El agujero inferior es demasiado grande.');
  const latBotO = prueba ? latTopO - p.prueba / Ro : hasHole ? -Math.acos(hb / Ro) : -Math.PI / 2;
  const latBotI = prueba ? latBotO : hasHole ? -Math.acos(hb / R) : -Math.PI / 2;
  // Banda de la imagen
  const margin = 1 * D2R;
  const imgTop0 = latTopO - margin;
  const H = Math.min(p.angH * D2R, imgTop0 - latBotO);
  const imgTop = imgTop0 - (p.ys || 0) * D2R;
  const imgBot = imgTop - H;
  const W = Math.min(360, p.angW) * D2R;
  function thick(lat, lon) {
    if (prueba || lat > imgTop || lat < imgBot || lat > imgTop0) return tbase;
    let l = lon - (p.xs || 0) * D2R; l = ((l + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
    const u = (l + W / 2) / W; if (u < 0 || u > 1) return tbase;
    const v = (imgTop - lat) / H;
    const x = Math.min(gw - 1, Math.max(0, u * (gw - 1))), y = Math.min(gh - 1, Math.max(0, v * (gh - 1)));
    const x0 = Math.floor(x), y0 = Math.floor(y), x1 = W >= 2 * Math.PI - 1e-9 ? (x0 + 1) % gw : Math.min(gw - 1, x0 + 1), y1 = Math.min(gh - 1, y0 + 1);
    const fx = x - x0, fy = y - y0;
    const g = (gray[y0 * gw + x0] * (1 - fx) + gray[y0 * gw + x1] * fx) * (1 - fy) + (gray[y1 * gw + x0] * (1 - fx) + gray[y1 * gw + x1] * fx) * fy;
    const gg = p.negativo ? 1 - g : g;
    return tmax - (tmax - tmin) * gg;
  }
  const cosL = new Float64Array(N), sinL = new Float64Array(N);
  for (let j = 0; j < N; j++) { const a = (j / N) * 2 * Math.PI; cosL[j] = Math.cos(a); sinL[j] = Math.sin(a); }
  const rows = [];
  function ringSphere(lat, fn) { const r = new Float32Array(N * 3), c = Math.cos(lat), s = Math.sin(lat);
    for (let j = 0; j < N; j++) { const rr = fn(j); r[3*j] = rr * c * cosL[j]; r[3*j+1] = rr * c * sinL[j]; r[3*j+2] = rr * s; } return r; }
  function ringCyl(rho, z) { const r = new Float32Array(N * 3);
    for (let j = 0; j < N; j++) { r[3*j] = rho * cosL[j]; r[3*j+1] = rho * sinL[j]; r[3*j+2] = z; } return r; }
  // Exterior: de abajo arriba
  const stepO = res / R;
  const nO = Math.max(2, Math.ceil((latTopO - latBotO) / stepO));
  const startO = hasHole ? 0 : 1;
  for (let k = startO; k <= nO; k++) {
    const lat = latBotO + (latTopO - latBotO) * k / nO;
    const lon = j => (j / N) * 2 * Math.PI;
    rows.push(k === nO ? ringSphere(lat, () => Ro) : ringSphere(lat, j => R + thick(lat, lon(j))));
  }
  // Cuello
  const zO = Math.sqrt(Ro * Ro - rc * rc), zI = Math.sqrt(R * R - ri * ri);
  const zTop = Math.max(R + p.cylH, zO + 1, zI + 1);
  const rl = rc + (p.ledgeW || 0), lh = p.ledgeH || 0;
  if (rl > rc + 0.05 && lh > 0.05) {
    const zL = Math.max(zO + 0.3, zTop - lh);
    rows.push(ringCyl(rc, zL));
    rows.push(ringCyl(rl, zL));
    rows.push(ringCyl(rl, zTop));
  } else rows.push(ringCyl(rc, zTop));
  // Chaflán de 0,5 mm en la entrada del agujero (el lado que va en la cama): la primera capa sale aplastada y estrecha la entrada
  const ch=Math.min(0.5,(zTop-zI)/3);rows.push(ringCyl(ri+ch, zTop));rows.push(ringCyl(ri, zTop-ch));
  // Nervios a presión (p.nerv = hueco entre nervios, mm): 4 nervios de 1,4 mm a lo largo del tubo, que empiezan 0,6 mm después del chaflán
  if (p.nerv > 1 && p.nerv / 2 < ri - 0.02) { const rn = p.nerv / 2, half = 0.7 / ri, rib = new Float64Array(N);
    for (let j = 0; j < N; j++) { const a = j / N * 2 * Math.PI; let d = 9; for (let k = 0; k < 4; k++) { const x = Math.abs(((a - k * Math.PI / 2) + 3 * Math.PI) % (2 * Math.PI) - Math.PI); if (x < d) d = x } rib[j] = d < half ? rn : ri }
    const ringRib = z => { const r = new Float32Array(N * 3); for (let j = 0; j < N; j++) { r[3*j] = rib[j] * cosL[j]; r[3*j+1] = rib[j] * sinL[j]; r[3*j+2] = z } return r };
    const z1 = zTop - ch - 0.6, z2 = zI + 0.3; if (z1 > z2 + 0.2) { rows.push(ringRib(z1)); rows.push(ringRib(z2)) } }
  // Interior: de arriba abajo (más grueso en latitud)
  const stepI = prueba ? Math.min(1.5 * D2R, (latTopI - latBotI) / 4) : 1.5 * D2R;
  const nI = Math.max(2, Math.ceil((latTopI - latBotI) / stepI));
  const endI = hasHole ? nI : nI - 1;
  for (let k = 0; k <= endI; k++) {
    const lat = latTopI - (latTopI - latBotI) * k / nI;
    rows.push(ringSphere(lat, () => R));
  }
  // Polos
  let poleO = null, poleI = null;
  if (!hasHole) {
    let s = 0; const r0 = rows[0]; for (let j = 0; j < N; j++) s += Math.hypot(r0[3*j], r0[3*j+1], r0[3*j+2]);
    poleO = [0, 0, -s / N]; poleI = [0, 0, -R];
  }
  const nRows = rows.length;
  let nTri = 2 * N * (nRows - 1) + (hasHole ? 2 * N : 2 * N);
  const buf = new ArrayBuffer(84 + 50 * nTri), dv = new DataView(buf);
  const hdr = 'Esfera litofania - generador propio';
  for (let i = 0; i < 80; i++) dv.setUint8(i, i < hdr.length ? hdr.charCodeAt(i) : 32);
  dv.setUint32(80, nTri, true);
  let off = 84;
  function tri(a, ai, b, bi, c, ci) {
    const ax = a[ai], ay = -a[ai+1], az = -a[ai+2], bx = b[bi], by = -b[bi+1], bz = -b[bi+2], cx = c[ci], cy = -c[ci+1], cz = -c[ci+2];
    let nx = (by-ay)*(cz-az) - (bz-az)*(cy-ay), ny = (bz-az)*(cx-ax) - (bx-ax)*(cz-az), nz = (bx-ax)*(cy-ay) - (by-ay)*(cx-ax);
    const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
    dv.setFloat32(off, nx, true); dv.setFloat32(off+4, ny, true); dv.setFloat32(off+8, nz, true);
    dv.setFloat32(off+12, ax, true); dv.setFloat32(off+16, ay, true); dv.setFloat32(off+20, az, true);
    dv.setFloat32(off+24, bx, true); dv.setFloat32(off+28, by, true); dv.setFloat32(off+32, bz, true);
    dv.setFloat32(off+36, cx, true); dv.setFloat32(off+40, cy, true); dv.setFloat32(off+44, cz, true);
    dv.setUint16(off+48, 0, true); off += 50;
  }
  function band(a, b) { for (let j = 0; j < N; j++) { const j1 = (j + 1) % N; tri(a, 3*j, a, 3*j1, b, 3*j1); tri(a, 3*j, b, 3*j1, b, 3*j); } }
  for (let k = 0; k < nRows - 1; k++) band(rows[k], rows[k + 1]);
  if (hasHole) band(rows[nRows - 1], rows[0]);
  else {
    const P = Float32Array.from(poleO), Q = Float32Array.from(poleI), b = rows[0], a = rows[nRows - 1];
    for (let j = 0; j < N; j++) { const j1 = (j + 1) % N; tri(P, 0, b, 3*j1, b, 3*j); }
    for (let j = 0; j < N; j++) { const j1 = (j + 1) % N; tri(a, 3*j, a, 3*j1, Q, 0); }
  }
  return { stl: buf, nTri, N, H: H / D2R, alto: zTop + Ro };
}
onmessage = e => { try { const r = generarEsfera(e.data.p, e.data.g, e.data.gw, e.data.gh); postMessage(r, [r.stl]); } catch (err) { postMessage({ error: err.message }); } };
