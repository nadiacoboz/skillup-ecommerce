import { Product } from "./product";
import { ProductDTO } from "./ProductDTO";

export function mapProductDTOToDomain(dto: ProductDTO)   : Product {
    return {
        id: dto.id,
        name: dto.name,
        description: dto.description,
        price: dto.price,
        stock: dto.stock,
        imageURL: dto.imageURL,
        isActive: dto.isActive
    }
}