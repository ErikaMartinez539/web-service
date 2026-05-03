import { Product } from "../../../domain/entities/Product";
import {ProductRepository} from "../../../domain/repositories/ProductRepository";

export class CreateProductUseCase {
    constructor(private readonly repository: ProductRepository) {}

    async execute(data: any) {
        if (!data.description) {
            throw new Error("Description is required");
        }

        if (data.price < 0) {
            throw new Error("Price must be >= 0");
        }

        if (data.stock < 0) {
            throw new Error("Stock must be >= 0");
        }
        const product = new Product(
            data.code ?? null,
            data.name,
            data.description,
            data.category,
            data.price,
            data.stock,
            data.taxable
        );
        await this.repository.create(product);
        return {
                success: true,
                data: product,
        };
    }
}