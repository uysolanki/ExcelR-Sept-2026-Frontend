//import {bat,bowl,ar} from './test.js'
import {bat as batsmen,bowl,ar,team} from './test.js'
import {areaOfCircle,n1,cars} from './test.js'
import stud from './test.js'

const bat1="Rohit"
const student="Alice"
console.log(`Fav Captain ${bat1}`)
console.log(`Fav bowler ${bowl}`)
console.log(`Fav Allrounder ${ar}`)
console.log(`Fav Batsmen ${batsmen}`)


console.log(`Fav Captain ${team.bat}`)
console.log(`Fav bowler ${team.bowl}`)
console.log(`Fav Allrounder ${team.ar}`)

console.log(areaOfCircle(5))
console.log(`I drive ${cars[1]}`)
console.log(n1)

const {bat,ar:ar1}=team
console.log(`Fav Captain ${bat}`)
console.log(`Fav Allrounder ${ar1}`)

console.log(stud.n1)
console.log(stud.cars[1])
console.log(stud.areaOfCircle(5))