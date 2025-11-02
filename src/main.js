import { products } from "./components/products/products.js";
import { showProducts } from "./components/menu/menu.js";
import { applyDiscount } from "./components/discount/discount.js";
import { reset } from "./components/order/order.js";

showProducts(products);

document.getElementById("tick").addEventListener("click", applyDiscount);
document.getElementById("reservation").addEventListener("click", reset);
