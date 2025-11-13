const input = document.getElementById("number");
const button = document.getElementById("convert-btn");
const output = document.getElementById("output");

const numeralBasics = [
  {R : "M", VALUE: 1000},
{R : "CM", VALUE: 900},
 {R : "D",  VALUE: 500},
 {R : "CD",  VALUE: 400},
 {R : "C", VALUE: 100},
  {R : "LC", VALUE: 90},
 {R : "L", VALUE: 50},
 {R : "XL", VALUE: 40},
 {R : "X", VALUE: 10},
 {R : "IX", VALUE: 9},
 {R : "V", VALUE: 5},
 {R : "IV", VALUE: 4},
 {R : "I", VALUE: 1},
]

const checkInput = ()=>{
  if (input.value === ""){
    output.innerText = "Please enter a valid number"
  }else if (input.value <= 0){
output.innerText = "Please enter a number greater than or equal to 1"
  }else if(input.value > 3999){
    output.innerText = "Please enter a number less than or equal to 3999"
  }else{
    convertToNumber()
          updateUi()
  }
}

/*let result = ""
const convertToNumber = ()=>{
    input.value.toUpperCase()
  for (let i = 0; i === numeralBasics.length; i++)
    while(input.value === numeralBasics[i].R){
console.log(numeralBasics[i].R)
console.log(numeralBasics[i].VALUE)
  result += numeralBasics[i].VALUE
 input.value -= numeralBasics[i].R
}
output.innerText = result
}*/

const updateUi = ()=>{
  result = ""
  input.value = ""
}

button.addEventListener("click", checkInput)

