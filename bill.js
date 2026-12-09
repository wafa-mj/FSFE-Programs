let p = 500;
let q = 7;
let a = p * q;
let d = 0;
if (a > 3000) {
 d = a * 20 / 100;
} else if (a > 2000) {
d = a * 10 / 100;
}
let t = a - d;
console.log("PRODUCT PRICE= " + p);
console.log("PRODUCT QUANTITY= " + q);
console.log("PRODUCT AMOUNT= " + a);
console.log("DISCOUNT= " + d);
console.log("TOTAL AMOUNT= " + t);
