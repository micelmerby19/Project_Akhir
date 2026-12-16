// ===== TAB FILTER (Data Inventaris & Riwayat Transaksi) =====
// Klik tab -> tampilkan baris yang sesuai data-grup
document.querySelectorAll(".layout-tab button[data-grup]").forEach(function (tombol) {
  tombol.addEventListener("click", function () {
    var grup = tombol.dataset.grup;
    tombol.parentElement.querySelectorAll("button").forEach(function (b) { b.classList.remove("layout-tab-aktif"); });
    tombol.classList.add("layout-tab-aktif");
    document.querySelectorAll("tr[data-grup]").forEach(function (baris) {
      baris.style.display = (grup === "semua" || baris.dataset.grup === grup) ? "" : "none";
    });
  });
});

// ===== HALAMAN LAPORAN =====
var tabLaporan = document.querySelectorAll("button[data-panel]");
if (tabLaporan.length > 0) {
  var panelAktif = "masuk";

  // Filter tanggal dan kategori
  var terapkanFilter = function () {
    var dari = document.getElementById("laporan-dari").value;
    var sampai = document.getElementById("laporan-sampai").value;
    var kategori = document.getElementById("laporan-kategori").value;
    document.querySelectorAll("tr[data-tanggal]").forEach(function (baris) {
      var tgl = baris.dataset.tanggal;
      var cocok = (!dari || tgl >= dari) && (!sampai || tgl <= sampai) &&
        (kategori === "semua" || baris.dataset.kategori === kategori);
      baris.style.display = cocok ? "" : "none";
    });
  };
  ["laporan-dari", "laporan-sampai", "laporan-kategori"].forEach(function (id) {
    document.getElementById(id).addEventListener("change", terapkanFilter);
  });

  // Pindah tab laporan
  tabLaporan.forEach(function (tombol) {
    tombol.addEventListener("click", function () {
      panelAktif = tombol.dataset.panel;
      tabLaporan.forEach(function (b) { b.classList.remove("layout-tab-aktif"); });
      tombol.classList.add("layout-tab-aktif");
      document.querySelectorAll(".laporan-panel").forEach(function (p) { p.style.display = "none"; });
      document.getElementById("panel-" + panelAktif).style.display = "block";
    });
  });

  // Cetak dan Export PDF (lewat menu cetak -> "Simpan sebagai PDF")
  document.getElementById("laporan-cetak").addEventListener("click", function () { window.print(); });
  document.getElementById("laporan-pdf").addEventListener("click", function () { window.print(); });

  // Export Excel: buat file CSV dari tabel yang sedang tampil
  document.getElementById("laporan-excel").addEventListener("click", function () {
    var isi = [];
    document.querySelectorAll("#panel-" + panelAktif + " tr").forEach(function (baris) {
      if (baris.style.display === "none") return;
      var kolom = [];
      baris.querySelectorAll("th, td").forEach(function (sel) {
        kolom.push('"' + sel.innerText.trim().replace(/"/g, '""') + '"');
      });
      isi.push(kolom.join(";"));
    });
    var file = new Blob(["\ufeff" + isi.join("\n")], { type: "text/csv;charset=utf-8;" });
    var link = document.createElement("a");
    link.href = URL.createObjectURL(file);
    link.download = "laporan-" + panelAktif + ".csv";
    link.click();
  });
}

// ===== HALAMAN PENGGUNA =====
// Tombol "Tambah Pengguna" membuka / menutup form
var tombolPengguna = document.getElementById("pengguna-tambah");
if (tombolPengguna) {
  tombolPengguna.addEventListener("click", function (e) {
    e.preventDefault();
    var form = document.getElementById("pengguna-form");
    form.style.display = (form.style.display === "none") ? "block" : "none";
  });
}
