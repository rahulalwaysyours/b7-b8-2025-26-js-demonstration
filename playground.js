//function in JavaScript (Traditional)
function add(a, b){
    return a+b
}

//console: javascript object, log: function
//to get the message in your console window (terminal)
console.log('add(): ', add(10, 20))

//Arrow function
//functionVariable = (params) => definition
const addArrow = (a, b) => a+b
console.log("addArrow(): ", addArrow(20, 30))
console.log("addArrow: ", addArrow)

//Arrow function with single parameter
const greet = name => 'Namastey, ' + name
console.log(greet('Rahul'))

//Arrow function with multiline definition
//Example of formatted string
//Example of default parameter
const greeting = (name = 'Guest') => {
    //multiline statements
    //let is a keyword to create a local variable, introcued in ES6 version of JS
    //var is a tradition keyword
    let message = 'Welcome to playground.js'
    return `Hi, ${message}, ${name}. Enjoy!`
}
console.log(greeting('Rohit'))
console.log(greeting())

//one-liner arrow function (square()) to return square of given argument
const square = n => n*n

//Arrow function and array
const numbers = [] //empty array
const list = [1, 2, 3, 4, 5]

console.log(`numbers: ${numbers}`)
console.log(`list: ${list}`)
console.log(`list[2]: ${list[2]}`)

//methods of array object in javascript
list.push(6) //adding element
console.log(`after appending, list: ${list}`)
list.pop() //removing last element
console.log(`after appending, list: ${list}`)

//using map() in list (array object)
//we are passing callback function in map()
//callback will take element one by one from list array and return the processed value (doubled)
let doubled = list.map(
    n => n*2
)
console.log(`doubled: ${doubled}`)

//write an arrow function to check whether the given age is adult or minor using ternary operator



