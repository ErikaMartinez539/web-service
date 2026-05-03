import { CreateCustomerUseCase } from "../../application/use-cases/customer/CreateCustomerUseCase";
import { GetCustomersUseCase } from "../../application/use-cases/customer/GetCustomersUseCase";
import { GetCustomerByIdUseCase } from "../../application/use-cases/customer/GetCustomerByIdUseCase";
import { UpdateCustomerUseCase } from "../../application/use-cases/customer/UpdateCustomerUseCase";
import { DeleteCustomerUseCase } from "../../application/use-cases/customer/DeleteCustomerUseCase";


export class CustomerController {
    constructor(
        private readonly createCustomer: CreateCustomerUseCase,
        private readonly getAllCustomers: GetCustomersUseCase,
        private readonly getByIdCustomer: GetCustomerByIdUseCase,
        private readonly updateCustomer: UpdateCustomerUseCase,
        private readonly deleteCustomer: DeleteCustomerUseCase
    ) {}

    async getAll() {
        try {
            const customers = await this.getAllCustomers.execute();

            return {
                success: true,
                data: customers
            };
        } catch (error) {
            return this.handleError(error);
        }
    }

    async getById(id: string) {
        try {
            return {
                success: true,
                data: await this.getByIdCustomer.execute(id)
            };
        } catch (error) {
            return this.handleError(error);
        }
    }

    async create(data: any) {
        try {
            this.validateCreate(data);
            return {
                success: true,
                data: await this.createCustomer.execute(data)
            };
        } catch (error) {
            return this.handleError(error);
        }
    }

    async update(id: string, data: any) {
        try {
            return {
                success: true,
                data: await this.updateCustomer.execute(id, data)
            };
        } catch (error) {
            return this.handleError(error);
        }
    }

    async delete(id: string) {
        try {
            return await this.deleteCustomer.execute(id);
        } catch (error) {
            return this.handleError(error);
        }
    }

    private isValidEmail(email: string): boolean {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
    }

    private validateCreate(data: any) {
    if (!data.name || data.name.trim() === "") {
        throw new Error("Name is required");
    }

    if (!data.email || !this.isValidEmail(data.email)) {
        throw new Error("Invalid email");
    }
}

    private handleError(error: any) {
        console.error(error);
        return {
            success: false,
            message: error.message || "Internal Server Error",
        };
    }
}