class Vehicle {
    constructor(type, rentalPricePerDay) {
        this.id = Vehicle.nextId++;
        this.type = type;
        this.rentalPricePerDay = rentalPricePerDay;
        this.isAvailable = true;
    }
    rent() {
        this.isAvailable = false;
    }
    returnVehicle() {
        this.isAvailable = true;
    }
}
Vehicle.nextId = 1;
class Car extends Vehicle {
    constructor(price) {
        super('Car', price);
    }
    calculateRentalCost(days) {
        return this.rentalPricePerDay * days;
    }
    getFeatures() {
        return ['Điều hòa', 'GPS dẫn đường'];
    }
    getInsurancePolicy() {
        return 'Bảo hiểm toàn diện, miễn thường $500';
    }
}
class Motorcycle extends Vehicle {
    constructor(price) {
        super('Motorcycle', price);
    }
    calculateRentalCost(days) {
        return this.rentalPricePerDay * days;
    }
    getFeatures() {
        return ['Mũ bảo hiểm đi kèm'];
    }
    getInsurancePolicy() {
        return 'Bảo hiểm trách nhiệm dân sự cơ bản';
    }
}
class Truck extends Vehicle {
    constructor(price) {
        super('Truck', price);
    }
    calculateRentalCost(days) {
        return this.rentalPricePerDay * days;
    }
    getFeatures() {
        return ['Thùng hàng lớn', 'Bửng nâng thủy lực'];
    }
    getInsurancePolicy() {
        return 'Bảo hiểm hàng hóa và phương tiện thương mại';
    }
}
class Customer {
    constructor(name, email, phone) {
        this.id = Customer.nextId++;
        this.name = name;
        this.email = email;
        this.phone = phone;
    }
    getDetails() {
        return `ID: ${this.id}, Name: ${this.name}, Email: ${this.email}, Phone: ${this.phone}`;
    }
}
Customer.nextId = 1;
class Rental {
    constructor(customer, vehicle, days) {
        this.rentalId = Rental.nextId++;
        this.customer = customer;
        this.vehicle = vehicle;
        this.days = days;
        this.totalCost = vehicle.calculateRentalCost(days);
    }
    getDetails() {
        return `Rental ID: ${this.rentalId}, Customer: ${this.customer.name}, Vehicle: ${this.vehicle.type}, Days: ${this.days}, Total Cost: ${this.totalCost}`;
    }
}
Rental.nextId = 1;
function searchById(list, id) {
    return list.find(item => item.id === id);
}
class RentalAgency {
    constructor() {
        this.vehicles = [];
        this.customers = [];
        this.rentals = [];
    }
    addVehicle(vehicle) {
        this.vehicles.push(vehicle);
    }
    addCustomer(name, email, phone) {
        const customer = new Customer(name, email, phone);
        this.customers.push(customer);
        return customer;
    }
    rentVehicle(customerId, vehicleId, days) {
        const customer = searchById(this.customers, customerId);
        const vehicle = searchById(this.vehicles, vehicleId);
        if (customer && vehicle && vehicle.isAvailable) {
            vehicle.rent();
            const rental = new Rental(customer, vehicle, days);
            this.rentals.push(rental);
            return rental;
        }
        return null;
    }
    returnVehicle(vehicleId) {
        const vehicle = searchById(this.vehicles, vehicleId);
        if (vehicle)
            vehicle.returnVehicle();
    }
    listAvailableVehicles() {
        const available = this.vehicles.filter(v => v.isAvailable);
        available.forEach(v => console.log(`ID: ${v.id}, Type: ${v.type}, Price/Day: ${v.rentalPricePerDay}`));
    }
    listCustomerRentals(customerId) {
        const list = this.rentals.filter(r => r.customer.id === customerId);
        list.forEach(r => console.log(r.getDetails()));
    }
    calculateTotalRevenue() {
        return this.rentals.reduce((sum, r) => sum + r.totalCost, 0);
    }
    getVehicleTypeCount() {
        const count = this.vehicles.reduce((acc, v) => {
            acc[v.type] = (acc[v.type] || 0) + 1;
            return acc;
        }, {});
        Object.entries(count).forEach(([type, num]) => console.log(`${type}: ${num}`));
    }
    getVehicleFeatures(vehicleId) {
        const vehicle = searchById(this.vehicles, vehicleId);
        if (vehicle)
            console.log(vehicle.getFeatures().join(', '));
    }
    getVehicleInsurance(vehicleId) {
        const vehicle = searchById(this.vehicles, vehicleId);
        if (vehicle)
            console.log(vehicle.getInsurancePolicy());
    }
}
