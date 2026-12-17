// Lapisan platform tipis (Web Game Kit): bedakan web biasa vs portal game.
// Default: web Bursa Dhiks. Portal (CrazyGames dkk) belum dipakai —
// deteksi saja, tanpa SDK, supaya nanti gampang ditambah adapter-nya.
function deteksiPlatform() {
  try {
    const host = location.hostname || "";
    if (/crazygames\.com$/i.test(host)) return "crazygames";
    if (/poki\.com$/i.test(host)) return "poki";
    if (/itch\.io$/i.test(host) || /\.itch\.zone$/i.test(host)) return "itch";
  } catch (e) {}
  return "web";
}

export const platform = {
  nama: deteksiPlatform(),
  get isPortal() { return this.nama !== "web"; },
  // Hook masa depan: portal biasanya minta sinyal loading selesai / gameplay mulai.
  loadingSelesai() {},
  gameplayMulai() {},
};
