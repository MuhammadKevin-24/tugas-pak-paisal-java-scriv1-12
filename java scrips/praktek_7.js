// Membuat variabel nama
let nama;
nama = "ayam itu besar";

// ❌ ada salah ketik: harusnya 'length', bukan 'lengs'
console.log('berikut adalah total text :' + nama.length);

// Mengambil potongan string dari index 4 sampai 7 (karena slice akhir tidak termasuk 8)
console.log(nama.slice(4, 8)); // Output: " itu"

// String replace (mengganti kata)
let kalimat = 'saya suka nangis';
console.log(kalimat.replace('nangis', 'pompa')); // Output: "saya suka pompa"

// Ubah string jadi huruf besar
let a = 'monyet';
console.log(a.toLocaleUpperCase()); // Output: "MONYET"

// Ubah string jadi huruf kecil
let b = 'sunan';
console.log(b.toLowerCase()); // Output: "sunan"

// Hilangkan spasi di depan & belakang
let c = '    kambing dan bebek';
console.log(c.trim()); // Output: "kambing dan bebek"

// Pisahkan string jadi array berdasarkan tanda "-"
let d = 'monyet-beruang-bebek';
console.log(d.split("-")); // Output: ["monyet", "beruang", "bebek"]

// Gabungan string dengan variabel
let panggilan = 'kevin';
let umur = 16;
let text = 'Nama saya ' + panggilan + ', umur saya ' + umur;
console.log(text); // Output: "Nama saya kevin, umur saya 16"

// Manipulasi kata
let kata = "ngoding sederhana";
let kata2 = "dan juga menyenangkan";

// 1. Ambil kata "ngoding" → index 0 sampai 6
console.log(kata.slice(0, 7));

// 2. Ambil kata "hana" dari kata "sederhana" → index 13 sampai 16
console.log(kata.slice(13, 17));

// 3. Gabungkan kata dan kata2 jadi satu kalimat
let textt = kata + ' ' + kata2;
console.log(textt);

// 4. Ubah semua huruf jadi besar
console.log(kata.toLocaleUpperCase());
