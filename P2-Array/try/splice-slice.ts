const siswaSplice: string[] = ["Sasa","Nanda","Cinta","Rara"]

console.log("Awal :",siswaSplice)

const dihapus = siswaSplice.splice(1,2)
console.log("Hapus:", siswaSplice, "| dihapus", dihapus)

const siswaSlice: string[] = ["Sasa","Nanda","Cinta","Rara"]
console.log("Awal :",siswaSlice)

const salinan = siswaSlice.slice(1,3)
console.log("Hasil:", salinan)
console.log("Akhir: ", siswaSlice, "(tetap utuh)")