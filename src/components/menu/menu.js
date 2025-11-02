import { plusMinusFoodItem } from "../order/order.js";
import { getImageSource } from "../utils/utils.js";

export function showProducts(products) {
	const menu = document.getElementById("food-grid");
	menu.innerHTML = "";
	products.map((item) => menu.appendChild(createFoodItemElement(item)));
}

function createFoodItemElement(foodItem) {
	const foodDiv = document.createElement("div");
	foodDiv.classList.add("food");

	const detailDiv = createDetailDiv(foodItem);
	const totalDiv = document.createElement("div");
	totalDiv.classList.add("detail-total");
	totalDiv.id = "total-" + foodItem.id;
	totalDiv.innerText = foodItem.total + " تومان";

	foodDiv.appendChild(detailDiv);
	foodDiv.appendChild(totalDiv);

	return foodDiv;
}

function createDetailDiv(foodItem) {
	const detailDiv = document.createElement("div");
	detailDiv.classList.add("detail");

	const imageDiv = document.createElement("div");
	imageDiv.classList.add("detail-image");

	const image = document.createElement("img");
	image.src = getImageSource(foodItem.title);
	imageDiv.appendChild(image);

	const colDetailDiv = createColDetailDiv(foodItem);

	detailDiv.appendChild(imageDiv);
	detailDiv.appendChild(colDetailDiv);
	return detailDiv;
}

function createColDetailDiv(foodItem) {
	const colDetailDiv = document.createElement("div");
	colDetailDiv.classList.add("col-detail");

	const titleDiv = document.createElement("div");
	titleDiv.innerText = foodItem.title;

	const priceDiv = document.createElement("div");
	priceDiv.innerText = foodItem.price + " تومان";

	const quantifierDiv = createQuantifierDiv(foodItem);

	colDetailDiv.append(titleDiv, priceDiv, quantifierDiv);
	return colDetailDiv;
}

function createQuantifierDiv(foodItem) {
	const quantifierDiv = document.createElement("div");
	quantifierDiv.classList.add("quantifier");

	const plusDiv = document.createElement("div");
	plusDiv.classList.add("plus-btn");
	plusDiv.id = "plus-" + foodItem.id;
	plusDiv.innerText = "+";
	plusDiv.addEventListener("click", () => plusMinusFoodItem(foodItem, true));

	const countDiv = document.createElement("div");
	countDiv.classList.add("count");
	countDiv.id = "count-" + foodItem.id;
	countDiv.innerText = foodItem.count;

	const minusDiv = document.createElement("div");
	minusDiv.classList.add("minus-btn");
	minusDiv.id = "minus-" + foodItem.id;
	minusDiv.innerText = "-";
	minusDiv.addEventListener("click", () => plusMinusFoodItem(foodItem, false));

	quantifierDiv.append(plusDiv, countDiv, minusDiv);
	return quantifierDiv;
}
