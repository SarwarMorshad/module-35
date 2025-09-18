const products = [
  { name: "laptop", price: 32000, brand: "lenovo", color: "silver" },
  { name: "phone", price: 7000, brand: "iphone", color: "golden" },
  { name: "watch", price: 3000, brand: "casio", color: "black" },
  { name: "sunglass", price: 300, brand: "ribon", color: "yellow" },
  { name: "camera", price: 9000, brand: "canon", color: "gray" },
  { name: "speaker", price: 3000, brand: "sony", color: "black" },
  { name: "headphone", price: 3000, brand: "sony", color: "red" },
];

// 1. Return an array of products price only
const prices = products.map((product) => product.price);
// console.log(prices);

// 2. Return an array of products which Brand is sony
const sonyProducts = products.filter((product) => product.brand === "sony");
// console.log(sonyProducts);

// 3. Return an object of product which name is speaker
const speaker = products.find((product) => product.name === "speaker");
// console.log(speaker);

// 4. Return All object which name brand is sony
const sonyAll = products.filter((product) => product.brand === "sony");
console.log(sonyAll);
