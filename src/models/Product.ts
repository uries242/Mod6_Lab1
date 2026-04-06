export class Product {
    sku: string;
    name: string
    price: number;

    constructor(name: string, price: number, sku: string) {
        this.name = name;
        this.price = price;
        this.sku = sku;
    }

    //  Method to return a formatted string with the product's details
    displayDetails(): string {
        return `${this.name} costs $${this.price}`;
    } 

    // Method to calculate the final price of the product with 10% tax
    getPriceWithTax(): number {
        return this.price * 1.1; 
    }

}



