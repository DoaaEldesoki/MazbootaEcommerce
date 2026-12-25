import { findProduct } from "./products";

export const DELIVERY_FEE = 100;

// Products that are announced but cannot be ordered yet (set in products.js).
export const isOutOfStock = (id) => Boolean(findProduct(id)?.outOfStock);

export const NOTIFY_URL = "https://www.facebook.com/mazbootaPage";

// Set to true only after apps-script/order-confirmations.gs is installed and
// tested: the receipt screen tells the customer what was sent to them.
export const CONFIRMATIONS = { email: false, whatsapp: false };
