var arr = [3, 7, 2, 8, 10];
let s = 0;
let sc = 0;
let sl = 0;
for (let i = 0; i < arr.length; i++) {
    s += arr[i];
    if (arr[i] % 2 == 0) {
        sc++;
    } else {
        sl++;
    }
}
console.log("Tổng các phần tử trong mảng: " + s);
console.log("Số lượng phần tử chẵn trong mảng: " + sc);
console.log("Số lượng phần tử lẻ trong mảng: " + sl);