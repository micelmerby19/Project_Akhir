// Script sederhana untuk semua halaman BPS Inventory

// 1. Tombol lihat/sembunyikan password (halaman login)
const tombolMata = document.getElementById("togglePassword");
if (tombolMata) {
  tombolMata.addEventListener("click", function () {
    const kolom = document.getElementById("password");
    const ikon = tombolMata.querySelector("i");
    if (kolom.type === "password") {
      kolom.type = "text";
      ikon.className = "fa-regular fa-eye";
    } else {
      kolom.type = "password";
      ikon.className = "fa-regular fa-eye-slash";
    }
  });
}

// 2. Form login: setelah klik Login, pindah ke Dashboard
//    (Ini contoh saja. Nanti ganti dengan pengecekan ke server/database)
const formLogin = document.getElementById("formLogin");
if (formLogin) {
  formLogin.addEventListener("submit", function (e) {
    e.preventDefault();
    const user = document.getElementById("username").value.trim();
    const pass = document.getElementById("password").value.trim();
    if (user === "" || pass === "") {
      alert("Username dan password harus diisi.");
      return;
    }
    window.location.href = "dashboard.html";
  });
}

// 3. Form tambah barang: cek isian lalu simpan
const formTambah = document.getElementById("formTambah");
if (formTambah) {
  formTambah.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Data barang berhasil disimpan.");
    window.location.href = "barang-masuk.html";
  });
}

// 4. Kotak upload dokumen: klik kotak untuk memilih file
const kotakUpload = document.getElementById("kotakUpload");
const inputFile = document.getElementById("inputFile");
if (kotakUpload && inputFile) {
  kotakUpload.addEventListener("click", function () {
    inputFile.click();
  });
  inputFile.addEventListener("change", function () {
    if (inputFile.files.length > 0) {
      document.getElementById("namaFile").textContent = inputFile.files[0].name;
    }
  });
}

// 5. Tab Dokumen / Laporan
const semuaTab = document.querySelectorAll(".tab");
semuaTab.forEach(function (tab) {
  tab.addEventListener("click", function () {
    semuaTab.forEach(function (t) { t.classList.remove("aktif"); });
    document.querySelectorAll(".tab-isi").forEach(function (isi) { isi.classList.remove("tampil"); });
    tab.classList.add("aktif");
    document.getElementById(tab.dataset.target).classList.add("tampil");
  });
});

// 6. Tombol export laporan
const tombolExport = document.getElementById("tombolExport");
if (tombolExport) {
  tombolExport.addEventListener("click", function () {
    alert("Laporan sedang diexport. (Hubungkan ke fitur export Anda)");
  });
}
