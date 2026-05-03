export class Customer {
    constructor(
        public id: string,
        public name: string,
        public email: string,
        public phone: string,
        public address: string,
        public isActive: boolean = true
        //public purchaseHistory: string[] 
    ) {}

    validate() {
        if (!this.id) throw new Error("ID required");
        if (!this.email.includes("@")) throw new Error("Invalid email");
    }
}