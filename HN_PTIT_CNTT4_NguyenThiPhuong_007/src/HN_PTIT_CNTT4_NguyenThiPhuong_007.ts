abstract class Vehicle {
    private static nextId = 1
    id: number
    type: string
    rentalPricePerDay: number
    isAvailable: boolean

    constructor(type: string, rentalPricePerDay: number) {
        this.id = Vehicle.nextId++
        this.type = type
        this.rentalPricePerDay = rentalPricePerDay
        this.isAvailable = true
    }

    rent(): void {
        this.isAvailable = false
    }

    returnVehicle(): void {
        this.isAvailable = true
    }

    abstract calculateRentalCost(days: number): number
    abstract getFeatures(): string[]
    abstract getInsurancePolicy(): string[]

}

class Car extends Vehicle {
    constructor(price: number) {
        super('Car', price)
    }

    calculateRentalCost(days: number): number {
        return this.rentalPricePerDay * days
    }

    getFeatures(): string[] {
        return ['Điều hòa', 'GPS dẫn đường']
    }

    getInsurancePolicy(): string[] {
        return ['Bảo hiểm toàn diện, miễn thường $']
    }
}

class Motorcycle extends Vehicle {
    constructor(price: number) {
        super('Motorcycle', price)
    }

    calculateRentalCost(days: number): number {
        return this.rentalPricePerDay * days
    }

    getFeatures(): string[] {
        return ['Mũ bảo hiểm đi kèm']
    }

    getInsurancePolicy(): string[] {
        return ['Bảo hiểm trách nhiệm nhân sự cơ bản']
    }
}

class Truck extends Vehicle {
    constructor(price: number) {
        super('Truck', price)
    }

    calculateRentalCost(days: number): number {
        return this.rentalPricePerDay * days
    }

    getFeatures(): string[] {
        return ['Thùng hàng lớn', 'Bừng nâng thủy lực']
    }

    getInsurancePolicy(): string[] {
        return ['Bảo hiểm hàng hóa và phương tiện thương mại']
    }
}

class Customer {
    private static nextId = 1
    id: number
    name: string
    email: string
    phone: string

    constructor(name: string, email: string, phone: string) {
        this.id = Customer.nextId++
        this.name = name
        this.email = email
        this.phone = phone
    }

    getDetails(): string {
        return `ID: ${this.id}, Name: ${this.name}, Email: ${this.email}, Phone: ${this.phone}`
    }
}

class Rental {
    private static nextId = 1
    rentalId: number
    customer: Customer
    vehicle: Vehicle
    days: number
    totalCost: number

    constructor(customer: Customer, vehicle: Vehicle, days: number) {
        this.rentalId = Rental.nextId++
        this.customer = customer
        this.vehicle = vehicle
        this.days = days
        this.totalCost = vehicle.calculateRentalCost(days)
    }

    getDetails(): string {
        return `Rental ID: ${this.rentalId}, Customer: ${this.customer.name}, Vehicle: ${this.vehicle.type}, Days: ${this.days}, Total Cost: ${this.totalCost}`
    }
}

function searchById<T extends { id: number }>(list: T[], id: number): T | undefined {
    return list.find(item => item.id === id)
}

class RentalAgency {
    vehicles: Vehicle[] = []
    customers: Customer[] = []
    rentals: Rental[] = []

    addVehicle(vehicle: Vehicle): void {
        this.vehicles.push(vehicle)
    }

    addCustomer(name: string, email: string, phone: string): Customer {
        const customer = new Customer(name, email, phone)
        this.customers.push(customer)
        return customer
    }

    rentVehicle(customerId: number, vehicleId: number, days: number): Rental | null {
        const customer = searchById(this.customers, customerId)
        const vehicle = searchById(this.vehicles, vehicleId)
        if (customer && vehicle && vehicle.isAvailable) {
            vehicle.rent()
            const rental = new Rental(customer, vehicle, days)
            this.rentals.push(rental)
            return rental
        }
        return null
    }

    returnVehicle(vehicleId: number): void {
        const vehicle = searchById(this.vehicles, vehicleId)
        if (vehicle) vehicle.returnVehicle()
    }

    listAvailableVehicles(): void {
        const available = this.vehicles.filter(v => v.isAvailable)
        available.forEach(v => console.log(`ID: ${v.id}, Type: ${v.type}, Price/Day: ${v.rentalPricePerDay}`))
    }

    listCustomerRentals(customerId: number): void {
        const list = this.rentals.filter(r => r.customer.id === customerId)
        list.forEach(r => console.log(r.getDetails()))
    }

    calculateTotalRevenue(): number {
        return this.rentals.reduce((sum, r) => sum + r.totalCost, 0)
    }

    getVehicleTypeCount(): void {
        const count = this.vehicles.reduce((acc, v) => {
            acc[v.type] = (acc[v.type] || 0) + 1
            return acc
        }, {} as Record<string, number>)
        Object.keys(count).forEach(([type, num]) => console.log(`${type}: ${num}`))
    }

    getVehicleFeatures(vehicleId: number): void {
        const vehicle = searchById(this.vehicles, vehicleId)
        if (vehicle) console.log(vehicle.getFeatures().join(', '))
    }

    getVehicleInsurance(vehicleId: number): void {
        const vehicle = searchById(this.vehicles, vehicleId)
        if (vehicle) console.log(vehicle.getInsurancePolicy())
    }
}
