//vidu1
var [greeting, ...intro] = ["Hello", "my", "name", "is", "Thinh"];

console.log(greeting); // "Hello"
console.log(intro); // ["my", "name", "is", "Thinh"]

//vidu2
var products = [
    {id: 1, name: "Iphone12", price: 12000000},
    {id: 2, name: "Iphone13", price: 15000000},
    {id: 3, name: "Iphone14", price: 18000000},
    {id: 4, name: "Iphone15", price: 20000000},
    {id: 5, name: "Iphone16", price: 25000000},
];
var[,,,...newProducts] = products;
console.log(newProducts);

//[
//  { id: 4, name: 'Iphone15', price: 20000000 },
//  { id: 5, name: 'Iphone16', price: 25000000 }
//]