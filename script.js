console.log("好日子商城開張了");

// 點按鈕，換一句歡迎詞
const welcome = document.querySelector("#welcome");
const welcomeButton = document.querySelector("#welcome-btn");

welcomeButton.addEventListener("click", function () {
  welcome.textContent = "今天也歡迎你來逛逛。";
});

// 計算有機蘋果的小計
const productName = "有機蘋果";
const applePrice = 120;
let quantity = 3;
const subtotal = applePrice * quantity;
console.log(`${productName}小計 ${subtotal} 元`);
