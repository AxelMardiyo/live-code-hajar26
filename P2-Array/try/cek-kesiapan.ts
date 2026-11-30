const daftarSiswa: string[] = ["Andi", "Budi", "Putra"]
// const daftarGuru: string[] = ["Andi", "Budi", "Putra", "Citra", "Joko"]


console.log("Awal: ",daftarSiswa)

daftarSiswa.unshift("Seto")
console.log("unshift(1):",daftarSiswa)

const dilayani = daftarSiswa.shift()
console.log("\ndilayani :", dilayani)
console.log("Setelah shift:", daftarSiswa)
// console.log(`Array Lama: ${daftarSiswa}`)
// console.log(daftarSiswa[2])
// console.log(daftarGuru[2])


// console.log(`Banyak Elemen: ${daftarSiswa.length - 3}`)
// daftarSiswa.push("Farah", "Zainul")
// daftarSiswa.pop()
// console.log(`Array Baru: ${daftarSiswa}`)



// daftarSiswa[1] = "Rasya"
// console.log(daftarSiswa.length)
// console.log(daftarSiswa[daftarSiswa.length - 1])


// if (daftarSiswa[2] !== undefined) {
//     console.log(daftarSiswa[2].toUpperCase())
// } else {
//     console.log("Elemen tidak ditemukan")
// }



// console.log("Isi Array Lengkap:", daftarSiswa)
// // console.log(daftarSiswa[3].toUpperCase())