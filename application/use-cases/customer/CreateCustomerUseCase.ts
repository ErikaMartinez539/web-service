import type { CustomerRepository } from "../../../domain/repositories/CustomerRepository";
import { Customer } from "../../../domain/entities/Customer";

export class CreateCustomerUseCase {
    constructor(private repository: CustomerRepository) {}

    async execute(customer: Customer) : Promise<Customer> {
        if (!customer.name) {
            throw new Error("Customer name is required");
        }

        if (!customer.email) {
            throw new Error("Customer email is required");
        }

        if (!customer.phone) {
            throw new Error("Customer phone is required");
        }

        if (!customer.address) {
            throw new Error("Customer addres is required");
        }

        const newCustomer = new Customer(
            customer.id,
            customer.name,
            customer.email,
            customer.phone,
            customer.address,
            customer.isActive
        );

        return this.repository.create(newCustomer);
    }
}