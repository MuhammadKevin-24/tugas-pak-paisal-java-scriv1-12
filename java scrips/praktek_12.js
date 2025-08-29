//1.buatlah perulangan yang menampilkan bilangan genap
console.log("ini adalah bilangan genap")
 for(let a = 1; a <= 20; a++){
    if(a%2===0){
        console.log(a);
    }
 }
//2.buatlah perulangan yang menampilkan bilangan ganjil
console.log("ini adalah bilangan ganjil ")
for(let b = 1; b <= 20; b++){
    if(b%2!==0){
        console.log(+b);
    }
 }
//3.buatlah perulangan yang menampilkan nama-nama teman kalian dari array minimal 3
console.log("ini perulangan nama teman")
const namateman=[
    "sunan",
    "raju",
    "donok",
    "adi",
    "amir",
];
namateman.forEach((nama)=>{
    console.log(nama);
})
//4. bintang pola 5 kebawah
console.log("ini bintang pola 5 kebawah")
for(let c=0;c<5;c++){
    let baris="";
    {
        baris+="*";
    }
    console.log(baris);
}
//5.bintang pola segitiga keatas

console.log("bintang pola segitiga keatas")
let tinggi1 = 5;

for (let d= tinggi1; d >= 1; d--) {
  let baris = "";
  for (let g= 1; g <= d; g++) {
    baris += "*";
  }
  console.log(baris);
}

//6.bintang pola segitiga menurun
let tinggi = 5;
console.log("ini bintang pola segitiga menurun")
for (let f = 1; f <= tinggi; f++) {
  let baris = "";
  for (let h = 1; h <= f; h++) {
    baris += "*";
  }
  console.log(baris);
}

//7.bintang pola 5x5 kebawah
console.log("bintang pola 5x5")
for(let i=0;i<5;i++){
    let baris="";
    for (let j = 0; j<5; j++){
        baris+="*";
    }
    console.log(baris);
}