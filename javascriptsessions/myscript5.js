const cars=[1,2,3]  // list / Array

console.log(typeof(cars))  //object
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



console.log(typeof(cars))  //object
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

const jsObject={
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

const stringobject=JSON.stringify(jsObject)
console.log(stringobject)
console.log(typeof stringobject )

const jsObject1=JSON.parse(stringobject)
console.log(jsObject1)
console.log(typeof jsObject1 )
