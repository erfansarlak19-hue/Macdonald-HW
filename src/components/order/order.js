import { products } from "../products/products.js";
import { showProducts } from "../menu/menu.js";
import {
	updateProducts,
	updateTotalOrdersAmount,
	resetDiscountAndDiscountInput,
} from "../utils/utils.js";

export function plusMinusFoodItem(foodItem, isPlus) {
	const countDiv = document.getElementById("count-" + foodItem.id);
	const totalDiv = document.getElementById("total-" + foodItem.id);
	let count = +countDiv.innerText;

	count = isPlus ? count + 1 : Math.max(0, count - 1);

	const total = foodItem.price * count;
	countDiv.innerText = count;
	totalDiv.innerText = total;

	foodItem.count = count;
	foodItem.total = total;

	updateProducts(foodItem);
	updateTotalOrdersAmount();
	resetDiscountAndDiscountInput();
}

export function reset() {
	products.forEach((p) => {
		p.count = 0;
		p.total = 0;
	});
	showProducts(products);
	document.getElementById("payable-final-amount").innerText = "0 تومان";
	document.getElementById("total-orders-amount").innerText = "0 تومان";
	document.getElementById("discount").innerText = "0 تومان";
	document.getElementById("service-fee-and-commission").innerText = "0 تومان";
	document.getElementById("discount-input").value = "";
}
