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

// 判斷運費：會員或滿 300 元免運
const isMember = false;
let shippingFee;
if (isMember || subtotal >= 300) {
  shippingFee = 0;
} else {
  shippingFee = 60;
}
const total = subtotal + shippingFee;
console.log(`運費 ${shippingFee} 元，總計 ${total} 元`);

// 三樣商品一起算
const productNames = ["有機蘋果", "洗碗精", "綠茶"];
const prices = [120, 85, 45];
let cartTotal = 0;
for (let i = 0; i < prices.length; i++) {
  cartTotal += prices[i];
}
console.log(`三樣商品合計 ${cartTotal} 元`);

// 用 DOM 更新購物車數量與公告
const cartBadge = document.querySelector(".badge");
cartBadge.textContent = prices.length;

const notice = document.createElement("p");
notice.classList.add("home-card");
notice.textContent = `本週${prices.length}樣商品合計 ${cartTotal} 元`;

document.querySelector("main").appendChild(notice);

const TO_ADD_POINTS = 2;
const $pointBadge = document.querySelector("#point-badge");
const $pointButton = document.querySelector("#point-btn");
let points = 0;

function addPoints(n) {
  points += n;
  $pointBadge.textContent = points;
}

$pointButton.addEventListener("click", () => {
  addPoints(TO_ADD_POINTS);
});
