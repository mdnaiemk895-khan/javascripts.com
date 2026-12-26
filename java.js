const cart = [
    { name: "Laptop", price: 50000, quantity: 1 },
    { name: "Mouse", price: 1000, quantity: 2 },
    { name: "Keyboard", price: 2000, quantity: 3 },
    { name: "Monitor", price: 15000, quantity: 1 }
];
//task-1
const carts = cart.map((item)=> {
    return item.price * item.quantity
})
//console.log(carts)
//task-2
const cart1 = cart.filter((taka)=> {
    if (taka.quantity >= 2){
       // console.log(taka)
    }
})
//console.log(cart1)
//task- 3
const cartss = cart.find((check) => {
    return check.name === "Monitor"
})
//console.log(cartss)