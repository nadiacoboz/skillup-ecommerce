import { Product } from "../domain/product";
import { mapProductDTOToDomain } from "../domain/ProductMapper";
import { getAllProducts } from "./ProductReporitory";

export async function getProducts(): Promise<Product[]> {
    const productDTOs = await getAllProducts();
    
    return productDTOs
        .filter(p=> p.isActive)
        .map(mapProductDTOToDomain);
}
