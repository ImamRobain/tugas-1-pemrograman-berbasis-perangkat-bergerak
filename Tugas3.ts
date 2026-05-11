export {};
// SOAL 3 - Bilangan Prima dari NIM
// NIM: 052092369
// 2 digit terakhir = 69 → batas akhir = 69 + 10 = 79

function adalahPrima(n: number): boolean {
  if (n < 2) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}

function cetakBilanganPrima(batas: number): void {
  console.log(`Bilangan Prima dari 1 sampai ${batas}`);
  console.log("=====================================");
  const prima: number[] = [];
  for (let i = 2; i <= batas; i++) {
    if (adalahPrima(i)) {
      prima.push(i);
    }
  }
  console.log(prima.join(", "));
}

const batasAkhir: number = 79; // 2 digit terakhir (69) + 10
cetakBilanganPrima(batasAkhir);
