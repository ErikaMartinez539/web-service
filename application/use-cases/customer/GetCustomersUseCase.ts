import type { CustomerRepository } from "../../../domain/repositories/CustomerRepository";

export class GetCustomersUseCase {
    constructor(private readonly repository: CustomerRepository) {}

    async execute() {
        return await this.repository.findAll();
    }
}