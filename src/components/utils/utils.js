import { products } from "../products/products.js";

export function updateProducts(foodItem) {
	const index = products.findIndex((p) => p.id === foodItem.id);
	if (index > -1) products[index] = { ...foodItem };
}

export function updateTotalOrdersAmount() {
	const totalOrdersAmount = document.getElementById("total-orders-amount");
	const sumOfTotal = products.reduce((acc, curr) => acc + curr.total, 0);
	totalOrdersAmount.innerText = sumOfTotal + " تومان";

	const serviceFee = updateServiceFeeAndCommission(sumOfTotal);
	updatePayableFinalAmount(serviceFee + sumOfTotal);
}

export function updateServiceFeeAndCommission(sum) {
	const el = document.getElementById("service-fee-and-commission");
	const amount = sum * 0.09;
	el.innerText = amount + " تومان";
	return amount;
}

export function updatePayableFinalAmount(sum) {
	const el = document.getElementById("payable-final-amount");
	el.innerText = sum + " تومان";
}

export function getImageSource(title) {
	const src = "./src/assets/images/";
	if (title.includes("همبرگر")) return src + "burger.jpg";
	if (title.includes("سیب زمینی")) return src + "french_fries.png";
	if (title.includes("سالاد")) return src + "salad.png";
	if (title.includes("نوشابه")) return src + "soda.png";
}

export function resetDiscountAndDiscountInput() {
	document.getElementById("discount").innerText = "0 تومان";
	document.getElementById("discount-input").value = "";
}
