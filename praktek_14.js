// latihan 
// 1.buatlah sebuah array yang menampilkan nama nama yang ada di lab komputer min 5
let labKomputer = ["bawah", "atas", "tengah", "tkj", "rpl"];
console.log("nama:", labKomputer);
// 2.tampilkan index pertama dan terakhir dari array tersebut
console.log("Index pertama:", labKomputer[0]);  // ambil data pertama
console.log("Index terakhir:", labKomputer[4]); // ambil data terakhir
// 3.Hapus 2 nilai yang ada di tengah array tersebut
labKomputer.splice(2, 2); // mulai dari index 2, hapus 2 elemen
console.log("Setelah hapus 2 data tengah:", labKomputer);
// 4.Ubah nama array ke 3 menjadi kucing 
labKomputer[2] = "Nama";
console.log("Setelah ubah index ke-3:", labKomputer);
// 5.tambahkan 4 data baru di array tersebut
labKomputer.push("sunan", "kevin", "Dono", "ris");
console.log("Setelah tambah 4 data baru:", labKomputer);