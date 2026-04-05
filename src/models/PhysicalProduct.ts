import { Product } from "./Product";

export class PhysicalProduct extends Product {
  weight: number;

  constructor(name: string, price: number, sku: string, weight: number) {
    super(name, price, sku);
    this.weight = weight;
  }

  getPriceWithTax(): number {
    return this.price * 1.1
  }

  get weightInKg(): string {
    return `${this.weight} kg`;
  }
}
