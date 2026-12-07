const arr=[1,2,3]  // list / Array

console.log(typeof(arr))  //object

const player={      // Object
    jno:18,
    pname:"Virat",
    mp:100,
    rs:5000,
    calculateAverage: function avergare()
                      {
                       return this.rs/this.mp
                      }
}

console.log(typeof(player.jno))  //number
console.log(typeof(player.pname)) //string
console.log(typeof(player.mp)) //number
console.log(typeof(player.rs)) //number
console.log(typeof(player.calculateAverage)) //function
console.log(player.calculateAverage())
//console.log(typeof(cars))

//  JSON                            JavaScript
//1. Universal                      // caters only to JS
//caters to multiple langs
//Python,Java,C#,PHP

//2. The keys are always            // the keys may or may not
//   in ""                             be in ""

//3. we cannot pass                 // we can pass function
//   function as a value               as a value




const player1={      // Object
    jno:18,
    pname:"Virat",
    mp:100,
    rs:5000,
    "mom-name":"Saroj",
    mom:100
}

const name=99
console.log(player1["mom-name"])



console.log(typeof(arr))  //object
const player2={      // Object
    jno:18,
    pname:"Virat",
    mp:100,
    rs:5000,
    calculateAverage: ()=>
                      {
                       return this.rs/this.mp
                      }
}

console.log(player2.calculateAverage())



//for in loop is used to iterate over the keys of an object

for (let key in player) {
    if (typeof player[key] !== 'function') {
        console.log(`${key} : ${player[key]}`);
    }
}

const jsonObject={
  "id": 1,
  "title": "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
  "price": 109.95,
  "description": "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
  "category": "men's clothing",
  "image": "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
  "rating": {
    "rate": 3.9,
    "count": 120
  }
}

const str=JSON.stringify(jsonObject)
console.log(str)
console.log(typeof str)

const jsObject=JSON.parse(str)
console.log(jsObject)
console.log(typeof jsObject)


const product={
  id: 1,
  title: "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
  price: 109.95,
  description: "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
  category: "men's clothing",
  image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
  rating: {
    rate: 3.9,
    count: 120
  }
}

console.log(product.rating.rate)

console.log(product)
product.color="red"

console.log(product)

delete product.description

console.log(product)


const id=1
const title= "Fjallraven"
const price= 109.95

//3 varibles =>  1 Object
const product1={
    id,title,price
}

console.log(product1)


//viceversa is known as Object Destructuring

const player3={      // Object
    jno:45,
    pname:"Rohit",
    mp:200,
    rs:8000
}

const {mp,jno,pname}=player3

console.log(jno)   //45
console.log(pname) //Rohit
console.log(mp)    //200


const {rs:runsscored}=player3

console.log(runsscored)    //8000


//Array Destructing

const cars=["Audi","BMW","Chevrolet","Toyota"]
const [a,b,c]=cars
console.log(a)
console.log(b)
console.log(c)

const [x,,y]=cars
console.log(x)
console.log(y)


const [l,m,n,o="Honda"]=cars
console.log(l)
console.log(m)
console.log(n)
console.log(o)


// const f=10;
// f=11;
// console.log(f)


let g=10;
g=11;
console.log(g)

let user={
    name:"Alice",
    password:"Alice123"
}

console.log(user.password)

user.password="Alice777"
console.log(user.password)

user="Apple"

