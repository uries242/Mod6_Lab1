export class Product {
    sku: string;
    name: string
    price: number;

    constructor(name: string, price: number, sku: string) {
        this.name = name;
        this.price = price;
        this.sku = sku;
    }
}

// A method that returns a formatted string with the product's details
function displayDetails(productID: Product): string {
    return `${productID.name} costs $${productID.price}`;
} 

// A stand alone method that calculates the final price of the product with tax
function getPriceWithTax(productID:Product): number {
    return productID.price * 1.0; // 10% tax rate
}

