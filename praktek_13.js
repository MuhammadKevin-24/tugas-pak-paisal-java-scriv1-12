// Struktur data di javaScript
// strktur data adalah cara kita menyimpan dan mengatur data
// contoh struktur data di javaScript adalah cara lita menyimpan dan mengatur data
// contoh: rak buku, lemari, atau dagtar antrian

// strucktur data di javaScript
// 1. Array
// 2. Object
// 3. Set
// 4. Map

// Array
// array adalah struktur data yang digunakan untuk menyimpan beberapa nilai dalam satu variabel
// array di javaScript di buat dengan tanda kurung siku []
// contoh array
let teman = ["ridho", "galang", "fahri"];
console.log("Initial teman:", teman);
console.log(teman); // output: ['ridho', 'galang', 'fahri']

// mengakses nilai array
console.log("teman[0]:", teman[0]); // output: ridho
console.log("teman[1]:", teman[1]); // output: galang
console.log("teman[2]:", teman[2]); // output: fahri
console.log("teman.length:", teman.length); // output: 3
teman.push("BAMBANG");
console.log("After push BAMBANG:", teman);

// menambahkan nilai array
teman.push("budi");
console.log("After push budi:", teman);
teman.unshift("BAMBANG");
console.log("After unshift BAMBANG:", teman);
teman[2] = "siti";
console.log("After changing index 2 to siti:", teman);
// menghapus nilai array
teman.pop("BAMBANG");
console.log("After pop BAMBANG:", teman);
teman.shift();
console.log("After shift:", teman);
teman.splice(1, 1);
console.log("After splice(1,1):", teman);
// menghapus semua nilai array
teman = ["amir, budi, cici"];
console.log("After reassign teman:", teman); // output: []
// atau
teman.length = 0;
console.log("After setting length to 0:", teman); // output: []
// atau
teman.splice(0, teman.length);
console.log("After splice all:", teman); // output: []


// Object
// object adalah struktur data yang digunakan untuk menyimpan beberapa nilai dalam satu variabel
// object di javaScript di buat dengan tanda kurung kurawal {}
// contoh object
let mahasiswa = {
  nama: "kevin",
  umur: 20,
  jurusan: "teknik informatika",
};
console.log(mahasiswa); // output: { nama: 'ridho', umur: 20, jurusan: 'teknik informatika' }
// mengakses nilai object
console.log(mahasiswa.nama); // output: ridho
console.log(mahasiswa["umur"]); // output: 20
// menambahkan nilai object
mahasiswa.alamat = "medan";
console.log(mahasiswa); // output: { nama: 'ridho', umur: 20, jurusan: 'teknik informatika', alamat: 'jakarta' }
// menghapus nilai object
delete mahasiswa.jurusan;
console.log(mahasiswa); // output: { nama: 'ridho', umur: 20, alamat: 'medan' }
// menghapus semua nilai object
mahasiswa = {};
console.log(mahasiswa); // output: {}
// atau
for (let key in mahasiswa) {
  delete mahasiswa[key];
}
console.log(mahasiswa); // output: {}
// atau
mahasiswa = null;
console.log(mahasiswa); // output: null
// Set
// set adalah struktur data yang digunakan untuk menyimpan beberapa nilai dalam satu variabel
// set di javaScript di buat dengan kata kunci new Set()
// contoh set
let angka = new Set([1, 2, 3, 4, 5]);
console.log(angka);
// output: Set(5) { 1, 2, 3, 4, 5 }
// mengakses nilai set
console.log(angka.has(3)); // output: true
console.log(angka.has(6)); // output: false
// menambahkan nilai set
angka.add(6);
console.log(angka); // output: Set(6) { 1, 2, 3, 4, 5, 6 }
// menghapus nilai set
angka.delete(4);
console.log(angka); // output: Set(5) { 1, 2, 3, 5, 6 }
// menghapus semua nilai set
angka.clear();
console.log(angka); // output: Set(0) {}
// Map
// map adalah struktur data yang digunakan untuk menyimpan beberapa nilai dalam satu variabel
// map di javaScript di buat dengan kata kunci new Map()
// contoh map
let siswa = new Map();
siswa.set("nama", "kevin ");
siswa.set("umur", 20);
siswa.set("jurusan", "teknik informatika");
console.log(siswa);
// output: Map(3) { 'nama' => 'ridho', 'umur' => 20, 'jurusan' => 'teknik informatika' }
// mengakses nilai map
console.log(siswa.get("nama")); // output: ridho
console.log(siswa.get("umur"));
// output: 20
// menambahkan nilai map
siswa.set("alamat", "medan");
console.log(siswa);
// output: Map(4) { 'nama' => 'ridho', 'umur' => 20, 'jurusan' => 'teknik informatika', 'alamat' => 'jakarta' }
// menghapus nilai map
siswa.delete("jurusan");
console.log(siswa);
// output: Map(3) { 'nama' => 'ridho', 'umur' => 20, 'alamat' => 'medAN' }
// menghapus semua nilai map
siswa.clear();
console.log(siswa); // output: Map(0) {}
// penutup
// struktur data adalah cara kita menyimpan dan mengatur data
// contoh struktur data di javaScript adalah array, object, set, dan map
// kita bisa memilih struktur data yang sesuai dengan kebutuhan kita
// semoga bermanfaat


let angka1 = [1, 2, 3, 4, 5,6,7,8,9,10];
console.log(angka1); // output: [1,2,3,4,5]
genap = angka1.filter(function(angka1) {
  return angka1 % 2 === 0;
});
console.log(genap); // output: [2, 4]

ganjil = angka1.filter(function(angka1) {
  return angka1 % 2 !== 0;
});
console.log(ganjil); // output: [1, 3] [5]

// method include Java script
let buah1 = ['jambu', 'rambutan', 'mangga', 'pisang'];
var cek = buah1.includes('mangga');
console.log(cek); // output: true
console.log(buah1)

buah1.splice(1,2);
console.log(buah1); // output: ['jambu', 'pisang']

buah1[3]= 'bubuhaaha';
console.log(buah1); // output: ['jambu', 'pisang', 'semangka']

let laptop = ['asus', 'acer', 'lenovo', 'dell'];
console.log(laptop); // output: ['asus', 'acer', 'lenovo', 'dell']

// ini cara replace
laptop[2] = 'hp';
console.log(laptop); // output: ['asus', 'acer', 'hp', 'dell']