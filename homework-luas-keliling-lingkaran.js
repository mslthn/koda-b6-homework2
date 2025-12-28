let menu = ''
let r = 0
let phi = 3.14
let result = 0
let inputKe = 1

console.log("Program Hitung Luas dan Keliling Lingkaran")
console.log("Pilih Menu: ")
console.log("1. Luas Lingkaran")
console.log("2. Keliling Lingkaran")
process.stdout.write("Masukkan pilihan: ")
process.stdin.on('data', (data) => {
    let input = data.toString().trim();
    if(inputKe === 1){
        menu = input
        process.stdout.write("Masukkan jari-jari lingkaran: ")
        inputKe = 2
    } else if(inputKe === 2){
        r = Number(input)
        inputKe = 3
    } else if(inputKe === 3){
        //hitung dan tampilkan hasil
        const hitungLuas = phi * r * r
        const hitungKeliling = 2 * phi * r
        if (menu === "1" || menu.toLowerCase() === "luas lingkaran"){
            console.log("Luas Lingkaran: " + hitungLuas)
        } else if (menu === "2" || menu.toLowerCase() === "keliling lingkaran"){
            console.log("Keliling Lingkaran: " + hitungKeliling)
        }
        process.exit();
    }
});