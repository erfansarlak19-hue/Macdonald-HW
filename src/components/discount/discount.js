import { updatePayableFinalAmount } from "../utils/utils.js";

export function applyDiscount() {
	const discountInput = document.getElementById("discount-input");
	const discountDiv = document.getElementById("discount");
	switch (discountInput.value) {
		case "gold":
			calculateDiscount(0.2);
			break;
		case "silver":
			calculateDiscount(0.15);
			break;
		case "bronze":
			calculateDiscount(0.1);
			break;
		default:
			discountDiv.innerText = "شامل تخفیف نمی شوید";
	}
}

export function calculateDiscount(rate) {
	const payableFinalAmountDiv = document.getElementById("payable-final-amount");
	const matches = payableFinalAmountDiv.innerText.match(/(\d+)/);
	const payableFinalAmount = matches ? +matches[0] : 0;

	const discountDiv = document.getElementById("discount");
	const discount = payableFinalAmount * rate;

	discountDiv.innerText = discount;
	payableFinalAmountDiv.innerText = payableFinalAmount - discount;
}
