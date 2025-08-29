let a = "senin"; // variabel a bernilai "senin"

switch (a) {
    case "senin":
        console.log("hari kerja"); 
        // Karena tidak ada 'break', program akan lanjut ke case berikutnya

    case "sabtu":
        console.log("kerja bakti"); 
        // Lanjut lagi ke case berikutnya (karena tidak ada 'break')

    case "minggu":
        console.log("libur kerja"); 
        // Setelah ini selesai, switch berakhir
}
