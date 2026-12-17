import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { platform } from "./platform/index.js";
import { buatTahap3 } from "./tahap3.js"; // [TAHAP3] panel event/CEO/bank/lowongan/pasar + chat

// Lapisan platform (Web Game Kit): web biasa vs portal. Default web Bursa.
window.__platformGame = platform;

const fmt = (n) => Math.floor(n).toLocaleString("id-ID");
const errBox = document.getElementById("err");
function gagal(msg) { errBox.style.display = "block"; errBox.textContent = msg; }

if (typeof KOTA === "undefined") { gagal("Data kota gagal dimuat (kota-data.js). Coba refresh."); throw new Error("no data"); }
const escHtml = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); // [TAHAP1] nama owner jangan masuk innerHTML mentah
if (!(await window.__cekAksesGame())) throw new Error("akses ditolak"); // wajib login .web, lihat gerbang di atas

const TIPE = {
	TANAH:     { nama: "Tanah Kavling",     w: 11, d: 11, h: 0.4,  warna: 0x4a7c59, atap: null },
	KONTRAKAN: { nama: "Kontrakan",         w: 7, d: 6, h: 8.5, warna: 0xc96f4a, atap: 0x8a3b2a },
	KOS:       { nama: "Kos-kosan",         w: 6.5, d: 5.5, h: 3.2,   warna: 0xb8a888, atap: null },
	RUKO:      { nama: "Ruko",              w: 7.5, d: 6, h: 6.8,  warna: 0x4a90c2, atap: null },
	RUMAH:     { nama: "Rumah",             w: 8.5, d: 7, h: 4.6,  warna: 0xe0b56a, atap: 0x9c4a2f },
	APARTEMEN: { nama: "Apartemen",         w: 9.5, d: 9.5, h: 27, warna: 0x8d9bb5, atap: null },
	KOSPREM:   { nama: "Kos Eksklusif",     w: 8, d: 7, h: 14,    warna: 0x6fc3df, atap: null },
	RUKOPREM:  { nama: "Ruko Premium",      w: 8.5, d: 7, h: 11,  warna: 0x7a5fd0, atap: null },
	APARTPREM: { nama: "Apartemen Premium", w: 10.5, d: 10.5, h: 39, warna: 0xa88f5f, atap: null },
	KANTOR:    { nama: "Kantor Perusahaan", w: 11, d: 11, h: 47,   warna: 0x3a4a63, atap: null },
	BALAI:     { nama: "Balai Kota",        w: 13, d: 10, h: 9,    warna: 0xe8e0cc, atap: 0x8a3b2a },
	BANK:      { nama: "Bank Negara",       w: 12, d: 10, h: 13,   warna: 0x9fb4c8, atap: null },
	BURSA:     { nama: "Gedung Bursa",      w: 12, d: 10, h: 17,   warna: 0x2e4a3a, atap: null },
	PABRIK:    { nama: "Pabrik",            w: 11, d: 9,  h: 4.6,  warna: 0x8a8f96, atap: null },
};
const WARNA_PEMILIK = [0xffb454, 0x6fc3df, 0x9fe870, 0xff8fa3, 0xc39bff, 0xffe066, 0x7ce7c4, 0xff9f68];

let renderer;
try {
	renderer = new THREE.WebGLRenderer({ antialias: true });
} catch (e) { gagal("Browser ini ga dukung WebGL — kota 3D-nya ga bisa jalan di sini."); throw e; }
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.getElementById("scene").appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x131c2e);
scene.fog = new THREE.Fog(0x131c2e, 190, 420);

// ---- pencahayaan/shader ringan (perintah Dhika 2026-12-11: shader "kayak pencahayaannya") ----
// Kualitas: default Tinggi di desktop; HP sentuh layar kecil default Rendah (bayangan+glow+kabut mati).
// Pilihan user disimpan localStorage dan selalu menang atas default.
let kualitasTinggi = (() => {
	try { const v = localStorage.getItem("kotaDhiksKualitas"); if (v === "tinggi") return true; if (v === "rendah") return false; } catch (e) {}
	return !(matchMedia("(pointer: coarse)").matches && Math.min(innerWidth, innerHeight) < 820);
})();
// Dome langit gradasi (ShaderMaterial): horizon terang -> zenit, warna ngikutin jam WIB.
const langitUniforms = {
	warnaZenit: { value: new THREE.Color(0x060d1d) },
	warnaHorizon: { value: new THREE.Color(0x1b2a44) },
};
const domeLangit = new THREE.Mesh(
	new THREE.SphereGeometry(480, 24, 14),
	new THREE.ShaderMaterial({
		uniforms: langitUniforms,
		side: THREE.BackSide, depthWrite: false, fog: false,
		vertexShader: "varying vec3 vPos; void main(){ vPos = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
		fragmentShader: "uniform vec3 warnaZenit; uniform vec3 warnaHorizon; varying vec3 vPos;" +
			"void main(){ float h = clamp(normalize(vPos).y, 0.0, 1.0); float f = pow(1.0 - h, 1.6);" +
			" gl_FragColor = vec4(mix(warnaZenit, warnaHorizon, f), 1.0); }",
	})
);
domeLangit.renderOrder = -10;
scene.add(domeLangit);
// Glow palsu ringan (sprite aditif, TANPA post-processing) buat lampu jalan + jendela pas malam.
const GLOW_SPRITES = [];
const texGlow = (() => {
	const cv = document.createElement("canvas"); cv.width = cv.height = 64;
	const cx = cv.getContext("2d");
	const gr = cx.createRadialGradient(32, 32, 2, 32, 32, 32);
	gr.addColorStop(0, "rgba(255,214,150,0.85)");
	gr.addColorStop(0.4, "rgba(255,190,110,0.32)");
	gr.addColorStop(1, "rgba(255,180,90,0)");
	cx.fillStyle = gr; cx.fillRect(0, 0, 64, 64);
	return new THREE.CanvasTexture(cv);
})();
const matGlow = new THREE.SpriteMaterial({ map: texGlow, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
function tambahGlow(parent, x, y, z, skala) {
	const sp = new THREE.Sprite(matGlow);
	sp.position.set(x, y, z); sp.scale.set(skala, skala, 1);
	parent.add(sp); GLOW_SPRITES.push(sp);
	return sp;
}

const camera = new THREE.PerspectiveCamera(50, innerWidth / innerHeight, 0.1, 1000);
camera.position.set(58, 52, 78);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.maxPolarAngle = Math.PI * 0.46;
controls.minDistance = 18;
controls.maxDistance = 260;
controls.target.set(0, 4, 6);
controls.autoRotate = !matchMedia("(prefers-reduced-motion: reduce)").matches;
controls.autoRotateSpeed = 0.55;
addEventListener("pointerdown", () => { controls.autoRotate = false; }, { once: true });

const hemi = new THREE.HemisphereLight(0x8fa3cc, 0x2a2118, 0.85);
scene.add(hemi);
const moon = new THREE.DirectionalLight(0xffd9a8, 1.5);
moon.position.set(-70, 95, 45);
moon.castShadow = true;
moon.shadow.mapSize.set(2048, 2048);
moon.shadow.camera.left = -120; moon.shadow.camera.right = 120;
moon.shadow.camera.top = 120; moon.shadow.camera.bottom = -120;
moon.shadow.camera.near = 10; moon.shadow.camera.far = 320;
moon.shadow.bias = -0.0004; moon.shadow.normalBias = 0.6;
scene.add(moon);
const amb = new THREE.AmbientLight(0x33415e, 0.7);
scene.add(amb);

// ---- waktu NYATA (WIB) — langit & cahaya kota ngikutin jam beneran (perintah Dhika 2026-12-04) ----
const STOPS_WAKTU = [
	// [jam, bg, warnaMatahari, intensMatahari, intensHemi, glowMalam, zenit, horizon]
	[0.0, 0x0d1524, 0x9db8e8, 0.35, 0.55, 1.0, 0x060d1d, 0x1b2a44],
	[4.8, 0x0d1524, 0x9db8e8, 0.35, 0.55, 1.0, 0x060d1d, 0x1b2a44],
	[6.0, 0x46598a, 0xffb37a, 0.85, 0.75, 0.45, 0x3d5a96, 0xffb37a],
	[7.5, 0x79a6ff, 0xfff2d8, 1.6, 1.1, 0.06, 0x4f8ff7, 0xcfe6ff],
	[15.5, 0x79a6ff, 0xfff2d8, 1.6, 1.1, 0.06, 0x4f8ff7, 0xcfe6ff],
	[17.3, 0xc7a06b, 0xffc98a, 1.25, 0.95, 0.3, 0x6f87b8, 0xffc98a],
	[18.6, 0x2c3a5e, 0xff9a5c, 0.55, 0.7, 0.9, 0x1c2a4d, 0xff8a4d],
	[19.6, 0x0d1524, 0x9db8e8, 0.35, 0.55, 1.0, 0x060d1d, 0x1b2a44],
	[24.0, 0x0d1524, 0x9db8e8, 0.35, 0.55, 1.0, 0x060d1d, 0x1b2a44],
];
const cA = new THREE.Color(), cB = new THREE.Color();
const JAM_PREVIEW = (() => { // ?jam=19 buat preview pencahayaan malam — visual doang, gerbang login tetap jalan
	const m = String(location.search || "").match(/[?&]jam=(\d{1,2}(?:\.\d+)?)/);
	if (!m) return null;
	const v = parseFloat(m[1]);
	return (v >= 0 && v < 24) ? v : null;
})();
function terapkanWaktu() {
	const wib = new Date(Date.now() + 7 * 3600 * 1000);
	const jam = JAM_PREVIEW !== null ? JAM_PREVIEW : wib.getUTCHours() + wib.getUTCMinutes() / 60;
	let i = 0;
	while (i < STOPS_WAKTU.length - 2 && jam >= STOPS_WAKTU[i + 1][0]) i++;
	const A = STOPS_WAKTU[i], B = STOPS_WAKTU[i + 1];
	const f = Math.min(1, Math.max(0, (jam - A[0]) / (B[0] - A[0])));
	cA.setHex(A[1]); cB.setHex(B[1]); scene.background.copy(cA).lerp(cB, f);
	cA.setHex(A[6]); cB.setHex(B[6]); langitUniforms.warnaZenit.value.copy(cA).lerp(cB, f);
	cA.setHex(A[7]); cB.setHex(B[7]); langitUniforms.warnaHorizon.value.copy(cA).lerp(cB, f);
	if (scene.fog) scene.fog.color.copy(langitUniforms.warnaHorizon.value);
	hemi.color.copy(langitUniforms.warnaZenit.value).lerp(new THREE.Color(0xffffff), 0.45);
	hemi.groundColor.copy(langitUniforms.warnaHorizon.value).multiplyScalar(0.35);
	cA.setHex(A[2]); cB.setHex(B[2]); moon.color.copy(cA).lerp(cB, f);
	moon.intensity = A[3] + (B[3] - A[3]) * f;
	hemi.intensity = A[4] + (B[4] - A[4]) * f;
	amb.intensity = hemi.intensity * 0.75;
	const glow = A[5] + (B[5] - A[5]) * f;
	for (const mt of MAT_SISI) mt.emissiveIntensity = 0.85 * glow;
	matGlow.opacity = kualitasTinggi ? 0.55 * glow : 0;
	for (const sp of GLOW_SPRITES) sp.visible = kualitasTinggi && glow > 0.08;
	if (jam >= 5.5 && jam <= 18.5) { const ang = ((jam - 6) / 12) * Math.PI; moon.position.set(-Math.cos(ang) * 110, Math.max(18, Math.sin(ang) * 110 + 14), 45); }
	else { const angM = (((jam + 24 - 18.5) % 24) / 11) * Math.PI; moon.position.set(-Math.cos(angM) * 90, Math.max(35, Math.sin(angM) * 90 + 30), -40); } // cahaya bulan lemah kebiruan
	const fase = jam < 4.5 ? "Tengah Malam" : jam < 10 ? "Pagi" : jam < 15 ? "Siang" : jam < 18 ? "Sore" : jam < 19.5 ? "Senja" : "Malam";
	const el = document.getElementById("stJam");
	if (el) el.textContent = "🕐 " + String(wib.getUTCHours()).padStart(2, "0") + ":" + String(wib.getUTCMinutes()).padStart(2, "0") + " WIB · " + fase + (JAM_PREVIEW !== null ? " — preview jam " + JAM_PREVIEW : " — langit kota ngikutin waktu nyata");
}

// ---- tekstur pixel/voxel (gaya Minecraft, perintah Dhika 2026-12-11) ----
// Fasad bangunan digambar per-blok di canvas kecil + NearestFilter = kotak-kotak tegas, flat color.
const MAT_SISI = [];
const texCache = {};
function hexCss(c) { return "#" + c.toString(16).padStart(6, "0"); }
function gelap(c, f) { const n = new THREE.Color(c).multiplyScalar(f); return "#" + n.getHexString(); }
function texFasad(warna, cols, rows, seed, opts = {}) {
	const key = "f" + warna + ":" + cols + "x" + rows + ":" + seed + ":" + (opts.pintu ? 1 : 0);
	if (texCache[key]) return texCache[key];
	const B = 16; // 1 blok = 16px
	const cv = document.createElement("canvas"); cv.width = cols * B; cv.height = rows * B;
	const cx = cv.getContext("2d");
	let sd = seed * 7919 + 13;
	const rnd = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; };
	for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
		// blok dinding: warna dasar + variasi tipis per blok + garis mortar
		cx.fillStyle = gelap(warna, 0.92 + rnd() * 0.16);
		cx.fillRect(x * B, y * B, B, B);
		cx.fillStyle = "rgba(0,0,0,.18)";
		cx.fillRect(x * B, y * B + B - 2, B, 2);
		cx.fillRect(x * B + B - 2, y * B, 2, B);
		// jendela kotak di baris bukan-dasar (dasar = lantai 1, buat pintu)
		const lantaiDasar = y === rows - 1;
		if (!lantaiDasar && x % 2 === 1 && rnd() < 0.85) {
			const r = rnd();
			cx.fillStyle = "#3a2c1c"; cx.fillRect(x * B + 2, y * B + 2, B - 4, B - 4); // kusen kayu
			cx.fillStyle = r < 0.45 ? "#ffd9a0" : r < 0.6 ? "#bcd6ff" : "#1c2733";    // kaca menyala / gelap
			cx.fillRect(x * B + 4, y * B + 4, B - 8, B - 8);
			cx.fillStyle = "rgba(58,44,28,.9)";
			cx.fillRect(x * B + B / 2 - 1, y * B + 4, 2, B - 8); // palang tengah
		}
	}
	if (opts.pintu) { // pintu kayu 1 blok di tengah lantai dasar
		const px = Math.floor(cols / 2) * B;
		cx.fillStyle = "#6e4a26"; cx.fillRect(px + 1, (rows - 1) * B, B - 2, B);
		cx.fillStyle = "#54371c"; cx.fillRect(px + B / 2 - 1, (rows - 1) * B, 2, B);
		cx.fillStyle = "#ffd9a0"; cx.fillRect(px + B - 5, (rows - 1) * B + B / 2, 3, 3); // gagang
	}
	const t = new THREE.CanvasTexture(cv);
	t.colorSpace = THREE.SRGBColorSpace;
	t.magFilter = THREE.NearestFilter;
	texCache[key] = t;
	return t;
}
// tekstur tanah kotak-kotak (rumput / aspal / paving) buat bidang datar
function texTanah(warnaA, warnaB, seed, garis) {
	const key = "t" + warnaA + ":" + warnaB + ":" + seed + ":" + (garis || "");
	if (texCache[key]) return texCache[key];
	const N = 8, B = 16;
	const cv = document.createElement("canvas"); cv.width = N * B; cv.height = N * B;
	const cx = cv.getContext("2d");
	let sd = seed * 104729 + 7;
	const rnd = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; };
	for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
		cx.fillStyle = gelap(rnd() < 0.5 ? warnaA : warnaB, 0.9 + rnd() * 0.2);
		cx.fillRect(x * B, y * B, B, B);
		if (garis) { cx.fillStyle = garis; cx.fillRect(x * B, y * B + B - 2, B, 2); cx.fillRect(x * B + B - 2, y * B, 2, B); }
	}
	const t = new THREE.CanvasTexture(cv);
	t.colorSpace = THREE.SRGBColorSpace;
	t.magFilter = THREE.NearestFilter;
	t.wrapS = t.wrapT = THREE.RepeatWrapping;
	texCache[key] = t;
	return t;
}
function matTanah(warnaA, warnaB, seed, ulangan, garis) {
	const t = texTanah(warnaA, warnaB, seed, garis).clone();
	t.needsUpdate = true;
	t.repeat.set(ulangan, ulangan);
	return new THREE.MeshStandardMaterial({ map: t, roughness: 1 });
}

// ---- label teks melayang ----
// [LABEL-KECIL 2026-12-14] Dulu tinggi sprite 3,4 unit dunia: nama panjang jadi
// selebar ~10 unit dan nutupin layar HP. Sekarang tinggi dasar kecil + lebar
// dibatasi (maxW), lalu skala mengikuti jarak kamera di tick (dekat = mengecil,
// jauh = naik dikit biar tetap kebaca, ada cap-nya). Label warga hilang >55 unit.
const LABEL_SEMUA = [];
const _vLabel = new THREE.Vector3();
function labelSprite(teks, { size = 44, color = "#ffffff", bold = true, h = 1.5, maxW = 12, jarakMaks = 220 } = {}) {
	const cv = document.createElement("canvas");
	const cx = cv.getContext("2d");
	cx.font = `${bold ? "700" : "400"} ${size}px 'Segoe UI', sans-serif`;
	const w = Math.ceil(cx.measureText(teks).width) + 30;
	cv.width = w; cv.height = size + 30;
	const c2 = cv.getContext("2d");
	c2.font = `${bold ? "700" : "400"} ${size}px 'Segoe UI', sans-serif`;
	c2.textAlign = "center"; c2.textBaseline = "middle";
	c2.shadowColor = "rgba(0,0,0,.85)"; c2.shadowBlur = 10;
	c2.fillStyle = color;
	c2.fillText(teks, w / 2, cv.height / 2);
	const tex = new THREE.CanvasTexture(cv);
	tex.colorSpace = THREE.SRGBColorSpace;
	const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false }));
	let tinggi = h, lebar = tinggi * w / cv.height;
	if (lebar > maxW) { tinggi *= maxW / lebar; lebar = maxW; }
	sp.scale.set(lebar, tinggi, 1);
	sp.userData.labelDasar = { x: lebar, y: tinggi };
	sp.userData.labelJarakMaks = jarakMaks;
	LABEL_SEMUA.push(sp);
	return sp;
}
function skalaLabelJarak() {
	for (const sp of LABEL_SEMUA) {
		if (!sp.parent) continue;
		sp.getWorldPosition(_vLabel);
		const d = camera.position.distanceTo(_vLabel);
		if (d > (sp.userData.labelJarakMaks || 220)) { sp.visible = false; sp.userData.labelSembunyiJarak = true; continue; }
		if (sp.userData.labelSembunyiJarak) { sp.visible = true; sp.userData.labelSembunyiJarak = false; } // jangan timpa visible first-person
		const f = Math.min(1.35, Math.max(0.45, d / 26));
		sp.scale.set(sp.userData.labelDasar.x * f, sp.userData.labelDasar.y * f, 1);
	}
}

const matPad = matTanah(0x8d8d93, 0x7a7a80, 5, 6, "rgba(0,0,0,.25)"); // paving batu kotak
const matRumput = matTanah(0x5da33c, 0x4c8f31, 9, 6); // rumput Minecraft
const matAtap = (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.9 });
const matTrunk = new THREE.MeshStandardMaterial({ color: 0x5a4230, roughness: 1 });
const matDaun = new THREE.MeshStandardMaterial({ color: 0x3e7d2c, roughness: 1 });
const matDaun2 = new THREE.MeshStandardMaterial({ color: 0x4c9440, roughness: 1 });
const matKayu = new THREE.MeshStandardMaterial({ color: 0x6e4a26, roughness: 1 });

function pohon() { // pohon voxel: batang kubus + daun kubus bertumpuk
	const g = new THREE.Group();
	const kubus = (s, m, x, y, z) => { const ms = new THREE.Mesh(new THREE.BoxGeometry(s, s, s), m); ms.position.set(x, y, z); ms.castShadow = true; g.add(ms); return ms; };
	kubus(0.55, matKayu, 0, 0.55, 0);
	kubus(0.55, matKayu, 0, 1.1, 0);
	kubus(0.55, matKayu, 0, 1.65, 0);
	kubus(2.5, matDaun, 0, 2.9, 0);
	kubus(1.9, matDaun2, 0, 4.15, 0);
	kubus(1.15, matDaun, 0, 5.15, 0);
	return g;
}

// ---- bangun 1 unit properti ----
function bangunUnit(kode, seed) {
	const t = TIPE[kode];
	const g = new THREE.Group();
	const pad = new THREE.Mesh(new THREE.BoxGeometry(13, 0.5, 13), kode === "RUMAH" || kode === "TANAH" ? matRumput : matPad);
	pad.position.y = 0.25; pad.receiveShadow = true; g.add(pad);
	if (kode === "TANAH") {
		// kavling kosong: pagar kayu kotak + papan DIJUAL
		for (let i = -2; i <= 2; i++) {
			for (const zz of [-5.6, 5.6]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.32, 1.15, 0.32), matKayu); p.position.set(i * 2.8, 1.05, zz); g.add(p); }
			for (const xx of [-5.6, 5.6]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.32, 1.15, 0.32), matKayu); p.position.set(xx, 1.05, i * 2.8); g.add(p); }
		}
		const papan = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.5, 0.18), new THREE.MeshStandardMaterial({ color: 0xd8cfc0 }));
		papan.position.set(0, 1.6, -3.4); g.add(papan);
		const tiang = new THREE.Mesh(new THREE.BoxGeometry(0.28, 1.7, 0.28), matKayu);
		tiang.position.set(0, 0.85, -3.4); g.add(tiang);
		const lb = labelSprite("DIJUAL", { size: 40, color: "#7a4a21", h: 0.85, maxW: 2.4 });
		lb.position.set(0, 1.65, -3.25); g.add(lb);
		return g;
	}
	const cols = Math.max(3, Math.round(t.w / 1.55));
	const rows = Math.max(2, Math.round(t.h / 1.55));
	const texSamping = texFasad(t.warna, cols, rows, seed);
	const texDepan = texFasad(t.warna, cols, rows, seed, { pintu: true });
	const mkSisi = (tex) => { const m = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.95, emissive: 0xffc98a, emissiveMap: tex, emissiveIntensity: 0.35 }); MAT_SISI.push(m); return m; };
	const sisi = mkSisi(texSamping), depan = mkSisi(texDepan);
	const atas = new THREE.MeshStandardMaterial({ color: new THREE.Color(t.atap || t.warna).multiplyScalar(0.6), roughness: 1 });
	const body = new THREE.Mesh(new THREE.BoxGeometry(t.w, t.h, t.d), [sisi, sisi, atas, atas, depan, sisi]);
	body.position.y = 0.5 + t.h / 2;
	body.castShadow = true; body.receiveShadow = true;
	g.add(body);
	// atap blok bertingkat (tangga kotak ala Minecraft) — beda jelas dari karakter
	const warnaAtap = t.atap || new THREE.Color(t.warna).multiplyScalar(0.55).getHex();
	const matAtapB = new THREE.MeshStandardMaterial({ color: warnaAtap, roughness: 1 });
	const tingkat = t.atap ? 3 : 1;
	for (let i = 0; i < tingkat; i++) {
		const susut = i * 1.7;
		const lapis = new THREE.Mesh(new THREE.BoxGeometry(t.w + 0.9 - susut, 0.85, t.d + 0.9 - susut), matAtapB);
		lapis.position.y = 0.5 + t.h + 0.42 + i * 0.85;
		lapis.castShadow = true;
		g.add(lapis);
	}
	// tiang sudut kayu (aksen blok)
	for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
		const tiang = new THREE.Mesh(new THREE.BoxGeometry(0.55, t.h, 0.55), matKayu);
		tiang.position.set(sx * (t.w / 2 - 0.1), 0.5 + t.h / 2, sz * (t.d / 2 - 0.1));
		g.add(tiang);
	}
	if (kode === "RUKO" || kode === "RUKOPREM") {
		// kanopi blok + papan nama toko
		const kanopi = new THREE.Mesh(new THREE.BoxGeometry(t.w * 0.92, 0.4, 2.4), new THREE.MeshStandardMaterial({ color: kode === "RUKOPREM" ? 0xd4af37 : 0xd8574a, roughness: 0.9 }));
		kanopi.position.set(0, 2.9, t.d / 2 + 1.1); kanopi.castShadow = true; g.add(kanopi);
		for (const sx of [-1, 1]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.35, 2.9, 0.35), matKayu); p.position.set(sx * t.w * 0.42, 1.45, t.d / 2 + 2.1); g.add(p); }
	}
	if (kode === "KOS") {
		const tangki = new THREE.Mesh(new THREE.BoxGeometry(1.7, 1.7, 1.7), new THREE.MeshStandardMaterial({ color: 0xd96c2c, roughness: 0.9 }));
		tangki.position.set(t.w / 4, 0.5 + t.h + 1.7, 0); tangki.castShadow = true; g.add(tangki);
	}
	if (kode === "KANTOR") {
		for (let i = 0; i < 4; i++) { const seg = new THREE.Mesh(new THREE.BoxGeometry(0.4, 1.5, 0.4), matKayu); seg.position.y = 0.5 + t.h + 1.6 + i * 1.5; g.add(seg); }
		const lampu = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.7, 0.7), new THREE.MeshBasicMaterial({ color: 0xff5f56 }));
		lampu.position.y = 0.5 + t.h + 7.9; g.add(lampu);
	}
	if (kode === "RUMAH" || kode === "KONTRAKAN") {
		const p = pohon(); p.position.set(t.w / 2 + 1.9, 0.5, t.d / 2 - 0.8); g.add(p);
	}
	return g;
}

// ---- pabrik: gedung industri (badan lebar + cerobong + silo, aksen warna per jenis) ----
const PABRIK_WARNA = { makanan: 0xd97b2f, berat: 0xa04a5a, teknologi: 0x2f8fae };
function bangunPabrik(jenis) {
	const g = new THREE.Group();
	const pad = new THREE.Mesh(new THREE.BoxGeometry(13, 0.5, 13), matPad);
	pad.position.y = 0.25; pad.receiveShadow = true; g.add(pad);
	const warna = PABRIK_WARNA[jenis] || 0x777777;
	const tex = texFasad(0x8a8f96, 7, 3, jenis.length * 31);
	const sisi = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.95, emissive: 0xffc98a, emissiveMap: tex, emissiveIntensity: 0.3 });
	MAT_SISI.push(sisi);
	const atas = new THREE.MeshStandardMaterial({ color: 0x4c5157, roughness: 1 });
	const body = new THREE.Mesh(new THREE.BoxGeometry(11, 4.6, 9), [sisi, sisi, atas, atas, sisi, sisi]);
	body.position.y = 0.5 + 2.3; body.castShadow = true; body.receiveShadow = true; g.add(body);
	const stripe = new THREE.Mesh(new THREE.BoxGeometry(11.3, 1.1, 9.3), new THREE.MeshStandardMaterial({ color: warna, roughness: 0.9 }));
	stripe.position.y = 0.5 + 3.9; g.add(stripe);
	// cerobong kubus bertumpuk + asap kotak
	for (let i = 0; i < 4; i++) {
		const seg = new THREE.Mesh(new THREE.BoxGeometry(1.5 - i * 0.12, 1.5, 1.5 - i * 0.12), new THREE.MeshStandardMaterial({ color: i === 3 ? warna : 0x5a5f66, roughness: 1 }));
		seg.position.set(-3.6, 0.5 + 4.6 + 0.75 + i * 1.5, -2); seg.castShadow = true; g.add(seg);
	}
	for (let i = 0; i < 3; i++) {
		const asap = new THREE.Mesh(new THREE.BoxGeometry(0.9 + i * 0.45, 0.9 + i * 0.45, 0.9 + i * 0.45), new THREE.MeshStandardMaterial({ color: 0xd8dde2, roughness: 1, transparent: true, opacity: 0.75 - i * 0.18 }));
		asap.position.set(-3.6 + i * 0.55, 0.5 + 4.6 + 6.6 + i * 1.15, -2); g.add(asap);
	}
	// silo kotak
	const siloMat = new THREE.MeshStandardMaterial({ color: 0xb9bec6, roughness: 0.9 });
	const silo = new THREE.Mesh(new THREE.BoxGeometry(3, 6.4, 3), siloMat);
	silo.position.set(3.9, 0.5 + 3.2, -2.4); silo.castShadow = true; g.add(silo);
	const siloTop = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1, 2.2), new THREE.MeshStandardMaterial({ color: warna, roughness: 0.9 }));
	siloTop.position.set(3.9, 0.5 + 6.9, -2.4); g.add(siloTop);
	const pintu = new THREE.Mesh(new THREE.BoxGeometry(4.4, 3, 0.3), new THREE.MeshStandardMaterial({ color: 0x3a3f46, roughness: 0.95 }));
	pintu.position.set(0.6, 0.5 + 1.5, 4.6); g.add(pintu);
	return g;
}

// ---- PROYEK KONSTRUKSI (perintah Dhika 2026-12-16): bangunan member yang lagi
// dibangun (.properti bangun di bot) + proyek pabrik perusahaan tampil sebagai
// proyek beneran di kavling pemiliknya: struktur naik per lantai ngikutin persen
// progres bot (real-time), perancah, crane muter angkat material, tumpukan
// bahan, pagar seng, papan proyek + bar progres, dan kuli NPC animasi kerja.
// Data dari KOTA.proyek / KOTA.proyekPabrik / KOTA.proyekKota (export-kota.cjs).
const PROYEK_ANIM = [];
let proyekT = 0;
const GEO_BOX = new THREE.BoxGeometry(1, 1, 1); // satu geometri dibagi semua bagian proyek (hemat memori HP)
const matProyek = {
	beton: new THREE.MeshStandardMaterial({ color: 0xb9bcc0, roughness: 1 }),
	bata: new THREE.MeshStandardMaterial({ color: 0xa9603c, roughness: 1 }),
	sengOranye: new THREE.MeshStandardMaterial({ color: 0xe8762c, roughness: 0.9 }),
	sengPutih: new THREE.MeshStandardMaterial({ color: 0xe8e2d4, roughness: 0.9 }),
	besi: new THREE.MeshStandardMaterial({ color: 0x6b7280, roughness: 0.7 }),
	crane: new THREE.MeshStandardMaterial({ color: 0xf2b705, roughness: 0.8 }),
	papan: new THREE.MeshStandardMaterial({ color: 0xf5f0e0, roughness: 0.95 }),
	pasir: new THREE.MeshStandardMaterial({ color: 0xd9b878, roughness: 1 }),
	semen: new THREE.MeshStandardMaterial({ color: 0xcfd4d8, roughness: 1 }),
	drum: new THREE.MeshStandardMaterial({ color: 0x2f6db3, roughness: 0.85 }),
	barBg: new THREE.MeshBasicMaterial({ color: 0x22262e }),
	barIsi: new THREE.MeshBasicMaterial({ color: 0x7ee2a8 }),
};
function kotakPr(parent, mat, w, h, d, x, y, z, bayangan) {
	const ms = new THREE.Mesh(GEO_BOX, mat);
	ms.scale.set(w, h, d); ms.position.set(x, y, z);
	if (bayangan) { ms.castShadow = true; ms.receiveShadow = true; }
	parent.add(ms); return ms;
}
// kuli NPC: helm kuning + rompi oranye, lengan/kaki pivot buat animasi kerja
function kuliNPC(warnaCelana) {
	const g = new THREE.Group();
	const mat = (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.95 });
	const kulit = mat(0xe8b88a), rompi = mat(0xe8762c), celana = mat(warnaCelana || 0x3a4a63), helm = mat(0xf2c230), sepatu = mat(0x22262e);
	kotakPr(g, rompi, 0.62, 0.72, 0.34, 0, 1.28, 0, true);
	kotakPr(g, mat(0xf5f2e8), 0.64, 0.12, 0.36, 0, 1.32, 0); // garis reflektif rompi
	kotakPr(g, kulit, 0.44, 0.44, 0.42, 0, 1.88, 0, true);
	kotakPr(g, helm, 0.56, 0.2, 0.54, 0, 2.16, 0); // helm proyek
	kotakPr(g, helm, 0.66, 0.07, 0.64, 0, 2.05, 0);
	kotakPr(g, sepatu, 0.09, 0.09, 0.04, -0.11, 1.92, 0.22);
	kotakPr(g, sepatu, 0.09, 0.09, 0.04, 0.11, 1.92, 0.22);
	const lengan = (sisi) => { const p = new THREE.Group(); p.position.set(sisi * 0.4, 1.56, 0); kotakPr(p, rompi, 0.18, 0.62, 0.2, 0, -0.28, 0); kotakPr(p, kulit, 0.16, 0.18, 0.18, 0, -0.66, 0); g.add(p); return p; };
	const kaki = (sisi) => { const p = new THREE.Group(); p.position.set(sisi * 0.17, 0.94, 0); kotakPr(p, celana, 0.22, 0.8, 0.24, 0, -0.4, 0); kotakPr(p, sepatu, 0.24, 0.14, 0.38, 0, -0.87, 0.06); g.add(p); return p; };
	return { grup: g, lenganL: lengan(-1), lenganR: lengan(1), kakiL: kaki(-1), kakiR: kaki(1) };
}
function persenDariData(d) { // sama persis rumus bot: (progres kuli + jam berlalu) / butuhJam
	if (!d || !d.butuhJam) return 0;
	return Math.max(0, Math.min(99, ((d.progres || 0) + (Date.now() - d.mulai) / 3600000) / d.butuhJam * 100));
}
// bangun visual 1 proyek; data={mulai,butuhJam,progres} atau {persenTetap}
function bangunProyek(kode, data, labelTeks) {
	const t = kode === "PABRIK" ? { w: 11, d: 9, h: 4.6, warna: 0x8a8f96 } : TIPE[kode];
	const g = new THREE.Group();
	const persenAwal = data.persenTetap != null ? data.persenTetap : persenDariData(data);
	// alas tanah proyek + pondasi beton
	const alas = new THREE.Mesh(new THREE.BoxGeometry(13, 0.5, 13), matTanah(0x8a6242, 0x77522f, 31, 5, "rgba(0,0,0,.2)"));
	alas.position.y = 0.25; alas.receiveShadow = true; g.add(alas);
	kotakPr(g, matProyek.beton, t.w + 1.2, 0.7, t.d + 1.2, 0, 0.85, 0, true);
	// struktur per lantai: slab + kolom + dinding bata, muncul ngikutin persen
	const totalLantai = Math.max(2, Math.round(t.h / 3.1));
	const tinggiLantai = t.h / totalLantai;
	const texBata = texFasad(0xa9603c, Math.max(3, Math.round(t.w / 1.55)), 2, 777);
	const matDinding = new THREE.MeshStandardMaterial({ map: texBata, roughness: 1 });
	const lantaiList = [];
	for (let i = 0; i < totalLantai; i++) {
		const lg = new THREE.Group();
		const y0 = 1.2 + i * tinggiLantai;
		kotakPr(lg, matProyek.beton, t.w + 0.4, 0.35, t.d + 0.4, 0, y0, 0, true); // slab lantai
		for (const sx of [-1, 1]) for (const sz of [-1, 1])
			kotakPr(lg, matProyek.beton, 0.5, tinggiLantai, 0.5, sx * (t.w / 2 - 0.25), y0 + tinggiLantai / 2, sz * (t.d / 2 - 0.25), true);
		if (i < totalLantai - 1) { // dinding bata lantai bawah (lantai teratas masih rangka)
			const dinding = new THREE.Mesh(new THREE.BoxGeometry(t.w - 0.4, tinggiLantai - 0.3, t.d - 0.4), matDinding);
			dinding.position.y = y0 + tinggiLantai / 2; dinding.castShadow = true; dinding.receiveShadow = true; lg.add(dinding);
		}
		g.add(lg); lantaiList.push(lg);
	}
	// besi tulangan nongol di lantai teratas yang lagi dikerjakan
	const rebar = new THREE.Group();
	for (let i = 0; i < 8; i++) kotakPr(rebar, matProyek.besi, 0.09, 1.7, 0.09, -t.w / 2 + 0.6 + i * (t.w - 1.2) / 7, 0.85, (i % 2 ? 1 : -1) * (t.d / 2 - 0.5));
	g.add(rebar);
	// perancah (scaffolding) sisi depan + kanan: tiang + palang + papan pijakan
	const tinggiScaffold = Math.min(t.h + 2, 3 + (persenAwal / 100) * t.h + 4);
	const scaffold = new THREE.Group();
	const tiangS = (x, z) => kotakPr(scaffold, matProyek.besi, 0.16, tinggiScaffold, 0.16, x, tinggiScaffold / 2, z);
	for (let i = 0; i <= 4; i++) { const x = -t.w / 2 - 0.4 + i * (t.w + 0.8) / 4; tiangS(x, t.d / 2 + 1.3); tiangS(x, t.d / 2 + 2.3); }
	for (let i = 0; i <= 3; i++) { const z = -t.d / 2 + i * t.d / 3; tiangS(t.w / 2 + 1.3, z); tiangS(t.w / 2 + 2.3, z); }
	for (let lv = 1; lv <= Math.floor(tinggiScaffold / 2.6); lv++) {
		const y = lv * 2.6;
		kotakPr(scaffold, matProyek.besi, t.w + 1.2, 0.13, 0.13, 0, y, t.d / 2 + 1.3);
		kotakPr(scaffold, matProyek.besi, t.w + 1.2, 0.13, 0.13, 0, y, t.d / 2 + 2.3);
		kotakPr(scaffold, matKayu, t.w + 0.8, 0.14, 1.1, 0, y + 0.12, t.d / 2 + 1.8); // papan pijakan
		kotakPr(scaffold, matProyek.besi, 0.13, 0.13, t.d + 0.6, t.w / 2 + 1.3, y, 0);
		kotakPr(scaffold, matKayu, 1.1, 0.14, t.d + 0.4, t.w / 2 + 1.8, y + 0.12, 0);
	}
	g.add(scaffold);
	// crane tower di pojok belakang-kanan: mast + jib muter + beban material naik-turun
	const crane = new THREE.Group();
	const tinggiCrane = Math.min(36, t.h * 0.85 + 9);
	crane.position.set(t.w / 2 + 3.4, 0, -t.d / 2 + 0.5);
	kotakPr(crane, matProyek.beton, 2.4, 0.8, 2.4, 0, 0.4, 0, true);
	for (const sx of [-0.55, 0.55]) for (const sz of [-0.55, 0.55])
		kotakPr(crane, matProyek.crane, 0.2, tinggiCrane, 0.2, sx, tinggiCrane / 2, sz, true);
	for (let y = 2.2; y < tinggiCrane; y += 2.6) {
		kotakPr(crane, matProyek.crane, 1.3, 0.16, 0.16, 0, y, -0.55); kotakPr(crane, matProyek.crane, 1.3, 0.16, 0.16, 0, y, 0.55);
		kotakPr(crane, matProyek.crane, 0.16, 0.16, 1.3, -0.55, y, 0); kotakPr(crane, matProyek.crane, 0.16, 0.16, 1.3, 0.55, y, 0);
	}
	const craneAtas = new THREE.Group(); craneAtas.position.y = tinggiCrane; crane.add(craneAtas);
	kotakPr(craneAtas, matProyek.crane, 1.5, 1.1, 1.5, 0, 0.55, 0, true); // kabin
	const panjangJib = t.w + 6;
	kotakPr(craneAtas, matProyek.crane, panjangJib, 0.32, 0.32, -panjangJib / 2 + 0.6, 1.35, 0, true); // jib ke atas bangunan
	kotakPr(craneAtas, matProyek.crane, panjangJib, 0.18, 0.18, -panjangJib / 2 + 0.6, 0.75, 0);
	kotakPr(craneAtas, matProyek.crane, 4.6, 0.32, 0.32, 2.9, 1.35, 0); // counter-jib
	kotakPr(craneAtas, matProyek.beton, 1.1, 1.7, 1.3, 4.9, 0.6, 0); // pemberat
	kotakPr(craneAtas, matProyek.crane, 0.24, 3.4, 0.24, 0, 2.6, 0); // menara apex
	const beban = new THREE.Group(); craneAtas.add(beban);
	const kabel = kotakPr(beban, matProyek.besi, 0.07, 1, 0.07, 0, -0.5, 0);
	const pallet = new THREE.Group(); beban.add(pallet);
	kotakPr(pallet, matKayu, 1.7, 0.16, 1.3, 0, 0, 0);
	kotakPr(pallet, matProyek.bata, 1.5, 0.85, 1.1, 0, 0.52, 0, true); // tumpukan bata diangkat crane
	g.add(crane);
	// pagar seng keliling kavling (celah gerbang di depan) + papan proyek + bar progres
	const pagar = new THREE.Group();
	let panelKe = 0;
	const panel = (x, z, rotY) => { const p = kotakPr(pagar, panelKe++ % 2 ? matProyek.sengPutih : matProyek.sengOranye, 3.05, 2.1, 0.12, x, 1.05, z, true); p.rotation.y = rotY; };
	for (let i = -2; i <= 2; i++) { if (i !== 0) panel(i * 3.1, 7.7, 0); panel(i * 3.1, -7.7, 0); panel(-7.7, i * 3.1, Math.PI / 2); panel(7.7, i * 3.1, Math.PI / 2); }
	g.add(pagar);
	const papanPr = new THREE.Group(); papanPr.position.set(-4.4, 0, 7.55); g.add(papanPr);
	kotakPr(papanPr, matKayu, 0.22, 3.4, 0.22, -1.5, 1.7, 0); kotakPr(papanPr, matKayu, 0.22, 3.4, 0.22, 1.5, 1.7, 0);
	kotakPr(papanPr, matProyek.papan, 3.9, 1.9, 0.16, 0, 3.1, 0, true);
	const lbPapanPr = labelSprite("🏗️ PROYEK", { size: 42, color: "#b3540a", h: 0.95, maxW: 3.5 }); lbPapanPr.position.set(0, 3.45, 0.35); papanPr.add(lbPapanPr);
	const lbPersen = labelSprite(Math.floor(persenAwal) + "%", { size: 44, color: "#333333", h: 0.85, maxW: 2.2 }); lbPersen.position.set(0, 2.45, 0.35); papanPr.add(lbPersen);
	const barGrup = new THREE.Group(); barGrup.position.set(3.6, 2.9, 7.55); g.add(barGrup);
	kotakPr(barGrup, matProyek.barBg, 5.6, 0.55, 0.18, 0, 0, 0);
	const barIsiGeo = new THREE.BoxGeometry(1, 1, 1); barIsiGeo.translate(0.5, 0, 0);
	const barIsi = new THREE.Mesh(barIsiGeo, matProyek.barIsi); barIsi.scale.set(5.3 * persenAwal / 100, 0.38, 0.22); barIsi.position.set(-2.65, 0, 0.02); barGrup.add(barIsi);
	// tumpukan material: bata, karung semen, pasir, drum
	const matGrup = new THREE.Group(); g.add(matGrup);
	for (let i = 0; i < 3; i++) kotakPr(matGrup, matProyek.bata, 1.9 - i * 0.25, 0.55, 1.3, -5.6, 0.78 + i * 0.56, 4.6, true);
	for (let i = 0; i < 4; i++) kotakPr(matGrup, matProyek.semen, 1.15, 0.42, 0.75, -5.7 + (i % 2) * 1.25, 0.72 + Math.floor(i / 2) * 0.44, 1.8, true);
	for (let i = 0; i < 3; i++) kotakPr(matGrup, matProyek.pasir, 2.5 - i * 0.7, 0.55, 2.5 - i * 0.7, 5.9, 0.78 + i * 0.5, 4.9, true);
	for (const dx of [0, 1.05]) kotakPr(matGrup, matProyek.drum, 0.85, 1.25, 0.85, 6.1 + dx, 1.13, 1.6, true);
	// label nama proyek melayang (kecil, ngikut aturan label kota)
	if (labelTeks) { const lb = labelSprite(labelTeks, { color: "#ffb454", size: 38, h: 1.35, maxW: 11 }); lb.position.set(0, Math.min(t.h, 8 + persenAwal / 100 * t.h) + 5.5, 2); g.add(lb); }
	// kuli NPC kerja: angkat bata jalan, palu di perancah, dorong gerobak, mandor
	const kuliList = [];
	const tambahKuli = (peran, x, y, z, rotY, celana) => {
		const k = kuliNPC(celana); k.grup.position.set(x, y, z); k.grup.rotation.y = rotY; g.add(k.grup);
		kuliList.push({ ...k, peran, x0: x, y0: y, z0: z, fase: Math.random() * 6.28 });
		return k;
	};
	const kAngkat = tambahKuli("angkat", -4.6, 0.5, 5.9, Math.PI / 2, 0x3a4a63);
	kotakPr(kAngkat.grup, matProyek.bata, 0.85, 0.5, 0.55, 0, 1.15, 0.42, true); // bata dipikul di dada
	const yPlank = Math.max(2.8, Math.min(tinggiScaffold - 1.2, 1.2 + (persenAwal / 100) * t.h));
	tambahKuli("palu", t.w / 4, yPlank, t.d / 2 + 1.8, Math.PI, 0x5a4230);
	const kGerobak = tambahKuli("gerobak", 4.8, 0.5, 6.1, -Math.PI / 2, 0x2e5631);
	const gerobak = new THREE.Group(); gerobak.position.set(0, 0, 0.95); kGerobak.grup.add(gerobak);
	kotakPr(gerobak, matProyek.besi, 1.05, 0.5, 1.35, 0, 0.62, 0, true);
	kotakPr(gerobak, matProyek.pasir, 0.9, 0.35, 1.15, 0, 0.95, 0);
	kotakPr(gerobak, matKayu, 0.12, 0.12, 0.9, -0.42, 0.72, -0.95); kotakPr(gerobak, matKayu, 0.12, 0.12, 0.9, 0.42, 0.72, -0.95);
	const roda = kotakPr(gerobak, matProyek.barBg, 0.55, 0.55, 0.16, 0, 0.3, 0.72); roda.rotation.z = Math.PI / 4;
	tambahKuli("mandor", -2.6, 0.5, 6.9, Math.PI + 0.5, 0x27324a);
	const animPr = { data, lantaiList, totalLantai, tinggiLantai, rebar, craneAtas, beban, kabel, pallet, panjangJib, barIsi, kuliList, persenTampil: -1, fase: Math.random() * 6.28 };
	PROYEK_ANIM.push(animPr);
	terapkanPersenProyek(animPr, persenAwal);
	return g;
}
function terapkanPersenProyek(a, persen) {
	const lantaiJadi = Math.max(1, Math.ceil(persen / 100 * a.totalLantai));
	a.lantaiList.forEach((lg, i) => { lg.visible = i < lantaiJadi; });
	a.rebar.position.y = 1.2 + lantaiJadi * a.tinggiLantai;
	a.barIsi.scale.x = Math.max(0.02, 5.3 * persen / 100);
	a.persenTampil = persen;
}
function updateProyek(dt) { // dipanggil tiap tick: crane + kuli gerak, persen naik real-time
	proyekT += dt;
	for (const a of PROYEK_ANIM) {
		const persen = a.data.persenTetap != null ? a.data.persenTetap : persenDariData(a.data);
		if (Math.abs(persen - a.persenTampil) > 0.4) terapkanPersenProyek(a, persen);
		a.craneAtas.rotation.y = Math.sin(proyekT * 0.14 + a.fase) * 0.75;
		const trolley = -a.panjangJib * (0.45 + 0.3 * Math.sin(proyekT * 0.21 + a.fase * 2));
		a.beban.position.set(trolley + 0.6, 0.75, 0);
		const panjangKabel = 4.5 + 2.6 * (0.5 + 0.5 * Math.sin(proyekT * 0.33 + a.fase));
		a.kabel.scale.y = panjangKabel; a.kabel.position.y = -panjangKabel / 2;
		a.pallet.position.y = -panjangKabel - 0.1;
		a.pallet.rotation.y = Math.sin(proyekT * 0.5 + a.fase) * 0.14;
		for (const k of a.kuliList) updateKuli(k);
	}
	for (const k of KULI_KOTA) updateKuli(k);
}
const KULI_KOTA = []; // kuli proyek kota (alun-alun), animasi sama
function updateKuli(k) {
			const s = proyekT * 2.4 + k.fase;
			if (k.peran === "angkat" || k.peran === "gerobak") { // jalan bolak-balik bawa material
				const maju = Math.sin(proyekT * 0.32 + k.fase);
				k.grup.position.x = k.x0 + maju * 2.6;
				k.grup.rotation.y = (Math.cos(proyekT * 0.32 + k.fase) >= 0 ? 1 : -1) * Math.PI / 2;
				k.kakiL.rotation.x = Math.sin(s * 1.7) * 0.62; k.kakiR.rotation.x = -Math.sin(s * 1.7) * 0.62;
				k.lenganL.rotation.x = k.peran === "angkat" ? -1.15 : -0.85;
				k.lenganR.rotation.x = k.peran === "angkat" ? -1.15 : -0.85;
				k.grup.position.y = (k.y0 || 0.5) + Math.abs(Math.sin(s * 1.7)) * 0.07;
			} else if (k.peran === "palu") { // mukul-mukul di perancah
				k.lenganR.rotation.x = -1.9 + Math.sin(s * 2.6) * 0.85;
				k.lenganL.rotation.x = -0.5 + Math.sin(s * 2.6 + 1) * 0.2;
				k.grup.rotation.x = 0.1 + Math.sin(s * 2.6) * 0.05;
			} else { // mandor ngawasin, tangan nunjuk-nunjuk
				k.lenganR.rotation.x = -1.35 + Math.sin(proyekT * 0.9 + k.fase) * 0.3;
				k.lenganL.rotation.x = 0.15;
				k.grup.rotation.y = Math.PI + 0.5 + Math.sin(proyekT * 0.45 + k.fase) * 0.35;
			}
}

// ---- tanah kota + jalan ----
// [TAHAP1 2026-12-14] tanah diperluas ke utara (pusat z=-80, ujung -460) biar kawasan member ga melayang di luar rumput.
const ground = new THREE.Mesh(new THREE.PlaneGeometry(560, 760), matTanah(0x5da33c, 0x4c8f31, 3, 190)); // padang rumput kotak-kotak
ground.rotation.x = -Math.PI / 2; ground.position.z = -80; ground.receiveShadow = true; scene.add(ground);
const matJalan = matTanah(0x3c3c40, 0x333338, 7, 90, "rgba(0,0,0,.3)"); // aspal blok
const matGaris = new THREE.MeshBasicMaterial({ color: 0xf2e3a1 });
function jalan(z, wdt) {
	const j = new THREE.Mesh(new THREE.PlaneGeometry(560, wdt), matJalan);
	j.rotation.x = -Math.PI / 2; j.position.set(0, 0.02, z); j.receiveShadow = true; scene.add(j);
	for (let gx = -276; gx <= 276; gx += 8) { const garis = new THREE.Mesh(new THREE.PlaneGeometry(4, 0.5), matGaris); garis.rotation.x = -Math.PI / 2; garis.position.set(gx, 0.04, z); scene.add(garis); }
}
jalan(10, 7);
function jalanV(x, wdt, zTengah, panjang) {
	const j = new THREE.Mesh(new THREE.PlaneGeometry(wdt, panjang), matJalan);
	j.rotation.x = -Math.PI / 2; j.position.set(x, 0.02, zTengah); j.receiveShadow = true; scene.add(j);
	for (let gz = zTengah - panjang / 2 + 2; gz <= zTengah + panjang / 2 - 2; gz += 8) { const garis = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 4), matGaris); garis.rotation.x = -Math.PI / 2; garis.position.set(x, 0.04, gz); scene.add(garis); }
}
jalan(56, 6);
jalanV(-52, 6, -2, 176);
jalanV(52, 6, -2, 176);
function lampuJalan(x, z) { // lampu voxel: tiang kubus + kubus glowstone
	const g = new THREE.Group();
	for (let i = 0; i < 4; i++) { const seg = new THREE.Mesh(new THREE.BoxGeometry(0.34, 1.15, 0.34), matKayu); seg.position.y = 0.57 + i * 1.15; g.add(seg); }
	const bola = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.85, 0.85), new THREE.MeshBasicMaterial({ color: 0xffd9a0 }));
	bola.position.y = 5.05; g.add(bola);
	tambahGlow(g, 0, 5.05, 0, 4.6);
	const tudung = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.3, 1.25), matKayu);
	tudung.position.y = 5.62; g.add(tudung);
	g.position.set(x, 0, z); scene.add(g);
}
for (let x = -96; x <= 96; x += 24) { lampuJalan(x, 5.8); lampuJalan(x, 14.2); }
// [LUNA 2026-12-13] TROTOAR + ZEBRA + PAPAN NAMA JALAN (rombak tata kota): kota kerasa kayak kota beneran, flat voxel
const matTrotoar = matTanah(0xb8b4a8, 0xa8a498, 21, 60, "rgba(0,0,0,.18)");
function trotoar(x, z, w, d) { const t = new THREE.Mesh(new THREE.PlaneGeometry(w, d), matTrotoar); t.rotation.x = -Math.PI / 2; t.position.set(x, 0.035, z); t.receiveShadow = true; scene.add(t); }
trotoar(0, 4.6, 280, 1.8); trotoar(0, 15.4, 280, 1.8);          // Jl. Utama
trotoar(0, 52.2, 280, 1.6); trotoar(0, 59.8, 280, 1.6);        // Jl. Niaga
trotoar(0, 62.2, 280, 1.6); trotoar(0, 69.8, 280, 1.6);        // Jl. Industri
trotoar(-55.8, -2, 1.6, 176); trotoar(-48.2, -2, 1.6, 176);
trotoar(48.2, -2, 1.6, 176); trotoar(55.8, -2, 1.6, 176);
const matZebra = new THREE.MeshBasicMaterial({ color: 0xf5f2e8 });
for (let i = -2; i <= 2; i++) { const zb = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 6.2), matZebra); zb.rotation.x = -Math.PI / 2; zb.position.set(i * 2.1, 0.05, 10); scene.add(zb); } // zebra cross di spawn
for (let i = -2; i <= 2; i++) { const zb = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 5.2), matZebra); zb.rotation.x = -Math.PI / 2; zb.position.set(52 + i * 2.1, 0.05, 56); scene.add(zb); } // zebra Jl. Niaga x Jl. Timur
function papanJalan(teks, x, z) {
	const g = new THREE.Group();
	const tiang = new THREE.Mesh(new THREE.BoxGeometry(0.22, 3.2, 0.22), matKayu); tiang.position.y = 1.6; g.add(tiang);
	const papan = new THREE.Mesh(new THREE.BoxGeometry(4.6, 1.05, 0.16), new THREE.MeshStandardMaterial({ color: 0x1e5631, roughness: 0.9 })); papan.position.y = 3.1; g.add(papan);
	const lb = labelSprite(teks, { size: 40, color: "#ffffff", h: 0.8, maxW: 4.2 }); lb.position.set(0, 3.1, 0.35); g.add(lb);
	g.position.set(x, 0, z); scene.add(g);
}
papanJalan("Jl. Utama", 7, 15.4); papanJalan("Jl. Niaga", 7, 59.8); papanJalan("Jl. Industri", 7, 69.8);
for (let x = -96; x <= 96; x += 32) { lampuJalan(x, 52.4); }
for (let z = -76; z <= 44; z += 24) { lampuJalan(-48.4, z); lampuJalan(48.4, z); }

// ---- tata kota: kawasan member + kawasan niaga (semua data asli, di atas kavling) ----
const CELL = 17;
const klikTarget = [];
const fokusMap = {};
const grupKota = new THREE.Group(); scene.add(grupKota);

const matKavlingIsi = matTanah(0x6f9e46, 0x5d8a3a, 11, 5);
const matKavlingKosong = matTanah(0x8a6242, 0x77522f, 13, 5, "rgba(0,0,0,.2)"); // tanah coklat belum dibangun
function kavling(x, z, isi) {
	const p = new THREE.Mesh(new THREE.PlaneGeometry(CELL - 2.5, CELL - 2.5), isi ? matKavlingIsi : matKavlingKosong);
	p.rotation.x = -Math.PI / 2; p.position.set(x, 0.015, z); p.receiveShadow = true; grupKota.add(p);
	if (!isi) { const lb = labelSprite("kavling kosong", { color: "#5d6b80", size: 26, bold: false, h: 0.65, maxW: 4 }); lb.position.set(x, 2.4, z); grupKota.add(lb); }
}
const SEMUA_INFO = [];
const COLLIDERS = []; // AABB bangunan buat collision mode game
function tempatkan(unit, x, z, info) {
	unit.position.set(x, 0, z);
	info.x = x; info.z = z;
	const uk = info.kode === "PABRIK" ? { w: 11, d: 9 } : TIPE[info.kode];
	if (uk && info.kode !== "TANAH") COLLIDERS.push({ minX: x - uk.w / 2, maxX: x + uk.w / 2, minZ: z - uk.d / 2, maxZ: z + uk.d / 2, info });
	unit.traverse((o) => { if (o.isMesh) { o.userData.info = info; klikTarget.push(o); } });
	if (uk && info.kode !== "TANAH") tambahGlow(unit, 0, Math.min(uk.h || 6, 14) * 0.55 + 0.5, (uk.d || 6) / 2 + 0.7, Math.max(5, (uk.w || 7) * 0.9));
	grupKota.add(unit);
	SEMUA_INFO.push(info);
	return unit;
}

// kawasan member: tiap pemilik satu kawasan kavling (bangunan + tanah kosong aslinya), digambar berurutan ke utara.
// Jalan utara digambar SETELAH kawasan terakhir — posisinya ngikutin data, jadi ga pernah ketimpa bangunan.
let totalBangunan = 0, seedG = 11;
const memberArea = [];
let zCursor = -13;
KOTA.owners.forEach((own, oi) => {
	const warna = WARNA_PEMILIK[oi % WARNA_PEMILIK.length];
	const units = [];
	for (const [kode, n] of Object.entries(own.items)) { if (kode === "TANAH") continue; for (let i = 0; i < n; i++) units.push(kode); }
	const tanahKosongAsli = own.items.TANAH || 0;
	const tanahKosong = Math.min(tanahKosongAsli, 8); // [TAHAP1] visual tanah kosong dibatasi, sisanya disebut di label
	const proyekOwner = (KOTA.proyek || []).filter((pr) => pr.pemilik === own.jid); // [PROYEK-KONSTRUKSI] bangunan member lagi dibangun
	const totalVisual = units.length + tanahKosong + proyekOwner.length;
	const perRow = Math.max(4, Math.min(6, Math.ceil(Math.sqrt(Math.max(1, totalVisual)) * 1.4))); // grid 2D, ga memanjang ke utara
	const rowsNeed = Math.max(1, Math.ceil(totalVisual / perRow));
	const rowZ = zCursor;
	let cx = 0;
	const hitungKode = {};
	units.forEach((kode, i) => {
		const idxKode = hitungKode[kode] = (hitungKode[kode] || 0) + 1;
		const col = i % perRow, baris = Math.floor(i / perRow);
		const x = (col - (perRow - 1) / 2) * CELL;
		const z = rowZ - baris * 18;
		cx += x;
		kavling(x, z, true);
		tempatkan(bangunUnit(kode, seedG++), x, z, {
			judul: TIPE[kode].nama, pemilik: own.nama, kode, jid: own.jid, bid: "M:" + own.jid + ":" + kode + ":" + (idxKode - 1), // [PINTU-IZIN] id bangunan stabil buat bot
			nilai: KOTA.harga[kode] || 0, penghuni: KOTA.penghuni[kode] ?? 0, contoh: false,
		});
		totalBangunan++;
	});
	const totalSlot = units.length + tanahKosong;
	for (let s = units.length; s < totalSlot; s++) {
		const col = s % perRow, baris = Math.floor(s / perRow);
		kavling((col - (perRow - 1) / 2) * CELL, rowZ - baris * 18, false);
	}
	// [PROYEK-KONSTRUKSI] slot proyek sesudah bangunan jadi + tanah kosong, di kawasan pemiliknya
	proyekOwner.forEach((pr, pi) => {
		const s = totalSlot + pi;
		const col = s % perRow, baris = Math.floor(s / perRow);
		const x = (col - (perRow - 1) / 2) * CELL, z = rowZ - baris * 18;
		kavling(x, z, true);
		tempatkan(bangunProyek(pr.kode, pr, `🏗️ ${TIPE[pr.kode].nama} — ${own.nama}`), x, z, {
			judul: "🏗️ Proyek " + TIPE[pr.kode].nama, pemilik: own.nama, kode: pr.kode, jid: own.jid, bid: "PR:" + pr.id,
			nilai: KOTA.harga[pr.kode] || 0, penghuni: 0, contoh: false, proyek: true, proyekData: pr,
		});
		fokusMap["proyek-" + pr.id] = { x, z, tinggi: 36, jarak: 40 };
	});
	if (units.length || tanahKosong || proyekOwner.length) {
		cx /= Math.max(1, units.length);
		const lb = labelSprite(`${own.nama} — ${units.length} bangunan${tanahKosongAsli > 0 ? ` • ${tanahKosongAsli} tanah kosong` : ""}${proyekOwner.length ? ` • 🏗️ ${proyekOwner.length} proyek` : ""}`, { color: "#" + warna.toString(16).padStart(6, "0"), h: 1.5, maxW: 16 });
		lb.position.set(cx, 13.5, rowZ + 2);
		grupKota.add(lb);
		const ring = new THREE.Mesh(new THREE.RingGeometry(1, 1.35, 40), new THREE.MeshBasicMaterial({ color: warna, transparent: true, opacity: 0.0, side: THREE.DoubleSide }));
		ring.rotation.x = -Math.PI / 2; ring.position.set(cx, 0.06, rowZ - 4);
		ring.scale.setScalar(perRow * CELL * 0.52);
		grupKota.add(ring);
		fokusMap[own.jid] = { x: cx, z: rowZ - 4, ring };
		memberArea.push(own);
	}
	zCursor -= rowsNeed * 18 + 8;
});
// jalan utara — selalu di belakang kawasan member terakhir
const jalanUtaraZ = zCursor - 12;
jalan(jalanUtaraZ, 6);
for (let x = -96; x <= 96; x += 32) lampuJalan(x, jalanUtaraZ + 3.6);

// kawasan niaga: toko asli punya perusahaan member, berderet di selatan jalan utama
const niagaZ = 34;
const tokoList = (typeof KOTA !== "undefined" && KOTA.toko) || [];
const slotNiaga = Math.max(6, tokoList.length);
for (let s = 0; s < slotNiaga; s++) {
	const x = (s - (slotNiaga - 1) / 2) * CELL;
	const t = tokoList[s];
	kavling(x, niagaZ, !!t);
	if (!t) continue;
	tempatkan(bangunUnit("RUKO", 700 + s * 13), x, niagaZ, {
		judul: "🏬 " + t.nama, pemilik: t.perusahaan + " (" + t.kode + ")", kode: "RUKO", jid: t.owner, bid: "T:" + t.kode,
		nilai: KOTA.harga.RUKO || 0, penghuni: 0, contoh: false, toko: true, tokoKode: t.kode, tokoJenis: t.jenis || null,
	});
	totalBangunan++;
	const lbT = labelSprite(t.nama, { color: "#7ee2a8", size: 38, h: 1.3, maxW: 9 });
	lbT.position.set(x, 10.5, niagaZ + 1); grupKota.add(lbT);
	fokusMap["toko-" + t.kode] = { x, z: niagaZ };
}
if (tokoList.length) {
	const lbN = labelSprite("KAWASAN NIAGA", { color: "#7ee2a8", size: 40, h: 1.9, maxW: 16 });
	lbN.position.set(0, 15, niagaZ + 7); grupKota.add(lbN);
}
// kawasan industri: pabrik asli punya perusahaan, di selatan kawasan niaga
const industriZ = 76;
jalan(66, 6);
for (let x = -96; x <= 96; x += 32) lampuJalan(x, 62.4);
const pabrikList = (typeof KOTA !== "undefined" && KOTA.pabrik) || [];
const JENIS_NAMA = { makanan: "Makanan", berat: "Berat", teknologi: "Teknologi" };
const JENIS_WARNA_LB = { makanan: "#ffb454", berat: "#ff8fa3", teknologi: "#4dd0e1" };
const proyekPabrikList = KOTA.proyekPabrik || []; // [PROYEK-KONSTRUKSI] pabrik perusahaan lagi dibangun (nunggu 3 hari)
const slotIndustri = Math.max(6, pabrikList.length + proyekPabrikList.length);
for (let s = 0; s < slotIndustri; s++) {
	const x = (s - (slotIndustri - 1) / 2) * CELL - (slotIndustri > 8 ? CELL : 0); // geser barat biar slot terakhir ga nabrak Gedung Bursa (92,76)
	const pf = pabrikList[s];
	const pp = !pf ? proyekPabrikList[s - pabrikList.length] : null;
	kavling(x, industriZ, !!(pf || pp));
	if (pp) { // slot proyek pabrik: konstruksi + kuli, belum bisa dimasuki
		tempatkan(bangunProyek("PABRIK", { mulai: pp.mulai, butuhJam: 72, progres: 0 }, `🏗️ Pabrik ${pp.kode} — ${pp.perusahaan}`), x, industriZ, {
			judul: "🏗️ Proyek Pabrik " + (JENIS_NAMA[pp.jenis] || pp.jenis), pemilik: pp.perusahaan + " (" + pp.kode + ")", kode: "PABRIK", jid: pp.owner, bid: "PP:" + pp.kode,
			nilai: 50000000, penghuni: 0, contoh: false, proyek: true, proyekData: { mulai: pp.mulai, butuhJam: 72, progres: 0 },
		});
		fokusMap["proyekpabrik-" + pp.kode] = { x, z: industriZ, tinggi: 26, jarak: 36 };
		continue;
	}
	if (!pf) continue;
	tempatkan(bangunPabrik(pf.jenis), x, industriZ, {
			judul: "🏭 Pabrik " + (JENIS_NAMA[pf.jenis] || pf.jenis), pemilik: pf.perusahaan + " (" + pf.kode + ")", kode: "PABRIK", jid: pf.owner, bid: "P:" + pf.kode + ":" + s,
		nilai: 50000000, penghuni: 0, contoh: false, pabrik: true,
	});
	totalBangunan++;
	const lbP = labelSprite(pf.kode + " • " + (JENIS_NAMA[pf.jenis] || pf.jenis), { color: JENIS_WARNA_LB[pf.jenis] || "#ffa94d", size: 38, h: 1.3, maxW: 9 });
	lbP.position.set(x, 11.5, industriZ + 1); grupKota.add(lbP);
	fokusMap["pabrik-" + pf.kode + "-" + s] = { x, z: industriZ };
}
if (pabrikList.length) {
	const lbI = labelSprite("KAWASAN INDUSTRI", { color: "#ffa94d", size: 40, h: 1.9, maxW: 16 });
	lbI.position.set(0, 16, industriZ + 7); grupKota.add(lbI);
}
// awan kotak ala Minecraft, melayang pelan
const awanList = [];
{
	const matAwan = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.88 });
	let sdA = 4242; const rndA = () => { sdA = (sdA * 16807) % 2147483647; return sdA / 2147483647; };
	for (let i = 0; i < 16; i++) {
		const aw = new THREE.Group();
		const n = 3 + Math.floor(rndA() * 3);
		for (let j = 0; j < n; j++) {
			const b = new THREE.Mesh(new THREE.BoxGeometry(7 + rndA() * 9, 1.6, 5 + rndA() * 5), matAwan);
			b.position.set(j * 5.5 - n * 2.5, rndA() * 0.8, rndA() * 3 - 1.5);
			aw.add(b);
		}
		aw.position.set(rndA() * 340 - 170, 62 + rndA() * 22, rndA() * 300 - 180);
		scene.add(aw); awanList.push(aw);
	}
}
const lbMember = labelSprite("KAWASAN MEMBER", { color: "#ffb454", size: 40, h: 1.9, maxW: 16 });
lbMember.position.set(0, 17, -8); grupKota.add(lbMember);
for (let i = 0; i < 7; i++) { const p = pohon(); p.position.set(-100 + i * 33 + (i % 3) * 5, 0, 22 + (i % 2) * 3); p.scale.setScalar(1.3); grupKota.add(p); }
// taman kota di barat — ruang terbukanya kota
const taman = new THREE.Mesh(new THREE.PlaneGeometry(56, 34), matTanah(0x67b244, 0x579c36, 17, 16));
taman.rotation.x = -Math.PI / 2; taman.position.set(-84, 0.03, 34); taman.receiveShadow = true; grupKota.add(taman);
const lbTaman = labelSprite("TAMAN KOTA", { color: "#8fce9f", size: 36, h: 1.5, maxW: 12 });
lbTaman.position.set(-84, 9, 34); grupKota.add(lbTaman);
for (let i = 0; i < 6; i++) { const p = pohon(); p.position.set(-104 + (i % 3) * 20, 0, 26 + Math.floor(i / 3) * 16); p.scale.setScalar(1.6); grupKota.add(p); }
lampuJalan(-62, 22); lampuJalan(-62, 46); lampuJalan(-106, 22); lampuJalan(-106, 46);
// bangku taman sederhana
for (const [bx, bz] of [[-72, 28], [-96, 28], [-72, 42], [-96, 42]]) {
	const bg = new THREE.Group();
	const duduk = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.22, 0.9), matKayu); duduk.position.y = 0.75; bg.add(duduk);
	const sandar = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.9, 0.18), matKayu); sandar.position.set(0, 1.25, -0.42); bg.add(sandar);
	for (const sx of [-1.35, 1.35]) { const kakiB = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.75, 0.8), matKayu); kakiB.position.set(sx, 0.38, 0); bg.add(kakiB); }
	bg.position.set(bx, 0, bz); grupKota.add(bg);
}
// [LUNA 2026-12-13] LANDMARK KOTA di timur: Balai Kota, Bank Negara, Gedung Bursa + plaza.
// Bangunan publik kota (bukan properti member), bisa dimasuki, interiornya nyambung fungsi bot-nya.
const plaza = new THREE.Mesh(new THREE.PlaneGeometry(46, 30), matTanah(0xcac2ae, 0xb8ae96, 23, 12, "rgba(0,0,0,.15)"));
plaza.rotation.x = -Math.PI / 2; plaza.position.set(92, 0.03, 10); plaza.receiveShadow = true; grupKota.add(plaza);
const lbPlaza = labelSprite("ALUN-ALUN KOTA", { color: "#ffd9a0", size: 38, h: 1.5, maxW: 12 }); lbPlaza.position.set(92, 8, 22); grupKota.add(lbPlaza);
for (const [px, pz] of [[76, 0], [108, 0], [76, 20], [108, 20]]) { const p = pohon(); p.position.set(px, 0, pz); p.scale.setScalar(1.35); grupKota.add(p); lampuJalan(px + 3, pz + 2); }
{ // tiang bendera alun-alun
	const tiangB = new THREE.Mesh(new THREE.BoxGeometry(0.3, 13, 0.3), new THREE.MeshStandardMaterial({ color: 0xd8dde2, roughness: 0.6 })); tiangB.position.set(92, 6.5, 10); grupKota.add(tiangB);
	const bendera = new THREE.Mesh(new THREE.BoxGeometry(3.6, 1.1, 0.08), new THREE.MeshStandardMaterial({ color: 0xd0342c, roughness: 0.9 })); bendera.position.set(93.9, 12.2, 10); grupKota.add(bendera);
	const bendera2 = new THREE.Mesh(new THREE.BoxGeometry(3.6, 1.1, 0.08), new THREE.MeshStandardMaterial({ color: 0xf5f2e8, roughness: 0.9 })); bendera2.position.set(93.9, 11.1, 10); grupKota.add(bendera2);
}
const LANDMARK = [
	["BALAI", 92, -16, "🏛️ Balai Kota", "Pemerintah Kota Dhiks"],
	["BANK", 92, 34, "🏦 Bank Negara", "Bank sentral + Bank Antonesia"],
	["BURSA", 92, 76, "📈 Gedung Bursa", "Bursa Dhiks"],
];
{ // [TAHAP2 2026-12-14] PAPAN PROMOSI GRUP WHATSAPP di Alun-Alun: klik -> panel grup Roleplay Bot
	const papanG = new THREE.Group();
	const matTiangP = new THREE.MeshStandardMaterial({ color: 0x5a4230, roughness: 1 });
	for (const sx of [-2.6, 2.6]) { const tiangP = new THREE.Mesh(new THREE.BoxGeometry(0.35, 4.6, 0.35), matTiangP); tiangP.position.set(sx, 2.3, 0); tiangP.castShadow = true; papanG.add(tiangP); }
	const papanMesh = new THREE.Mesh(new THREE.BoxGeometry(6.4, 3.4, 0.25), new THREE.MeshStandardMaterial({ color: 0x1f7a4d, roughness: 0.9 }));
	papanMesh.position.y = 4.6; papanMesh.castShadow = true; papanG.add(papanMesh);
	const lbPapan = labelSprite("💬 GRUP WHATSAPP", { color: "#ffffff", size: 42, h: 1.05, maxW: 5.8 }); lbPapan.position.set(0, 5.3, 0.4); papanG.add(lbPapan);
	const lbPapan2 = labelSprite("Roleplay Bot — klik papan ini", { color: "#d8f3e3", size: 34, h: 0.8, maxW: 5.8 }); lbPapan2.position.set(0, 4.1, 0.4); papanG.add(lbPapan2);
	papanG.position.set(80, 0, 16); papanG.rotation.y = Math.PI / 5; grupKota.add(papanG);
	const infoPapan = { judul: "💬 Papan Grup WhatsApp", pemilik: "Grup Roleplay Bot", kode: "PAPAN", jid: null, nilai: 0, penghuni: 0, contoh: false, papan: true, x: 80, z: 16 };
	papanG.traverse((o) => { if (o.isMesh) { o.userData.info = infoPapan; klikTarget.push(o); } });
	COLLIDERS.push({ minX: 77, maxX: 83, minZ: 15, maxZ: 17, info: infoPapan });
	SEMUA_INFO.push(infoPapan);
}
for (const [kodeL, lx, lz, judulL, pemilikL] of LANDMARK) {
	kavling(lx, lz, true);
	tempatkan(bangunUnit(kodeL, 900 + lx + lz), lx, lz, { judul: judulL, pemilik: pemilikL, kode: kodeL, jid: null, bid: "L:" + kodeL, nilai: 0, penghuni: 0, contoh: false, landmark: true });
	const lbL = labelSprite(judulL, { color: "#ffd9a0", size: 40, h: 1.5, maxW: 11 }); lbL.position.set(lx, TIPE[kodeL].h + 4.5, lz + 1); grupKota.add(lbL);
	fokusMap["landmark-" + kodeL] = { x: lx, z: lz };
}

// [PROYEK-KONSTRUKSI] proyek kota (event) lagi jalan: perancah + kuli di Alun-Alun
if (KOTA.proyekKota) {
	const pk = KOTA.proyekKota;
	const gPk = new THREE.Group(); gPk.position.set(92, 0, 10); grupKota.add(gPk);
	for (const sx of [-3.4, 3.4]) for (const sz of [-3.4, 3.4]) kotakPr(gPk, matProyek.besi, 0.18, 9, 0.18, sx, 4.5, sz);
	for (const y of [2.6, 5.2, 7.8]) {
		kotakPr(gPk, matProyek.besi, 7.2, 0.15, 0.15, 0, y, -3.4); kotakPr(gPk, matProyek.besi, 7.2, 0.15, 0.15, 0, y, 3.4);
		kotakPr(gPk, matKayu, 7.2, 0.15, 1.1, 0, y + 0.14, 3.4); kotakPr(gPk, matKayu, 1.1, 0.15, 7.2, 3.4, y + 0.14, 0);
	}
	for (let i = 0; i < 3; i++) kotakPr(gPk, matProyek.bata, 1.9 - i * 0.25, 0.55, 1.3, -6.4, 0.28 + i * 0.56, 5.4, true);
	for (let i = 0; i < 3; i++) kotakPr(gPk, matProyek.pasir, 2.4 - i * 0.65, 0.55, 2.4 - i * 0.65, 6.6, 0.28 + i * 0.5, 5.6, true);
	for (let i = -1; i <= 1; i++) kotakPr(gPk, i % 2 ? matProyek.sengPutih : matProyek.sengOranye, 3.05, 2.1, 0.12, i * 3.1, 1.05, 8.6, true);
	const lbPk = labelSprite(`🏗️ ${pk.nama} • ${pk.persen}%`, { color: "#ffb454", size: 38, h: 1.35, maxW: 12 });
	lbPk.position.set(0, 11.5, 2); gPk.add(lbPk);
	const kuliPk = (peran, x, y, z, rotY) => { const k = kuliNPC(0x3a4a63); k.grup.position.set(x, y, z); k.grup.rotation.y = rotY; gPk.add(k.grup); KULI_KOTA.push({ ...k, peran, x0: x, y0: y, z0: z, fase: Math.random() * 6.28 }); return k; };
	const kPkAngkat = kuliPk("angkat", -4.8, 0, 6.8, Math.PI / 2);
	kotakPr(kPkAngkat.grup, matProyek.bata, 0.85, 0.5, 0.55, 0, 1.15, 0.42, true);
	kuliPk("palu", 1.8, 5.45, 3.4, Math.PI);
	kuliPk("mandor", -2.2, 0, 7.6, Math.PI + 0.5);
	const infoPk = { judul: "🏗️ " + pk.nama, pemilik: "Proyek Kota Dhiks", kode: "PROYEKKOTA", jid: null, nilai: 0, penghuni: 0, contoh: false, proyek: true, proyekKota: pk, x: 92, z: 10 };
	gPk.traverse((o) => { if (o.isMesh) { o.userData.info = infoPk; klikTarget.push(o); } });
	COLLIDERS.push({ minX: 88.4, maxX: 95.6, minZ: 6.4, maxZ: 13.6, info: infoPk });
	SEMUA_INFO.push(infoPk);
	fokusMap["proyekkota"] = { x: 92, z: 10, tinggi: 24, jarak: 34 };
}

// ---- panel UI ----
document.getElementById("stOwner").textContent = KOTA.owners.length;
document.getElementById("stBangunan").textContent = totalBangunan;
document.getElementById("stNilai").textContent = "Rp" + fmt(KOTA.owners.reduce((s, o) => s + o.totalNilai, 0)).replace(/(\.\d{3})(\.\d{3})$/, "$1 jt+").replace(/^Rp(\d{1,3})\.(\d{3})\.(\d{3})$/, (m, a, b) => "Rp" + a + "," + b[0] + " M");
document.getElementById("stUpdate").textContent = ((KOTA.proyek || []).length + (KOTA.proyekPabrik || []).length ? `🏗️ ${(KOTA.proyek || []).length + (KOTA.proyekPabrik || []).length} proyek konstruksi lagi jalan • ` : "") + "Data per " + new Date(KOTA.updated).toLocaleString("id-ID", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) + " — kota nambah rame tiap member beli properti di bot.";

const mlist = document.getElementById("mlist");
for (const own of KOTA.owners) {
	const b = document.createElement("button");
	b.className = "mbtn";
	const ringkasan = Object.entries(own.items).map(([k, n]) => `${TIPE[k].nama} ×${n}`).join(" • ");
	b.innerHTML = `🏠 <b></b><small></small>`;
	b.querySelector("b").textContent = own.nama;
	b.querySelector("small").textContent = ringkasan + " — total Rp" + fmt(own.totalNilai);
	b.onclick = () => terbangKe(own.jid);
	mlist.appendChild(b);
}
for (const t of tokoList) {
	const b = document.createElement("button");
	b.className = "mbtn";
	b.innerHTML = `🏬 <b></b><small></small>`;
	b.querySelector("b").textContent = t.nama;
	b.querySelector("small").textContent = t.perusahaan + " (" + t.kode + ") — toko member, klik buat terbang ke sana";
	b.onclick = () => terbangKe("toko-" + t.kode);
	mlist.appendChild(b);
}

for (let s = 0; s < pabrikList.length; s++) {
	const pf = pabrikList[s];
	const b = document.createElement("button");
	b.className = "mbtn";
	b.innerHTML = `🏭 <b></b><small></small>`;
	b.querySelector("b").textContent = "Pabrik " + pf.kode;
	b.querySelector("small").textContent = pf.perusahaan + " — pabrik " + (JENIS_NAMA[pf.jenis] || pf.jenis) + ", klik buat terbang ke sana";
	b.onclick = () => terbangKe("pabrik-" + pf.kode + "-" + s);
	mlist.appendChild(b);
}

for (const [kodeL, , , judulL, pemilikL] of LANDMARK) {
	const b = document.createElement("button");
	b.className = "mbtn";
	b.innerHTML = `<b></b><small></small>`;
	b.querySelector("b").textContent = judulL;
	b.querySelector("small").textContent = pemilikL + " — bangunan publik, klik buat terbang ke sana";
	b.onclick = () => terbangKe("landmark-" + kodeL);
	mlist.appendChild(b);
}

for (const pr of (KOTA.proyek || [])) { // [PROYEK-KONSTRUKSI] tombol terbang ke proyek member
	const b = document.createElement("button");
	b.className = "mbtn";
	b.innerHTML = `🏗️ <b></b><small></small>`;
	b.querySelector("b").textContent = "Proyek " + TIPE[pr.kode].nama;
	b.querySelector("small").textContent = pr.nama + " — lagi dibangun " + Math.floor(persenDariData(pr)) + "%, kuli kerja di sana, klik buat terbang";
	b.onclick = () => terbangKe("proyek-" + pr.id);
	mlist.appendChild(b);
}
for (const pp of (KOTA.proyekPabrik || [])) {
	const b = document.createElement("button");
	b.className = "mbtn";
	b.innerHTML = `🏗️ <b></b><small></small>`;
	b.querySelector("b").textContent = "Proyek Pabrik " + pp.kode;
	b.querySelector("small").textContent = pp.perusahaan + " — pabrik " + (JENIS_NAMA[pp.jenis] || pp.jenis) + " lagi dibangun, klik buat terbang";
	b.onclick = () => terbangKe("proyekpabrik-" + pp.kode);
	mlist.appendChild(b);
}
if (KOTA.proyekKota) {
	const b = document.createElement("button");
	b.className = "mbtn";
	b.innerHTML = `🏗️ <b></b><small></small>`;
	b.querySelector("b").textContent = KOTA.proyekKota.nama;
	b.querySelector("small").textContent = "Proyek kota di Alun-Alun — dana " + KOTA.proyekKota.persen + "%, klik buat terbang";
	b.onclick = () => terbangKe("proyekkota");
	mlist.appendChild(b);
}

// ---- terbang ke lokasi ----
let anim = null;
function terbangKe(key) {
	const f = fokusMap[key];
	if (!f) return;
	anim = {
		t: 0,
		fromT: controls.target.clone(), toT: new THREE.Vector3(f.x, 3, f.z),
		fromC: camera.position.clone(), toC: new THREE.Vector3(f.x + (f.jarak ? f.jarak * 0.72 : 26), f.tinggi || 24, f.z + (f.jarak || 34)),
	};
	controls.autoRotate = false;
	for (const o of Object.values(fokusMap)) if (o.ring) o.ring.material.opacity = 0;
	if (f.ring) f.ring.material.opacity = 0.85;
}

// ---- klik bangunan -> info ----
const infoBox = document.getElementById("info");
document.getElementById("infoX").onclick = () => { infoBox.style.display = "none"; };
const ray = new THREE.Raycaster();
const ptr = new THREE.Vector2();
let downPos = null;
renderer.domElement.addEventListener("pointerdown", (e) => { downPos = [e.clientX, e.clientY]; });
renderer.domElement.addEventListener("pointerup", (e) => {
	if (!downPos || Math.hypot(e.clientX - downPos[0], e.clientY - downPos[1]) > 6) return;
	if (mode3D === "dalam") { ptr.x = (e.clientX / innerWidth) * 2 - 1; ptr.y = -(e.clientY / innerHeight) * 2 + 1; ray.setFromCamera(ptr, camera); const ha = ray.intersectObjects(aksiTargets, false)[0]; if (ha && ha.object.userData.aksi === "masak") bukaPanelMasak(); else if (ha && ha.object.userData.aksi === "tidur") bukaPanelTidur(); else if (ha && ha.object.userData.aksi === "toko") bukaPanelToko(infoDalam); else if (ha && ha.object.userData.aksi === "kerja") bukaPanelKerja(); return; }
	if (mode3D !== "kota") return;
	if (modeJalan) return; // Mode Jalan: klik canvas buat pointer lock, info bangunan lewat E
	ptr.x = (e.clientX / innerWidth) * 2 - 1;
	ptr.y = -(e.clientY / innerHeight) * 2 + 1;
	ray.setFromCamera(ptr, camera);
	const hit = ray.intersectObjects(klikTarget, false)[0];
	if (!hit || !hit.object.userData.info) { infoBox.style.display = "none"; return; }
	tampilInfo(hit.object.userData.info);
});
function statusInfoTeks(inf) {
	if (inf.proyekKota) return `Proyek kota lagi jalan 🏗️ — dana terkumpul ${inf.proyekKota.persen}%, setor lewat panel Event di Balai Kota / .eventkota di WA`;
	if (inf.proyek) { const pr = inf.proyekData || {}; const persen = Math.floor(persenDariData(pr)); const sisa = Math.max(0, (pr.butuhJam || 0) - (pr.progres || 0) - (Date.now() - pr.mulai) / 3600000); return `Lagi dibangun 🏗️ — progres ${persen}%, sisa ±${sisa.toFixed(1)} jam, kuli kerja di lokasi (percepat: .kerja parttime kuli)`; }
	if (inf.toko) return "Toko asli member ✅ — klik 2x buat masuk & belanja";
	if (inf.pabrik) return "Pabrik asli perusahaan member ✅ — klik 2x masuk, kerja dari tombol 💼";
	if (inf.landmark) return "Bangunan publik kota — klik 2x buat masuk";
	return "Properti asli member ✅";
}
function tampilInfo(inf) {
	lepasPointerLock(); // panel terbuka: cursor harus balik buat klik tombol panel
	document.getElementById("infoTitle").innerHTML = "";
	const h3 = document.getElementById("infoTitle");
	h3.textContent = inf.judul + " ";
	const span = document.createElement("span"); span.className = "a"; span.textContent = "(" + inf.kode + ")";
	h3.appendChild(span);
	document.getElementById("infoTable").innerHTML =
		`<tr><td>Pemilik</td><td>${escHtml(inf.pemilik)}</td></tr>` +
		`<tr><td>Nilai pasar</td><td>Rp${fmt(inf.nilai)}</td></tr>` +
		`<tr><td>Penghuni NPC</td><td>${inf.penghuni} orang</td></tr>` +
		`<tr><td>Status</td><td>${statusInfoTeks(inf)}</td></tr>`;
	const infoAksiEl = document.getElementById("infoAksi"); infoAksiEl.innerHTML = "";
	const tombolInfo = (teks, fn) => { const b = document.createElement("button"); b.textContent = teks; b.style.cssText = "margin-top:8px;width:100%;background:rgba(255,180,84,.16);border:1px solid var(--amber);color:var(--txt);border-radius:10px;padding:8px;cursor:pointer;font-size:13px;font-family:inherit"; b.onclick = fn; infoAksiEl.appendChild(b); };
	if (inf.kode === "BALAI") { tombolInfo("🏛️ Panel Pemerintahan & Pajak", bukaPanelPemerintahan); tombolInfo("🎉 Event Kota (proyek/festival/krisis)", () => T3.bukaPanelEvent()); tombolInfo("💼 Lowongan Kerja", () => T3.bukaPanelLowongan()); }
	if (inf.kode === "BANK") tombolInfo("🏦 Deposito & Obligasi", () => T3.bukaPanelBank());
	if (inf.kode === "BURSA") { tombolInfo("📈 Panel Saham (live)", bukaPanelSaham); tombolInfo("🏠 Pasar Properti Pemain", bukaPanelPasarProperti); tombolInfo("🏪 Pasar Barang Antar Pemain", () => T3.bukaPanelPasarBarang()); }
	if (inf.kode === "KANTOR" || inf.kode === "PABRIK") tombolInfo("🏢 Panel CEO Perusahaan", () => T3.bukaPanelCeo());
	if (inf.papan) tombolInfo("💬 Lihat Grup WhatsApp", bukaPanelGrup);
	infoBox.style.display = "block";
	infoKlik = inf;
	document.getElementById("btnMasuk").style.display = (!inf.proyek && BISA_MASUK.includes(inf.kode)) ? "block" : "none";
}

terapkanWaktu();
setInterval(terapkanWaktu, 60000);

// ---- LIVE PASAR KOTA (perintah Dhika 2026-12-09): harga properti & kendaraan gerak PER DETIK dari bot lewat jembatan (SSE /api/market-stream, fallback polling /api/market) ----
const bridgeBaseK = () => (window.SNAPSHOT && SNAPSHOT.bridgeUrl) ? String(SNAPSHOT.bridgeUrl).replace(/\/+$/, "") : null;
const pasarIsi = document.getElementById("pasarIsi");
const selPasar = {};
const prevPasar = {};
function selBaru(key, nama) {
	const r = document.createElement("div"); r.className = "prow";
	const a = document.createElement("span"); a.textContent = nama;
	const b = document.createElement("b"); b.textContent = "–";
	r.appendChild(a); r.appendChild(b); pasarIsi.appendChild(r);
	selPasar[key] = b;
}
for (const kode of ["TANAH", "KONTRAKAN", "KOS", "RUKO", "RUMAH", "APARTEMEN", "KOSPREM", "RUKOPREM", "APARTPREM", "KANTOR"]) selBaru("P:" + kode, TIPE[kode].nama);
for (const [kode, nama] of [["SEPEDA", "Sepeda (pasar)"], ["MOTOR", "Motor (pasar)"], ["MOBIL", "Mobil (pasar)"]]) selBaru("K:" + kode, nama);
selBaru("BENSIN", "Bensin /liter");
let liveNyala = false;
let sahamLive = {}, sahamInfoLive = {}, panelSahamTerbuka = false; // [TAHAP2] panel saham Gedung Bursa
function catatSel(key, val) {
	const el = selPasar[key]; if (!el || val == null) return;
	const lama = prevPasar[key];
	el.textContent = "Rp" + fmt(val);
	el.style.color = lama == null || val === lama ? "" : val > lama ? "#7ee2a8" : "#ff9d8a";
	prevPasar[key] = val;
}
function updatePasar(d) {
	if (!d) return;
	if (d.properti) { Object.assign(KOTA.harga, d.properti); for (const inf of SEMUA_INFO) if (KOTA.harga[inf.kode] != null) inf.nilai = KOTA.harga[inf.kode]; for (const [k, v] of Object.entries(d.properti)) catatSel("P:" + k, v); }
	if (d.kendaraan) for (const [k, v] of Object.entries(d.kendaraan)) catatSel("K:" + k, v);
	if (d.bensin) catatSel("BENSIN", d.bensin);
	if (d.saham) sahamLive = d.saham; if (d.sahamInfo) sahamInfoLive = d.sahamInfo;
	if (panelSahamTerbuka && aksiPanel.style.display === "block") gambarPanelSaham();
	try { document.getElementById("stNilai").textContent = "Rp" + fmt(KOTA.owners.reduce((s, o) => s + Object.entries(o.items || {}).reduce((s2, [k2, n2]) => s2 + (KOTA.harga[k2] || 0) * n2, 0), 0)).replace(/(\.\d{3})(\.\d{3})$/, "$1 jt+").replace(/^Rp(\d{1,3})\.(\d{3})\.(\d{3})$/, (m, a, b) => "Rp" + a + "," + b[0] + " M"); } catch (e) {}
	if (infoKlik && infoBox.style.display === "block") {
		document.getElementById("infoTable").innerHTML =
			`<tr><td>Pemilik</td><td>${escHtml(infoKlik.pemilik)}</td></tr>` +
			`<tr><td>Nilai pasar</td><td>Rp${fmt(infoKlik.nilai)}</td></tr>` +
			`<tr><td>Penghuni NPC</td><td>${infoKlik.penghuni} orang</td></tr>` +
			`<tr><td>Status</td><td>${statusInfoTeks(infoKlik)}</td></tr>`;
	}
	if (!liveNyala) { liveNyala = true; const pl = document.getElementById("pasarLive"); pl.textContent = "🔴 LIVE"; pl.style.color = "#7ee2a8"; }
	document.getElementById("stUpdate").textContent = "🔴 LIVE — harga pasar kota gerak per detik • " + new Date(d.ts || Date.now()).toLocaleTimeString("id-ID");
}
async function streamPasar() {
	const base = bridgeBaseK(); if (!base) return false;
	try {
		const r = await fetch(base + "/api/market-stream", { headers: { "X-Pinggy-No-Screen": "1" } });
		if (!r.ok || !r.body) return false;
		const reader = r.body.getReader(); const dec = new TextDecoder(); let buf = "";
		while (true) {
			const { done, value } = await reader.read(); if (done) break;
			buf += dec.decode(value, { stream: true });
			const blok = buf.split("\n\n"); buf = blok.pop();
			for (const b of blok) { const ln = b.split("\n").find((x) => x.indexOf("data: ") === 0); if (ln) { try { updatePasar(JSON.parse(ln.slice(6))); } catch (e) {} } }
		}
	} catch (e) {}
	return false;
}
async function pollPasar() {
	const base = bridgeBaseK(); if (!base) return;
	try { const r = await fetch(base + "/api/market", { headers: { "X-Pinggy-No-Screen": "1" } }); if (r.ok) updatePasar(await r.json()); } catch (e) {}
}
(async () => { let jalan = await streamPasar(); while (!jalan) { await pollPasar(); await new Promise((res) => setTimeout(res, 2000)); jalan = await streamPasar(); } })();

// ---- INTERIOR RUMAH 3D (perintah Dhika 2026-12-04) ----
// Masuk rumah: KLIK 2x bangunannya (atau tombol "Masuk ke dalam" di panel info).
// Bangunan banyak pintu (kontrakan/kos/apartemen) -> tampil deretan PINTU KAMAR dulu, klik pintunya buat masuk.
// Tiap ruangan ada pilihan kameranya (tombol di bawah). Dapur nyambung ke fitur .masak di bot (bebas pajak).
const BISA_MASUK = ["KONTRAKAN", "KOS", "KOSPREM", "APARTEMEN", "APARTPREM", "RUMAH", "RUKO", "RUKOPREM", "KANTOR", "PABRIK", "BALAI", "BANK", "BURSA"];
const BANYAK_PINTU = { KONTRAKAN: 4, KOS: 6, KOSPREM: 6, APARTEMEN: 4, APARTPREM: 4 };
let mode3D = "kota"; // kota | dalam (daftar pintu = panel teks, bukan mode 3D gambar pintu)
let grupDalam = null, grupPintu = null, pintuMesh = null, infoDalam = null, infoKlik = null;
let ruangAktif = null, posKotaSimpan = null, batasDalam = null; // [PINTU-IZIN] interior dimasuki karakter + presence satu ruangan
const POS_PINTU = new THREE.Vector3(0, 0, 300), POS_DALAM = new THREE.Vector3(0, 0, 385);
const bahanDalam = [];
function matD(c, r = 0.9) { const mm = new THREE.MeshStandardMaterial({ color: c, roughness: r }); bahanDalam.push(mm); return mm; }
function geoD(g) { bahanDalam.push(g); return g; }
function kotak(w, h, d, c, x, y, z) { const ms = new THREE.Mesh(geoD(new THREE.BoxGeometry(w, h, d)), matD(c)); ms.position.set(x, y, z); ms.castShadow = true; ms.receiveShadow = true; return ms; }
function labelDalam(teks, opts) { const sp = labelSprite(teks, opts); bahanDalam.push(sp.material, sp.material.map); return sp; }

function mebel(jenis) {
	const g = new THREE.Group();
	if (jenis === "kasur") { g.add(kotak(2.2, 0.45, 3.4, 0x7a86a0, 0, 0.35, 0)); g.add(kotak(2.2, 0.18, 3.2, 0xe8e2d4, 0, 0.66, 0)); g.add(kotak(1.7, 0.22, 0.8, 0xffffff, 0, 0.82, -1.2)); }
	else if (jenis === "meja") { g.add(kotak(2.2, 0.12, 1.1, 0x8a6242, 0, 0.95, 0)); g.add(kotak(0.12, 0.9, 0.12, 0x6e4f33, -1, 0.45, -0.45)); g.add(kotak(0.12, 0.9, 0.12, 0x6e4f33, 1, 0.45, -0.45)); g.add(kotak(0.12, 0.9, 0.12, 0x6e4f33, -1, 0.45, 0.45)); g.add(kotak(0.12, 0.9, 0.12, 0x6e4f33, 1, 0.45, 0.45)); }
	else if (jenis === "kursi") { g.add(kotak(0.85, 0.1, 0.85, 0x8a6242, 0, 0.62, 0)); g.add(kotak(0.85, 1, 0.1, 0x8a6242, 0, 1.1, -0.38)); g.add(kotak(0.09, 0.6, 0.09, 0x6e4f33, -0.35, 0.3, -0.35)); g.add(kotak(0.09, 0.6, 0.09, 0x6e4f33, 0.35, 0.3, -0.35)); g.add(kotak(0.09, 0.6, 0.09, 0x6e4f33, -0.35, 0.3, 0.35)); g.add(kotak(0.09, 0.6, 0.09, 0x6e4f33, 0.35, 0.3, 0.35)); }
	else if (jenis === "lemari") { g.add(kotak(1.8, 2.6, 0.7, 0x6e4f33, 0, 1.3, 0)); g.add(kotak(0.06, 1.8, 0.05, 0xd8cfc0, 0, 1.3, 0.37)); }
	else if (jenis === "sofa") { g.add(kotak(3, 0.7, 1.2, 0xb0563a, 0, 0.5, 0)); g.add(kotak(3, 1, 0.3, 0xb0563a, 0, 1.1, -0.5)); g.add(kotak(0.35, 0.5, 1.2, 0x9c4a2f, -1.5, 0.85, 0)); g.add(kotak(0.35, 0.5, 1.2, 0x9c4a2f, 1.5, 0.85, 0)); }
	else if (jenis === "tv") { g.add(kotak(1.6, 0.7, 0.45, 0x5a4230, 0, 0.35, 0)); const lay = kotak(2.4, 1.35, 0.08, 0x10151f, 0, 1.6, 0); lay.material = matD(0x1a2739, 0.35); bahanDalam.push(lay.material); g.add(lay); }
	else if (jenis === "kompor") { g.add(kotak(2.4, 0.95, 1.1, 0x9aa4ae, 0, 0.48, 0)); const b1 = new THREE.Mesh(geoD(new THREE.CylinderGeometry(0.32, 0.32, 0.05, 14)), matD(0x14181f)); b1.position.set(-0.55, 0.99, 0); g.add(b1); const b2 = b1.clone(); b2.position.x = 0.55; g.add(b2); const panci = new THREE.Mesh(geoD(new THREE.CylinderGeometry(0.3, 0.26, 0.3, 12)), matD(0xc8ccd2, 0.4)); panci.position.set(-0.55, 1.16, 0); g.add(panci); }
	else if (jenis === "kulkas") { g.add(kotak(1.1, 2.2, 1, 0xb9c4cf, 0, 1.1, 0)); g.add(kotak(0.9, 0.05, 0.03, 0x7c8794, 0, 1.5, 0.51)); }
	else if (jenis === "mejaMakan") { g.add(kotak(2.6, 0.12, 1.5, 0x8a6242, 0, 0.95, 0)); g.add(kotak(0.12, 0.9, 0.12, 0x6e4f33, -1.15, 0.45, -0.6)); g.add(kotak(0.12, 0.9, 0.12, 0x6e4f33, 1.15, 0.45, -0.6)); g.add(kotak(0.12, 0.9, 0.12, 0x6e4f33, -1.15, 0.45, 0.6)); g.add(kotak(0.12, 0.9, 0.12, 0x6e4f33, 1.15, 0.45, 0.6)); g.add(kotak(0.7, 0.25, 0.7, 0xe8e2d4, 0, 1.13, 0)); }
	else if (jenis === "bak") { g.add(kotak(1.8, 0.75, 1.1, 0xdfe8ee, 0, 0.38, 0)); const air = new THREE.Mesh(geoD(new THREE.PlaneGeometry(1.55, 0.85)), new THREE.MeshBasicMaterial({ color: 0x6fb7d9 })); bahanDalam.push(air.material); air.rotation.x = -Math.PI / 2; air.position.set(0, 0.72, 0); g.add(air); }
	else if (jenis === "kloset") { g.add(kotak(0.62, 0.5, 0.85, 0xeef2f5, 0, 0.25, 0)); g.add(kotak(0.62, 0.85, 0.22, 0xe4eaef, 0, 0.95, -0.32)); }
	else if (jenis === "rak") { g.add(kotak(2, 2.4, 0.6, 0x7a5a38, 0, 1.2, 0)); const wr = [0xd8574a, 0x4a90c2, 0x9fe870, 0xffb454, 0xc39bff, 0x6fc3df]; for (let s = 0; s < 3; s++) for (let i = 0; i < 3; i++) g.add(kotak(0.5, 0.5, 0.4, wr[(s * 3 + i) % wr.length], -0.62 + i * 0.62, 0.55 + s * 0.75, 0.05)); }
	else if (jenis === "kasir") { g.add(kotak(2, 1, 0.8, 0x5a6a7d, 0, 0.5, 0)); g.add(kotak(0.7, 0.5, 0.06, 0x10151f, 0, 1.35, -0.1)); }
	else if (jenis === "tanaman") { const pot = new THREE.Mesh(geoD(new THREE.CylinderGeometry(0.32, 0.24, 0.5, 8)), matD(0xa0522d)); pot.position.y = 0.25; g.add(pot); const dn = new THREE.Mesh(geoD(new THREE.ConeGeometry(0.55, 1.2, 7)), matD(0x2f6b3a)); dn.position.y = 1.05; g.add(dn); }
	else if (jenis === "lampu") { g.add(kotak(0.5, 0.1, 0.5, 0x33333d, 0, 0.05, 0)); g.add(kotak(0.09, 1.5, 0.09, 0x55555f, 0, 0.8, 0)); const kap = new THREE.Mesh(geoD(new THREE.ConeGeometry(0.42, 0.55, 8)), matD(0xffd9a0)); kap.position.y = 1.75; g.add(kap); }
	else if (jenis === "karpet") { g.add(kotak(2.6, 0.06, 1.8, 0xb0563a, 0, 0.03, 0)); g.add(kotak(2.2, 0.07, 1.4, 0xd8a05a, 0, 0.035, 0)); }
	else if (jenis === "mejaLayanan") { g.add(kotak(3.4, 1.05, 0.9, 0x5a4230, 0, 0.53, 0)); g.add(kotak(3.6, 0.12, 1.05, 0xd8cfc0, 0, 1.12, 0)); g.add(kotak(0.8, 0.5, 0.06, 0x10151f, -0.9, 1.5, -0.2)); g.add(kotak(0.8, 0.5, 0.06, 0x10151f, 0.9, 1.5, -0.2)); }
	else if (jenis === "kursiTunggu") { for (let i = 0; i < 3; i++) { g.add(kotak(0.85, 0.1, 0.85, 0x4a6a8a, -1 + i, 0.62, 0)); g.add(kotak(0.85, 0.9, 0.1, 0x4a6a8a, -1 + i, 1.05, -0.38)); } g.add(kotak(3.1, 0.12, 0.12, 0x33333d, 0, 0.3, 0)); }
	else if (jenis === "papanInfo") { g.add(kotak(2.6, 1.7, 0.12, 0x2e4a3a, 0, 1.7, 0)); g.add(kotak(2.3, 0.28, 0.05, 0xf5f2e8, 0, 2.15, 0.08)); g.add(kotak(2.3, 0.2, 0.05, 0xffd9a0, 0, 1.7, 0.08)); g.add(kotak(2.3, 0.2, 0.05, 0x9fe870, 0, 1.32, 0.08)); g.add(kotak(0.14, 0.9, 0.14, 0x33333d, -1.1, 0.45, 0)); g.add(kotak(0.14, 0.9, 0.14, 0x33333d, 1.1, 0.45, 0)); }
	else if (jenis === "brankas") { g.add(kotak(1.9, 2.5, 1.1, 0x3a3f46, 0, 1.25, 0)); g.add(kotak(1.5, 2.1, 0.08, 0x565d66, 0, 1.25, 0.57)); const roda = new THREE.Mesh(geoD(new THREE.CylinderGeometry(0.34, 0.34, 0.1, 14)), matD(0xd4af37, 0.4)); roda.rotation.x = Math.PI / 2; roda.position.set(0, 1.35, 0.66); g.add(roda); }
	else if (jenis === "layarBursa") { g.add(kotak(3.6, 2, 0.14, 0x0d1f16, 0, 1.9, 0)); const wrB = [0x7ee2a8, 0xe05555, 0x7ee2a8, 0xffd9a0, 0x7ee2a8, 0xe05555]; for (let i = 0; i < 6; i++) g.add(kotak(0.42, 0.35 + (i % 3) * 0.4, 0.05, wrB[i], -1.45 + i * 0.58, 1.35 + (i % 3) * 0.2, 0.1)); g.add(kotak(0.16, 0.95, 0.16, 0x33333d, -1.5, 0.48, 0)); g.add(kotak(0.16, 0.95, 0.16, 0x33333d, 1.5, 0.48, 0)); }
	else if (jenis === "mesin") { g.add(kotak(2.6, 1.7, 1.5, 0x6a7078, 0, 0.85, 0)); g.add(kotak(2.6, 0.35, 1.5, 0xd97b2f, 0, 1.85, 0)); const corong = new THREE.Mesh(geoD(new THREE.CylinderGeometry(0.55, 0.3, 0.8, 10)), matD(0x8a9098)); corong.position.set(-0.7, 2.4, 0); g.add(corong); g.add(kotak(0.7, 0.7, 0.7, 0xc8a05a, 1.9, 0.35, 0.3)); g.add(kotak(0.7, 0.7, 0.7, 0xb89048, 1.9, 1.05, 0.3)); }
	else if (jenis === "mejaKerja") { g.add(kotak(2.4, 0.12, 1.1, 0x4a4a55, 0, 0.95, 0)); g.add(kotak(0.12, 0.9, 0.12, 0x33333d, -1.05, 0.45, 0)); g.add(kotak(0.12, 0.9, 0.12, 0x33333d, 1.05, 0.45, 0)); g.add(kotak(0.85, 0.55, 0.05, 0x10151f, 0, 1.35, -0.25)); }
	return g;
}

// denah per tipe: [nama ruangan, lebar, kedalaman, warna lantai, [[mebel, x, z], ...]]
const DENAH = {
	RUMAH: [
		["Ruang Tamu", 6.5, 6.5, 0xd8cfc0, [["sofa", -1.4, 0.6], ["meja", 0.6, 0.4], ["tv", 2.2, -2.6], ["tanaman", 2.6, 2.4]]],
		["Kamar Tidur", 6, 6.5, 0xcfd8e6, [["kasur", -1.4, 0], ["lemari", 2.2, -2.6], ["meja", 1.9, 2.3]]],
		["Dapur", 5.5, 6.5, 0xf0e2c8, [["kompor", -1.5, -2.7], ["kulkas", 2, -2.7], ["mejaMakan", 0, 0.9]]],
		["Kamar Mandi", 4, 6.5, 0xd4ecec, [["bak", -0.9, -2.2], ["kloset", 1.1, -2.6]]],
	],
	KONTRAKAN: [
		["Ruang Utama", 6, 6, 0xe6d9c8, [["kasur", -1.5, 0], ["meja", 1.7, 1.9], ["lemari", 2.2, -2.4]]],
		["Dapur", 4.2, 6, 0xf0e2c8, [["kompor", -0.6, -2.5], ["kulkas", 1.4, -2.5]]],
		["Kamar Mandi", 3.4, 6, 0xd4ecec, [["bak", -0.5, -2], ["kloset", 0.9, -2.4]]],
	],
	KOS: [
		["Kamar Kos", 6.5, 6, 0xe8e0cc, [["kasur", -1.7, 0], ["mejaKerja", 1.9, 1.8], ["lemari", 2.4, -2.4], ["kursi", 1.1, 0.6]]],
		["Kamar Mandi", 3.4, 6, 0xd4ecec, [["bak", -0.5, -2], ["kloset", 0.9, -2.4]]],
	],
	KOSPREM: [
		["Kamar Premium", 7.5, 6.5, 0xdce8f5, [["kasur", -2, 0], ["sofa", 1.9, 1.6], ["mejaKerja", 2.4, -1.8], ["lemari", -3, -2.6], ["tv", 0.2, -2.9]]],
		["Dapur Mini", 4.2, 6.5, 0xf0e2c8, [["kompor", -0.8, -2.7], ["kulkas", 1.4, -2.7]]],
		["Kamar Mandi", 3.6, 6.5, 0xd4ecec, [["bak", -0.6, -2.2], ["kloset", 1, -2.6]]],
	],
	APARTEMEN: [
		["Ruang Tamu", 6.5, 6.5, 0xd8cfc0, [["sofa", -1.4, 0.6], ["meja", 0.6, 0.4], ["tv", 2.2, -2.6]]],
		["Kamar Tidur", 6, 6.5, 0xcfd8e6, [["kasur", -1.4, 0], ["lemari", 2.2, -2.6]]],
		["Dapur", 5.5, 6.5, 0xf0e2c8, [["kompor", -1.5, -2.7], ["kulkas", 2, -2.7], ["mejaMakan", 0, 0.9]]],
		["Kamar Mandi", 4, 6.5, 0xd4ecec, [["bak", -0.9, -2.2], ["kloset", 1.1, -2.6]]],
	],
	APARTPREM: [
		["Ruang Tamu", 7, 7, 0xe3d5b8, [["sofa", -1.6, 0.6], ["meja", 0.6, 0.4], ["tv", 2.5, -3], ["tanaman", 2.8, 2.6]]],
		["Kamar Tidur", 6.5, 7, 0xcfd8e6, [["kasur", -1.5, 0], ["lemari", 2.4, -3], ["meja", 2, 2.5]]],
		["Ruang Kerja", 5.5, 7, 0xd9d2e8, [["mejaKerja", 0, -2.2], ["kursi", 0, -0.8], ["lemari", -2, -3]]],
		["Dapur", 6, 7, 0xf0e2c8, [["kompor", -1.8, -3], ["kulkas", 2.3, -3], ["mejaMakan", 0, 1]]],
		["Kamar Mandi", 4.2, 7, 0xd4ecec, [["bak", -1, -2.4], ["kloset", 1.2, -2.8]]],
	],
	RUKO: [
		["Ruang Toko", 9, 6.5, 0xf5ead2, [["rak", -3, 0], ["rak", 0, 0], ["rak", 3, 0], ["kasir", 3.2, -2.6]]],
		["Gudang", 5.5, 6.5, 0xd8d2c4, [["rak", -1.4, 0], ["rak", 1.2, 0]]],
	],
	RUKOPREM: [
		["Ruang Toko", 9.5, 7, 0xf5ead2, [["rak", -3.2, 0], ["rak", 0, 0], ["rak", 3.2, 0], ["kasir", 3.4, -2.8], ["tanaman", -4, 2.6]]],
		["Ruang Kantor", 5.5, 7, 0xd9d2e8, [["mejaKerja", 0, -2.4], ["sofa", 0, 1.8], ["lemari", -2.2, -3]]],
		["Gudang", 5, 7, 0xd8d2c4, [["rak", -1.2, 0], ["rak", 1.2, 0]]],
	],
	KANTOR: [
		["Ruang Kerja", 9, 7, 0xd9d2e8, [["mejaKerja", -3, -2.2], ["mejaKerja", 0, -2.2], ["mejaKerja", 3, -2.2], ["kursi", -3, -0.9], ["kursi", 0, -0.9], ["kursi", 3, -0.9], ["papanInfo", 0, 2.6]]],
		["Ruang Rapat", 6.5, 7, 0xe3d5b8, [["mejaMakan", 0, 0], ["kursiTunggu", 0, 2.6], ["layarBursa", 0, -3]]],
		["Lobi", 5.5, 7, 0xd8cfc0, [["mejaLayanan", 0, -2.4], ["sofa", 0, 1.8], ["tanaman", -2.2, 2.6]]],
	],
	PABRIK: [
		["Lini Produksi", 10, 7, 0xd8d2c4, [["mesin", -3.2, -1.6], ["mesin", 0.4, -1.6], ["mesin", -1.4, 1.8], ["papanInfo", 3.6, 2.4]]],
		["Gudang Bahan", 6, 7, 0xcfc8b8, [["rak", -1.6, -1.4], ["rak", 1.2, -1.4], ["rak", -0.2, 1.6]]],
		["Kantor Pabrik", 5.5, 7, 0xd9d2e8, [["mejaKerja", 0, -2.4], ["kursi", 0, -1.1], ["lemari", -2.2, -3]]],
	],
	BALAI: [
		["Lobi Pelayanan", 9, 7, 0xe8e0cc, [["mejaLayanan", -2.2, -2.6], ["mejaLayanan", 2.2, -2.6], ["kursiTunggu", -2.4, 1.6], ["kursiTunggu", 2.4, 1.6], ["papanInfo", 0, 2.8]]],
		["Ruang Walikota", 6.5, 7, 0xe3d5b8, [["mejaKerja", 0, -2.4], ["kursi", 0, -1.1], ["sofa", 0, 1.9], ["lemari", -2.6, -3], ["tanaman", 2.6, 2.6]]],
		["Aula", 8, 7, 0xd8cfc0, [["kursiTunggu", -2.2, 0.4], ["kursiTunggu", 2.2, 0.4], ["kursiTunggu", -2.2, 2.2], ["kursiTunggu", 2.2, 2.2], ["layarBursa", 0, -3]]],
	],
	BANK: [
		["Lobi Bank", 9, 7, 0xdce8f5, [["mejaLayanan", -2.2, -2.6], ["mejaLayanan", 2.2, -2.6], ["kursiTunggu", 0, 1.8], ["papanInfo", -3.4, 2.6], ["tanaman", 3.6, 2.6]]],
		["Ruang Brankas", 6, 7, 0xc8ccd2, [["brankas", -1.6, -2.4], ["brankas", 1.2, -2.4], ["rak", 0, 1.8]]],
		["Ruang Kredit", 6, 7, 0xd9d2e8, [["mejaKerja", -1.6, -2.2], ["mejaKerja", 1.8, -2.2], ["kursi", -1.6, -0.9], ["kursi", 1.8, -0.9], ["sofa", 0, 2]]],
	],
	BURSA: [
		["Lantai Bursa", 10, 7, 0xd8e8dc, [["layarBursa", -2.6, -3], ["layarBursa", 2.6, -3], ["mejaKerja", -2.6, 0.2], ["mejaKerja", 2.6, 0.2], ["kursiTunggu", 0, 2.6]]],
		["Ruang Trader", 7, 7, 0xd9d2e8, [["mejaKerja", -2, -2.2], ["mejaKerja", 1.6, -2.2], ["layarBursa", 0, 2.6], ["sofa", -2.4, 0.8]]],
	],
};

function terbangKeV(toT, toC) {
	anim = { t: 0, fromT: controls.target.clone(), toT, fromC: camera.position.clone(), toC };
	controls.autoRotate = false;
}
const roombar = document.getElementById("roombar");
const chipMasak = document.getElementById("chipMasak");
const membersBox = document.getElementById("members");
const hintBox = document.getElementById("hint");
function isiRoombar(items) {
	roombar.innerHTML = "";
	for (const it of items) {
		const b = document.createElement("button");
		b.className = "rbtn" + (it.kelas ? " " + it.kelas : "");
		b.textContent = it.teks;
		b.onclick = (ev) => { roombar.querySelectorAll(".rbtn").forEach((x) => x.classList.remove("aktif")); if (!it.kelas) ev.currentTarget.classList.add("aktif"); it.aksi(); };
		roombar.appendChild(b);
	}
	roombar.style.display = "flex";
}
function bersihkanDalam() {
	for (const g of [grupDalam, grupPintu]) if (g) scene.remove(g);
	grupDalam = grupPintu = pintuMesh = null;
	aksiTargets.length = 0; tutupAksi();
	for (const b of bahanDalam) if (b && b.dispose) b.dispose();
	bahanDalam.length = 0;
}
function keluarBangunan() {
	const infKeluar = infoDalam;
	bersihkanDalam();
	mode3D = "kota"; infoDalam = null; ruangAktif = null; batasDalam = null;
	if (typeof pemain !== "undefined" && pemain) { // [PINTU-IZIN] keluar lewat pintu = balik ke depan bangunannya di kota
		if (infKeluar && infKeluar.x !== undefined) pemain.position.set(infKeluar.x, 0, infKeluar.z + ((TIPE[infKeluar.kode] || {}).d || 7) / 2 + 3);
		else if (posKotaSimpan) pemain.position.set(posKotaSimpan.x, 0, posKotaSimpan.z);
		pemain.rotation.y = 0; vy = 0; diTanah = true;
	}
	roombar.style.display = "none"; chipMasak.style.display = "none";
	membersBox.style.display = modeJalan ? "none" : ""; hintBox.style.display = "";
	if (modeJalan) { anim = null; snapKameraGame(); }
	else terbangKeV(new THREE.Vector3(0, 4, 6), new THREE.Vector3(58, 52, 78));
}

// [PINTU-IZIN 2026-12-14] DAFTAR PINTU TEKS (ide Dhika): bukan gambar pintu —
// tulisan "Pintu 1..N — nama penghuni" dari bot. Sendiri/publik/izin = langsung
// masuk interior; pintu orang lain = tombol Minta Izin (DM bot ke penghuni).
async function bukaPanelPintu(inf, dataAwal) {
	if (!inf || !inf.bid) { toast("🚪 Bangunan ini belum punya data pintu."); return; }
	infoBox.style.display = "none";
	kepalaAksi("🚪 Pintu — " + inf.judul, "Pilih pintu: tulisan Pintu 1 sampai " + "terakhir + penghuninya. Pintu sendiri langsung masuk, pintu orang lain harus izin dulu.");
	barisPanel("⏳ Ngambil daftar pintu dari bot…");
	aksiPanel.style.display = "block";
	const j = dataAwal ? { ok: true, data: dataAwal } : await panggilAksi({ aksi: "pintu_daftar", bid: inf.bid }, null, { diam: true });
	const d = j && j.data;
	kepalaAksi("🚪 Pintu — " + ((d && d.judul) || inf.judul), d && d.publik ? "Bangunan publik — bebas masuk." : "Pintu sendiri langsung masuk. Pintu orang lain: minta izin dulu, penghuninya mutusin lewat DM bot (izin 30 menit).");
	if (!d || !d.ok || !Array.isArray(d.pintu)) { barisPanel("⚠️ " + ((j && j.pesan) || (d && d.pesan) || "Daftar pintu gagal diambil — bot/jembatan lagi offline, coba lagi.")); }
	else for (const pt of d.pintu) {
		const labelStatus = { publik: "✅ bebas masuk", sendiri: "✅ pintu lu — tap buat masuk", izin: "✅ izin berlaku — tap buat masuk", minta: "🔒 tap buat minta izin", pending: "⏳ izin lagi nunggu jawaban", kosong: "🚫 kosong" }[pt.status] || pt.status;
		const b = document.createElement("button"); b.className = "abtn";
		b.innerHTML = "<b>Pintu " + pt.no + "</b> — " + escHtml(pt.nama) + " <span style='color:var(--mut);font-size:11.5px'>(" + escHtml(pt.peran) + ")</span><br><span style='color:var(--mut);font-size:11.5px'>" + labelStatus + "</span>";
		b.onclick = async () => {
			if (["publik", "sendiri", "izin"].includes(pt.status)) masukPintu(inf, pt.no, b);
			else if (pt.status === "minta") { const jm = await panggilAksi({ aksi: "pintu_minta", bid: inf.bid, pintuNo: pt.no }, b); bukaPanelPintu(inf, jm && jm.data && jm.data.ok ? jm.data : null); }
			else infoAksi(pt.status === "pending" ? "⏳ Izin Pintu " + pt.no + " lagi nunggu jawaban " + pt.nama + " — refresh daftar pintu bentar lagi." : "🚫 Pintu " + pt.no + " kosong, belum ada penghuninya.", false);
		};
		aksiIsi.appendChild(b);
	}
	const bR = document.createElement("button"); bR.className = "abtn"; bR.textContent = "🔄 Refresh daftar pintu";
	bR.onclick = () => bukaPanelPintu(inf);
	aksiIsi.appendChild(bR);
	aksiPanel.style.display = "block";
}
async function masukPintu(inf, no, btn) {
	const j = await panggilAksi({ aksi: "pintu_masuk", bid: inf.bid, pintuNo: no }, btn, { diam: true });
	if (j && j.ok && j.data && j.data.ruang) { tutupAksi(); tampilDalam(inf, no, j.data.ruang, j.data.daftar); }
	else { infoAksi("⚠️ " + ((j && j.pesan) || "Pintu belum bisa dibuka."), false); if (j && j.data && j.data.pintu) bukaPanelPintu(inf, j.data); }
}
function tampilPintu(inf) { bukaPanelPintu(inf); } // nama lama dipertahankan buat pemanggil roombar

function bangunInterior(kode) {
	const g = new THREE.Group();
	const rooms = DENAH[kode];
	const totalW = rooms.reduce((s, r) => s + r[1], 0);
	const alas = kotak(totalW + 8, 0.22, 13, 0x232c3d, 0, 0.05, 0.5); g.add(alas);
	let x0 = -totalW / 2;
	const pusat = [];
	for (const [nama, w, d, warnaLantai, isi] of rooms) {
		const cx = x0 + w / 2;
		const lantai = kotak(w - 0.15, 0.14, d - 0.15, warnaLantai, cx, 0.2, 0); g.add(lantai);
		const dbel = kotak(w - 0.15, 2.7, 0.18, 0xe8e2d4, cx, 1.55, -d / 2); g.add(dbel);
		const ddep = kotak(w - 0.15, 1.05, 0.18, 0xd9d2c2, cx, 0.72, d / 2); g.add(ddep);
		for (const [jenis, mx, mz] of isi) { const mb = mebel(jenis); mb.position.set(cx + mx, 0.27, mz); const aksiMb = jenis === "kompor" ? "masak" : jenis === "kasur" ? "tidur" : (jenis === "rak" || jenis === "kasir") ? "toko" : (jenis === "mesin" || jenis === "mejaKerja") ? "kerja" : null; if (aksiMb) mb.traverse((o) => { o.userData.aksi = aksiMb; if (o.isMesh) aksiTargets.push(o); }); g.add(mb); }
		const lb = labelDalam(nama, { size: 38, color: "#ffd9a0", h: 0.85, maxW: 4.5 });
		lb.position.set(cx, 3.6, -d / 2 + 0.3); g.add(lb);
		pusat.push({ nama, cx, d });
		x0 += w;
	}
	const dKir = kotak(0.18, 2.7, rooms[0][2], 0xe8e2d4, -totalW / 2, 1.55, 0); g.add(dKir);
	const dKan = kotak(0.18, 2.7, rooms[0][2], 0xe8e2d4, totalW / 2, 1.55, 0); g.add(dKan);
	let xp = -totalW / 2;
	for (let i = 0; i < rooms.length - 1; i++) { xp += rooms[i][1]; const part = kotak(0.14, 2.7, rooms[i][2] - 2.2, 0xded6c6, xp, 1.55, -1.1); g.add(part); }
	g.userData.pusat = pusat;
	g.userData.totalW = totalW;
	g.userData.partisiX = []; { let xp2 = -totalW / 2; for (let i = 0; i < rooms.length - 1; i++) { xp2 += rooms[i][1]; g.userData.partisiX.push(xp2); } } // [PINTU-IZIN] dinding antar-ruang, celah di depan
	g.userData.dalamD = Math.max(...rooms.map((r) => r[2]));
	return g;
}

function tampilDalam(inf, unit, ruang, daftarPintu) {
	bersihkanDalam();
	mode3D = "dalam"; infoDalam = inf;
	grupDalam = bangunInterior(inf.kode);
	// [LUNA 2026-12-11] dekor berbayar pemain tampil di interior rumah SENDIRI, slot tetap
	try {
		const pgD = window.__pemainGame || {};
		if (daftarPintu && (daftarPintu.pintu || []).some((x) => x.status === "sendiri")) { // [PINTU-IZIN] bot yang bilang ini pintu sendiri
			const SLOT_DEKOR = { kasur: -7.5, meja: -4.5, kursi: -2.2, lampu: 0.2, tanaman: 2.4, karpet: 5.2 };
			for (const [itemD, xD] of Object.entries(SLOT_DEKOR)) if ((pgD.dekor || {})[itemD]) { const mbD = mebel(itemD); mbD.position.set(xD, 0.27, 4.6); grupDalam.add(mbD); }
		}
	} catch (e) {}
	grupDalam.position.copy(POS_DALAM);
	scene.add(grupDalam);
	// [PINTU-IZIN] karakter DIMASUKKAN ke interior: spawn di dekat pintu masuk
	// (depan tengah), jalan pakai joystick/WASD kayak di kota, keluar lewat
	// prompt pintu / tombol Keluar. Posisi kota disimpan buat presence ghost.
	if (typeof pemain !== "undefined" && pemain) {
		if (!posKotaSimpan || !ruangAktif) posKotaSimpan = { x: pemain.position.x, z: pemain.position.z };
		ruangAktif = ruang || ((inf.bid || inf.kode) + "#" + (unit || 1));
		batasDalam = { minX: POS_DALAM.x - grupDalam.userData.totalW / 2 + 0.7, maxX: POS_DALAM.x + grupDalam.userData.totalW / 2 - 0.7, minZ: POS_DALAM.z - grupDalam.userData.dalamD / 2 + 0.7, maxZ: POS_DALAM.z + grupDalam.userData.dalamD / 2 - 0.4, partisiX: grupDalam.userData.partisiX.map((x) => POS_DALAM.x + x) };
		pemain.position.set(POS_DALAM.x, 0.27, POS_DALAM.z + grupDalam.userData.dalamD / 2 - 1.1);
		pemain.rotation.y = Math.PI; vy = 0; diTanah = true;
		if (typeof camYaw !== "undefined") { camYaw = 0; camPitch = 0.42; camDistTarget = Math.min(camDistTarget || 9, 10); }
	}
	const judul = labelDalam(inf.judul + (unit ? " — Pintu " + unit : "") + " • " + inf.pemilik, { size: 42, color: "#ffb454", h: 1.1, maxW: 12 });
	judul.position.set(0, 6.4, -3); grupDalam.add(judul);
	membersBox.style.display = "none"; hintBox.style.display = "none";
	const pusat = grupDalam.userData.pusat, totalW = grupDalam.userData.totalW;
	const lihatSemua = () => { chipMasak.style.display = "none"; if (modeJalan && typeof pemain !== "undefined" && pemain) { pemain.position.set(POS_DALAM.x, 0.27, POS_DALAM.z + grupDalam.userData.dalamD / 2 - 1.1); pemain.rotation.y = Math.PI; if (typeof snapKameraGame === "function") snapKameraGame(); } else terbangKeV(new THREE.Vector3(POS_DALAM.x, 0.8, POS_DALAM.z), new THREE.Vector3(POS_DALAM.x, totalW * 0.52 + 6, POS_DALAM.z + totalW * 0.62 + 7)); };
	const items = [{ teks: "🏠 Semua", aksi: lihatSemua }];
	if (pusat.some((r) => r.nama.includes("Dapur"))) items.push({ teks: "🍳 Masak", aksi: bukaPanelMasak });
	if (DENAH[inf.kode].some((r) => r[4].some((m) => m[0] === "kasur"))) items.push({ teks: "🛏️ Tidur", aksi: bukaPanelTidur });
	if (inf.kode === "RUKO" || inf.kode === "RUKOPREM") items.push({ teks: "🛒 Belanja", aksi: () => bukaPanelToko(inf) });
	if (["KANTOR", "PABRIK", "BALAI", "BANK", "BURSA"].includes(inf.kode)) items.push({ teks: "💼 Kerja", aksi: bukaPanelKerja });
	if (inf.kode === "BALAI") { items.push({ teks: "🏛️ Pemerintahan", aksi: bukaPanelPemerintahan }); items.push({ teks: "🎉 Event Kota", aksi: () => T3.bukaPanelEvent() }); items.push({ teks: "💼 Lowongan", aksi: () => T3.bukaPanelLowongan() }); }
	if (inf.kode === "BANK") items.push({ teks: "🏦 Deposito & Obligasi", aksi: () => T3.bukaPanelBank() });
	if (inf.kode === "BURSA") { items.push({ teks: "📈 Saham", aksi: bukaPanelSaham }); items.push({ teks: "🏠 Pasar Properti", aksi: bukaPanelPasarProperti }); items.push({ teks: "🏪 Pasar Barang", aksi: () => T3.bukaPanelPasarBarang() }); }
	if (inf.kode === "KANTOR" || inf.kode === "PABRIK") items.push({ teks: "🏢 Panel CEO", aksi: () => T3.bukaPanelCeo() });
	for (const r of pusat) items.push({ teks: r.nama, aksi: () => { chipMasak.style.display = r.nama === "Dapur" ? "block" : "none"; if (modeJalan && typeof pemain !== "undefined" && pemain) { pemain.position.set(POS_DALAM.x + r.cx, 0.27, POS_DALAM.z + 1.6); pemain.rotation.y = Math.PI; if (typeof snapKameraGame === "function") snapKameraGame(); } else terbangKeV(new THREE.Vector3(POS_DALAM.x + r.cx, 0.8, POS_DALAM.z), new THREE.Vector3(POS_DALAM.x + r.cx, 7.6, POS_DALAM.z + 10.5)); } });
	items.push({ teks: "🚪 Ganti Pintu", kelas: "keluar", aksi: () => tampilPintu(inf) });
	items.push({ teks: "⬅ Keluar", kelas: "keluar", aksi: keluarBangunan });
	isiRoombar(items);
	lihatSemua();
}

function masukBangunan(inf) {
	if (!inf || inf.proyek || !BISA_MASUK.includes(inf.kode)) return; // proyek belum jadi: ga bisa dimasuki
	lepasPointerLock();
	infoBox.style.display = "none";
	bukaPanelPintu(inf); // [PINTU-IZIN] semua bangunan: daftar pintu teks dulu
}
renderer.domElement.addEventListener("dblclick", (e) => {
	if (mode3D !== "kota" || modeJalan) return; // klik 2x masuk cuma Mode Lihat
	ptr.x = (e.clientX / innerWidth) * 2 - 1;
	ptr.y = -(e.clientY / innerHeight) * 2 + 1;
	ray.setFromCamera(ptr, camera);
	const hit = ray.intersectObjects(klikTarget, false)[0];
	if (hit && hit.object.userData.info) masukBangunan(hit.object.userData.info);
});
document.getElementById("btnMasuk").onclick = () => masukBangunan(infoKlik);

// ---- AKSI INTERIOR (perintah Dhika 2026-12-04): interior bisa DIPAKE beneran ----
// Klik kompor -> panel masak; klik kasur -> panel tidur; klik rak/kasir -> panel toko.
// [UPDATE 2026-12-04 malam] Tombolnya sekarang jalan LANGSUNG di web (perintah Dhika: JANGAN redirect ke WA).
// Web manggil API bot pake token personal (ambil dari bot WA: .weblogin, link dikirim ke DM, dibuka sekali).
const RESEP_WEB = [
	["nasi-goreng", "Nasi Goreng Spesial", 60, "Beras ×1, Telur ×2, Minyak ×1, Kecap ×1, Bumbu ×1"],
	["mie-goreng", "Mie Goreng Telur", 45, "Mie ×2, Telur ×1, Kecap ×1"],
	["sop-ayam", "Sop Ayam", 70, "Ayam ×1, Sayur ×1, Bumbu ×1"],
	["nasi-ayam", "Nasi Ayam Goreng", 80, "Beras ×1, Ayam ×1, Minyak ×1"],
	["telur-dadar", "Nasi Telur Dadar", 50, "Beras ×1, Telur ×2, Minyak ×1"],
];
let aksiTargets = [];
const aksiPanel = document.getElementById("aksiPanel"), aksiJudul = document.getElementById("aksiJudul"), aksiIsi = document.getElementById("aksiIsi");
// [TAHAP1 2026-12-14] SATU TOKEN: interior Masak/Tidur/Belanja lewat bridge /api/aksi,
// token .web yang sama kayak HUD/Gas Kerja. Transport ntfy + token kedua pensiun.
function tutupAksi() { aksiPanel.style.display = "none"; panelSahamTerbuka = false; }
function kepalaAksi(judul, sub) {
	lepasPointerLock();
	aksiJudul.innerHTML = "";
	const t = document.createElement("div");
	const b = document.createElement("b"); b.textContent = judul; t.appendChild(b);
	const x = document.createElement("span");
	x.textContent = "✕"; x.style.cssText = "float:right;cursor:pointer;color:var(--mut)";
	x.onclick = tutupAksi; t.appendChild(x);
	const s2 = document.createElement("div");
	s2.style.cssText = "color:var(--mut);font-size:12px;margin-top:2px";
	s2.textContent = sub;
	aksiJudul.appendChild(t); aksiJudul.appendChild(s2);
	aksiIsi.innerHTML = "";
}
function infoAksi(teks, ok) {
	const d = document.createElement("div");
	d.style.cssText = "margin:8px 0;padding:9px 10px;border-radius:10px;font-size:13px;line-height:1.45;background:var(--panel);border:1px solid " + (ok === false ? "#e05555" : "var(--line)") + ";color:var(--txt)";
	d.textContent = teks;
	aksiIsi.prepend(d);
}
async function panggilAksi(payload, btn, opts) {
	const pg = window.__pemainGame;
	if (!pg || !pg.token || !pg.base) { infoAksi("🔐 Lu belum login web. Chat bot di WA pake perintah .web — tap link Game dari DM, abis itu tombol di sini langsung jalan.", false); return null; }
	const old = btn ? btn.innerHTML : "";
	if (btn) { btn.disabled = true; btn.innerHTML = "⏳ Proses..."; }
	let j = null;
	try {
		const r = await fetch(pg.base + "/api/aksi", { method: "POST", headers: { "X-Pinggy-No-Screen": "1", "Authorization": "Bearer " + pg.token, "Content-Type": "application/json" }, body: JSON.stringify(payload) });
		const j0 = await r.json().catch(() => ({}));
		if (!r.ok || !j0.ok) j = { ok: false, pesan: j0.pesan || "Aksi gagal dikirim." };
		else {
			for (let i = 0; i < 25 && !j; i++) {
				await new Promise((res) => setTimeout(res, 700));
				const r2 = await fetch(pg.base + "/api/aksi/" + j0.aksiId, { headers: { "X-Pinggy-No-Screen": "1", "Authorization": "Bearer " + pg.token } });
				const j2 = await r2.json().catch(() => ({}));
				if (j2.status && j2.status !== "pending") j = { ok: j2.status === "done", pesan: j2.pesan, energi: j2.energi, energiMaks: j2.energiMaks, saldo: j2.saldo, kebutuhan: j2.kebutuhan, data: j2.data || null };
			}
		}
	} catch (e) {}
	if (j) {
		if (!(opts && opts.diam)) infoAksi((j.ok ? "✅ " : "⚠️ ") + String(j.pesan || "—").replace(/\*/g, ""), j.ok);
		if (j.energi !== undefined && j.energi !== null) infoAksi("⚡ Energi: " + j.energi + "/" + (j.energiMaks || "?") + " • 💰 Uang: Rp" + Math.floor(j.saldo || 0).toLocaleString("id-ID"), true);
		if (typeof gambarHud === "function") gambarHud({ energi: j.energi, energiMaks: j.energiMaks, saldo: j.saldo, kebutuhan: j.kebutuhan });
	} else if (!(opts && opts.diam)) infoAksi("⚠️ Bot belum balas — coba lagi sebentar.", false);
	if (btn) { btn.disabled = false; btn.innerHTML = old; }
	return j;
}
function tombolAksi(html, payload) {
	const b = document.createElement("button");
	b.className = "abtn"; b.innerHTML = html;
	b.onclick = () => panggilAksi(payload, b);
	aksiIsi.appendChild(b);
}
function bukaPanelMasak() {
	kepalaAksi("🍳 Masak di Dapur", "Tap resepnya — langsung dimasak dari web. Bahan dari tas barang lu (belanja di toko), masak di rumah bebas pajak.");
	for (const [id, nama, en, bahan] of RESEP_WEB) tombolAksi("👨‍🍳 <b>" + nama + "</b> ⚡+" + en + "<br><span style='color:var(--mut);font-size:11.5px'>" + bahan + "</span>", { aksi: "masak", resep: id });
	aksiPanel.style.display = "block";
}
function bukaPanelTidur() {
	kepalaAksi("🛏️ Tidur & Istirahat", "Pulihin energi di tempat tinggal lu — langsung dari web, ga usah ke WA.");
	tombolAksi("😴 <b>Tidur</b> — energi FULL<br><span style='color:var(--mut);font-size:11.5px'>Cooldown 6 jam. Syarat: lagi tinggal/sewa tempat tinggal.</span>", { aksi: "tidur" });
	tombolAksi("🛋️ <b>Istirahat</b> — +35 energi<br><span style='color:var(--mut);font-size:11.5px'>Rehat bentar, cooldown 1 jam.</span>", { aksi: "istirahat" });
	aksiPanel.style.display = "block";
}
chipMasak.style.cursor = "pointer";
chipMasak.onclick = bukaPanelMasak;

function bukaPanelToko(inf) {
	const semua = ((typeof KOTA !== "undefined" && KOTA.toko) || []).filter((t) => t.rak && t.rak.length); // [TAHAP1] cuma toko berisi
	const punya = inf && inf.jid ? semua.filter((t) => t.owner === inf.jid) : [];
	const lain = semua.filter((t) => !punya.includes(t));
	const fmtRp = (n) => "Rp" + Math.floor(n || 0).toLocaleString("id-ID");
	const gambar = (t, label) => {
		const h = document.createElement("div");
		h.style.cssText = "margin-top:10px;color:var(--mut);font-size:12px";
		h.textContent = label;
		aksiIsi.appendChild(h);
		if (!t.rak.length) { const k = document.createElement("div"); k.style.cssText = "margin-top:4px;font-size:12.5px"; k.textContent = "Rak masih kosong."; aksiIsi.appendChild(k); }
		for (const r of t.rak) tombolAksi("🛒 <b>" + r.nama + "</b> — " + fmtRp(r.harga) + "<br><span style='color:var(--mut);font-size:11.5px'>Stok " + r.stok + " • di " + t.nama + " (" + t.kode + ")</span>", { aksi: "toko", kode: t.kode, barang: r.id, qty: 1 });
	};
	kepalaAksi("🛒 Toko & Kedai/Warung", "Tap barangnya — langsung kebeli dari web, barang masuk ke tas barang lu.");
	if (punya.length) for (const t of punya) gambar(t, "🏬 " + t.nama + " — toko punya pemilik bangunan ini:");
	else { const d = document.createElement("div"); d.style.cssText = "margin-top:6px;font-size:12.5px"; d.textContent = "Pemilik bangunan ini belum buka toko."; aksiIsi.appendChild(d); }
	if (lain.length) for (const t of lain) gambar(t, "🏬 " + t.nama + " (" + t.perusahaan + "):");
	if (!semua.length) { const d = document.createElement("div"); d.style.cssText = "margin-top:6px;font-size:12.5px"; d.textContent = "Belum ada toko yang buka. CEO bisa buka lewat WA: .perusahaan toko buka <nama>"; aksiIsi.appendChild(d); }
	aksiPanel.style.display = "block";
}

// ================= [TAHAP2 2026-12-14] PANEL SAHAM / PEMERINTAHAN / PASAR PROPERTI / GRUP =================
function barisPanel(teks, tebal) { const d = document.createElement("div"); d.style.cssText = "margin-top:6px;font-size:13px;line-height:1.55" + (tebal ? ";font-weight:700" : ""); d.textContent = teks; aksiIsi.appendChild(d); return d; }
function gambarPanelSaham() {
	aksiIsi.innerHTML = "";
	const kodeList = Object.keys(sahamLive || {});
	if (!kodeList.length) { barisPanel("Data saham lagi nyambung ke bot… tunggu bentar."); return; }
	for (const kode of kodeList) {
		const inf = sahamInfoLive[kode] || {}; const harga = sahamLive[kode]; const prev = inf.prev;
		const pct = prev ? ((harga - prev) / prev * 100) : null;
		const arah = pct === null ? "" : pct > 0.005 ? " ▲ +" + pct.toFixed(2) + "%" : pct < -0.005 ? " ▼ " + pct.toFixed(2) + "%" : " • 0%";
		const d = barisPanel("📈 " + kode + " — " + (inf.nama || kode) + "\nRp" + fmt(harga) + arah + (inf.owner ? " • CEO/owner: " + inf.owner : "") + (inf.dividen ? " • dividen " + inf.dividen + "%" : "") + (inf.berita ? "\n📰 " + inf.berita : ""));
		d.style.whiteSpace = "pre-line"; d.style.borderTop = "1px dashed rgba(255,255,255,.12)"; d.style.paddingTop = "6px";
		if (pct !== null && Math.abs(pct) > 0.005) d.style.color = pct > 0 ? "#7ee2a8" : "#ff9d8a";
	}
	barisPanel("Trading saham/futures tetap di halaman Trading — panel ini cuma papan harga live dari bot.");
}
function bukaPanelSaham() {
	panelSahamTerbuka = true;
	kepalaAksi("📈 Papan Saham — Gedung Bursa", "Harga live per detik dari bot (read-only). Beli/jual di halaman Trading.");
	gambarPanelSaham();
	aksiPanel.style.display = "block";
}
function bukaPanelPemerintahan() {
	panelSahamTerbuka = false;
	const pg = window.__pemainGame || {}; const pm = pg.pemerintahan;
	kepalaAksi("🏛️ Balai Kota — Pemerintahan & Pajak", "Data asli dari bot (read-only). Kebijakan pajak diatur Walikota lewat WA.");
	if (!pm) { barisPanel("Data pemerintahan lagi nyambung ke bot… login .web dulu / tunggu bentar."); aksiPanel.style.display = "block"; return; }
	barisPanel(pm.walikota ? "👑 Walikota: " + pm.walikota : "👑 Kursi Walikota: KOSONG — belum ada yang dilantik. Warga bisa maju lewat .walikota di WA.", true);
	for (const pj of pm.pejabat || []) barisPanel((pj.ikon || "🏛️") + " " + pj.jabatan + ": " + pj.nama);
	barisPanel("🧾 Pengali pajak: ×" + (pm.pajak ? pm.pajak.mult : 1) + (pm.pajak && pm.pajak.libur ? " • 🎉 LIBUR PAJAK lagi jalan (pajak 0)" : " • libur pajak: tidak"));
	if (pm.kas) barisPanel("🏦 Kas negara: Rp" + fmt(pm.kas.kas) + "\n💰 Kekayaan warga: Rp" + fmt(pm.kas.kaya) + "\n⚖️ Rasio kas : kekayaan = " + pm.kas.rasio + " (target sehat 1:4, lantai keras 1:6) — status: " + pm.kas.level).style.whiteSpace = "pre-line";
	aksiPanel.style.display = "block";
}
function bukaPanelPasarProperti() {
	panelSahamTerbuka = false;
	const pg = window.__pemainGame || {}; const listing = pg.listing || []; const punyaSaya = new Set(pg.listingSaya || []);
	kepalaAksi("🏠 Pasar Properti Antar Pemain", "Listing asli dari bot. Beli di sini = sama persis .properti beli <ID> di WA: duit full ke penjual tanpa potongan, bangunan butuh tanah kosong.");
	if (!pg.token) barisPanel("🔐 Login dulu: chat .web di WA, tap link Game dari DM — abis itu tombol beli langsung jalan.");
	if (!listing.length) barisPanel("Belum ada properti yang dijual pemain. Pasang listing lewat WA: .properti jual <KODE> <harga> — nanti muncul di sini.");
	for (const l of listing) {
		const selisih = l.hargaPasar ? Math.round((l.harga - l.hargaPasar) / l.hargaPasar * 100) : null;
		const teks = "🏠 <b>" + escHtml(l.kode) + "</b> [" + escHtml(l.id) + "] — Rp" + fmt(l.harga) + "<br><span style='color:var(--mut);font-size:11.5px'>Penjual: " + escHtml(l.penjual) + " • harga pasar Rp" + fmt(l.hargaPasar) + (selisih !== null ? " (" + (selisih > 0 ? "+" : "") + selisih + "%)" : "") + "</span>";
		if (punyaSaya.has(l.id)) { const d = barisPanel(""); d.innerHTML = teks + "<br><span style='color:var(--mut);font-size:11.5px'>Listing punya lu sendiri — batalin lewat WA: .properti batal " + escHtml(l.id) + "</span>"; }
		else tombolAksi(teks + "<br><b>Tap buat beli</b>", { aksi: "beli_listing", listingId: l.id });
	}
	aksiPanel.style.display = "block";
}
function bukaPanelGrup() {
	panelSahamTerbuka = false;
	kepalaAksi("💬 Grup WhatsApp — Roleplay Bot", "Grup utama warga Kota Dhiks: ngobrol, info bot, dan main bareng.");
	barisPanel("👥 Grup: Roleplay Bot (WhatsApp)", true);
	barisPanel("Link invite grup belum dipasang di papan ini. Minta link join-nya ke admin grup / Dhika di WhatsApp — nanti papan ini diupdate pake link aslinya.");
	aksiPanel.style.display = "block";
}

// [TAHAP3 2026-12-14] modul kota hidup: panel Event/CEO/Bank/Lowongan/Pasar Barang + chat.
const T3 = buatTahap3({ kepalaAksi, barisPanel, infoAksi, escHtml, fmt, aksiPanel, aksiIsi, panggilAksi, toast, lepasPointerLock, ruangSekarang: () => mode3D === "dalam" ? ruangAktif : null });

// ================= MODE GAME: jalan-jalan di kota (perintah Dhika 2026-12-11) =================
// Karakter pemain + kamera third-person + collision AABB + prompt interaksi.
// Mode Lihat = orbit lama persis seperti sebelumnya. Default: Mode Jalan.
let modeJalan = true;
const promptEl = document.getElementById("prompt");
const joyEl = document.getElementById("joy");
const joyKnob = document.getElementById("joyKnob");
const SPAWN = new THREE.Vector3(0, 0, 10); // di jalan utama, menghadap kawasan member

// ---- karakter: orang sederhana dari box, flat color ----
// [TAHAP2 2026-12-14] IDENTITAS WARGA dari data ekonomi asli bot: warna baju per
// perusahaan/profesi, aksesori jabatan (Walikota mahkota+jubah), label nama+titel/Lv.
const WARNA_PERUSAHAAN = { JAWA: 0x2e9e5b, KMY: 0x7a5fd0, MJR: 0xf27607, BGN: 0xd0342c, ZC: 0x3a7bd5 };
const WARNA_CADANGAN = [0x00b8c9, 0xe86aa8, 0xf2a007, 0x2e9e5b, 0x7a5fd0, 0x3a7bd5];
function hashTeks(t) { let h = 0; for (const ch of String(t || "")) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; }
function warnaIdentitas(idn) {
	if (!idn) return 0x00b8c9;
	if (idn.jabatan === "walikota") return 0xb8860b;
	if (idn.jabatan && idn.jabatan !== "warga") return 0x27324a;
	if (idn.perusahaan) return WARNA_PERUSAHAAN[idn.perusahaan] || WARNA_CADANGAN[hashTeks(idn.perusahaan) % WARNA_CADANGAN.length];
	if (idn.profesi) return WARNA_CADANGAN[hashTeks(idn.profesi) % WARNA_CADANGAN.length];
	return 0x00b8c9;
}
function aksesoriIdentitas(badan, idn, mat, kotakP) {
	const emas = mat(0xf2c230), hitam = mat(0x22262e), merah = mat(0xb02a24), navy = mat(0x27324a);
	if (!idn) { badan.add(kotakP(0.5, 0.14, 0.48, mat(0xe0342b), 0, 2.14, 0)); badan.add(kotakP(0.5, 0.07, 0.3, mat(0xe0342b), 0, 2.08, 0.36)); return; }
	if (idn.jabatan === "walikota") { // mahkota emas + jubah merah
		badan.add(kotakP(0.52, 0.16, 0.5, emas, 0, 2.18, 0));
		for (const sx of [-0.18, 0, 0.18]) badan.add(kotakP(0.11, 0.22, 0.11, emas, sx, 2.36, 0));
		badan.add(kotakP(0.7, 1.15, 0.09, merah, 0, 1.05, -0.24));
		badan.add(kotakP(0.14, 0.5, 0.05, emas, 0, 1.32, 0.19));
		return;
	}
	if (idn.jabatan && idn.jabatan !== "warga") { // pejabat: topi resmi navy/emas + dasi
		badan.add(kotakP(0.52, 0.2, 0.5, navy, 0, 2.18, 0));
		badan.add(kotakP(0.54, 0.07, 0.52, emas, 0, 2.06, 0));
		badan.add(kotakP(0.12, 0.44, 0.05, merah, 0, 1.34, 0.19));
		return;
	}
	const warnaTopi = mat(warnaIdentitas(idn));
	badan.add(kotakP(0.5, 0.14, 0.48, warnaTopi, 0, 2.14, 0));
	badan.add(kotakP(0.5, 0.07, 0.3, warnaTopi, 0, 2.08, 0.36));
	if (idn.ceo) badan.add(kotakP(0.12, 0.44, 0.05, hitam, 0, 1.34, 0.19)); // CEO berdasi
}
function labelWarga(nama, idn, warna) {
	const titel = idn ? (idn.titel || "Warga") + " • Lv" + (idn.level || 1) : "";
	const g = new THREE.Group();
	const a = labelSprite(nama || "Pemain", { size: 40, color: warna, h: 0.68, maxW: 3.6, jarakMaks: 55 }); a.position.y = titel ? 0.34 : 0; g.add(a);
	if (titel) { const b = labelSprite(titel, { size: 32, color: "#ffd9a0", h: 0.5, maxW: 3.0, jarakMaks: 55 }); b.position.y = -0.24; g.add(b); }
	return g;
}
function bangunPemain(idn) {
	const g = new THREE.Group();
	const mat = (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.9 });
	const kulit = mat(0xe8b88a), baju = mat(warnaIdentitas(idn)), celana = mat(0x2b3fd6), sepatu = mat(0x22262e);
	const kotakP = (w, h, d, m, x, y, z) => { const ms = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); ms.position.set(x, y, z); ms.castShadow = true; return ms; };
	const badan = new THREE.Group(); g.add(badan);
	badan.add(kotakP(0.62, 0.72, 0.34, baju, 0, 1.28, 0));            // torso
	badan.add(kotakP(0.44, 0.44, 0.42, kulit, 0, 1.88, 0));           // kepala
	aksesoriIdentitas(badan, idn, mat, kotakP);                        // topi/mahkota/jabatan
	badan.add(kotakP(0.09, 0.09, 0.04, sepatu, -0.11, 1.92, 0.22));   // mata
	badan.add(kotakP(0.09, 0.09, 0.04, sepatu, 0.11, 1.92, 0.22));
	const lengan = (sisi) => { const p = new THREE.Group(); p.position.set(sisi * 0.4, 1.56, 0); p.add(kotakP(0.18, 0.62, 0.2, baju, 0, -0.28, 0)); p.add(kotakP(0.16, 0.18, 0.18, kulit, 0, -0.66, 0)); badan.add(p); return p; };
	const kaki = (sisi) => { const p = new THREE.Group(); p.position.set(sisi * 0.17, 0.94, 0); p.add(kotakP(0.22, 0.8, 0.24, celana, 0, -0.4, 0)); p.add(kotakP(0.24, 0.14, 0.38, sepatu, 0, -0.87, 0.06)); badan.add(p); return p; };
	return { grup: g, badan, lenganL: lengan(-1), lenganR: lengan(1), kakiL: kaki(-1), kakiR: kaki(1) };
}
let P = bangunPemain((window.__pemainGame || {}).identitas || null);
const pemain = P.grup;
pemain.position.copy(SPAWN);
pemain.rotation.y = Math.PI; // menghadap -z (kawasan member)
scene.add(pemain);
let lbPemain = labelWarga((window.__pemainGame && window.__pemainGame.nama) || "Pemain", (window.__pemainGame || {}).identitas || null, "#ffffff");
lbPemain.position.y = 2.62; pemain.add(lbPemain);
let identitasSendiriKunci = "";
function terapkanIdentitasSendiri(idn) { // rebuild karakter sendiri pas identitas dari bot nyampe/berubah
	if (!idn) return;
	const kunci = JSON.stringify(idn);
	if (kunci === identitasSendiriKunci) return;
	identitasSendiriKunci = kunci;
	const pos = pemain.position.clone(), rot = pemain.rotation.y;
	scene.remove(pemain);
	P = bangunPemain(idn);
	pemain.children.length = 0;
	for (const anak of [...P.grup.children]) pemain.add(anak);
	P.grup = pemain;
	pemain.position.copy(pos); pemain.rotation.y = rot;
	lbPemain = labelWarga((window.__pemainGame && window.__pemainGame.nama) || "Pemain", idn, "#ffffff");
	lbPemain.position.y = 2.62; pemain.add(lbPemain);
	scene.add(pemain);
}

// ---- input ----
const tombol = new Set();
addEventListener("keydown", (e) => {
	if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return; // [TAHAP3] ngetik chat/panel jangan gerakin karakter
	const k = e.key.toLowerCase();
	if (["arrowup", "arrowdown", "arrowleft", "arrowright", " "].includes(k)) e.preventDefault();
	tombol.add(k);
	if (k === "e" && !e.repeat && modeJalan && mode3D === "dalam" && dekatPintuKeluar) { ayunTangan(); keluarBangunan(); }
	else if (k === "e" && !e.repeat && modeJalan && mode3D === "kota" && infoDekat) { ayunTangan(); tampilInfo(infoDekat); }
	if (k === " " && modeJalan && (mode3D === "kota" || mode3D === "dalam")) lompat();
	// 1-8 = aksi bar, biar tetap bisa aksi saat cursor terkunci (HUD ga bisa diklik)
	const AKSI_TOMBOL = { "1": "btnMakan", "2": "btnMandi", "3": "btnHiburan", "4": "btnSapa", "5": "btnDekor", "6": "btnTidur", "7": "btnIstirahat", "8": "btnKerja" };
	if (!e.repeat && modeJalan && (mode3D === "kota" || mode3D === "dalam") && AKSI_TOMBOL[k]) document.getElementById(AKSI_TOMBOL[k]).click();
	if (k === "escape") infoBox.style.display = "none";
});
addEventListener("keyup", (e) => tombol.delete(e.key.toLowerCase()));
addEventListener("blur", () => tombol.clear());

let joyVec = { x: 0, y: 0 }, joyId = null;
function joyGerak(e) {
	const r = joyEl.getBoundingClientRect();
	let dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
	const maks = r.width / 2 - 8, len = Math.hypot(dx, dy);
	if (len > maks) { dx = dx / len * maks; dy = dy / len * maks; }
	joyKnob.style.transform = `translate(${dx}px, ${dy}px)`;
	joyVec = { x: dx / maks, y: -dy / maks };
}
joyEl.addEventListener("pointerdown", (e) => { joyId = e.pointerId; joyEl.setPointerCapture(joyId); joyGerak(e); e.preventDefault(); });
joyEl.addEventListener("pointermove", (e) => { if (e.pointerId === joyId) joyGerak(e); });
const joyLepas = (e) => { if (e.pointerId === joyId) { joyId = null; joyVec = { x: 0, y: 0 }; joyKnob.style.transform = ""; } };
joyEl.addEventListener("pointerup", joyLepas);
joyEl.addEventListener("pointercancel", joyLepas);
const sentuh = matchMedia("(pointer: coarse)").matches;

// Pointer lock (perintah Dhika 2026-12-11: cursor jangan kelihatan saat main).
// Desktop Mode Jalan: klik canvas -> cursor hilang, gerak mouse putar kamera; Esc = cursor balik.
// Panel terbuka / Mode Lihat / interior -> lock dilepas. HP sentuh: tanpa lock, drag seperti semula.
let pointerTerkunci = false;
function lepasPointerLock() { if (document.pointerLockElement) document.exitPointerLock(); }
function mintaPointerLock() {
	if (sentuh || !modeJalan || (mode3D !== "kota" && mode3D !== "dalam") || document.pointerLockElement) return;
	try {
		const p = renderer.domElement.requestPointerLock();
		if (p && p.catch) p.catch(() => {}); // browser nolak sesaat habis Esc (cooldown) — klik lagi aja
	} catch (e) {}
}
document.addEventListener("pointerlockchange", () => {
	pointerTerkunci = document.pointerLockElement === renderer.domElement;
	if (modeJalan && !sentuh) hintBox.textContent = pointerTerkunci
		? "⌨️ WASD: jalan • Shift: lari • Space: lompat • mouse: putar kamera • scroll: zoom (sampai first-person) • E: lihat • 1-8: aksi • Esc: cursor balik"
		: "🖱️ klik layar: kunci cursor & main • WASD: jalan • E: lihat bangunan • 1-8: aksi";
});
renderer.domElement.addEventListener("click", (e) => {
	if (downPos && Math.hypot(e.clientX - downPos[0], e.clientY - downPos[1]) > 6) return; // habis drag, bukan klik
	mintaPointerLock();
});
addEventListener("mousemove", (e) => {
	if (!pointerTerkunci || !modeJalan || (mode3D !== "kota" && mode3D !== "dalam")) return;
	camYaw -= e.movementX * 0.0028;
	camPitch = Math.min(1.25, Math.max(camDistTarget < 1.4 ? -0.9 : 0.08, camPitch + e.movementY * 0.0022));
});

// drag putar kamera (mode jalan, HP / sebelum lock) + scroll zoom
let camYaw = 0, camPitch = 0.42, camDist = 15, camDistTarget = 15; // 0 = first-person, 30 = jauh
const FP_DIST = 1.4; // di bawah ini kamera di mata karakter + tangan muncul
function aturZoom(d) { camDistTarget = Math.min(30, Math.max(0, d)); }
let dragCam = null;
renderer.domElement.addEventListener("pointerdown", (e) => { if (modeJalan && (mode3D === "kota" || mode3D === "dalam") && !pointerTerkunci) dragCam = { id: e.pointerId, x: e.clientX, y: e.clientY }; });
addEventListener("pointermove", (e) => {
	if (!dragCam || e.pointerId !== dragCam.id) return;
	camYaw -= (e.clientX - dragCam.x) * 0.005;
	camPitch = Math.min(1.25, Math.max(camDistTarget < 1.4 ? -0.9 : 0.08, camPitch + (e.clientY - dragCam.y) * 0.004));
	dragCam.x = e.clientX; dragCam.y = e.clientY;
});
addEventListener("pointerup", (e) => { if (dragCam && e.pointerId === dragCam.id) dragCam = null; });
renderer.domElement.addEventListener("wheel", (e) => {
	if (!modeJalan || (mode3D !== "kota" && mode3D !== "dalam")) return;
	const langkah = camDistTarget > 6 ? 2.2 : camDistTarget > 2.5 ? 1.1 : 0.55; // makin dekat makin halus, tembus jadi first-person
	aturZoom(camDistTarget + Math.sign(e.deltaY) * langkah);
}, { passive: true });
// Pinch dua jari di canvas (HP) buat zoom — joystick elemen terpisah, ga bentrok.
// Plus tombol +/- sebagai jalur aman kalau pinch susah.
const pointerAktif = new Map();
let pinchJarak = 0;
renderer.domElement.addEventListener("pointerdown", (e) => { pointerAktif.set(e.pointerId, [e.clientX, e.clientY]); pinchJarak = 0; });
renderer.domElement.addEventListener("pointermove", (e) => {
	if (!pointerAktif.has(e.pointerId)) return;
	pointerAktif.set(e.pointerId, [e.clientX, e.clientY]);
	if (pointerAktif.size === 2 && modeJalan && (mode3D === "kota" || mode3D === "dalam")) {
		const [a, b] = [...pointerAktif.values()];
		const jarak = Math.hypot(a[0] - b[0], a[1] - b[1]);
		if (pinchJarak > 0 && jarak > 0) aturZoom(camDistTarget * pinchJarak / jarak);
		pinchJarak = jarak;
		dragCam = null; // dua jari = zoom, bukan putar kamera
	}
});
const pointerLepas = (e) => { pointerAktif.delete(e.pointerId); pinchJarak = 0; };
renderer.domElement.addEventListener("pointerup", pointerLepas);
renderer.domElement.addEventListener("pointercancel", pointerLepas);
const btnZoomIn = document.getElementById("btnZoomIn"), btnZoomOut = document.getElementById("btnZoomOut");
btnZoomIn.addEventListener("pointerdown", (e) => { e.preventDefault(); aturZoom(camDistTarget > 6 ? camDistTarget - 3 : camDistTarget > 2.5 ? camDistTarget - 1.5 : 0); });
btnZoomOut.addEventListener("pointerdown", (e) => { e.preventDefault(); aturZoom(camDistTarget < 1.4 ? 5 : camDistTarget + 3); });

// Tangan voxel kanan bawah ala Minecraft HP, nempel kamera, cuma tampil first-person.
scene.add(camera);
const tanganFP = new THREE.Group();
{
	const matT = (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.9, emissive: c, emissiveIntensity: 0.18 });
	const lenganFP = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 0.52), matT(0x00b8c9)); // lengan baju cyan, sama kayak karakter
	lenganFP.position.set(0, -0.05, 0.18);
	const telapakFP = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.19, 0.24), matT(0xe8b88a)); // telapak kulit
	telapakFP.position.set(0, 0, -0.18);
	tanganFP.add(lenganFP, telapakFP);
	tanganFP.position.set(0.52, -0.5, -1.05);
	tanganFP.rotation.set(0.35, -0.25, 0.1);
	tanganFP.visible = false;
	camera.add(tanganFP);
}
let tanganAyun = 0; // 0..1 progres ayunan tangan saat interaksi/aksi
function ayunTangan() { tanganAyun = 0.0001; }
function arahLihat() { // vektor maju kamera; camPitch kecil/negatif = lihat ke atas
	const lp = 0.42 - camPitch;
	return { x: -Math.sin(camYaw) * Math.cos(lp), y: Math.sin(lp), z: -Math.cos(camYaw) * Math.cos(lp) };
}
function posisiKameraGame() {
	const mataY = 1.88 + pemain.position.y;
	if (camDist < FP_DIST) { // first-person: kamera di mata karakter
		const f = arahLihat();
		camera.position.set(pemain.position.x + f.x * 0.12, mataY, pemain.position.z + f.z * 0.12);
		camera.lookAt(camera.position.x + f.x, mataY + f.y, camera.position.z + f.z);
	} else {
		camera.position.set(
			pemain.position.x + Math.sin(camYaw) * Math.cos(camPitch) * camDist,
			2 + pemain.position.y + Math.sin(camPitch) * camDist,
			pemain.position.z + Math.cos(camYaw) * Math.cos(camPitch) * camDist);
		camera.lookAt(pemain.position.x, 2 + pemain.position.y, pemain.position.z);
	}
	// badan + label disembunyikan sebelum kamera nembus kepala; tangan muncul di first-person
	const fp = modeJalan && (mode3D === "kota" || mode3D === "dalam") && camDist < FP_DIST;
	P.badan.visible = camDist >= 2.1;
	lbPemain.visible = camDist >= 2.1;
	tanganFP.visible = fp;
}
function snapKameraGame() { camDist = camDistTarget; posisiKameraGame(); }

// ---- collision AABB (sumbu per sumbu biar bisa geser di dinding) ----
const R_PEMAIN = 0.55;
function tabrak(x, z) {
	if (mode3D === "dalam" && batasDalam) { // [PINTU-IZIN] jalan di dalam ruangan: dinding luar + partisi antar-ruang (celah di depan)
		if (x < batasDalam.minX || x > batasDalam.maxX || z < batasDalam.minZ || z > batasDalam.maxZ) return true;
		for (const px of batasDalam.partisiX) if (Math.abs(x - px) < R_PEMAIN && z < POS_DALAM.z + 1.2) return true;
		return false;
	}
	for (const c of COLLIDERS) if (x > c.minX - R_PEMAIN && x < c.maxX + R_PEMAIN && z > c.minZ - R_PEMAIN && z < c.maxZ + R_PEMAIN) return true;
	return false;
}
let dekatPintuKeluar = false;

let faseJalan = 0, infoDekat = null;
let vy = 0, diTanah = true;
function lompat() { if (diTanah) { vy = 8.6; diTanah = false; } }
const btnLompat = document.getElementById("btnLompat");
btnLompat.addEventListener("pointerdown", (e) => { e.preventDefault(); lompat(); });
const _arah = new THREE.Vector3(), _tujuan = new THREE.Vector3();
function updateGame(dt) {
	// arah gerak relatif kamera
	const f = { x: -Math.sin(camYaw), z: -Math.cos(camYaw) };   // maju (W)
	const r = { x: Math.cos(camYaw), z: -Math.sin(camYaw) };    // kanan (D)
	let ix = joyVec.x, iy = joyVec.y;
	if (tombol.has("w") || tombol.has("arrowup")) iy += 1;
	if (tombol.has("s") || tombol.has("arrowdown")) iy -= 1;
	if (tombol.has("d") || tombol.has("arrowright")) ix += 1;
	if (tombol.has("a") || tombol.has("arrowleft")) ix -= 1;
	const len = Math.hypot(ix, iy);
	const lari = tombol.has("shift");
	const kecepatan = lari ? 15 : 9;
	if (len > 0.12) {
		const nx = ix / Math.max(1, len), ny = iy / Math.max(1, len);
		const dx = (f.x * ny + r.x * nx) * kecepatan * dt;
		const dz = (f.z * ny + r.z * nx) * kecepatan * dt;
		const px = pemain.position.x, pz = pemain.position.z;
		if (!tabrak(px + dx, pz)) pemain.position.x += dx;
		if (!tabrak(pemain.position.x, pz + dz)) pemain.position.z += dz;
		if (mode3D === "kota") { pemain.position.x = Math.min(135, Math.max(-135, pemain.position.x)); pemain.position.z = Math.min(108, Math.max(jalanUtaraZ - 24, pemain.position.z)); }
		// putar badan ke arah jalan (halus, jalur terpendek)
		const target = Math.atan2(dx, dz);
		let beda = target - pemain.rotation.y;
		while (beda > Math.PI) beda -= Math.PI * 2;
		while (beda < -Math.PI) beda += Math.PI * 2;
		pemain.rotation.y += beda * Math.min(1, dt * 12);
		faseJalan += dt * (lari ? 13 : 9.5);
	} else {
		faseJalan += dt * 2; // melambat ke diam lewat lerp di bawah
	}
	const ayun = len > 0.12 ? Math.sin(faseJalan) * 0.65 : 0;
	const k = Math.min(1, dt * 14);
	P.kakiL.rotation.x += (ayun - P.kakiL.rotation.x) * k;
	P.kakiR.rotation.x += (-ayun - P.kakiR.rotation.x) * k;
	P.lenganL.rotation.x += (-ayun * 0.8 - P.lenganL.rotation.x) * k;
	P.lenganR.rotation.x += (ayun * 0.8 - P.lenganR.rotation.x) * k;
	P.badan.position.y = len > 0.12 ? Math.abs(Math.sin(faseJalan)) * 0.09 : 0;
	// lompat ala Minecraft (gravitasi sederhana, mendarat di tanah)
	if (!diTanah) {
		vy -= 24 * dt;
		pemain.position.y += vy * dt;
		const lantaiY = mode3D === "dalam" ? 0.27 : 0;
		if (pemain.position.y <= lantaiY) { pemain.position.y = lantaiY; vy = 0; diTanah = true; }
	}
	// zoom mulus third-person <-> first-person
	camDist += (camDistTarget - camDist) * Math.min(1, dt * 9);
	if (Math.abs(camDistTarget - camDist) < 0.02) camDist = camDistTarget;
	if (camDist > 2.5 && camPitch < 0.08) camPitch += (0.08 - camPitch) * Math.min(1, dt * 6); // balik third: kamera jangan di bawah tanah
	if (camDist < FP_DIST) pemain.rotation.y = Math.atan2(-Math.sin(camYaw), -Math.cos(camYaw)); // badan hadap arah lihat
	posisiKameraGame();
	// tangan: goyang halus saat jalan, napas saat diam, ayun saat interaksi/aksi
	if (tanganFP.visible) {
		const jalanFP = len > 0.12;
		tanganFP.position.x = 0.52 + (jalanFP ? Math.sin(faseJalan) * 0.035 : 0);
		tanganFP.position.y = -0.5 + (jalanFP ? Math.abs(Math.cos(faseJalan)) * 0.045 : Math.sin(performance.now() / 900) * 0.012);
		if (tanganAyun > 0) {
			tanganAyun = Math.min(1, tanganAyun + dt * 3.2);
			tanganFP.rotation.x = 0.35 - Math.sin(tanganAyun * Math.PI) * 0.95;
			tanganFP.position.z = -1.05 - Math.sin(tanganAyun * Math.PI) * 0.22;
			if (tanganAyun >= 1) { tanganAyun = 0; tanganFP.rotation.x = 0.35; tanganFP.position.z = -1.05; }
		}
	}
	// [PINTU-IZIN] di interior: dekat pintu masuk (depan tengah) -> prompt Keluar
	dekatPintuKeluar = mode3D === "dalam" && batasDalam && pemain.position.z > batasDalam.maxZ - 1.6 && Math.abs(pemain.position.x - POS_DALAM.x) < 3.2;
	if (mode3D === "dalam") {
		if (dekatPintuKeluar) { promptEl.innerHTML = ""; const bK = document.createElement("b"); bK.textContent = sentuh ? "👆 Keluar" : "E — Keluar"; promptEl.appendChild(bK); promptEl.appendChild(document.createTextNode(" lewat pintu ke kota")); promptEl.style.display = "block"; }
		else promptEl.style.display = "none";
		aksiBar.style.display = "flex";
		joyEl.style.display = sentuh ? "block" : "none";
		btnLompat.style.display = sentuh ? "block" : "none";
		btnZoomIn.style.display = sentuh ? "block" : "none";
		btnZoomOut.style.display = sentuh ? "block" : "none";
		return;
	}
	// bangunan terdekat -> prompt interaksi
	infoDekat = null;
	let jarakTerdekat = 8.5;
	for (const c of COLLIDERS) {
		const dx = Math.max(c.minX - pemain.position.x, 0, pemain.position.x - c.maxX);
		const dz = Math.max(c.minZ - pemain.position.z, 0, pemain.position.z - c.maxZ);
		const jarak = Math.hypot(dx, dz);
		if (jarak < jarakTerdekat) { jarakTerdekat = jarak; infoDekat = c.info; }
	}
	if (infoDekat) {
		promptEl.innerHTML = "";
		const b = document.createElement("b"); b.textContent = sentuh ? "👆 Lihat" : "E — Lihat";
		promptEl.appendChild(b);
		promptEl.appendChild(document.createTextNode(" " + infoDekat.judul + " • " + infoDekat.pemilik));
		promptEl.style.display = "block";
	} else promptEl.style.display = "none";
	aksiBar.style.display = "flex"; // aksi Sims selalu tersedia; bot yang validasi syarat (dekat kedai/rumah dll)
	joyEl.style.display = sentuh ? "block" : "none";
	btnLompat.style.display = sentuh ? "block" : "none";
	btnZoomIn.style.display = sentuh ? "block" : "none";
	btnZoomOut.style.display = sentuh ? "block" : "none";
}
promptEl.onclick = () => { if (mode3D === "dalam" && dekatPintuKeluar) { ayunTangan(); keluarBangunan(); } else if (infoDekat) { ayunTangan(); tampilInfo(infoDekat); } };

// ---- HUD status + aksi nyata tidur/istirahat (gameplay v1, 2026-12-11) ----
const hudEl = document.getElementById("hudPemain");
const aksiBar = document.getElementById("aksiBar");
const toastEl = document.getElementById("toast");
let toastTimer = null;
function toast(teks) {
	toastEl.textContent = String(teks || "").replace(/\*/g, "");
	toastEl.style.display = "block";
	clearTimeout(toastTimer);
	toastTimer = setTimeout(() => { toastEl.style.display = "none"; }, 6000);
}
function gambarHud(j) {
	if (!j) return;
	const pg = window.__pemainGame || {};
	if (j.saldo !== undefined && j.saldo !== null) pg.saldo = j.saldo;
	if (j.energi !== undefined && j.energi !== null) pg.energi = j.energi;
	if (j.energiMaks) pg.energiMaks = j.energiMaks;
	if (j.rumah !== undefined) pg.rumah = j.rumah;
	if (j.kebutuhan) pg.kebutuhan = j.kebutuhan;
	if (j.dekor) pg.dekor = j.dekor;
	if (j.members) pg.members = j.members;
	if (j.kerja) pg.kerja = j.kerja;
	if (j.identitas) { pg.identitas = j.identitas; terapkanIdentitasSendiri(j.identitas); }
	if (j.pemerintahan !== undefined) pg.pemerintahan = j.pemerintahan;
	if (j.perusahaanSaya !== undefined) pg.perusahaanSaya = j.perusahaanSaya; // [TAHAP3]
	if (j.bankSaya !== undefined) pg.bankSaya = j.bankSaya;
	if (j.barangSaya !== undefined) pg.barangSaya = j.barangSaya;
	if (j.lowongan !== undefined) pg.lowongan = j.lowongan;
	if (j.pasarBarang !== undefined) pg.pasarBarang = j.pasarBarang;
	if (j.eventKota !== undefined) pg.eventKota = j.eventKota;
	if (j.listing !== undefined) pg.listing = j.listing;
	if (j.listingSaya !== undefined) pg.listingSaya = j.listingSaya;
	hudEl.innerHTML = "";
	const nama = document.createElement("b"); nama.textContent = pg.nama || "Pemain";
	hudEl.appendChild(nama);
	const krj = pg.kerja || {};
	const idnHud = pg.identitas || {};
	const labelKerja = (idnHud.titel ? "  " + idnHud.titel : krj.tempat ? "  💼 " + krj.tempat + (krj.jabatan ? " • " + krj.jabatan : "") : krj.profesi ? "  💼 " + (krj.emoji || "") + " " + krj.profesi : "");
	hudEl.appendChild(document.createTextNode("  💰 Rp" + fmt(pg.saldo || 0) + (pg.rumah ? "  🏠 " + pg.rumah : "") + labelKerja + (krj.level ? "  ⭐ Lv" + krj.level : "")));
	const btnK = document.getElementById("btnKerja");
	if (btnK) btnK.innerHTML = krj.cdSisaMenit > 0 ? "💼 Kerja ⏳" + krj.cdSisaMenit + "m" : "💼 Kerja <small>8</small>";
	// bar kebutuhan ala Sims: Energi dari bot + Lapar/Senang/Bersih/Sosial
	const kb = pg.kebutuhan || {};
	const persenEnergi = pg.energiMaks ? Math.round((pg.energi || 0) / pg.energiMaks * 100) : null;
	const bars = document.createElement("div"); bars.className = "bars";
	for (const [ikon, label, nilai] of [["⚡", "Energi", persenEnergi], ["🍗", "Lapar", kb.lapar], ["😄", "Senang", kb.senang], ["🧼", "Bersih", kb.bersih], ["💬", "Sosial", kb.sosial]]) {
		if (nilai === null || nilai === undefined) continue;
		const sp = document.createElement("span"); sp.className = "bar";
		sp.appendChild(document.createTextNode(ikon + " " + label + " "));
		const track = document.createElement("span"); track.className = "track";
		const fill = document.createElement("span"); fill.className = "fill" + (nilai < 30 ? " rendah" : ""); fill.style.width = Math.max(0, Math.min(100, nilai)) + "%";
		track.appendChild(fill); sp.appendChild(track);
		sp.appendChild(document.createTextNode(" " + nilai));
		bars.appendChild(sp);
	}
	hudEl.appendChild(bars);
	hudEl.style.display = "block";
}
async function refreshHud() {
	const pg = window.__pemainGame;
	if (!pg || !pg.base || !pg.token) return;
	try {
		const r = await fetch(pg.base + "/api/me", { headers: { "X-Pinggy-No-Screen": "1", "Authorization": "Bearer " + pg.token } });
		if (r.ok) gambarHud(await r.json());
		else if (window.__refreshBridgeUrl) window.__refreshBridgeUrl(); // [SESI-7HARI] tunnel rotasi? ambil bridgeUrl baru
	} catch (e) { if (window.__refreshBridgeUrl) window.__refreshBridgeUrl(); }
}
gambarHud(window.__pemainGame);
setInterval(refreshHud, 10000);

// [LUNA 2026-12-13] MULTIPLAYER PRESENCE: pemain lain yang online tampil sebagai karakter + nama.
// Posisi dikirim ke bridge tiap 2 dtk (POST /api/presence), balasan = daftar online lain (<15 dtk).
// Karakter orang lain = box flat yang sama, warna baju beda per id; gerak di-lerp biar halus. Tanpa animasi baru.
const WARNA_ONLINE = [0xe0342b, 0x2e9e5b, 0xf2a007, 0x7a5fd0, 0xe86aa8, 0x3a7bd5];
const pemainLain = new Map();
function bangunPemainLain(nama, id, idn) {
	const g = new THREE.Group();
	const mat = (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.9 });
	const baju = mat(idn ? warnaIdentitas(idn) : WARNA_ONLINE[hashTeks(id) % WARNA_ONLINE.length]), kulit = mat(0xe8b88a), celana = mat(0x3a3f4a), sepatu = mat(0x22262e);
	const kotakP = (w, h, d, m, x, y, z) => { const ms = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); ms.position.set(x, y, z); ms.castShadow = true; return ms; };
	g.add(kotakP(0.62, 0.72, 0.34, baju, 0, 1.28, 0));
	g.add(kotakP(0.44, 0.44, 0.42, kulit, 0, 1.88, 0));
	g.add(kotakP(0.09, 0.09, 0.04, sepatu, -0.11, 1.92, 0.22));
	g.add(kotakP(0.09, 0.09, 0.04, sepatu, 0.11, 1.92, 0.22));
	aksesoriIdentitas(g, idn, mat, kotakP);
	for (const sisi of [-1, 1]) {
		g.add(kotakP(0.18, 0.62, 0.2, baju, sisi * 0.4, 1.28, 0));
		g.add(kotakP(0.22, 0.8, 0.24, celana, sisi * 0.17, 0.54, 0));
		g.add(kotakP(0.24, 0.14, 0.38, sepatu, sisi * 0.17, 0.07, 0.06));
	}
	const lb = labelWarga(nama || "Pemain", idn, "#a8e6ff");
	lb.position.y = 2.62; g.add(lb);
	return g;
}
async function kirimPresence() {
	const pg = window.__pemainGame;
	if (!pg || !pg.base || !pg.token || document.hidden) return;
	try {
		const r = await fetch(pg.base + "/api/presence", {
			method: "POST",
			headers: { "X-Pinggy-No-Screen": "1", "Authorization": "Bearer " + pg.token, "Content-Type": "application/json" },
			body: JSON.stringify({ x: pemain.position.x, y: pemain.position.y, z: pemain.position.z, rot: pemain.rotation.y, mode: mode3D, ruang: mode3D === "dalam" ? ruangAktif : null, kx: posKotaSimpan ? posKotaSimpan.x : pemain.position.x, kz: posKotaSimpan ? posKotaSimpan.z : pemain.position.z }), // [PINTU-IZIN] presence satu ruangan + posisi kota buat ghost
		});
		if (!r.ok) { if (window.__refreshBridgeUrl) window.__refreshBridgeUrl(); return; }
		const j = await r.json().catch(() => ({}));
		const daftar = Array.isArray(j.online) ? j.online : [];
		const terlihat = new Set();
		for (const o of daftar) {
			terlihat.add(o.id);
			let ent = pemainLain.get(o.id);
			const kunciIdn = JSON.stringify(o.identitas || null);
			if (ent && ent.kunciIdn !== kunciIdn) { scene.remove(ent.grup); pemainLain.delete(o.id); ent = null; }
			if (!ent) {
				ent = { grup: bangunPemainLain(o.nama, o.id, o.identitas || null), tx: o.x, tz: o.z, trot: o.rot || 0, kunciIdn };
				ent.grup.position.set(o.x, 0, o.z);
				scene.add(ent.grup);
				pemainLain.set(o.id, ent);
			}
			ent.tx = o.x; ent.ty = o.y || 0; ent.tz = o.z; ent.trot = o.rot || 0; ent.modeLain = o.mode || "kota"; ent.ruangLain = o.ruang || null; ent.kx = o.kx; ent.kz = o.kz; // [PINTU-IZIN]
		}
		for (const [id, ent] of pemainLain) if (!terlihat.has(id)) { scene.remove(ent.grup); pemainLain.delete(id); }
		const chip = document.getElementById("chipOnline");
		if (chip) { chip.style.display = mode3D === "kota" ? "block" : "none"; document.getElementById("onlineN").textContent = daftar.length + 1; }
	} catch (e) { if (window.__refreshBridgeUrl) window.__refreshBridgeUrl(); }
}
kirimPresence();
setInterval(kirimPresence, 2000);
let aksiJalan = false;
async function kirimAksi(aksi, extra) {
	const pg = window.__pemainGame;
	if (!pg || aksiJalan) return;
	ayunTangan();
	aksiJalan = true;
	toast({ tidur: "😴 Tidur…", istirahat: "🛋️ Istirahat…", makan: "🍗 Makan…", mandi: "🧼 Mandi…", hiburan: "😄 Hiburan…", sapa: "👋 Nyapa…", beli_dekor: "🛋️ Beli dekor…", kerja: "💼 Kerja…" }[aksi] || "⏳ Proses…");
	try {
		const r = await fetch(pg.base + "/api/aksi", { method: "POST", headers: { "X-Pinggy-No-Screen": "1", "Authorization": "Bearer " + pg.token, "Content-Type": "application/json" }, body: JSON.stringify(Object.assign({ aksi }, extra || {})) });
		const j = await r.json().catch(() => ({}));
		if (!r.ok || !j.ok) { toast("⚠️ " + (j.pesan || "Aksi gagal dikirim. Coba lagi.")); return; }
		for (let i = 0; i < 20; i++) {
			await new Promise((res) => setTimeout(res, 700));
			const r2 = await fetch(pg.base + "/api/aksi/" + j.aksiId, { headers: { "X-Pinggy-No-Screen": "1", "Authorization": "Bearer " + pg.token } });
			const j2 = await r2.json().catch(() => ({}));
			if (j2.status && j2.status !== "pending") {
				toast(j2.pesan || (j2.status === "done" ? "✅ Beres!" : "⚠️ Gagal."));
				gambarHud({ energi: j2.energi, energiMaks: j2.energiMaks, kebutuhan: j2.kebutuhan, saldo: j2.saldo, dekor: j2.dekor, kerja: j2.kerja });
				refreshHud();
				return;
			}
		}
		toast("⏳ Bot belum balas — cek energi lu bentar lagi.");
	} catch (e) { toast("⚠️ Jembatan ke bot offline. Coba lagi sebentar."); }
	finally { aksiJalan = false; }
}
// [LUNA 2026-12-13] PANEL KERJA: shift kerja utama beneran lewat /api/aksi (bot yang hitung gaji/pajak/cooldown)
function bukaPanelKerja() {
	const pg = window.__pemainGame || {};
	const krj = pg.kerja || {};
	kepalaAksi("💼 Kerja", "Shift kerja utama — sama persis kayak .kerja gas di WA. Gaji acak mentah, kena pajak penghasilan, XP +1, cooldown 30 menit.");
	const status = document.createElement("div");
	status.style.cssText = "margin-top:8px;font-size:13px;line-height:1.6";
	status.textContent = krj.tempat
		? "🏢 Karyawan " + krj.tempat + (krj.jabatan ? " — " + krj.jabatan : "") + " • ⭐ Level " + (krj.level || 1) + " (XP " + (krj.xp || 0) + ")"
		: krj.profesi
			? (krj.emoji || "💼") + " Profesi: " + krj.profesi + " • ⭐ Level " + (krj.level || 1) + " (XP " + (krj.xp || 0) + ")"
			: "Belum punya profesi / tempat kerja. Pilih profesi lewat .kerja umum di WA, atau lamar perusahaan di .lowongan — habis itu tombol ini langsung jalan.";
	aksiIsi.appendChild(status);
	const b = document.createElement("button"); b.className = "abtn";
	if (krj.cdSisaMenit > 0) {
		b.innerHTML = "⏳ <b>Cooldown " + krj.cdSisaMenit + " menit lagi</b><br><span style='color:var(--mut);font-size:11.5px'>Sambil nunggu bisa .kerja parttime di WA (cooldown 2 menit, gaji 70%).</span>";
		b.onclick = () => toast("⏳ Kerja utama cooldown " + krj.cdSisaMenit + " menit lagi.");
	} else if (!krj.tempat && !krj.profesi) {
		b.innerHTML = "💼 <b>Belum bisa kerja</b><br><span style='color:var(--mut);font-size:11.5px'>Ambil profesi / lamar kerja dulu di WA (.kerja umum / .lowongan).</span>";
		b.onclick = () => toast("💼 Ambil profesi dulu di WA: .kerja umum");
	} else {
		b.innerHTML = "💼 <b>Gas Kerja</b> — ⚡-" + (krj.energiBiaya || 20) + " energi (+transport)<br><span style='color:var(--mut);font-size:11.5px'>Energi sekarang " + (pg.energi ?? "?") + "/" + (pg.energiMaks ?? "?") + " • kebutuhan jelek motong hasil maks 30% • cooldown 30 menit</span>";
		b.onclick = () => { tutupAksi(); kirimAksi("kerja"); };
	}
	aksiIsi.appendChild(b);
	aksiPanel.style.display = "block";
}
document.getElementById("btnKerja").onclick = bukaPanelKerja;
// [TAHAP3] tombol kota hidup di aksiBar
document.getElementById("btnEvent").onclick = () => T3.bukaPanelEvent();
document.getElementById("btnCeo").onclick = () => T3.bukaPanelCeo();
document.getElementById("btnBank").onclick = () => T3.bukaPanelBank();
document.getElementById("btnLowongan").onclick = () => T3.bukaPanelLowongan();
document.getElementById("btnPasarBarang").onclick = () => T3.bukaPanelPasarBarang();
document.getElementById("btnChat").onclick = () => T3.toggleChat();
document.getElementById("btnTidur").onclick = () => kirimAksi("tidur");
document.getElementById("btnIstirahat").onclick = () => kirimAksi("istirahat");
document.getElementById("btnMakan").onclick = () => kirimAksi("makan", infoDekat && infoDekat.tokoKode ? { kode: infoDekat.tokoKode } : {});
document.getElementById("btnMandi").onclick = () => kirimAksi("mandi");
document.getElementById("btnHiburan").onclick = () => kirimAksi("hiburan");
document.getElementById("btnSapa").onclick = () => {
	const pg = window.__pemainGame || {};
	const daftar = (pg.members || []).filter((mm) => mm.jid !== pg.jid).slice(0, 20);
	kepalaAksi("👋 Sapa Member", "Pilih member yang mau disapa — bar Sosial kalian berdua naik. Cooldown 6 jam per orang.");
	if (!daftar.length) infoAksi("Daftar member belum kebaca — tunggu bentar, terus coba lagi.", false);
	for (const mm of daftar) {
		const b = document.createElement("button"); b.className = "abtn"; b.textContent = "👋 " + mm.nama;
		b.onclick = () => { tutupAksi(); kirimAksi("sapa", { target: mm.jid }); };
		aksiIsi.appendChild(b);
	}
	aksiPanel.style.display = "block";
};
const KATALOG_DEKOR_WEB = [
	["kasur", "🛏️ Kasur Empuk", "bahan Kayu+Cat dari toko bangunan + jasa Rp50.000"],
	["meja", "🪑 Meja Kayu", "bahan Kayu dari toko bangunan + jasa Rp30.000"],
	["kursi", "💺 Kursi Santai", "bahan Kayu dari toko bangunan + jasa Rp15.000"],
	["lampu", "🛋️ Lampu Berdiri", "bahan Besi+Cat dari toko bangunan + jasa Rp20.000"],
	["tanaman", "🪴 Tanaman Hias", "bahan Cat dari toko bangunan + jasa Rp10.000"],
	["karpet", "🧶 Karpet Warna", "bahan Cat dari toko bangunan + jasa Rp25.000"],
];
document.getElementById("btnDekor").onclick = () => {
	const pg = window.__pemainGame || {};
	kepalaAksi("🛋️ Dekor Rumah", "Dekor berbayar: bahannya dibeli otomatis di toko bangunan member termurah yang stoknya ada, plus jasa pasang ke kas. Tampil di interior rumah lu.");
	for (const [item, namaD, ket] of KATALOG_DEKOR_WEB) {
		const punya = (pg.dekor || {})[item];
		const b = document.createElement("button"); b.className = "abtn";
		b.innerHTML = "<b>" + namaD + "</b>" + (punya ? " ✅ terpasang" : "") + "<br><span style='color:var(--mut);font-size:11.5px'>" + ket + "</span>";
		b.onclick = () => { if (!punya) { tutupAksi(); kirimAksi("beli_dekor", { item }); } };
		aksiIsi.appendChild(b);
	}
	aksiPanel.style.display = "block";
};
const KODE_TINGGAL = ["KONTRAKAN", "KOS", "KOSPREM", "RUMAH", "APARTEMEN", "APARTPREM"];

// ---- toggle mode ----
const btnJalan = document.getElementById("btnJalan"), btnLihat = document.getElementById("btnLihat");
const headBox = document.getElementById("head");
const headToggle = document.getElementById("headToggle");
function aturHead() {
	const lipat = headBox.classList.contains("lipat");
	headToggle.textContent = lipat ? "buka ▾" : "lipat ▴";
}
headToggle.onclick = () => { headBox.classList.toggle("lipat"); aturHead(); };
if (innerWidth <= 720) headBox.classList.add("lipat"); // HP: panel info jangan nutupin kota
aturHead();
function setModeJalan(jalan) {
	modeJalan = jalan;
	headBox.style.display = jalan ? "none" : ""; // mode jalan: HUD aja, panel kota cuma di mode lihat
	membersBox.style.display = jalan ? "none" : "";
	if (!jalan) lepasPointerLock(); // Mode Lihat orbit pakai cursor
	btnJalan.classList.toggle("aktif", jalan);
	btnLihat.classList.toggle("aktif", !jalan);
	if (!jalan) { tanganFP.visible = false; P.badan.visible = true; lbPemain.visible = true; btnZoomIn.style.display = "none"; btnZoomOut.style.display = "none"; }
	controls.enabled = !jalan;
	controls.autoRotate = false;
	anim = null;
	promptEl.style.display = "none";
	aksiBar.style.display = "none";
	joyEl.style.display = jalan && sentuh ? "block" : "none";
	btnLompat.style.display = jalan && sentuh ? "block" : "none";
	hintBox.textContent = jalan
		? (sentuh ? "🕹️ joystick: jalan • drag layar: putar kamera • tombol Lihat: detail bangunan" : "🖱️ klik layar: kunci cursor & main • WASD: jalan • Shift: lari • Space: lompat • mouse: putar kamera • scroll: zoom (sampai first-person) • E: lihat • 1-8: aksi • Esc: cursor balik")
		: "🖱️ drag: putar • scroll: zoom • klik: detail • klik 2x: masuk rumah";
	if (jalan) snapKameraGame();
	else { controls.target.set(pemain.position.x, 3, pemain.position.z); camera.position.set(pemain.position.x + 26, 24, pemain.position.z + 34); }
}
btnJalan.onclick = () => setModeJalan(true);
btnLihat.onclick = () => setModeJalan(false);
function terapkanKualitas() {
	renderer.shadowMap.enabled = kualitasTinggi;
	moon.castShadow = kualitasTinggi;
	scene.fog = kualitasTinggi ? (scene.fog || new THREE.Fog(0x131c2e, 190, 420)) : null;
	renderer.setPixelRatio(Math.min(devicePixelRatio, kualitasTinggi ? 2 : 1.25));
	scene.traverse((o) => { if (o.material) o.material.needsUpdate = true; });
	const b = document.getElementById("btnKualitas");
	if (b) b.textContent = "✨ Kualitas: " + (kualitasTinggi ? "Tinggi" : "Rendah");
	terapkanWaktu();
}
document.getElementById("btnKualitas").onclick = () => {
	kualitasTinggi = !kualitasTinggi;
	try { localStorage.setItem("kotaDhiksKualitas", kualitasTinggi ? "tinggi" : "rendah"); } catch (e) {}
	terapkanKualitas();
};
terapkanKualitas();
document.getElementById("btnReset").onclick = () => { if (mode3D === "dalam" && batasDalam) { pemain.position.set(POS_DALAM.x, 0.27, batasDalam.maxZ - 1.1); pemain.rotation.y = Math.PI; vy = 0; diTanah = true; if (modeJalan) snapKameraGame(); return; } pemain.position.copy(SPAWN); vy = 0; diTanah = true; pemain.rotation.y = Math.PI; camYaw = 0; camPitch = 0.42; camDistTarget = 15; if (modeJalan) snapKameraGame(); };
setModeJalan(true);
window.__kotaDebug = { terbangKe, setModeJalan, PROYEK_ANIM, KULI_KOTA, renderer, scene, camera, fokusMap }; // buat playtest/screenshot lokal
{ const mFokus = String(location.search || "").match(/[?&]fokus=([\w-]+)/); // ?fokus=proyek-<id> link langsung ke lokasi
	if (mFokus && fokusMap[mFokus[1]]) setTimeout(() => { setModeJalan(false); terbangKe(mFokus[1]); }, 700); }

// ---- loop ----
const clock = new THREE.Clock();
let rafId = null, tabAktif = true;
function tick() {
	if (!tabAktif) return;
	rafId = requestAnimationFrame(tick);
	const dt = Math.min(clock.getDelta(), 0.05);
	if (anim) {
		anim.t += dt / 1.15;
		const k = anim.t >= 1 ? 1 : 1 - Math.pow(1 - anim.t, 3);
		controls.target.lerpVectors(anim.fromT, anim.toT, k);
		camera.position.lerpVectors(anim.fromC, anim.toC, k);
		if (anim.t >= 1) anim = null;
	}
	for (const aw of awanList) { aw.position.x += dt * 1.6; if (aw.position.x > 200) aw.position.x = -200; }
	updateProyek(dt); // [PROYEK-KONSTRUKSI] crane + kuli + progres real-time
	if (modeJalan && (mode3D === "kota" || mode3D === "dalam")) updateGame(dt);
	else controls.update();
	pemain.visible = true; // [PINTU-IZIN] karakter kelihatan di kota DAN di interior
	for (const ent of pemainLain.values()) {
		// [PINTU-IZIN] presence: satu ruangan interior = kelihatan beneran di dalam;
		// beda ruangan = sembunyi; kita di kota + dia di dalam = bayangan di depan bangunannya.
		const satuRuang = mode3D === "dalam" && ent.modeLain === "dalam" && ent.ruangLain && ent.ruangLain === ruangAktif;
		const ghostKota = mode3D === "kota" && ent.modeLain === "dalam";
		ent.grup.visible = satuRuang || ghostKota || (mode3D === "kota" && ent.modeLain !== "dalam");
		const tujuanX = ghostKota && ent.kx !== undefined ? ent.kx : ent.tx;
		const tujuanZ = ghostKota && ent.kz !== undefined ? ent.kz : ent.tz;
		const kk = Math.min(1, dt * 3);
		ent.grup.position.x += (tujuanX - ent.grup.position.x) * kk;
		ent.grup.position.y += (((satuRuang ? ent.ty : 0) || 0) - ent.grup.position.y) * Math.min(1, dt * 10);
		ent.grup.position.z += (tujuanZ - ent.grup.position.z) * kk;
		ent.grup.traverse((o) => { if (o.material) { o.material.transparent = ghostKota; o.material.opacity = ghostKota ? 0.35 : 1; } });
		let bedaR = ent.trot - ent.grup.rotation.y;
		while (bedaR > Math.PI) bedaR -= Math.PI * 2;
		while (bedaR < -Math.PI) bedaR += Math.PI * 2;
		ent.grup.rotation.y += bedaR * kk;
	}
	document.getElementById("gamebar").style.display = "flex";
	if (!modeJalan) { joyEl.style.display = "none"; btnLompat.style.display = "none"; btnZoomIn.style.display = "none"; btnZoomOut.style.display = "none"; tanganFP.visible = false; }
	skalaLabelJarak(); // [LABEL-KECIL] skala label ngikut jarak kamera
	renderer.render(scene, camera);
}
tick();

document.addEventListener("visibilitychange", () => { if (document.hidden) { tabAktif = false; if (rafId) cancelAnimationFrame(rafId); } else if (!tabAktif) { tabAktif = true; tick(); } });
addEventListener("resize", () => {
	camera.aspect = innerWidth / innerHeight;
	camera.updateProjectionMatrix();
	renderer.setSize(innerWidth, innerHeight);
});
