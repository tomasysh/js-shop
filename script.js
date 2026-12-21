const prices = [120, 85, 45];

let cartTotal = 0;
for (let i = 0; i < prices.length; i++) {
  console.log(`現在 Index 是: ${i}`);
  console.log(`現在價格是: ${prices[i]}`);
  cartTotal += prices[i];
  console.log(`現在 cartTotal 是: ${cartTotal}`);
  console.log("====================");
}
