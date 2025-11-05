let orders = [
    { orderId: 1, custName: "Raja", orderedItems: ["Laptop", "Mouse"], totalAmount: 1200 },
    { orderId: 2, custName: "Pooja", orderedItems: ["Phone", "Headphones"], totalAmount: 3000},
    { orderId: 3, custName: "Deepak", orderedItems: ["Bluetooth", "Charger"], totalAmount: 500 },
    {orderId: 4, custName: "Deepak", orderedItems: ["Phone", "Charger"], totalAmount: 2000}
];
let orderId = orders.find(order => order.orderId === 2);
console.log(orderId);

function calculateTotalRevenue() {
    return orders.reduce((total, order) => total + order.totalAmount, 0);
}

console.log("Total Revenue:", calculateTotalRevenue());
let customers = orders.filter(customerName => customerName.custName === "Deepak");
console.log(customers);