import { Product } from "./Product";

export class DigitalProduct extends Product {
  fileSize: number; // in MB

  constructor(name: string, price: number, sku: string, fileSize: number) {
    super(name, price, sku);
    this.fileSize = fileSize;
  }

  getPriceWithTax(): number {
    return this.price;
  }

  get formattedFileSize(): string {
    return `${this.fileSize}MB `;
  }
}
