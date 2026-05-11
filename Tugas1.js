"use strict";
// NIM: 052092369
// Digit terakhir NIM = 9 → tinggi segitiga = 9
function cetakSegitiga(tinggi) {
    console.log(`Pola Segitiga dengan tinggi = ${tinggi}`);
    console.log("================================");
    for (let i = 1; i <= tinggi; i++) {
        let baris = "";
        for (let j = 1; j <= i; j++) {
            baris += j;
            if (j < i)
                baris += " ";
        }
        console.log(baris);
    }
}
const tinggiSegitiga = 9; // digit terakhir NIM 052092369
cetakSegitiga(tinggiSegitiga);
