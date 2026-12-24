
// ==================================================
// KEDAI SALMAA
// SCRIPT.JS - HTML, CSS, JAVASCRIPT
// TANPA SUPABASE / FIREBASE / BACKEND
// ==================================================


// ==================================================
// 1. PENGATURAN TOKO
// ==================================================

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


// ==================================================
// 2. DATA PRODUK DAN HARGA
// ==================================================

const PRODUK = [

  {
    nama: "Netflix",
    kategori: "entertainment",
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
    catatan: "Login perlu koordinasi dengan admin karena membutuhkan OTP."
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
      ["BASIC - 1 bulan", 25000],
      ["STANDARD - 1 bulan", 30000]
    ]
  },

  {
    nama: "Spotify",
    kategori: "entertainment",
    paket: [
      ["FAMPLAN - 1 bulan", 25000]
    ],
    pilihanAkun: "spotify"
  },

  {
    nama: "YouTube",
    kategori: "entertainment",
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
    paket: [
      ["SHARING UNLIMITED - 1 bulan", 25000]
    ]
  },

  {
    nama: "Wattpad",
    kategori: "entertainment",
    paket: [
      ["SHARING - 1 bulan", 15000]
    ]
  },

  {
    nama: "Duolingo",
    kategori: "productivity",
    paket: [
      ["FAM PLAN - 1 bulan", 20000]
    ]
  },

  {
    nama: "Bstation",
    kategori: "entertainment",
    paket: [
      ["SHARING - 1 bulan", 15000],
      ["PRIVATE - 1 bulan", 43000]
    ]
  },

  {
    nama: "PicsArt",
    kategori: "design",
    paket: [
      ["SHARING - 1 bulan", 15000],
      ["PRIVATE - 2 bulan", 25000]
    ]
  },

  {
    nama: "Youku",
    kategori: "entertainment",
    paket: [
      ["SHARING - 1 bulan", 15000]
    ]
  }

];


// ==================================================
// 3. FUNGSI DASAR
// ==================================================

const $ = id => document.getElementById(id);

const rp = angka =>
  "Rp" + Number(angka).toLocaleString("id-ID");

function buat(tag, teks = "", kelas = "") {
  const elemen = document.createElement(tag);

  if (teks !== "") {
    elemen.textContent = teks;
  }

  if (kelas) {
    elemen.className = kelas;
  }

  return elemen;
}

let cart = [];

try {
  cart = JSON.parse(
    localStorage.getItem("kedaiSalmaaCart")
  ) || [];
} catch (e) {
  cart = [];
}

const total = () =>
  cart.reduce(
    (jumlah, item) => jumlah + item.harga * item.qty,
    0
  );

function simpanCart() {
  try {
    localStorage.setItem(
      "kedaiSalmaaCart",
      JSON.stringify(cart)
    );
  } catch (e) {}
}


// ==================================================
// 4. MENAMPILKAN PRODUK
// ==================================================

function tampilkanProduk(filter = "all") {

  const wadah = $("product-container");

  if (!wadah) {
    console.warn("Elemen #product-container tidak ditemukan.");
    return;
  }

  wadah.textContent = "";

  PRODUK
    .filter(p => filter === "all" || p.kategori === filter)
    .forEach(p => {

      const kartu = buat("div", "", "product-card");

      // GAMBAR PRODUK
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

      // NAMA PRODUK
      kartu.append(buat("h3", p.nama));

      // PILIH PAKET
      const pilihan = buat("select", "", "pilihan-paket");

      pilihan.setAttribute(
        "aria-label",
        "Pilih paket " + p.nama
      );

      p.paket.forEach(([nama, harga]) => {
        pilihan.add(
          new Option(nama, harga)
        );
      });

      // HARGA
      const hargaTampil = buat(
        "strong",
        rp(p.paket[0][1]),
        "product-price"
      );

      pilihan.onchange = () => {
        hargaTampil.textContent =
          rp(Number(pilihan.value));
      };

      kartu.append(pilihan, hargaTampil);

      // INFORMASI TAMBAHAN
      const tambahan = buat("div", "", "product-extra");

      // EMAIL WAJIB
      let email = null;

      if (p.wajibEmail) {
        email = buat("input");

        email.type = "email";
        email.placeholder = "Masukkan email aktif pelanggan";
        email.required = true;
        email.className = "email-pelanggan";

        tambahan.append(
          buat("small", "Wajib mengisi email aktif pelanggan (Send Email)."),
          email
        );
      }

      // PILIHAN AKUN SPOTIFY
      let akunSpotify = null;
      let replaceSpotify = null;

      if (p.pilihanAkun === "spotify") {

        akunSpotify = buat("select");

        akunSpotify.add(new Option("Pilih jenis akun", ""));
        akunSpotify.add(new Option("Akun dari seller", "seller"));
        akunSpotify.add(new Option("Akun pribadi pelanggan", "customer"));

        replaceSpotify = buat("select");

        replaceSpotify.add(new Option("Pilih opsi akun", ""));
        replaceSpotify.add(new Option("Replace", "replace"));
        replaceSpotify.add(new Option("No Replace", "noreplace"));

        replaceSpotify.hidden = true;

        akunSpotify.onchange = () => {
          replaceSpotify.hidden =
            akunSpotify.value !== "customer";
        };

        tambahan.append(
          buat("small", "Akun Spotify:"),
          akunSpotify,
          replaceSpotify,
          buat(
            "small",
            "Replace: followers hilang, playlist tetap ada. No Replace hanya untuk akun yang belum pernah Premium."
          )
        );
      }

      // PILIHAN AKUN YOUTUBE
      let akunYoutube = null;

      if (p.pilihanAkun === "youtube") {

        akunYoutube = buat("select");

        akunYoutube.add(new Option("Pilih jenis akun", ""));
        akunYoutube.add(new Option("Akun seller (+Rp6.000)", "seller"));
        akunYoutube.add(new Option("Akun pribadi pelanggan", "customer"));

        tambahan.append(
          buat("small", "Pilih jenis akun YouTube:"),
          akunYoutube,
          buat(
            "small",
            "Email pelanggan hanya dapat digunakan untuk 2 kali aktivasi Premium. Setelah itu wajib menggunakan email baru."
          )
        );
      }

      // CATATAN PRODUK
      if (p.catatan) {
        tambahan.append(
          buat("small", p.catatan)
        );
      }

      kartu.append(tambahan);

      // TOMBOL TAMBAH
      const tombol = buat(
        "button",
        "Tambah ke Keranjang",
        "btn-tambah"
      );

      tombol.type = "button";

      tombol.onclick = () => {

        const paket = p.paket[pilihan.selectedIndex];

        let hargaAkhir = paket[1];
        let detail = "";

        // EMAIL
        if (p.wajibEmail) {
          if (!email.value.trim()) {
            alert("Email pelanggan wajib diisi.");
            email.focus();
            return;
          }

          detail += "Email: " + email.value.trim();
        }

        // SPOTIFY
        if (p.pilihanAkun === "spotify") {

          if (!akunSpotify.value) {
            alert("Silakan pilih jenis akun Spotify.");
            return;
          }

          if (
            akunSpotify.value === "customer" &&
            !replaceSpotify.value
          ) {
            alert("Silakan pilih Replace atau No Replace.");
            return;
          }

          detail +=
            "Akun: " +
            (akunSpotify.value === "seller"
              ? "Seller"
              : "Pribadi pelanggan");

          if (akunSpotify.value === "customer") {
            detail +=
              " - " +
              (replaceSpotify.value === "replace"
                ? "Replace"
                : "No Replace");
          }
        }

        // YOUTUBE
        if (p.pilihanAkun === "youtube") {

          if (!akunYoutube.value) {
            alert("Silakan pilih jenis akun YouTube.");
            return;
          }

          if (akunYoutube.value === "seller") {
            hargaAkhir += 6000;
            detail += "Akun seller (+Rp6.000)";
          } else {
            detail += "Akun pribadi pelanggan";
          }
        }

        const namaItem = p.nama + " (" + paket[0] + ")";

        const ada = cart.find(item =>
          item.nama === namaItem &&
          item.detail === detail
        );

        if (ada) {
          ada.qty++;
        } else {
          cart.push({
            nama: namaItem,
            harga: hargaAkhir,
            qty: 1,
            detail
          });
        }

        simpanCart();
        tampilkanKeranjang();

        alert("Produk berhasil ditambahkan ke keranjang!");
      };

      kartu.append(tombol);
      wadah.append(kartu);

    });
}


// ==================================================
// 5. FILTER KATEGORI
// ==================================================

document.querySelectorAll("[data-category]").forEach(tombol => {

  tombol.addEventListener("click", () => {

    document.querySelectorAll("[data-category]").forEach(item => {
      item.classList.remove("active");
    });

    tombol.classList.add("active");

    tampilkanProduk(tombol.dataset.category);

  });

});


// ==================================================
// 6. KERANJANG BELANJA
// ==================================================

function tampilkanKeranjang() {

  const wadah = $("keranjang-list");

  if (!wadah) return;

  wadah.textContent = "";

  if (cart.length === 0) {
    wadah.append(
      buat("p", "Keranjang masih kosong. Yuk pilih produk!")
    );
  }

  cart.forEach((item, index) => {

    const baris = buat("div", "", "cart-item");

    const informasi = buat("div", "", "cart-info");

    informasi.append(
      buat("strong", item.nama),
      buat(
        "p",
        rp(item.harga) + " × " + item.qty
      )
    );

    if (item.detail) {
      informasi.append(
        buat("small", item.detail)
      );
    }

    const aksi = buat("div", "", "cart-actions");

    const kurang = buat("button", "−");
    const jumlah = buat("span", String(item.qty));
    const tambah = buat("button", "+");
    const hapus = buat("button", "Hapus");

    kurang.type = tambah.type = hapus.type = "button";

    kurang.onclick = () => {

      item.qty--;

      if (item.qty <= 0) {
        cart.splice(index, 1);
      }

      simpanCart();
      tampilkanKeranjang();
    };

    tambah.onclick = () => {

      item.qty++;

      simpanCart();
      tampilkanKeranjang();
    };

    hapus.onclick = () => {

      cart.splice(index, 1);

      simpanCart();
      tampilkanKeranjang();
    };

    aksi.append(kurang, jumlah, tambah, hapus);

    baris.append(informasi, aksi);

    wadah.append(baris);

  });

  const totalTampil = $("total");

  if (totalTampil) {
    totalTampil.textContent = rp(total());
  }

  const tombolKirim = $("kirim");

  if (tombolKirim) {
    tombolKirim.disabled = cart.length === 0;
  }

}


// ==================================================
// 7. STATUS TOKO OTOMATIS WIB
// ==================================================

function statusToko() {

  const sekarang = new Date();

  const waktu = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Jakarta",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
  }).formatToParts(sekarang);

  const jam = Number(
    waktu.find(x => x.type === "hour").value
  );

  const menit = Number(
    waktu.find(x => x.type === "minute").value
  );

  const waktuSekarang = jam * 60 + menit;

  const buka =
    waktuSekarang >= TOKO.buka * 60 &&
    waktuSekarang < TOKO.tutup * 60;

  const status = $("status");
  const indikator = $("status-indicator");

  if (status) {

    status.textContent = buka
      ? "OPEN / BUKA SEKARANG"
      : "CLOSED / TUTUP — Pesanan diproses saat toko buka";

    status.classList.toggle("open", buka);
    status.classList.toggle("closed", !buka);

  }

  if (indikator) {

    indikator.classList.toggle("open", buka);
    indikator.classList.toggle("closed", !buka);

    indikator.style.backgroundColor =
      buka ? "#22a06b" : "#dc3545";

  }

}


// ==================================================
// 8. PEMBAYARAN DAN QRIS
// ==================================================

function aturPembayaran() {

  const metode = $("pembayaran");
  const nomor = $("payment-number");
  const detail = $("payment-detail");
  const gambarQRIS = $("qris");

  if (gambarQRIS) {
    gambarQRIS.src = "assets/qris.jpg";
    gambarQRIS.alt = "QRIS Kedai Salmaa";
  }

  if (!metode) return;

  function updatePembayaran() {

    const pilihan = metode.value;

    if (nomor) {
      nomor.textContent =
        PEMBAYARAN[pilihan] || "-";
    }

    if (detail) {
      detail.hidden = !pilihan;
    }

    if (gambarQRIS) {

      gambarQRIS.hidden = pilihan !== "QRIS";

      if (pilihan === "QRIS") {
        gambarQRIS.src = "assets/qris.jpg";
      }

    }

  }

  metode.addEventListener(
    "change",
    updatePembayaran
  );

  updatePembayaran();

}


// ==================================================
// 9. SALIN NOMOR PEMBAYARAN
// ==================================================

const tombolSalin = $("copy-payment");

if (tombolSalin) {

  tombolSalin.addEventListener("click", async () => {

    const nomor = $("payment-number");

    if (!nomor || !nomor.textContent.trim()) {
      alert("Nomor pembayaran tidak tersedia.");
      return;
    }

    try {

      await navigator.clipboard.writeText(
        nomor.textContent.trim()
      );

      alert("Nomor pembayaran berhasil disalin!");

    } catch (e) {

      alert("Silakan salin nomor pembayaran secara manual.");

    }

  });

}


// ==================================================
// 10. CHECKOUT DAN NOTA PESANAN
// ==================================================

const form = $("form");

if (form) {

  form.addEventListener("submit", e => {

    e.preventDefault();

    if (cart.length === 0) {
      alert("Keranjang masih kosong.");
      return;
    }

    const nilai = id => {
      const elemen = $(id);
      return elemen ? elemen.value.trim() : "-";
    };

    const nama = nilai("nama");
    const whatsapp = nilai("whatsapp");
    const email = nilai("email");
    const pembayaran = nilai("pembayaran");
    const catatan = nilai("catatan");

    if (!nama || !whatsapp || pembayaran === "-") {
      alert("Lengkapi data pemesanan dan metode pembayaran.");
      return;
    }

    const tanggal = new Date();

    const nomorPesanan =
      "KS-" +
      tanggal.toISOString().slice(2, 10).replace(/-/g, "") +
      "-" +
      Math.random().toString(36).slice(2, 6).toUpperCase();

    const rincian = cart.map(item => {

      return (
        item.nama +
        "\n" +
        (item.detail || "") +
        "\n" +
        item.qty +
        " × " +
        rp(item.harga) +
        " = " +
        rp(item.harga * item.qty)
      );

    }).join("\n\n");

    const nota =
`${TOKO.nama}
Nomor Pesanan: ${nomorPesanan}

Waktu: ${tanggal.toLocaleString("id-ID", {
  timeZone: "Asia/Jakarta"
})} WIB

Nama: ${nama}
WhatsApp: ${whatsapp}
Email: ${email}

DETAIL PESANAN
${rincian}

TOTAL PEMBAYARAN: ${rp(total())}

METODE PEMBAYARAN: ${pembayaran}
CATATAN: ${catatan}

Status: Menunggu pembayaran.`;

    const isiNota = $("isiNota");
    const info = $("info");
    const notaBox = $("nota");
    const linkWA = $("wa");

    if (isiNota) {
      isiNota.textContent = nota;
    }

    if (info) {
      info.textContent =
        "Nota berhasil dibuat. Silakan kirim pesanan melalui WhatsApp admin untuk konfirmasi.";
    }

    if (linkWA) {

      linkWA.href =
        "https://wa.me/" +
        TOKO.wa +
        "?text=" +
        encodeURIComponent(nota);

      linkWA.target = "_blank";

    }

    if (notaBox) {

      notaBox.hidden = false;

      notaBox.scrollIntoView({
        behavior: "smooth"
      });

    }

  });

}


// ==================================================
// 11. JALANKAN WEBSITE
// ==================================================

document.addEventListener("DOMContentLoaded", () => {

  tampilkanProduk();
  tampilkanKeranjang();
  statusToko();
  aturPembayaran();

  // Perbarui status toko setiap 30 detik
  setInterval(statusToko, 30000);

});
