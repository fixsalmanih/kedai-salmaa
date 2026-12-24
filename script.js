// ===== EDIT DI SINI =====
const TOKO = { nama: "Salma Store", wa: "62895622903587", buka: 9, tutup: 22 };
// CONTOH produk & harga. Ganti dengan milikmu. Format paket: ["nama paket", harga]
const PRODUK = [
  { nama: "Canva Pro", paket: [["1 bulan", 10000], ["1 tahun", 50000]] },
  { nama: "CapCut Pro", paket: [["7 hari", 8000], ["1 bulan", 25000]] },
  { nama: "Netflix", paket: [["1 minggu", 15000], ["1 bulan", 45000]] },
  { nama: "Spotify Premium", paket: [["1 bulan", 20000], ["3 bulan", 50000]] }
];
// ========================

const $ = id => document.getElementById(id);
const rp = n => "Rp" + n.toLocaleString("id-ID");
let cart = [];
try { cart = JSON.parse(localStorage.getItem("cart")) || []; } catch (e) {}

function el(tag, teks, kelas) {
  const e = document.createElement(tag);
  if (teks) e.textContent = teks;
  if (kelas) e.className = kelas;
  return e;
}
const total = () => cart.reduce((t, i) => t + i.harga * i.qty, 0);

PRODUK.forEach(p => {
  const box = el("div", "", "item"), sel = el("select"), btn = el("button", "Tambah");
  sel.setAttribute("aria-label", "Paket " + p.nama);
  p.paket.forEach(([n, h]) => sel.add(new Option(n + " - " + rp(h))));
  btn.onclick = () => {
    const [paket, harga] = p.paket[sel.selectedIndex];
    const nama = p.nama + " (" + paket + ")";
    const ada = cart.find(i => i.nama === nama);
    ada ? ada.qty++ : cart.push({ nama, harga, qty: 1 });
    tampil();
  };
  box.append(el("b", p.nama), sel, btn);
  $("produk").append(box);
});

function tampil() {
  const k = $("keranjang");
  k.textContent = "";
  cart.forEach((i, x) => {
    const b = el("div", "", "baris"), aksi = el("span");
    const min = el("button", "−"), plus = el("button", "+");
    min.setAttribute("aria-label", "Kurangi " + i.nama);
    plus.setAttribute("aria-label", "Tambah " + i.nama);
    min.onclick = () => { if (--i.qty < 1) cart.splice(x, 1); tampil(); };
    plus.onclick = () => { i.qty++; tampil(); };
    aksi.append(min, " " + i.qty + " ", plus);
    b.append(el("span", i.nama + " = " + rp(i.harga * i.qty)), aksi);
    k.append(b);
  });
  k.append(el("p", cart.length ? "Total: " + rp(total()) : "Keranjang masih kosong. Pilih paket di atas."));
  $("kirim").disabled = !cart.length;
  $("nota").hidden = true;
  try { localStorage.setItem("cart", JSON.stringify(cart)); } catch (e) {}
}

function status() {
  const jam = Number(new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Jakarta", hour: "2-digit", hourCycle: "h23" }).format(new Date()));
  const buka = jam >= TOKO.buka && jam < TOKO.tutup;
  $("status").textContent = (buka ? "Buka sekarang" : "Sedang tutup, pesanan diproses saat buka") + ` (${TOKO.buka}.00–${TOKO.tutup}.00 WIB)`;
}

$("form").onsubmit = async e => {
  e.preventDefault();
  const f = e.target, btn = $("kirim");
  btn.disabled = true;
  const d = new Date();
  const no = "SS-" + d.toISOString().slice(2, 10).replace(/-/g, "") + "-" + Math.random().toString(36).slice(2, 6).toUpperCase();
  const rincian = cart.map(i => `${i.nama} x${i.qty} = ${rp(i.harga * i.qty)}`).join("\n");
  f.nomor_pesanan.value = no;
  f.rincian.value = rincian;
  f.total.value = rp(total());
  let tercatat = false;
  try {
    const r = await fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams(new FormData(f)).toString() });
    tercatat = r.ok;
  } catch (err) {}
  const nota = `${TOKO.nama}\nNo: ${no}\nWaktu: ${d.toLocaleString("id-ID", { timeZone: "Asia/Jakarta" })} WIB\nNama: ${f.nama.value}\nWA: ${f.whatsapp.value}\n\n${rincian}\n\nTotal: ${rp(total())}\nBayar: ${f.pembayaran.value}\nCatatan: ${f.catatan.value || "-"}\nStatus: menunggu pembayaran`;
  $("isiNota").textContent = nota;
  $("info").textContent = (tercatat ? "Pesanan tercatat. " : "Pesanan belum tercatat di sistem. ") + "Kirim nota ke WhatsApp untuk konfirmasi dan pembayaran.";
  $("qris").hidden = f.pembayaran.value !== "QRIS";
  $("qris").onerror = () => $("qris").hidden = true;
  $("wa").href = `https://wa.me/${TOKO.wa}?text=${encodeURIComponent(nota)}`;
  $("nota").hidden = false;
  btn.disabled = false;
  $("nota").scrollIntoView();
};

tampil();
status();
setInterval(status, 60000);
