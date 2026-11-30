const daftarHarga: number[] = [15, 25, 50,30]

const totalHarga = daftarHarga.reduce((acc, curr) => acc+curr,0)

console.log(totalHarga)
// const hargaRupiah = daftarHarga.map((harga) => `Rp${harga.toLocaleString("id-ID")}`)
// console.log("Harga :", hargaRupiah)