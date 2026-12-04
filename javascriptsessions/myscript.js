const n1=10
const n2=20
const n3=n1+n2
console.log('The Result is ' ,n3)
console.log(`The Result is ${n3}`)//backtick terminal operator


// function prime(num)
// {
// let count=0
// for(let i=1;i<=num;i++)
// {
//     if(num%i==0)
//     {
//         count+=1
//     }
// }
// 181
// if(count==2)
//     console.log(`${num} is Prime `)
// else
//     console.log(`${num} is NOT Prime `)
// }

function prime(num)
{
let count=0
for(let i=1;i<=num;i++)
{
    if(num%i==0)
    {
        count+=1
    }
}
return count
}


const num=parseInt(prompt("Please enter a number"))
const count=prime(num)
if(count==2)
    console.log(`${num} is Prime `)
else
    console.log(`${num} is NOT Prime `)