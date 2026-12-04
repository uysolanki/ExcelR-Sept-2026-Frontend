

//Map
//size of input == size of output
const arr=[1,2,3,4,5]
//display square of all numbers
//input [1,2,3,4,5]      size=5
//input [1,4,9,16,25]    size=5
const squareArr=arr.map(
    (n)=>{
        return n*n
    }
)
console.log(squareArr)
//Filter
//size of input != size of output
//display ODD Numbers
//input [1,2,3,4,5]      size=5
//input [1,3,5]          size=3
const oddNumbers= arr.filter(
    (n)=>{
        return n%2==1
    }
)
console.log(oddNumbers)
//Find
//search for the 1st matching record
//display 1st odd number
//input [1,2,3,4,5]      size=5
//input 1                size=1
const oddNum= arr.find(
    (n)=>{
        return n%2==1
    }
)
console.log(oddNum)

//Reduce
//summarise into a single value
//display sum of all Numbers
//input [1,2,3,4,5]      size=5
//input 15                size=1

const sum=arr.reduce(
    (num,acc)=>{
        return num+acc
    },0
)

console.log(sum)