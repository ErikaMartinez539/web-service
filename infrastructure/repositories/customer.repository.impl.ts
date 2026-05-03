//--- customer.repository.impl.ts
import { eq } from "drizzle-orm";
import { db } from "../database/connection";
import { customers } from "../database/schema";
import type { CustomerRepository } from "../../domain/repositories/CustomerRepository";
import { Customer } from "../../domain/entities/Customer";

export class CustomerRepositoryImpl implements CustomerRepository {

    async create(customer: Customer): Promise<Customer> {
        const [result] = await db.insert(customers).values({
            id: customer.id,
            name: customer.name,
            email: customer.email,
            phone: customer.phone,
            address: customer.address,
            isActive: customer.isActive
        });

        return new Customer(
            customer.id,
            customer.name,
            customer.email,
            customer.phone,
            customer.address,
            customer.isActive
        );
    }

    async findAll(): Promise<Customer[]> {
        const result = await db.select().from(customers);

        return result.map(this.toDomain);
    }

    async findById(id: string): Promise<Customer | null> {
        const [result] = await db
            .select()
            .from(customers)
            .where(eq(customers.id, id));

        return result ? this.toDomain(result) : null;
    }

    async update(id: string, data: Partial<Customer>): Promise<Customer> {
        await db
            .update(customers)
            .set({
                name: data.name,
                email: data.email,
                phone: data.phone,
                address: data.address,
                isActive: data.isActive
            })
            .where(eq(customers.id, id));

        const updated = await this.findById(id);

        if (!updated) {
            throw new Error("Customer not found after update");
        }

        return updated;
    }

    async delete(id: string): Promise<void> {
        await db.delete(customers).where(eq(customers.id, id));
    }

    private toDomain(row: any): Customer {
        return new Customer (
            row.id,
            row.name,
            row.email,
            row.phone,
            row.address,
            row.isActive
            //purchaseHistory: [], 
        );
    }
}

