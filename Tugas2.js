// NIM: 052092369
// 2 digit terakhir = 69 → angka awal = 69
// Digit ke-3 dari belakang = 3 → beda/step = 3
function cetakDeretAritmatika(start, step, jumlah) {
    console.log(`Deret Aritmatika: start=${start}, step=${step}, jumlah=${jumlah} angka`);
    console.log("===================================================");
    const deret = [];
    for (let i = 0; i < jumlah; i++) {
        deret.push(start + i * step);
    }
    console.log(deret.join(", "));
}
const start = 69; // 2 digit terakhir NIM 052092369
const step = 3; // digit ke-3 dari belakang NIM 052092369
const jumlah = 10;
cetakDeretAritmatika(start, step, jumlah);
export {};
