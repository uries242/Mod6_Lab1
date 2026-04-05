
import { Product } from "../models/Product"

export function calculateTax(productId: Product): number {
    return productId.price * 1.1;
}