/* =========================================
   KEDAI SALMAA
   SISTEM PEMESANAN POP-UP
   HTML + CSS + JAVASCRIPT
   TANPA BACKEND
========================================= */

const TOKO = {
  nama: "KEDAI SALMAA",
  wa: "62895622903587",
  buka: 9,
  tutup: 22
};

const PEMBAYARAN = {
  DANA: "0895618345140",
  GoPay: "0895622903587",
  ShopeePay: "0895622903587",
  QRIS: "assets/qris.jpg"
};

// =========================================
// DATA PRODUK DAN HARGA
// =========================================

const PRODUK = [

  {
    nama: "Netflix",
    kategori: "entertainment",
    gambar: "assets/netflix.jpg",
    paket: [
      ["1U - 1 hari", 7000],
      ["1U - 3 hari", 14000],
      ["1U - 7 hari", 18000],
      ["1U - 1 bulan", 43000],
      ["2U - 1 bulan", 28000],
      ["SEMPRIV - 1 bulan", 49000]
    ]
  },

  {
    nama: "Disney+",
    kategori: "entertainment",
    gambar: "assets/disney.jpeg",
    paket: [
      ["SHARING - 1 hari", 5000],
      ["SHARING - 3 hari", 12000],
      ["SHARING - 7 hari", 20000],
      ["SHARING - 1 bulan", 35000]
    ],
    catatan: "Login harus berkoordinasi dengan admin karena membutuhkan OTP."
  },

  {
    nama: "Canva Designer",
    kategori: "design",
    gambar: "assets/canva.png",
    wajibEmail: true,
    paket: [
      ["1 hari", 2000],
      ["3 hari", 4000],
      ["7 hari", 5000],
      ["1 bulan", 10000],
      ["2 bulan", 12000],
      ["3 bulan", 15000],
      ["4 bulan", 18000]
    ]
  },

  {
    nama: "Loklok",
    kategori: "entertainment",
    gambar: "assets/loklok.png",
    paket: [
      ["SHARING BASIC - 1 bulan", 25000],
      ["SHARING STANDARD - 1 bulan", 30000],
      ["PRIVATE BASIC - 1 bulan", 60000],
      ["PRIVATE STANDARD - 1 bulan", 84000]
    ],
    catatan: "Loklok Basic tidak bisa digunakan di TV, sedangkan Loklok Standard bisa digunakan di TV."
  },

  {
    nama: "Spotify",
    kategori: "entertainment",
    gambar: "assets/spotify.jpeg",
    paket: [
      ["FAMPLAN - 1 bulan", 25000]
    ],
    pilihanAkun: "spotify"
  },

  {
    nama: "YouTube",
    kategori: "entertainment",
    gambar: "assets/youtube.jpeg",
    paket: [
      ["FAMPLAN - 1 bulan", 12000],
      ["FAMPLAN - 2 bulan", 20000],
      ["INDPLAN - 1 bulan", 20000]
    ],
    pilihanAkun: "youtube"
  },

  {
    nama: "WeTV",
    kategori: "entertainment",
    gambar: "assets/wetv.jpg",
    paket: [
      ["SHARING - 1 hari", 5000],
      ["SHARING - 3 hari", 7000],
      ["SHARING - 7 hari", 10000],
      ["SHARING - 1 bulan", 15000],
      ["ANLIM - 1 bulan", 25000],
      ["STANDARD - 1 bulan", 40000]
    ]
  },

  {
    nama: "CapCut",
    kategori: "design",
    gambar: "assets/capcut.png",
    paket: [
      ["SHARING - 7 hari", 18000],
      ["SHARING - 1 bulan", 35000],
      ["PRIVATE - 7 hari", 26000],
      ["PRIVATE - 1 bulan", 48000]
    ]
  },

  {
    nama: "iQIYI",
    kategori: "entertainment",
    gambar: "assets/iqiyi.jpg",
    paket: [
      ["SHARING - 1 hari", 4000],
      ["SHARING - 3 hari", 8000],
      ["SHARING - 7 hari", 10000],
      ["SHARING - 1 bulan", 15000],
      ["ANLIM - 1 bulan", 25000],
      ["PRIVATE - 1 bulan", 45000]
    ]
  },

  {
    nama: "Prime Video",
    kategori: "entertainment",
    gambar: "assets/prime-video.png",
    paket: [
      ["SHARING - 1 hari", 4000],
      ["SHARING - 3 hari", 8000],
      ["SHARING - 7 hari", 12000],
      ["ANLIM - 1 bulan", 20000],
      ["PRIVATE - 1 bulan", 35000]
    ]
  },

  {
    nama: "Vidio Platinum",
    kategori: "entertainment",
    gambar: "assets/vidio.png",
    paket: [
      ["MOBILE - Private 1 hari", 10000],
      ["MOBILE - Private 3 hari", 15000],
      ["MOBILE - Private 7 hari", 20000],
      ["MOBILE - Sharing 1 bulan (2U)", 28000],
      ["MOBILE - Private 1 bulan", 38000],
      ["ALL DEVICE - Private 1 hari", 14000],
      ["ALL DEVICE - Private 3 hari", 21000],
      ["ALL DEVICE - Private 7 hari", 32000],
      ["ALL DEVICE - Sharing 1 bulan (2U)", 35000],
      ["ALL DEVICE - Private 1 bulan", 56000]
    ]
  },

  {
    nama: "Viu",
    kategori: "entertainment",
    gambar: "assets/Viu.jpg",
    paket: [
      ["ANLIM - 1 hari", 3000],
      ["ANLIM - 3 hari", 6000],
      ["ANLIM - 7 hari", 10000],
      ["ANLIM - 1 bulan", 15000]
    ]
  },

  {
    nama: "GPT Plus",
    kategori: "productivity",
    gambar: "assets/gpt.jpg",
    paket: [
      ["SHAR 5U - 1 hari", 15000],
      ["SHAR 5U - 3 hari", 20000],
      ["SHAR 5U - 7 hari", 30000],
      ["SHAR 5U - 1 bulan", 55000]
    ],
    catatan: "Wajib menghubungi admin sebelum login. Login membutuhkan OTP. Admin dan pelanggan harus tersedia bersama."
  },

  {
    nama: "Microsoft 365",
    kategori: "productivity",
    gambar: "assets/ms365.jpeg",
    wajibEmail: true,
    paket: [
      ["FAMPLAN - 1 bulan", 12000]
    ]
  },

  {
    nama: "HBO Max",
    kategori: "entertainment",
    gambar: "assets/hbomax.jpg",
    paket: [
      ["SHARING UNLIMITED - 1 bulan", 25000]
    ]
  },

  {
    nama: "Wattpad",
    kategori: "entertainment",
    gambar: "assets/wattpad.jpg",
    paket: [
      ["SHARING - 1 bulan", 15000]
    ]
  },

  {
    nama: "Duolingo",
    kategori: "productivity",
    gambar: "assets/duolingo.png",
    paket: [
      ["Famplan - 1 bulan", 20000]
    ]
  },

  {
    nama: "Bstation",
    kategori: "entertainment",
    gambar: "assets/bstation.jpeg",
    paket: [
      ["SHARING - 1 bulan", 15000],
      ["PRIVATE - 1 bulan", 43000]
    ]
  },

  {
    nama: "PicsArt",
    kategori: "design",
    gambar: "assets/picsart.jpeg",
    paket: [
      ["SHARING - 1 bulan", 15000],
      ["PRIVATE - 1 bulan", 25000]
    ]
  },

  {
    nama: "Youku",
    kategori: "entertainment",
    gambar: "assets/youku.png",
    paket: [
      ["SHARING - 1 bulan", 15000]
    ]
  }

];

// =========================================
// FUNGSI DASAR
// =========================================

const $ = id => document.getElementById(id);

const rp = angka =>
  "Rp" + Number(angka).toLocaleString("id-ID");

let produkAktif = null;
let paketAktif = null;
let hargaAktif = 0;

function buat(tag, teks = "", kelas = "") {
  const el = document.createElement(tag);

  if (teks) el.textContent = teks;
  if (kelas) el.className = kelas;

  return el;
}

// =========================================
// MENAMPILKAN KATALOG
// =========================================

function tampilkanProduk(filter = "all") {
  const wadah = $("product-container");
  if (!wadah) return;

  wadah.innerHTML = "";

  PRODUK
    .filter(p => filter === "all" || p.kategori === filter)
    .forEach(p => {

      const kartu = buat("div", "", "product-card");

      if (p.gambar) {
        const gambar = buat("img");

        gambar.src = p.gambar;
        gambar.alt = p.nama;
        gambar.className = "product-image";

        gambar.onerror = () => {
          gambar.style.display = "none";
        };

        kartu.append(gambar);
      }

      kartu.append(buat("h3", p.nama));

      const harga = buat(
        "p",
        "Mulai " + rp(
          Math.min(...p.paket.map(x => x[1]))
        )
      );

      kartu.append(harga);

      const tombol = buat(
        "button",
        "Pilih Produk ♡"
      );

      tombol.type = "button";
      tombol.addEventListener("click", () => bukaPemesanan(p));

      kartu.append(tombol);
      wadah.append(kartu);
    });
}

// =========================================
// FILTER KATEGORI
// =========================================

document.querySelectorAll("[data-category]").forEach(tombol => {
  tombol.addEventListener("click", () => {

    document.querySelectorAll("[data-category]")
      .forEach(item => item.classList.remove("active"));

    tombol.classList.add("active");

    tampilkanProduk(tombol.dataset.category);
  });
});

// =========================================
// MEMBUKA POP-UP PEMESANAN
// =========================================

function bukaPemesanan(produk) {
  produkAktif = produk;
  paketAktif = null;
  hargaAktif = 0;

  const modal = $("product-modal");
  const form = $("order-form");

  form.reset();

  $("selected-product").value = produk.nama;
  $("modal-product-name").textContent = produk.nama;

  const gambar = $("modal-product-image");

  if (produk.gambar) {
    gambar.src = produk.gambar;
    gambar.alt = produk.nama;
    gambar.hidden = false;

    gambar.onerror = () => {
      gambar.hidden = true;
    };
  } else {
    gambar.hidden = true;
  }

  $("modal-product-description").textContent =
    produk.catatan || "Silakan pilih paket yang tersedia.";

  $("order-quantity").value = 1;

  $("product-options").innerHTML = "";
  $("product-options").hidden = true;

  $("email-group").hidden = !produk.wajibEmail;
  $("customer-email").required = !!produk.wajibEmail;

  isiPilihanPaket(produk);

  $("product-duration").innerHTML =
    '<option value="">Pilih durasi</option>';

  $("product-duration").disabled = true;

  $("unit-price").textContent = "Rp0";
  $("order-total").textContent = "Rp0";

  buatPilihanTambahan(produk);

  modal.hidden = false;
  modal.setAttribute("aria-hidden", "false");

  document.body.style.overflow = "hidden";
}

// =========================================
// PILIHAN PAKET DAN DURASI
// =========================================

function pecahPaket(nama) {
  const posisi = nama.lastIndexOf(" - ");

  if (posisi === -1) {
    return {
      paket: "Reguler",
      durasi: nama
    };
  }

  return {
    paket: nama.slice(0, posisi),
    durasi: nama.slice(posisi + 3)
  };
}

function isiPilihanPaket(produk) {
  const select = $("product-package");

  select.innerHTML =
    '<option value="">Pilih paket terlebih dahulu</option>';

  const daftar = [
    ...new Set(
      produk.paket.map(item => pecahPaket(item[0]).paket)
    )
  ];

  daftar.forEach(nama => {
    select.add(new Option(nama, nama));
  });
}

function isiPilihanDurasi(namaPaket) {
  const select = $("product-duration");

  select.innerHTML =
    '<option value="">Pilih durasi</option>';

  select.disabled = true;

  if (!namaPaket || !produkAktif) return;

  const daftar = produkAktif.paket
    .map((item, index) => ({
      index,
      ...pecahPaket(item[0])
    }))
    .filter(item => item.paket === namaPaket);

  daftar.forEach(item => {
    select.add(
      new Option(item.durasi, item.index)
    );
  });

  select.disabled = false;
}

// =========================================
// PILIHAN TAMBAHAN PRODUK
// =========================================

function buatPilihanTambahan(produk) {
  const wadah = $("product-options");

  function tambahSelect(judul, id, pilihan) {
    const grup = buat("div", "", "form-group");

    const label = buat("label", judul);
    label.htmlFor = id;

    const select = buat("select");
    select.id = id;
    select.required = true;

    select.add(new Option("Pilih terlebih dahulu", ""));

    pilihan.forEach(item => {
      select.add(new Option(item[0], item[1]));
    });

    grup.append(label, select);
    wadah.append(grup);

    return select;
  }

  if (produk.pilihanAkun === "spotify") {
    const akun = tambahSelect(
      "Pilih Jenis Akun Spotify",
      "spotify-account",
      [
        ["Akun dari seller", "seller"],
        ["Akun pribadi pelanggan", "customer"]
      ]
    );

    const grupReplace = buat("div", "", "form-group");
    const label = buat("label", "Pilihan Akun");
    const replace = buat("select");

    label.htmlFor = "spotify-replace";
    replace.id = "spotify-replace";
    replace.add(new Option("Pilih opsi", ""));
    replace.add(new Option("Replace", "replace"));
    replace.add(new Option("No Replace", "noreplace"));
    replace.hidden = true;
    replace.required = false;

    grupReplace.append(label, replace);
    wadah.append(grupReplace);

    akun.addEventListener("change", () => {
      replace.hidden = akun.value !== "customer";
      replace.required = akun.value === "customer";
      replace.value = "";
    });

    wadah.append(
      buat(
        "small",
        "Replace: followers akan hilang, tetapi playlist tetap ada. No Replace hanya untuk akun yang belum pernah Premium."
      )
    );
  }

  if (produk.pilihanAkun === "youtube") {
    const akun = tambahSelect(
      "Pilih Jenis Akun YouTube",
      "youtube-account",
      [
        ["Email seller (+Rp6.000)", "seller"],
        ["Email pribadi pelanggan", "customer"]
      ]
    );

    // Perbarui harga langsung saat pilihan akun berubah.
    akun.addEventListener("change", hitungHarga);

    wadah.append(
      buat(
        "small",
        "Email pelanggan hanya dapat digunakan untuk 2 kali aktivasi Premium. Setelah itu wajib menggunakan email baru."
      )
    );
  }

  if (wadah.children.length > 0) {
    wadah.hidden = false;
  }
}

// =========================================
// PERHITUNGAN HARGA
// =========================================

function hitungHarga() {
  if (!produkAktif || !paketAktif) return;

  const jumlah = Math.max(
    1,
    Number($("order-quantity").value) || 1
  );

  let harga = hargaAktif;

  const akunYoutube = $("youtube-account");

  if (
    produkAktif.pilihanAkun === "youtube" &&
    akunYoutube &&
    akunYoutube.value === "seller"
  ) {
    harga += 6000;
  }

  $("unit-price").textContent = rp(harga);
  $("order-total").textContent = rp(harga * jumlah);
}

// =========================================
// STATUS TOKO OTOMATIS WIB
// =========================================

function statusToko() {
  const bagian = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Jakarta",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
  }).formatToParts(new Date());

  const jam = Number(
    bagian.find(x => x.type === "hour").value
  );

  const menit = Number(
    bagian.find(x => x.type === "minute").value
  );

  const sekarang = jam * 60 + menit;

  const buka =
    sekarang >= TOKO.buka * 60 &&
    sekarang < TOKO.tutup * 60;

  const status = $("status");
  const indikator = $("status-indicator");
  const wadah = indikator?.parentElement;

  if (status) {
    status.textContent = buka ? "OPEN" : "CLOSE";
  }

  if (wadah) {
    wadah.classList.toggle("open", buka);
    wadah.classList.toggle("closed", !buka);
  }

  if (indikator) {
    indikator.style.color = buka ? "#22a06b" : "#dc3545";
  }
}

// =========================================
// PEMBAYARAN DAN QRIS
// =========================================

function aturPembayaran() {
  const metode = $("payment-method");
  const detail = $("payment-detail");
  const nomor = $("payment-number");
  const gambar = $("qris");
  const salin = $("copy-payment");

  function update() {
    const pilihan = metode.value;

    detail.hidden = !pilihan;

    if (!pilihan) return;

    if (pilihan === "QRIS") {
      nomor.textContent = "Silakan scan QRIS berikut.";
      gambar.src = PEMBAYARAN.QRIS;
      gambar.hidden = false;
      salin.hidden = true;
    } else {
      nomor.textContent = PEMBAYARAN[pilihan] || "-";
      gambar.hidden = true;
      salin.hidden = false;
    }
  }

  metode.addEventListener("change", update);
  update();
}

// =========================================
// SALIN NOMOR PEMBAYARAN
// =========================================

function salinPembayaran() {
  const tombol = $("copy-payment");

  tombol.addEventListener("click", async () => {
    const nomor = $("payment-number").textContent.trim();

    try {
      await navigator.clipboard.writeText(nomor);
      alert("Nomor pembayaran berhasil disalin!");
    } catch (error) {
      alert("Silakan salin nomor pembayaran secara manual: " + nomor);
    }
  });
}

// =========================================
// MENUTUP POP-UP
// =========================================

function tutupPemesanan() {
  const modal = $("product-modal");

  modal.hidden = true;
  modal.setAttribute("aria-hidden", "true");

  document.body.style.overflow = "";
}

$("modal-close").addEventListener("click", tutupPemesanan);
$("modal-overlay").addEventListener("click", tutupPemesanan);

document.addEventListener("keydown", event => {
  if (
    event.key === "Escape" &&
    !$("product-modal").hidden
  ) {
    tutupPemesanan();
  }
});

// =========================================
// MEMPROSES PILIHAN PAKET
// =========================================

$("product-package").addEventListener("change", event => {
  isiPilihanDurasi(event.target.value);

  paketAktif = null;
  hargaAktif = 0;

  $("unit-price").textContent = "Rp0";
  $("order-total").textContent = "Rp0";
});

$("product-duration").addEventListener("change", event => {
  const index = Number(event.target.value);

  if (event.target.value === "") {
    paketAktif = null;
    hargaAktif = 0;

    $("unit-price").textContent = "Rp0";
    $("order-total").textContent = "Rp0";
    return;
  }

  paketAktif = produkAktif.paket[index][0];
  hargaAktif = produkAktif.paket[index][1];

  hitungHarga();
});

$("order-quantity").addEventListener("input", hitungHarga);

// =========================================
// CHECKOUT KE WHATSAPP
// =========================================

$("order-form").addEventListener("submit", event => {
  event.preventDefault();

  if (!produkAktif || !paketAktif) {
    alert("Silakan pilih paket dan durasi terlebih dahulu.");
    return;
  }

  const nama = $("customer-name").value.trim();
  const whatsapp = $("customer-whatsapp").value.trim();
  const email = $("customer-email").value.trim();

  const jumlah = Math.max(
    1,
    Number($("order-quantity").value) || 1
  );

  const pembayaran = $("payment-method").value;
  const catatan = $("order-note").value.trim();

  if (!nama || !whatsapp || !pembayaran) {
    alert("Mohon lengkapi data pelanggan dan pembayaran.");
    return;
  }

  if (produkAktif.wajibEmail && !email) {
    alert("Email aktif wajib diisi untuk produk ini.");
    $("customer-email").focus();
    return;
  }

  let harga = hargaAktif;
  let detailAkun = "";

  if (produkAktif.pilihanAkun === "spotify") {
    const akun = $("spotify-account").value;
    const replace = $("spotify-replace").value;

    if (!akun) {
      alert("Silakan pilih jenis akun Spotify.");
      return;
    }

    if (akun === "customer" && !replace) {
      alert("Silakan pilih Replace atau No Replace.");
      return;
    }

    detailAkun = akun === "seller"
      ? "Akun seller"
      : "Akun pribadi pelanggan - " + replace;
  }

  if (produkAktif.pilihanAkun === "youtube") {
    const akun = $("youtube-account").value;

    if (!akun) {
      alert("Silakan pilih jenis akun YouTube.");
      return;
    }

    if (akun === "seller") {
      harga += 6000;
      detailAkun = "Email seller (+Rp6.000)";
    } else {
      detailAkun = "Email pribadi pelanggan";
    }
  }

  const total = harga * jumlah;

  const tanggal = new Date().toLocaleString("id-ID", {
    timeZone: "Asia/Jakarta"
  });

  const nomorPesanan =
    "KS-" +
    Date.now().toString().slice(-8);

  const pesan =
`*PESANAN KEDAI SALMAA*
--------------------------------
Nomor Pesanan: ${nomorPesanan}
Tanggal: ${tanggal} WIB

*DATA PELANGGAN*
Nama: ${nama}
WhatsApp: ${whatsapp}
Email: ${email || "-"}

*DETAIL PESANAN*
Produk: ${produkAktif.nama}
Paket: ${paketAktif}
${detailAkun ? "Pilihan akun: " + detailAkun : ""}
Jumlah: ${jumlah}
Harga satuan: ${rp(harga)}
Total pembayaran: *${rp(total)}*

Metode pembayaran: ${pembayaran}
${catatan ? "Catatan: " + catatan : ""}

--------------------------------
Tolong dicek dan diproses yaa kak, Terima kasih!🍅`;

  const url =
    "https://wa.me/" +
    TOKO.wa +
    "?text=" +
    encodeURIComponent(pesan);

  window.open(url, "_blank");

  tutupPemesanan();
});

// =========================================
// INISIALISASI WEBSITE
// =========================================

document.addEventListener("DOMContentLoaded", () => {
  tampilkanProduk();
  statusToko();
  aturPembayaran();
  salinPembayaran();

  setInterval(statusToko, 30000);
});
