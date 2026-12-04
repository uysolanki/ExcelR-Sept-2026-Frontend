const cars=["Audi","BMW","Merc"]

//classifcal for loop
for(let i=0;i<cars.length;i++)
{
    console.log(`I drive ${cars[i]}`)
}

//for of loop
for(let car of cars)
{
    console.log(`I own ${car}`)
}
//          0  1 2  3  4
const arr=[10,20,20,40,50]
let sum=0
for(let i=0;i<arr.length;i++)
{
   sum+=arr[i]
}
console.log(`sum is ${sum}`)


let sum1=0
for(let n of arr)
{
   sum1+=n
}
console.log(`sum is ${sum1}`)


//Arrow Function
//Normal function
//+
//=>
//= LHS variable (variable as a function)

//-
//function keyword
//function name

const sumOfNumbers=()=>
{
    let sum1=0
    for(let n of arr)
   sum1+=n
   console.log(`sum is ${sum1}`)
}


function display()
{
    console.log("Welcome")
}


console.log(typeof(display))
console.log(typeof(sumOfNumbers))
sumOfNumbers()

let sum2=0
arr.forEach(
    (num)=>{
        sum2+=num
    }
)
console.log(`sum is ${sum2}`)


let sum5=0
arr.forEach(
    num=> sum5+=num
)
console.log(`sum is ${sum5}`)


let sum6=0
arr.forEach(
    (num,index)=>{
        sum6+=num
    }
)
console.log(`sum is ${sum6}`)


const areaRect=(len,br)=>{
    return len*br
}

let result=areaRect(10,5)
console.log(result)


const areaRect1=(len,br)=> len*br


let result1=areaRect1(11,6)
console.log(result1)

const myArr=[1,2,3]
console.log(myArr.length)

myArr.push(4)  //add at the end
console.log(myArr)  //1,2,3,4

myArr.unshift(0)  //add at the front
console.log(myArr) //0,1,2,3,4

myArr.pop(4)  //removes from the end
console.log(myArr)  //0,1,2,3

myArr.shift(0)  //removes from the front
console.log(myArr) //1,2,3

console.log(myArr[2])
console.log(myArr.at(2))

console.log(myArr.indexOf(2))


const myCars=["Audi","Bavarian Motor Works","Mercedes"]
console.log(myCars.includes("BMW"))

const result2=myCars.every(   //and
    (car)=> car.length>4
)

console.log(result2)


const result3=myCars.some(   //and
    (car)=> car.length>4
)

console.log(result3)

const fruits=["Apple","Mango","Banana"]
const vegs=["Potato","Chillies"]

const foods=fruits.concat(vegs)
console.log(foods)

//["Audi","BMW","Mercedes"]  //-> "Audi-BMW-Mercedes"


const vehicles=["Audi","BMW",["Suzuki","Yamaha","TVS"]]
const newVehicles=vehicles.flat()
//const vehicles1=["Audi","BMW","Suzuki","Yamaha","TVS"]

console.log(newVehicles.at(2))

players=["Starc","Virat","Rohit","Bumrah","Malinga"]

//filter-> returns all 1st element which satisfies the condition
//find -> returns the 1st element which satisfies the condition

//filter -> Indian players ["Virat","Rohit","Bumrah"]
//find -> Indian players Virat
//        
const players=["Starc","Virat","Rohit","Bumrah","Malinga"]
const indianPlayers=players.slice(1,4)
console.log(indianPlayers)
console.log(players)

        //  0        1       2       3        4
const players1=["Starc","Virat","Rohit","Bumrah","Malinga"]
const indianPlayers1=players1.splice(1,3)
console.log(indianPlayers1)
console.log(players1)

