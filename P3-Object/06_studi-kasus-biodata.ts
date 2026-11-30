// =============================================================================
// PERTEMUAN 3: OBJECT (BAB 6)
// File    : 06_studi-kasus-biodata.ts (Ref: Slide 16)
// Topik   : Studi Kasus - Sistem Biodata Siswa Lengkap
// Kaitan  : Menggabungkan Type Alias modular, nested object, properti opsional,
//           destructuring, optional chaining (?.), dan nullish coalescing (??).
// =============================================================================

// 1. Definisikan Tipe Data Modular
type TipeKontak = {
  nomorHP: string
  email?: string // opsional
}

type TipeAlamat = {
  jalan: string
  kota: string
  provinsi: string
}

type TipeWali = {
  namaWali: string
  hubungan: string
}

type Jurusan = "RPL" | "TKJ" | "DKV"

type BiodataSiswa = {
  nama: string
  nis: number
  kelas: string
  jurusan: Jurusan
  kontak: TipeKontak
  alamat: TipeAlamat
  wali?: TipeWali // opsional
}

// 2. Buat Objek Siswa A (data lengkap termasuk email & wali)
const siswaA: BiodataSiswa = {
  nama: "Putra Ramadhan",
  nis: 35150012,
  kelas: "XI RPL 1",
  jurusan: "RPL",
  kontak: {
    nomorHP: "0812345678",
    email: "putra@smk.sch.id",
  },
  alamat: {
    jalan: "Jl. Pahlawan No. 12",
    kota: "Sidoarjo",
    provinsi: "Jawa Timur",
  },
  wali: {
    namaWali: "Bambang Wijaya",
    hubungan: "Ayah",
  },
}

// 3. Buat Objek Siswa B (tanpa email, tanpa data wali)
const siswaB: BiodataSiswa = {
  nama: "Dewi Rahayu",
  nis: 35150015,
  kelas: "XI RPL 2",
  jurusan: "RPL",
  kontak: {
    nomorHP: "0898765432",
  },
  alamat: {
    jalan: "Jl. Kartini No. 45",
    kota: "Surabaya",
    provinsi: "Jawa Timur",
  },
}

// 4. Fungsi untuk mencetak biodata menggunakan destructuring & safe access
function cetakBiodata(siswa: BiodataSiswa): void {
  // Destructuring objek utama
  const { nama, nis, kelas, jurusan, kontak, alamat, wali } = siswa

  // Destructuring nested object alamat
  const { jalan, kota, provinsi } = alamat

  // Amankan data opsional dengan ?. dan ??
  const emailTampil = kontak.email ?? "(Belum diisi)"
  const namaWaliTampil = wali?.namaWali ?? "(Tidak ada data wali)"
  const hubunganWaliTampil = wali?.hubungan ?? "-"

  const laporan = `
===================================================
             BIODATA SISWA LENGKAP
===================================================
IDENTITAS
  Nama Lengkap  : ${nama}
  NIS           : ${nis}
  Kelas/Jurusan : ${kelas} / ${jurusan}

KONTAK
  Nomor HP      : ${kontak.nomorHP}
  Email         : ${emailTampil}

ALAMAT
  Jalan         : ${jalan}
  Kota/Provinsi : ${kota}, ${provinsi}

WALI SISWA
  Nama Wali     : ${namaWaliTampil}
  Hubungan      : ${hubunganWaliTampil}
===================================================`

  console.log(laporan)
}

// 5. Cetak data kedua siswa
cetakBiodata(siswaA)
cetakBiodata(siswaB)
