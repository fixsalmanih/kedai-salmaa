
/* =========================================
   KEDAI SALMAA
   JAVASCRIPT PEMESANAN PRODUK
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  /* =====================================
     PENGATURAN TOKO
  ===================================== */

  const TOKO = {
    nama: "Kedai Salmaa",
    whatsapp: "62895622903587"
  };

  const PEMBAYARAN = {
    DANA: "0895618345140",
    GoPay: "0895622903587",
    ShopeePay: "0895622903587",
    QRIS: "assets/qris.jpg"
  };

  const $ = id => document.getElementById(id);

  const rupiah = angka =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0
    }).format(angka);

  /* =====================================
     DATA PRODUK
  ===================================== */

  const PRODUK = [

    {
      id: "netflix",
      nama: "Netflix",
      gambar: "assets/netflix.jpg",
      kategori: "entertainment",
      paket: [
        {
          nama: "1U",
          harga: {
            "1 hari": 7000,
            "3 hari": 14000,
            "7 hari": 18000,
            "1 bulan": 43000
          }
        },
        {
          nama: "2U",
          harga: {
            "1 bulan": 28000
          }
        },
        {
          nama: "SEMPRIV",
          harga: {
            "1 bulan": 49000
          }
        }
      ]
    },

    {
      id: "disney",
      nama: "Disney+",
      gambar: "assets/disney.jpeg",
      kategori: "entertainment",
      deskripsi: "Login OTP perlu koordinasi dengan admin.",
      paket: [
        {
          nama: "SHARING",
          harga: {
            "1 hari": 5000,
            "3 hari": 12000,
            "7 hari": 20000,
            "1 bulan": 35000
          }
        }
      ]
    },

    {
      id: "canva",
      nama: "Canva Designer",
      gambar: "assets/canva.png",
      kategori: "design",
      wajibEmail: true,
      tanpaCatatan: true,
      paket: [
        {
          nama: "DESIGNER",
          harga: {
            "1 hari": 2000,
            "3 hari": 4000,
            "7 hari": 5000,
            "1 bulan": 10000,
            "2 bulan": 12000,
            "3 bulan": 15000,
            "4 bulan": 18000
          }
        }
      ]
    },

    {
      id: "loklok",
      nama: "Loklok",
      gambar: "assets/loklok.png",
      kategori: "entertainment",
      paket: [
        {
          nama: "BASIC",
          harga: {
            "1 bulan": 25000
          }
        },
        {
          nama: "STANDARD",
          harga: {
            "1 bulan": 30000
          }
        }
      ]
    },

    {
      id: "spotify",
      nama: "Spotify",
      gambar: "assets/spotify.jpeg",
      kategori: "entertainment",
      opsi: "spotify",
      paket: [
        {
          nama: "FAMPLAN",
          harga: {
            "1 bulan": 25000
          }
        }
      ]
    },

    {
      id: "youtube",
      nama: "YouTube",
      gambar: "assets/youtube.jpeg",
      kategori: "entertainment",
      opsi: "youtube",
      paket: [
        {
          nama: "FAMPLAN",
          harga: {
            "1 bulan": 12000,
            "2 bulan": 20000
          }
        },
        {
          nama: "INDPLAN",
          harga: {
            "1 bulan": 20000
          }
        }
      ]
    },

    {
      id: "wetv",
      nama: "WeTV",
      gambar: "assets/wetv.jpg",
      kategori: "entertainment",
      paket: [
        {
          nama: "SHARING",
          harga: {
            "1 hari": 5000,
            "3 hari": 7000,
            "7 hari": 10000,
            "1 bulan": 15000
          }
        },
        {
          nama: "ANLIM",
          harga: {
            "1 bulan": 25000
          }
        },
        {
          nama: "STANDARD",
          harga: {
            "1 bulan": 40000
          }
        }
      ]
    },

    {
      id: "capcut",
      nama: "CapCut",
      gambar: "assets/capcut.png",
      kategori: "design",
      paket: [
        {
          nama: "SHARING",
          harga: {
            "7 hari": 18000,
            "1 bulan": 35000
          }
        },
        {
          nama: "PRIVATE",
          harga: {
            "7 hari": 26000,
            "1 bulan": 48000
          }
        }
      ]
    },

    {
      id: "iqiyi",
      nama: "iQIYI",
      gambar: "assets/iqiyi.jpg",
      kategori: "entertainment",
      paket: [
        {
          nama: "SHARING",
          harga: {
            "1 hari": 4000,
            "3 hari": 8000,
            "7 hari": 10000,
            "1 bulan": 15000
          }
        },
        {
          nama: "ANLIM",
          harga: {
            "1 bulan": 25000
          }
        },
        {
          nama: "PRIVATE",
          harga: {
            "1 bulan": 45000
          }
        }
      ]
    },

    {
      id: "prime",
      nama: "Prime Video",
      gambar: "assets/prime-video.png",
      kategori: "entertainment",
      paket: [
        {
          nama: "SHARING",
          harga: {
            "1 hari": 4000,
            "3 hari": 8000,
            "7 hari": 12000
          }
        },
        {
          nama: "ANLIM",
          harga: {
            "1 bulan": 20000
          }
        },
        {
          nama: "PRIVATE",
          harga: {
            "1 bulan": 35000
          }
        }
      ]
    },

    {
      id: "vidio",
      nama: "Vidio Platinum",
      gambar: "assets/vidio.png",
      kategori: "entertainment",
      paket: [
        {
          nama: "MOBILE - PRIVATE",
          harga: {
            "1 hari": 10000,
            "3 hari": 15000,
            "7 hari": 20000,
            "1 bulan": 38000
          }
        },
        {
          nama: "MOBILE - SHARING (2U)",
          harga: {
            "1 bulan": 28000
          }
        },
        {
          nama: "ALL DEVICE - PRIVATE",
          harga: {
            "1 hari": 14000,
            "3 hari": 21000,
            "7 hari": 32000,
            "1 bulan": 56000
          }
        },
        {
          nama: "ALL DEVICE - SHARING (2U)",
          harga: {
            "1 bulan": 35000
          }
        }
      ]
    },

    {
      id: "viu",
      nama: "Viu",
      gambar: "assets/Viu.jpg",
      kategori: "entertainment",
      paket: [
        {
          nama: "ANLIM",
          harga: {
            "1 hari": 3000,
            "3 hari": 6000,
            "7 hari": 10000,
            "1 bulan": 15000
          }
        }
      ]
    },

    {
      id: "gpt",
      nama: "GPT Plus",
      gambar: "assets/gpt.jpg",
      kategori: "productivity",
      deskripsi: "Hubungi admin sebelum login karena membutuhkan OTP.",
      paket: [
        {
          nama: "SHAR 5U",
          harga: {
            "1 hari": 15000,
            "3 hari": 20000,
            "7 hari": 30000,
            "1 bulan": 55000
          }
        }
      ]
    },

    {
      id: "microsoft",
      nama: "Microsoft 365",
      gambar: "assets/ms365.jpeg",
      kategori: "productivity",
      wajibEmail: true,
      paket: [
        {
          nama: "FAMPLAN",
          harga: {
            "1 bulan": 12000
          }
        }
      ]
    },

    {
      id: "hbomax",
      nama: "HBO Max",
      gambar: "assets/hbomax.jpg",
      kategori: "entertainment",
      paket: [
        {
          nama: "SHARING UNLIMITED",
          harga: {
            "1 bulan": 25000
          }
        }
      ]
    },

    {
      id: "wattpad",
      nama: "Wattpad",
      gambar: "assets/wattpad.jpg",
      kategori: "entertainment",
      paket: [
        {
          nama: "SHARING",
          harga: {
            "1 bulan": 15000
          }
        }
      ]
    },

    {
      id: "duolingo",
      nama: "Duolingo",
      gambar: "assets/duolingo.png",
      kategori: "productivity",
      paket: [
        {
          nama: "FAM PLAN",
          harga: {
            "1 bulan": 20000
          }
        }
      ]
    },

    {
      id: "bstation",
      nama: "Bstation",
      gambar: "assets/bstation.jpeg",
      kategori: "entertainment",
      paket: [
        {
          nama: "SHARING",
          harga: {
            "1 bulan": 15000
          }
        },
        {
          nama: "PRIVATE",
          harga: {
            "1 bulan": 43000
          }
        }
      ]
    },

    {
      id: "picsart",
      nama: "PicsArt",
      gambar: "assets/picsart.jpeg",
      kategori: "design",
      paket: [
        {
          nama: "SHARING",
          harga: {
            "1 bulan": 15000
          }
        },
        {
          nama: "PRIVATE",
          harga: {
            "2 bulan": 25000
          }
        }
      ]
    },

    {
      id: "youku",
      nama: "Youku",
      gambar: "assets/youku.png",
      kategori: "entertainment",
      paket: [
        {
          nama: "SHARING",
          harga: {
            "1 bulan": 15000
          }
        }
      ]
    }

  ];

  /* =====================================
     ELEMEN HTML
  ===================================== */

  const wadahProduk = $("product-container");
  const filterKategori = $("category-filter");

  const modal = $("product-modal");
  const modalNama = $("modal-product-name");
  const modalGambar = $("modal-product-image");
  const modalDeskripsi = $("modal-product-description");

  const form = $("order-form");
  const pilihPaket = $("product-package");
  const pilihDurasi = $("product-duration");

  const hargaSatuan = $("unit-price");
  const hargaTotal = $("order-total");

  const pilihanTambahan = $("product-options");

  const emailGroup = $("email-group");
  const emailInput = $("customer-email");

  const catatanInput = $("order-note");

  const metodePembayaran = $("payment-method");
  const detailPembayaran = $("payment-detail");
  const nomorPembayaran = $("payment-number");
  const gambarQRIS = $("qris");

  let produkAktif = null;
  let paketAktif = null;
  let durasiAktif = null;
  let hargaAktif = 0;
  let tambahanHarga = 0;

  /* =====================================
     STATUS TOKO OTOMATIS WIB
  ===================================== */

  function perbaruiStatusToko() {

    const sekarang = new Date();

    const waktuWIB = new Intl.DateTimeFormat(
      "en-GB",
      {
        timeZone: "Asia/Jakarta",
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23"
      }
    ).format(sekarang);

    const [jam, menit] = waktuWIB.split(":").map(Number);

    const totalMenit = jam * 60 + menit;

    const buka = totalMenit >= 540 && totalMenit < 1320;

    const status = $("status");
    const indikator = $("status-indicator");

    if (!status || !indikator) return;

    status.textContent = buka ? "BUKA" : "TUTUP";

    const wadahStatus = status.closest(".store-status");

    if (wadahStatus) {
      wadahStatus.classList.toggle("closed", !buka);
    }

    indikator.style.color = buka ? "#25a66a" : "#e15c68";
  }

  perbaruiStatusToko();
  setInterval(perbaruiStatusToko, 30000);

  /* =====================================
     TAMPILKAN PRODUK
  ===================================== */

  function tampilkanProduk(kategori = "all") {

    wadahProduk.innerHTML = "";

    const daftar = PRODUK.filter(produk =>
      kategori === "all" || produk.kategori === kategori
    );

    daftar.forEach(produk => {

      const kartu = document.createElement("article");

      kartu.className = "product-card";
      kartu.dataset.id = produk.id;

      const gambar = document.createElement("img");

      gambar.src = produk.gambar;
      gambar.alt = produk.nama;
      gambar.loading = "lazy";

      gambar.onerror = function () {
        this.style.visibility = "hidden";
      };

      const nama = document.createElement("h3");
      nama.textContent = produk.nama;

      const keterangan = document.createElement("p");

      const hargaTerendah = Math.min(
        ...produk.paket.flatMap(p =>
          Object.values(p.harga)
        )
      );

      keterangan.textContent =
        "Mulai " + rupiah(hargaTerendah);

      const tombol = document.createElement("button");

      tombol.type = "button";
      tombol.textContent = "Pilih Produk ♡";

      tombol.addEventListener("click", () => {
        bukaPemesanan(produk.id);
      });

      kartu.addEventListener("click", event => {

        if (event.target.tagName !== "BUTTON") {
          bukaPemesanan(produk.id);
        }

      });

      kartu.append(
        gambar,
        nama,
        keterangan,
        tombol
      );

      wadahProduk.appendChild(kartu);

    });

  }

  tampilkanProduk();

  /* =====================================
     FILTER KATEGORI
  ===================================== */

  filterKategori.addEventListener("click", event => {

    const tombol = event.target.closest("button[data-category]");

    if (!tombol) return;

    filterKategori
      .querySelectorAll("button")
      .forEach(btn => btn.classList.remove("active"));

    tombol.classList.add("active");

    tampilkanProduk(tombol.dataset.category);

  });

  /* =====================================
     BUKA PEMESANAN
  ===================================== */

  function bukaPemesanan(id) {

    produkAktif = PRODUK.find(p => p.id === id);

    if (!produkAktif) return;

    form.reset();

    paketAktif = null;
    durasiAktif = null;
    hargaAktif = 0;
    tambahanHarga = 0;

    $("selected-product").value = produkAktif.nama;

    modalNama.textContent = produkAktif.nama;

    modalGambar.src = produkAktif.gambar;
    modalGambar.alt = produkAktif.nama;

    modalGambar.onerror = function () {
      this.style.visibility = "hidden";
    };

    modalGambar.style.visibility = "visible";

    modalDeskripsi.textContent = produkAktif.deskripsi || "";

    pilihPaket.innerHTML =
      '<option value="">Pilih paket</option>';

    produkAktif.paket.forEach((paket, index) => {

      const option = document.createElement("option");

      option.value = index;
      option.textContent = paket.nama;

      pilihPaket.appendChild(option);

    });

    pilihDurasi.innerHTML =
      '<option value="">Pilih durasi</option>';

    pilihDurasi.disabled = true;

    hargaSatuan.textContent = rupiah(0);
    hargaTotal.textContent = rupiah(0);

    pilihanTambahan.innerHTML = "";
    pilihanTambahan.hidden = true;

    emailGroup.hidden = !produkAktif.wajibEmail;
    emailInput.required = Boolean(produkAktif.wajibEmail);

    catatanInput.value = "";

    const grupCatatan = catatanInput.closest(".form-group");

    grupCatatan.hidden = Boolean(produkAktif.tanpaCatatan);

    aturOpsiTambahan();

    detailPembayaran.hidden = true;
    metodePembayaran.value = "";

    gambarQRIS.hidden = true;

    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    modal.querySelector(".modal-content").scrollTop = 0;

  }

  /* =====================================
     TUTUP PEMESANAN
  ===================================== */

  function tutupPemesanan() {

    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

  }

  $("modal-close").addEventListener("click", tutupPemesanan);
  $("modal-overlay").addEventListener("click", tutupPemesanan);

  document.addEventListener("keydown", event => {

    if (event.key === "Escape" && !modal.hidden) {
      tutupPemesanan();
    }

  });

  /* =====================================
     PILIH PAKET
  ===================================== */

  pilihPaket.addEventListener("change", () => {

    const index = pilihPaket.value;

    if (index === "") {

      paketAktif = null;
      pilihDurasi.disabled = true;

      pilihDurasi.innerHTML =
        '<option value="">Pilih durasi</option>';

      perbaruiHarga();
      return;

    }

    paketAktif = produkAktif.paket[Number(index)];

    pilihDurasi.innerHTML =
      '<option value="">Pilih durasi</option>';

    Object.keys(paketAktif.harga).forEach(durasi => {

      const option = document.createElement("option");

      option.value = durasi;
      option.textContent = durasi;

      pilihDurasi.appendChild(option);

    });

    pilihDurasi.disabled = false;

    durasiAktif = null;

    perbaruiHarga();

  });

  /* =====================================
     PILIH DURASI
  ===================================== */

  pilihDurasi.addEventListener("change", () => {

    durasiAktif = pilihDurasi.value;

    if (durasiAktif && paketAktif) {
      hargaAktif = paketAktif.harga[durasiAktif];
    } else {
      hargaAktif = 0;
    }

    perbaruiHarga();

  });

  /* =====================================
     OPSI SPOTIFY DAN YOUTUBE
  ===================================== */

  function buatSelect(label, id, pilihan) {

    const grup = document.createElement("div");

    grup.className = "form-group";

    const judul = document.createElement("label");

    judul.htmlFor = id;
    judul.textContent = label;

    const select = document.createElement("select");

    select.id = id;
    select.required = true;

    const awal = document.createElement("option");

    awal.value = "";
    awal.textContent = "Pilih " + label.toLowerCase();

    select.appendChild(awal);

    pilihan.forEach(item => {

      const option = document.createElement("option");

      option.value = item.value;
      option.textContent = item.label;

      select.appendChild(option);

    });

    grup.append(judul, select);
    pilihanTambahan.appendChild(grup);

    return select;

  }

  function aturOpsiTambahan() {

    pilihanTambahan.innerHTML = "";
    pilihanTambahan.hidden = true;

    if (produkAktif.opsi === "spotify") {

      pilihanTambahan.hidden = false;

      const akun = buatSelect(
        "Jenis Akun",
        "spotify-account",
        [
          {
            value: "akun seller",
            label: "Akun dari Seller (Tanpa Biaya Tambahan)"
          },
          {
            value: "akun sendiri replace",
            label: "Akun Sendiri - Replace"
          },
          {
            value: "akun sendiri no replace",
            label: "Akun Sendiri - No Replace"
          }
        ]
      );

      const info = document.createElement("p");

      info.id = "spotify-info";
      info.className = "option-info";

      info.textContent =
        "Replace: followers akan hilang, tetapi playlist tetap ada. No Replace hanya untuk akun yang belum pernah Premium.";

      pilihanTambahan.appendChild(info);

      akun.addEventListener("change", () => {

        if (akun.value === "akun sendiri replace") {
          info.textContent =
            "Catatan: Followers akan hilang, tetapi playlist tetap ada.";
        } else if (akun.value === "akun sendiri no replace") {
          info.textContent =
            "Catatan: Akun pelanggan belum pernah berlangganan Premium.";
        } else {
          info.textContent =
            "Akun disediakan seller, tanpa biaya tambahan.";
        }

      });

    }

    if (produkAktif.opsi === "youtube") {

      pilihanTambahan.hidden = false;

      const akun = buatSelect(
        "Jenis Akun",
        "youtube-account",
        [
          {
            value: "akun sendiri",
            label: "Akun Pelanggan"
          },
          {
            value: "akun seller",
            label: "Akun Seller (+Rp6.000)"
          }
        ]
      );

      const info = document.createElement("p");

      info.className = "option-info";

      info.textContent =
        "Email pelanggan hanya dapat digunakan untuk 2 kali aktivasi Premium. Setelah itu wajib menggunakan email baru.";

      pilihanTambahan.appendChild(info);

      akun.addEventListener("change", () => {
        perbaruiHarga();
      });

    }

  }

  function ambilOpsiTambahan() {

    if (!produkAktif || !produkAktif.opsi) {
      return "";
    }

    if (produkAktif.opsi === "spotify") {

      const select = $("spotify-ac
