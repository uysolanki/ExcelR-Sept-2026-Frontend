//function 
//Callback Function
//passing a function as a paramter







function displayResult(value)
{
console.log(value)
}

function area(length,breadth,callback)
{
const ans=length*breadth  //ans=50
callback(ans)
}

area(10,5,displayResult)


