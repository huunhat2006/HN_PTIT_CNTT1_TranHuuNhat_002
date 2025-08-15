"use strict";
class Customer {
    constructor(name, email, phone) {
        this.id = ++Customer.lastId;
        this.name = name;
        this.email = email;
        this.phone = phone;
    }
    getDetails() {
        alert(`${this.id}: Tên: ${this.name} - Email: ${this.email} - Phone: ${this.phone}`);
    }
}
Customer.lastId = 0;
class Pet {
    constructor(type, price, isAvailable) {
        this.id = ++Customer.lastId;
        this.type = type;
        this.price = price;
        this.isAvailable = isAvailable;
    }
    sell() {
        this.isAvailable = false;
        return this.isAvailable;
    }
    restock() {
        this.isAvailable = true;
        return this.isAvailable;
    }
}
Pet.lastId = 0;
class Dog extends Pet {
    calculateTotalPrice() {
        throw new Error("Method not implemented.");
    }
    constructor(type, price, isAvailable) {
        super(type, price, isAvailable);
    }
    getSpecialCareInstructions() {
        return `"Dắt đi dạo hằng ngày", "Tiêm phòng định kỳ"`;
    }
    getOriginInfo() {
        return `Chó thuần chủng, trại nhân giống uy tín`;
    }
}
class Cat extends Pet {
    calculateTotalPrice() {
        throw new Error("Method not implemented.");
    }
    getSpecialCareInstructions() {
        return `"Dọn khay cát thường xuyên", "Tiêm phòng định kỳ"`;
    }
    getOriginInfo() {
        return `Mèo nhà lai, thân thiện`;
    }
}
class Bird extends Pet {
    calculateTotalPrice() {
        throw new Error("Method not implemented.");
    }
    getSpecialCareInstructions() {
        return `"Cho ăn hạt và trái cây", "Giữ lồng sạch sẽ"`;
    }
    getOriginInfo() {
        return `Nhập khẩu từ vùng nhiệt đới`;
    }
}
class Sale {
    constructor(customer, pet, quantity, totalPrice) {
        this.saleId = ++Sale.lastId;
        this.customer = customer;
        this.pet = pet;
        this.quantity = quantity;
        this.totalPrice = totalPrice;
    }
    getDetails() {
        alert(`${this.saleId}\n
            Tên khách hàng: ${this.customer.name} - Email: ${this.customer.email} - Phone: ${this.customer.phone}\n
            Loại Thú cưng: ${this.pet.type} -Số lượng: ${this.quantity} - Tổng giá: ${this.quantity * this.pet.price}`);
    }
}
Sale.lastId = 0;
class PetShop {
    constructor() {
        this.pets = [];
        this.customers = [];
        this.sales = [];
        // public listAvailablePets(): void {
        //     let info = this.pets.filter(p => p. > 0)
        //         .map(p => p.getPetsInfo())
        //         .join("\n");
        //     alert(info || "Không có sản phẩm");
        // }
    }
    addProduct(pet) {
        this.pets.push(pet);
    }
    addCustomer(name, email, phone) {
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
    restockPet(petId) {
        const index = this.pets.findIndex(p => p.id === petId);
        if (index >= 0) {
            this.pets[index].isAvailable = true;
        }
    }
}
const petShop = new PetShop;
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
Chọn:`);
        if (choice === null)
            break;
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
                }
                else if (type === "2") {
                    petShop.addProduct(new Cat(type, price, isAvailable));
                }
                else if (type === "3") {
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
runMenu();
