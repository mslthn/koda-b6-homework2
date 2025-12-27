let temp = 0
let tempSource = ''
let convertTo = ''
let result = 0
let inputKe = 1

process.stdout.write("Program Konversi Suhu\n")
process.stdout.write("Masukkan satuan suhu awal (C/R/F/K): ")
process.stdin.on('data', (data) => {
    let input = data.toString().trim();
    //console.log(`Anda Memilih ${tempSource.toString()}`);
    if(inputKe === 1){
        tempSource = input
        inputKe = 2
        process.stdout.write("Masukkan nilai suhu: ")
    } else if(inputKe === 2){
        temp = input
        temp = Number(temp)
        inputKe = 3
        process.stdout.write("Masukkan satuan suhu tujuan (C/R/F/K): ")
    }else if(inputKe === 3){
        convertTo = input
        console.log(`Anda ingin mengkonversi ke ${convertTo}`);

        if (tempSource === 'C' && convertTo === 'R') {
            result = temp * 4/5
            console.log("Konversi C ke R")
        } else if(tempSource === 'C' && convertTo === 'F'){
            result = (temp * 9/5) + 32    
        } else if (tempSource === 'C' && convertTo === 'K') {
            result = temp + 273
        } else if (tempSource === 'R' && convertTo === 'C') {
            result = temp * 5/4
        } else if (tempSource === 'R' && convertTo === 'F') {
            result = (temp * 9/4) + 32
        } else if (tempSource === 'R' && convertTo === 'K') {
            result = (temp * 5/4) + 273
        } else if (tempSource === 'F' && convertTo === 'C') {
            result = (temp - 32) * 5/9
        } else if (tempSource === 'F' && convertTo === 'R') {
            result = (temp - 32) * 4/9
        } else if (tempSource === 'F' && convertTo === 'K') {
            result = (temp - 32) * 5/9 + 273
        } else if (tempSource === 'K' && convertTo === 'C') {
            result = temp - 273
        } else if (tempSource === 'K' && convertTo === 'R') {
            result = 4/5 * (temp-273)
        } else if (tempSource === 'K' && convertTo === 'F') {
            result = (temp - 273) * 9/5 + 32
        } else {
            console.log("Satuan tidak dikenali")
        }
        console.log(temp, tempSource,"=", result, convertTo);
        process.exit();
    }
});