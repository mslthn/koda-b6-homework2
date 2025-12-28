//process.stdin.setEncoding('utf8');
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
        if (menu === "1" || menu.toLowerCase() === "luas lingkaran"){
            //luas lingkaran
            process.stdout.write("Masukkan jari-jari lingkaran: ")
            inputKe = 2
        } else if (menu === "2" || menu.toLowerCase() === "keliling lingkaran"){
            process.stdout.write("Masukkan jari-jari lingkaran: ")
            inputKe = 2
        }
        //console.log("Luas Lingkaran: " + hitungLuas)
    } else if(inputKe === 2){
        //input jari-jari
        //r = Number(input)
        //r = input
        r = Number(input)
        inputKe = 3
    } else if(inputKe === 3){
        //hitung dan tampilkan hasil
        if (menu === "1" || menu.toLowerCase() === "luas lingkaran"){
            const hitungLuas = phi * r * r
            console.log("Luas Lingkaran: " + hitungLuas)
        } else if (menu === "2" || menu.toLowerCase() === "keliling lingkaran"){
            const hitungKeliling = 2 * phi * r
            console.log("Keliling Lingkaran: " + hitungKeliling)
        }
        // console.log("Luas Lingkaran: " + hitungLuas)
        // console.log("Keliling Lingkaran: " + hitungKeliling)
        process.exit();
    }
});