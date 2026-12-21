console.log("好日子商城開張了");

// 點按鈕，換一句歡迎詞
const welcome = document.querySelector("#welcome");
const welcomeButton = document.querySelector("#welcome-btn");

welcomeButton.addEventListener("click", function () {
  console.log("按鈕被點了QQ");
  welcome.textContent = "今天也歡迎你來逛逛。";
});
