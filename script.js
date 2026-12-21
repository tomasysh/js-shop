const isMember = false;
let shippingFee; // undefined
let subtotal = 450;

if (isMember || subtotal >= 300) {
  shippingFee = 0;
} else {
  shippingFee = 60;
}

const total = subtotal + shippingFee;

console.log(`運費 ${shippingFee} 元，總計 ${total} 元`);
