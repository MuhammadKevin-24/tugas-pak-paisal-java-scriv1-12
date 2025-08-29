// =======================
// Latihan 1: Usia Kendaraan
// =======================

let c, d;
c = 17; // usia pertama
d = 16; // usia kedua (tidak dipakai di logika)

if (c < 17) {
    console.log('Tidak boleh mengendarai kendaraan');
} else if (c >= 17) {
    console.log('Boleh mengendarai kendaraan');
}
// Output: "Boleh mengendarai kendaraan"
// Karena c = 17, maka memenuhi kondisi >= 17


// =======================
// Latihan 2: Nilai Siswa
// =======================

let a;
a = 95;

if (a >= 90) {
    console.log('Nilai A');
} else if (a >= 80) {
    console.log('Nilai B');
} else if (a >= 70) {
    console.log('Nilai C');
} else if (a >= 60) {
    console.log('Nilai D');
}
// Output: "Nilai A"
// Karena a = 95, lebih besar dari 90


// =======================
// Latihan 3: Switch Bahasa
// =======================

let Nama;
Nama = "ar";

switch (Nama) {
    case "id":
        console.log("Halo");
        break;
    case "en":
        console.log("Hello");
        break;
    case "ar":
        console.log("Muhammad Kevin Al Fahri");
        break;
    default:
        console.log("Nama tidak dikenal");
}
// Output: "Muhammad Kevin Al Fahri"
// Karena variabel Nama = "ar", maka case "ar" dijalankan
