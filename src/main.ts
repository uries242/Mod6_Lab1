import { PhysicalProduct } from "./models/PhysicalProduct";
import { DigitalProduct } from "./models/DigitalProduct";

const keyboard = new PhysicalProduct("Mechanical Keyboard", 120, "KB-001", 1.2)
const ebook = new DigitalProduct("JavaScript For Dummies", 25, "EB-001", 5)

const products = [keyboard, ebook]


for (const product of products) {
    console.log(`Name: ${product.name}`);
    console.log(`SKU: ${product.sku}`);
    console.log(`Base Price: $${product.price}`);
    console.log(`Price with Tax: $${product.getPriceWithTax()}`);
    console.log("-----------");
}