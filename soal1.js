/*
1. berikan kembalian 65k
2. 50k 1 lembar
3. 5k 1 lembar
*/

let uangPembeli = 100000
let totalBelanja = 36000;
let uangKembalian = uangPembeli - totalBelanja
let uangPecahan = [50000, 10000, 5000, 2000, 1000]

console.log("Total Belanja:", totalBelanja)
console.log("Uang Pembeli:", uangPembeli)
console.log("Uang Kembalian:", uangKembalian)

for (let i = 0; i < uangPecahan.length; i++) {
    let hitung = 0

    while (uangKembalian >= uangPecahan[i]) {
        uangKembalian -= uangPecahan[i]
        hitung++
    }

    if (hitung > 0) {
        console.log(hitung, "Lembar", uangPecahan[i])
    }
}