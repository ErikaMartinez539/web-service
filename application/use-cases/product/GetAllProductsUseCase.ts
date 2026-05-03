import {ProductRepository} from "../../../domain/repositories/ProductRepository";

export class GetAllProductsUseCase {
    constructor(private readonly repository: ProductRepository) {}

    async execute() {
        const products = await this.repository.findAll();

        return {
                success: true,
                data: products,
        };
    }
}