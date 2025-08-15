class Customer {
    static lastId = 0;
    id: number;
    name: string;
    email: string;
    phone: string;

    constructor(name: string, email: string, phone: string) {
        this.id = ++Customer.lastId
        this.name = name;
        this.email = email;
        this.phone = phone;
    }

    public getDetails(): void {
        alert(`${this.id}: Tên: ${this.name} - Email: ${this.email} - Phone: ${this.phone}`);
    }
}

abstract class Pet {
    static lastId = 0;
    id: number;
    type: string;
    price: number;
    isAvailable: boolean;

    constructor(type: string, price: number, isAvailable: boolean) {
        this.id = ++Customer.lastId
        this.type = type;
        this.price = price;
        this.isAvailable = isAvailable;
    }

    public sell(): boolean {
        this.isAvailable = false;
        return this.isAvailable;
    }

    public restock(): boolean {
        this.isAvailable = true;
        return this.isAvailable;
    }

    abstract calculateTotalPrice(): number;

    abstract getSpecialCareInstructions(): string;

    abstract getOriginInfo(): string
}

class Dog extends Pet {
    calculateTotalPrice(): number {
        throw new Error("Method not implemented.");
    }
    constructor(type: string, price: number, isAvailable: boolean) {
        super(type, price, isAvailable);
    }
    public getSpecialCareInstructions(): string {
        return `"Dắt đi dạo hằng ngày", "Tiêm phòng định kỳ"`
    }

    public getOriginInfo(): string {
        return `Chó thuần chủng, trại nhân giống uy tín`
    }
}

class Cat extends Pet {
    calculateTotalPrice(): number {
        throw new Error("Method not implemented.");
    }
    public getSpecialCareInstructions(): string {
        return `"Dọn khay cát thường xuyên", "Tiêm phòng định kỳ"`
    }

    public getOriginInfo(): string {
        return `Mèo nhà lai, thân thiện`
    }
}

class Bird extends Pet {
    calculateTotalPrice(): number {
        throw new Error("Method not implemented.");
    }
    public getSpecialCareInstructions(): string {
        return `"Cho ăn hạt và trái cây", "Giữ lồng sạch sẽ"`
    }

    public getOriginInfo(): string {
        return `Nhập khẩu từ vùng nhiệt đới`
    }
}

class Sale {
    static lastId = 0;
    saleId: number;
    customer: Customer;
    pet: Pet;
    quantity: number;
    totalPrice: number;

    constructor(customer: Customer, pet: Pet, quantity: number, totalPrice: number) {
        this.saleId = ++Sale.lastId
        this.customer = customer;
        this.pet = pet;
        this.quantity = quantity;
        this.totalPrice = totalPrice;
    }

    public getDetails(): void {
        alert(`${this.saleId}\n
            Tên khách hàng: ${this.customer.name} - Email: ${this.customer.email} - Phone: ${this.customer.phone}\n
            Loại Thú cưng: ${this.pet.type} -Số lượng: ${this.quantity} - Tổng giá: ${this.quantity * this.pet.price}`);
    }
}

class PetShop {
    pets: Pet[] = []
    customers: Customer[] = []
    sales: Sale[] = []
    findEntityById: any;

    public addProduct(pet: Pet): void {
        this.pets.push(pet);
    }

    public addCustomer(name: string, email: string, phone: string): void {
        const customer = new Customer(name, email, phone);
        this.customers.push(customer);
    }

    // public sellPet(customerId: number, petId: number, quantity: number): Sale | null {
    //     const customer = this.findEntityById(this.customers, customerId);
    //     if (!customer) {
    //         alert("không tìm thấy id khách hàng")
    //         return null
    //     }
    //     const pet = this.findEntityById(this.pets, petId);
    //     if (!pet) {
    //         alert("không tìm thấy id thú cưng")
    //         return null
    //     }

    //     const sale = new Sale(customer);



        
    //     return sale
    // }

    public restockPet(petId: number): void {
        const index = this.pets.findIndex(p => p.id === petId);
        if (index >= 0) {
            this.pets[index].isAvailable = true;
        }
    }
    // public listAvailablePets(): void {
    //     let info = this.pets.filter(p => p. > 0)
    //         .map(p => p.getPetsInfo())
    //         .join("\n");
    //     alert(info || "Không có sản phẩm");
    // }
}

const petShop = new PetShop
function runMenu() {
    while (true) {
        const choice = prompt(`
1.Thêm khách hàng mới
2.Thêm thú cưng mới 
3.Bán thú cưng 
4.Nhập lại hàng
5.Hiển thị danh sách thú còn hàng
6.Hiển thị danh sách giao dịch của một khách hàng
7.Tính và hiển thị tổng doanh thu
8.Đếm số lượng từng loại thú
9.Tìm kiếm và hiển thị thông tin bằng mã định danh 
10.Hiển thị hướng dẫn chăm sóc và nguồn gốc thú
11.Thoát chương trình. (5đ)
Chọn:`)

        if (choice === null) break;

        switch (choice) {
            case "1":
                const cname = prompt("Tên khách hàng: ") || "";
                const email = prompt("Email: ") || "";
                const phone = prompt("Địa chỉ: ") || "";
                petShop.addCustomer(cname, email, phone);
                alert("Đã thêm khách hàng!");
                break;

            case "2":
                const type = prompt("1.Dog\n2. Cat \n3. Bird\nChọn loại: ");
                const price = parseFloat(prompt("Giá: ") || "0");
                const isAvailable = true;
                if (type === "1") {
                    petShop.addProduct(new Dog(type, price, isAvailable));
                } else if (type === "2") {
                    petShop.addProduct(new Cat(type, price, isAvailable));
                } else if (type === "3") {
                    petShop.addProduct(new Bird(type, price, isAvailable));
                }
                alert("Đã thêm sản phẩm!");
                break;

            case "3":

                break;

            case "4":

                break;

            case "11":
                alert("Kết thúc chương trình!");
                return;

            default:
                alert("Lựa chọn không hợp lệ!");

        }

    }
}

runMenu()