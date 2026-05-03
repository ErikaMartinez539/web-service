//--- server.ts
import { Elysia } from "elysia";
// products
import { productRoutes } from "./interfaces/routes/product.routes";
import { ProductController } from "./interfaces/controllers/product.controller";
//customer
import { customerRoutes } from "./interfaces/routes/customer.routes";
import { CustomerController } from "./interfaces/controllers/customer.controller";

// repo
import { ProductRepositoryImpl } from "./infrastructure/repositories/product.repository.impl";
import { CustomerRepositoryImpl } from "./infrastructure/repositories/customer.repository.impl";

// --- use cases/products
import { GetAllProductsUseCase } from "./application/use-cases/product/GetAllProductsUseCase";
import { GetProductByCodeUseCase } from "./application/use-cases/product/GetProductByCodeUseCase";
import { CreateProductUseCase } from "./application/use-cases/product/CreateProductUseCase";
import { UpdateProductUseCase } from "./application/use-cases/product/UpdateProductUseCase";
import { DeleteProductUseCase } from "./application/use-cases/product/DeleteProductUseCase";

// --- use cases/customers
import { CreateCustomerUseCase } from "./application/use-cases/customer/CreateCustomerUseCase";
import { GetCustomersUseCase } from "./application/use-cases/customer/GetCustomersUseCase";
import { GetCustomerByIdUseCase } from "./application/use-cases/customer/GetCustomerByIdUseCase";
import { UpdateCustomerUseCase } from "./application/use-cases/customer/UpdateCustomerUseCase";
import { DeleteCustomerUseCase } from "./application/use-cases/customer/DeleteCustomerUseCase";

const server = new Elysia();

// 🔹 Repository
const productRepository = new ProductRepositoryImpl();
const customerRepository = new CustomerRepositoryImpl();

// 🔹 UseCases
const getAllProducts = new GetAllProductsUseCase(productRepository);
const getByCodeProduct = new GetProductByCodeUseCase(productRepository);
const createProduct = new CreateProductUseCase(productRepository);
const updateProduct = new UpdateProductUseCase(productRepository);
const deleteProduct = new DeleteProductUseCase(productRepository);

const getAllCustomers = new GetCustomersUseCase(customerRepository);
const getByIdCustomer = new GetCustomerByIdUseCase(customerRepository);
const createCustomer = new CreateCustomerUseCase(customerRepository);
const updateCustomer = new UpdateCustomerUseCase(customerRepository);
const deleteCustomer = new DeleteCustomerUseCase(customerRepository);

// 🔹 Controller 
const productController = new ProductController(
    createProduct,
    getAllProducts,
    getByCodeProduct,
    updateProduct,
    deleteProduct
);

const customerController = new CustomerController(
    createCustomer,
    getAllCustomers,
    getByIdCustomer,
    updateCustomer,
    deleteCustomer
);

// 🔹 Routes
server.use((app) => productRoutes(app, productController));

server.use((app) => customerRoutes(app, customerController));

server.listen(3000);

console.log("Server running on http://localhost:3000");
