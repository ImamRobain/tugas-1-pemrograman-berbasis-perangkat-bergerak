// ============================================================
// SOAL 3 - Bilangan Prima dari NIM
// NIM: 052092369
// 2 digit terakhir = 69 → batas akhir = 69 + 10 = 79
// ============================================================
function adalahPrima(n) {
    if (n < 2)
        return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0)
            return false;
    }
    return true;
}
function cetakBilanganPrima(batas) {
    console.log(`Bilangan Prima dari 1 sampai ${batas}`);
    console.log("=====================================");
    const prima = [];
    for (let i = 2; i <= batas; i++) {
        if (adalahPrima(i)) {
            prima.push(i);
        }
    }
    console.log(prima.join(", "));
}
const batasAkhir = 79; // 2 digit terakhir (69) + 10
cetakBilanganPrima(batasAkhir);
export {};
