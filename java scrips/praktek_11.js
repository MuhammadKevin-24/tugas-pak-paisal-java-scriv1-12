//perulangan akan membntu kita mengeksekusi kode yang berulang_ulang,berapapun yang kita mau.ada lima macam bentuk perulangan di Javascrip.Secara umum,perulangan ini di bagi dua   yaitu counted loop dan uncounted loop
//# Conted lOOP MERUPAKAN perulangan yang jelas dan sudah jelas jumlah banyak perulangannya
//#sedangkan uncounted loop merupakan perulangan yang tidak jelas berapa kali ia harus mengulang
//*coontoh loop dan umcounted loop
//perulangan yang termasuk dalam conunted loop//
//.perulangan for
//.perulangan foreach
//.perulangan repeat

// perulangan yang termasuk ke dalam uncounted loop
//.perulangan while
//.perulangan do/while

console.log(1)
console.log(2)
console.log(3)
console.log(4)
console.log(5)

for (let a = 1;a <= 5; a++) {
    console.log(a);
}
//foor lop
//digunakan jika jumlah perulangan sudah jelas.
for(let b = 1; b<= 5;b++) {
    console.log("perulanghan ke-" + b);
}
//whire loop
//digunakan jika perulangan tergantung kondisi,
//dan kita belum tahu berapa kali akn mengulang
let c=1;
while (c <= 1){
console.log("angka: " + c);
c++;
}
//do...while loop
//hampir sama dengan while,tetapi minimal satu kali dijalankan meskipun kondisi salah.
let z = 6;
do{
    console.log("angka: " + z);
    z++;
} while (z <= 5);

let y = 6;
do{
    console.log("angka: " +y);
    y++;
} while (y <= 5);
//for..of loop
//digunakan untuk mengulang isi array
let fruits = ["apel","jeruk","mangga","markisa","manggis"];
for (let item of fruits) {
    console.log("ini adalah buah " +item);
}
//for..of loop
//digunakan untuk mengulang properti(key)dari object.
let siswa = {
     nama: "Muhammad kevin al fahri", umur: 16, jurusan: "RPL",kelas:"11-TI",Pekerjaan:"petani"
};
for (let key in siswa) {
    console.log(key +":" + siswa[key])
}
