// [TAHAP3 2026-12-14] KOTA HIDUP BERSAMA — modul panel Event Kota / CEO / Bank /
// Lowongan / Pasar Barang + chat antar pemain. Dipecah dari main.js (monolit) biar
// fitur baru ga nambahin beban file utama. Semua transaksi lewat bridge /api/aksi,
// bot sumber kebenaran; modul ini cuma nampilin data dari /api/me + kirim aksi.
// Desain anti-slop: flat, warna panel yang udah ada, tanpa efek AI.
export function buatTahap3(ctx) {
	const { kepalaAksi, barisPanel, infoAksi, escHtml, fmt, aksiPanel, aksiIsi, panggilAksi, toast, lepasPointerLock } = ctx;
	const pg = () => window.__pemainGame || {};
	const rp = (n) => "Rp" + fmt(n || 0);
	const tgl = (t) => t ? new Date(t).toLocaleString("id-ID", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Jakarta" }) : "-";

	function inputNominal(placeholder, nilaiAwal) {
		const inp = document.createElement("input");
		inp.type = "number"; inp.min = "0"; inp.placeholder = placeholder; inp.value = nilaiAwal || "";
		inp.style.cssText = "width:100%;box-sizing:border-box;margin-top:8px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.16);color:var(--txt);border-radius:10px;padding:9px 11px;font-family:inherit;font-size:13px";
		aksiIsi.appendChild(inp);
		return inp;
	}
	function tombol(html, fn) {
		const b = document.createElement("button"); b.className = "abtn"; b.innerHTML = html;
		b.onclick = () => fn(b); aksiIsi.appendChild(b); return b;
	}
	function belumLogin() {
		if (pg().token) return false;
		barisPanel("🔐 Login dulu: chat .web di WA, tap link Game dari DM — abis itu tombol di sini langsung jalan.");
		return true;
	}

	// ---------- EVENT KOTA (Alun-Alun titik kumpul) ----------
	function bukaPanelEvent() {
		const ev = pg().eventKota;
		kepalaAksi("🎉 Event Kota — Alun-Alun", "Proyek kota bareng warga + festival/krisis pasar dari berita bot. Reward dari APBN, ada batasnya, bukan duit dari udara.");
		if (!ev) { barisPanel("Data event lagi nyambung ke bot… login .web dulu / tunggu bentar."); aksiPanel.style.display = "block"; return; }
		const P = ev.proyek;
		if (P) {
			barisPanel("🏗️ PROYEK: " + P.nama + " [" + P.id + "]", true);
			barisPanel("💰 Dana terkumpul " + rp(P.terkumpulDana) + " / " + rp(P.targetDana) + " (" + P.persenDana + "%)\n🧱 Bahan: " + P.bahan.map((b) => b.nama + " " + b.terkumpul + "/" + b.target).join(" • ") + "\n👥 " + P.kontributor + " kontributor • reward pool est. " + rp(P.rewardPoolEst) + " dari APBN (maks Rp10jt, dibagi pro-rata)\n⏰ Deadline " + tgl(P.deadline) + " WIB — gagal target = setoran balik penuh\nKontribusi lu: ±" + rp(P.sayaNilai) + " (cap nilai dihitung " + rp(P.capNilai) + "/pemain, min " + rp(P.minReward) + " buat ikut reward)").style.whiteSpace = "pre-line";
			if (!belumLogin()) {
				const inpDana = inputNominal("Nominal setor dana (min 10.000)", 100000);
				tombol("🏗️ <b>Setor Dana Proyek</b>", (b) => panggilAksi({ aksi: "event_setor_dana", nominal: Math.floor(Number(inpDana.value) || 0) }, b));
				for (const bhn of P.bahan) {
					if (bhn.terkumpul >= bhn.target) continue;
					tombol("🧱 <b>Setor " + escHtml(bhn.nama) + " ×10</b><br><span style='color:var(--mut);font-size:11.5px'>Dari tas barang lu • terkumpul " + bhn.terkumpul + "/" + bhn.target + "</span>", (b) => panggilAksi({ aksi: "event_setor_bahan", barang: bhn.id, qty: 10 }, b));
				}
			}
		} else barisPanel("🏗️ Lagi ga ada proyek kota aktif — proyek baru dibuka besok. Cek lagi nanti!");
		if (ev.festival) {
			barisPanel("🎉 FESTIVAL BURSA lagi jalan!", true);
			barisPanel("📰 " + ev.festival.teks + "\nKumpul di Alun-Alun — klaim jajan Rp10–25rb dari APBN (1x/pemain, budget total Rp1jt/event).").style.whiteSpace = "pre-line";
			if (!belumLogin()) tombol(ev.festival.sudahKlaim ? "🎉 <b>Jajan festival udah diklaim</b>" : "🎉 <b>Klaim Jajan Festival</b>", (b) => { if (!ev.festival.sudahKlaim) panggilAksi({ aksi: "event_klaim_festival" }, b); });
		}
		if (ev.krisis) {
			barisPanel("🆘 KRISIS PASAR!", true);
			barisPanel("📰 " + ev.krisis.teks + "\nBantuan Rp15–30rb dari APBN buat warga saldo < Rp5jt (1x/pemain, budget total Rp1jt/event).").style.whiteSpace = "pre-line";
			if (!belumLogin()) tombol(ev.krisis.sudahKlaim ? "🆘 <b>Bantuan krisis udah diklaim</b>" : "🆘 <b>Klaim Bantuan Krisis</b>", (b) => { if (!ev.krisis.sudahKlaim) panggilAksi({ aksi: "event_klaim_krisis" }, b); });
		}
		if (ev.berita && ev.berita.length) {
			barisPanel("📰 Kabar pasar terakhir:", true);
			for (const b of ev.berita) barisPanel("• " + b.teks);
		}
		if (ev.riwayat && ev.riwayat.length) {
			barisPanel("🏁 Proyek sebelumnya:", true);
			for (const r of ev.riwayat) barisPanel((r.sukses ? "✅ " : "↩️ ") + r.nama + " — " + r.kontributor + " kontributor" + (r.sukses ? ", reward " + rp(r.reward) : ", setoran dikembalikan"));
		}
		aksiPanel.style.display = "block";
	}

	// ---------- PANEL CEO ----------
	function bukaPanelCeo() {
		const pt = pg().perusahaanSaya;
		kepalaAksi("🏢 Panel CEO Perusahaan", "Dana, karyawan, produksi — aksi dasar sama persis kayak WA (.perusahaan / .pabrik).");
		if (!pt) {
			barisPanel("Lu belum punya perusahaan. Bikin lewat WA: .perusahaan buat NAMA / KODE (tier Basic ke atas, 1 orang 1 perusahaan) — habis itu panel ini langsung keisi.");
			aksiPanel.style.display = "block"; return;
		}
		barisPanel("🏢 " + pt.nama + " (" + pt.kode + ")" + (pt.listing ? " • saham " + rp(pt.hargaSaham) : " • belum listing"), true);
		barisPanel("💼 Dana perusahaan: " + rp(pt.dana) + "\n📊 Arus tercatat: masuk " + rp(pt.masukTotal) + " • keluar " + rp(pt.keluarTotal) + " (laba/rugi " + rp(pt.masukTotal - pt.keluarTotal) + ")\n🏭 Pabrik " + pt.pabrik + " • 🏪 cabang " + pt.cabang + (pt.toko ? " • toko " + pt.toko : "") + " • kinerja untung " + pt.kinerja.untung + " / rugi " + pt.kinerja.rugi).style.whiteSpace = "pre-line";
		barisPanel("👥 Karyawan (" + pt.karyawan.length + "):", true);
		if (!pt.karyawan.length) barisPanel("Belum ada karyawan — warga bisa lamar lewat panel Lowongan.");
		for (const k of pt.karyawan) barisPanel("• " + k.nama + " — " + k.jabatan + " • Lv" + k.level);
		if (pt.produksi && pt.produksi.length) {
			barisPanel("🏭 Lini produksi:", true);
			for (const pr of pt.produksi) barisPanel(pr.ikon + " " + pr.nama + " ×" + pr.jumlah + (pr.cdSisaMenit > 0 ? " — siap lagi " + pr.cdSisaMenit + " menit" : " — SIAP produksi"));
		}
		if (!belumLogin()) {
			const inp = inputNominal("Nominal setor / prive", 1000000);
			tombol("💼 <b>Setor ke Dana Perusahaan</b>", (b) => panggilAksi({ aksi: "ceo_setor", nominal: Math.floor(Number(inp.value) || 0) }, b));
			tombol("🧾 <b>Ambil Prive</b> (maks " + rp(pt.priveMaks) + ", pending ±2 jam)", (b) => panggilAksi({ aksi: "ceo_prive", nominal: Math.floor(Number(inp.value) || 0) }, b));
			tombol("📦 <b>Rilis Produk</b> — " + rp(2000000) + (pt.produkCdMenit > 0 ? " (cooldown " + pt.produkCdMenit + " mnt)" : ""), (b) => panggilAksi({ aksi: "ceo_rilis_produk" }, b));
			for (const [paket, label, harga] of [["siaran", "📻 Komersil Siaran", 1000000], ["viral", "📱 Komersil Viral", 5000000], ["billboard", "🏙️ Komersil Billboard", 15000000]])
				tombol("<b>" + label + "</b> — " + rp(harga) + (pt.komersilCdMenit > 0 ? " (cooldown " + pt.komersilCdMenit + " mnt)" : ""), (b) => panggilAksi({ aksi: "ceo_komersil", paket }, b));
			for (const pr of pt.produksi || [])
				tombol("🏭 <b>Produksi " + escHtml(pr.nama) + "</b>" + (pr.cdSisaMenit > 0 ? " (siap " + pr.cdSisaMenit + " mnt lagi)" : " — gas!"), (b) => panggilAksi({ aksi: "ceo_produksi", jenis: pr.jenis }, b));
		}
		aksiPanel.style.display = "block";
	}

	// ---------- PANEL BANK ----------
	function bukaPanelBank() {
		const bk = pg().bankSaya;
		kepalaAksi("🏦 Bank Negara — Deposito & Obligasi", "Aturan sama persis WA (.deposito / .obligasi). Bunga deposito dari pendapatan bank (bisa diskala), obligasi dijamin APBN.");
		if (!bk) { barisPanel("Data bank lagi nyambung ke bot… login .web dulu / tunggu bentar."); aksiPanel.style.display = "block"; return; }
		barisPanel("Tier lu: " + bk.tier + " • bunga deposito " + bk.persen + "%/minggu • slot deposito " + bk.deposito.length + "/" + (bk.maksDepo === null ? "bebas" : bk.maksDepo) + "\n🏦 Dana Bank Negara: " + rp(bk.danaBank), true).style.whiteSpace = "pre-line";
		barisPanel("💰 Deposito lu:", true);
		if (!bk.deposito.length) barisPanel("Belum punya deposito. Min Rp1jt, maks Rp10jt/deposito, kunci 7 hari.");
		bk.deposito.forEach((d, i) => barisPanel((i + 1) + ". " + rp(d.nominal) + " — bunga " + d.persen + "%, tempo " + tgl(d.tempo) + (d.siap ? " ✅ bisa dicairkan" : "")));
		barisPanel("📜 Obligasi negara lu (beredar " + rp(bk.obligasiBeredar) + " / plafon " + rp(bk.obligasiPlafon) + "):", true);
		if (!bk.obligasi.length) barisPanel("Belum punya obligasi. Min Rp10jt, tenor 7 hari bunga 2% / 30 hari bunga 10%, pajak final bunga 10%.");
		bk.obligasi.forEach((o, i) => barisPanel((i + 1) + ". " + rp(o.nominal) + " — tenor " + o.tenor + " hari, bunga " + o.bunga + "%, cair " + tgl(o.tglCair)));
		if (!belumLogin()) {
			const inpD = inputNominal("Nominal deposito (1jt–10jt)", 1000000);
			tombol("🏦 <b>Buka Deposito</b>", (b) => panggilAksi({ aksi: "deposito_buat", nominal: Math.floor(Number(inpD.value) || 0) }, b));
			tombol("💸 <b>Cairkan Deposito Jatuh Tempo</b>", (b) => panggilAksi({ aksi: "deposito_cair" }, b));
			const inpO = inputNominal("Nominal obligasi (min 10jt)", 10000000);
			tombol("📜 <b>Beli Obligasi 7 Hari</b> (bunga 2%)", (b) => panggilAksi({ aksi: "obligasi_beli", nominal: Math.floor(Number(inpO.value) || 0), tenor: 7 }, b));
			tombol("📜 <b>Beli Obligasi 30 Hari</b> (bunga 10%)", (b) => panggilAksi({ aksi: "obligasi_beli", nominal: Math.floor(Number(inpO.value) || 0), tenor: 30 }, b));
		}
		aksiPanel.style.display = "block";
	}

	// ---------- LOWONGAN ----------
	function bukaPanelLowongan() {
		const daftar = pg().lowongan || [];
		kepalaAksi("💼 Lowongan Kerja", "Lamar dari sini = sama kayak .lowongan apply di WA. Perusahaan pemain nunggu ACC CEO via DM, perusahaan bot langsung diterima.");
		if (!daftar.length) barisPanel("Data lowongan lagi nyambung ke bot… login .web dulu / tunggu bentar.");
		belumLogin();
		for (const comp of daftar) {
			barisPanel("🏢 " + comp.nama + " (" + comp.kode + ")" + (comp.bot ? " — perusahaan bot, auto-terima" : ""), true);
			for (const j of comp.jabatan) {
				const penuh = j.isi >= j.slot;
				tombol("👔 <b>" + escHtml(j.nama) + "</b> — gaji " + rp(j.min) + "–" + rp(j.max) + "/shift<br><span style='color:var(--mut);font-size:11.5px'>Slot " + j.isi + "/" + j.slot + " • syarat Lv" + j.syarat + (penuh ? " • PENUH" : " • tap buat lamar") + "</span>",
					(b) => { if (!penuh) panggilAksi({ aksi: "lamar", kode: comp.kode, jabatan: j.key }, b); else infoAksi("Slot " + j.nama + " di " + comp.kode + " udah penuh.", false); });
			}
		}
		aksiPanel.style.display = "block";
	}

	// ---------- PASAR BARANG ANTAR PEMAIN ----------
	function bukaPanelPasarBarang() {
		const listing = pg().pasarBarang || []; const barangSaya = pg().barangSaya || [];
		kepalaAksi("🏪 Pasar Barang Antar Pemain", "Listing escrow: barang ditahan bot sampe laku/dibatalin. Laku = duit full ke penjual tanpa potongan (sama kayak .jual WA). Kedaluwarsa 7 hari, barang balik.");
		belumLogin();
		barisPanel("🛒 Listing warga (" + listing.length + "):", true);
		if (!listing.length) barisPanel("Belum ada yang jual barang. Pasang listing pertama dari tas barang lu di bawah!");
		for (const l of listing) {
			const teks = "📦 <b>" + escHtml(l.nama) + " ×" + l.jumlah + "</b> — " + rp(l.harga) + "<br><span style='color:var(--mut);font-size:11.5px'>[" + escHtml(l.id) + "] penjual: " + escHtml(l.penjual) + "</span>";
			if (l.saya) tombol(teks + "<br><b>Listing lu — tap buat batalin (barang balik)</b>", (b) => panggilAksi({ aksi: "pasar_batal", listingId: l.id }, b));
			else tombol(teks + "<br><b>Tap buat beli</b>", (b) => panggilAksi({ aksi: "pasar_beli", listingId: l.id }, b));
		}
		barisPanel("🎒 Jual dari tas barang lu:", true);
		if (!barangSaya.length) barisPanel("Tas barang lu kosong. Belanja di toko / panen / produksi dulu.");
		for (const brg of barangSaya.slice(0, 20)) {
			const hargaSaran = Math.max(100, Math.floor((brg.grosir || 1000) * Math.min(brg.jumlah, 10) * 1.2));
			tombol("🏷️ <b>Jual " + escHtml(brg.nama) + "</b> (punya ×" + brg.jumlah + ")<br><span style='color:var(--mut);font-size:11.5px'>Tap = pasang listing ×" + Math.min(brg.jumlah, 10) + " seharga " + rp(hargaSaran) + " (grosir +20%)</span>",
				(b) => panggilAksi({ aksi: "pasar_jual", barang: brg.id, qty: Math.min(brg.jumlah, 10), harga: hargaSaran }, b));
		}
		aksiPanel.style.display = "block";
	}

	// ---------- CHAT ANTAR PEMAIN ----------
	const chatBox = document.getElementById("chatBox");
	const chatIsi = document.getElementById("chatIsi");
	const chatInput = document.getElementById("chatInput");
	let chatTerakhir = 0, chatTerbuka = false;
	function gambarChat(pesan) {
		if (!chatIsi) return;
		for (const c of pesan) {
			if (c.id <= chatTerakhir) continue;
			chatTerakhir = Math.max(chatTerakhir, c.id);
			const d = document.createElement("div");
			d.style.cssText = "margin-top:4px;font-size:12.5px;line-height:1.45;word-break:break-word";
			const b = document.createElement("b"); b.textContent = c.nama + (c.ruang ? " 🏠" + c.ruang : "") + ": ";
			b.style.color = "var(--amber)";
			d.appendChild(b); d.appendChild(document.createTextNode(c.teks));
			chatIsi.appendChild(d);
		}
		while (chatIsi.children.length > 50) chatIsi.removeChild(chatIsi.firstChild);
		chatIsi.scrollTop = chatIsi.scrollHeight;
	}
	async function pollChat() {
		const p = pg(); if (!p.base || !p.token || document.hidden) return;
		try {
			const r = await fetch(p.base + "/api/chat?sejak=" + chatTerakhir, { headers: { "X-Pinggy-No-Screen": "1", "Authorization": "Bearer " + p.token } });
			if (!r.ok) return;
			const j = await r.json().catch(() => ({}));
			if (Array.isArray(j.pesan) && j.pesan.length) {
				gambarChat(j.pesan);
				if (!chatTerbuka) toast("💬 " + j.pesan[j.pesan.length - 1].nama + ": " + j.pesan[j.pesan.length - 1].teks);
			}
		} catch (e) {}
	}
	async function kirimChat() {
		const p = pg(); const teks = (chatInput.value || "").trim();
		if (!teks) return;
		if (!p.base || !p.token) { toast("🔐 Login .web dulu buat chat."); return; }
		chatInput.value = "";
		try {
			const r = await fetch(p.base + "/api/chat", {
				method: "POST",
				headers: { "X-Pinggy-No-Screen": "1", "Authorization": "Bearer " + p.token, "Content-Type": "application/json" },
				body: JSON.stringify({ teks, ruang: ctx.ruangSekarang ? ctx.ruangSekarang() : null }),
			});
			const j = await r.json().catch(() => ({}));
			if (!r.ok || !j.ok) { toast("⚠️ " + (j.pesan || "Chat gagal terkirim.")); return; }
			if (j.pesan) gambarChat([j.pesan]);
		} catch (e) { toast("⚠️ Jembatan ke bot offline."); }
	}
	function toggleChat() {
		chatTerbuka = !chatTerbuka;
		if (chatBox) chatBox.style.display = chatTerbuka ? "block" : "none";
		if (chatTerbuka) { lepasPointerLock(); pollChat(); if (chatInput) chatInput.focus(); }
	}
	if (chatInput) chatInput.addEventListener("keydown", (e) => {
		e.stopPropagation();
		if (e.key === "Enter") kirimChat();
		if (e.key === "Escape") toggleChat();
	});
	const btnKirim = document.getElementById("chatKirim");
	if (btnKirim) btnKirim.onclick = kirimChat;
	setInterval(pollChat, 2000);
	pollChat();

	return { bukaPanelEvent, bukaPanelCeo, bukaPanelBank, bukaPanelLowongan, bukaPanelPasarBarang, toggleChat };
}
