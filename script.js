function calcSubtotal(price, quantity) {
  return price * quantity;
}

function formatPrice(amount) {
  return `${amount} 元`;
}

// console.log(formatPrice(calcSubtotal(10, 2)));

const applePrice = calcSubtotal(10, 2);
console.log(formatPrice(applePrice));
