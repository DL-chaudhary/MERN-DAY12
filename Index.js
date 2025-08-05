const arr=[1,2,3,4,5,5,7,8,9]
arr[1]=44;
console.log(arr)

// object
// object=collection of property

const person={
    first_name:"kamal",
    last_name:"chaudhary",
    age:25
}
console.log(person.first_name)
console.log(person.last_name)

// Function
// a function is ablock of reusable code that performs a specific task
function hellow(){
    console.log("Namste")
}
hellow()
hellow()
hellow()

// Named Function
function sun(){
    console.log(2*5)
}
sun()

// function with parameter
function haha(x,y,){
    console.log(x+y)
}
haha(8,3)
haha(8,2)

// Anonymous function
const b=function (){
    console.log("Namste")
}
b()

const c=function (){
    return "hellow guys"
}
let s=c()
console.log(s)
let y=function(x,y,z){
    return x+y+z
}

// Aero function
const xy=()=>2+3 for return
let z=xy()
console.log(z)

let x=(x,y)=>{
    return x+y
}

function sum(){
    if(true){
        let x=10
        var y=12
        x=122
        console.log(x)
    }
    console.log(y)
    // console.log(x)
}
