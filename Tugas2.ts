export {};
// NIM: 052092369
// 2 digit terakhir = 69 → angka awal = 69
// Digit ke-3 dari belakang = 3 → beda/step = 3

function cetakDeretAritmatika(
  start: number,
  step: number,
  jumlah: number,
): void {
  console.log(
    `Deret Aritmatika: start=${start}, step=${step}, jumlah=${jumlah} angka`,
  );
  console.log("===================================================");
  const deret: number[] = [];
  for (let i = 0; i < jumlah; i++) {
    deret.push(start + i * step);
  }
  console.log(deret.join(", "));
}

const start: number = 69;
const step: number = 3;
const jumlah: number = 10;
cetakDeretAritmatika(start, step, jumlah);
