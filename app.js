const input = document.getElementById("number");
const button = document.getElementById("convert-btn");
const output = document.getElementById("output");

const numeralBasics = [
  {R : "M", VALUE: 1000},
{R : "CM", VALUE: 900},
 {R : "D",  VALUE: 500},
 {R : "CD",  VALUE: 400},
 {R : "C", VALUE: 100},
  {R : "XC", VALUE: 90},
 {R : "L", VALUE: 50},
 {R : "XL", VALUE: 40},
 {R : "X", VALUE: 10},
 {R : "IX", VALUE: 9},
 {R : "V", VALUE: 5},
 {R : "IV", VALUE: 4},
 {R : "I", VALUE: 1},
]
let inputArray  = []

const checkInput = ()=>{
  if (input.value === ""){
    output.innerText = "Please enter a valid number"
  }else if (input.value <= 0){
output.innerText = "Please enter a number greater than or equal to 1"
  }else if(input.value > 3999){
    output.innerText = "Please enter a number less than or equal to 3999"
  }else{
    convertToNumeral()
    updateUi()
    
  }
}
let result = ""
const convertToNumeral = ()=>{
  inputArray.push(input.value)
  for (let i = 0; i < numeralBasics.length; i++)
    while(inputArray >=numeralBasics[i].VALUE){
      result += numeralBasics[i].R
    inputArray -= numeralBasics[i].VALUE

  }{
    return output.innerText = result
  }
}

const updateUi = ()=>{
  result = ""
  input.value = ""
  inputArray = []
}


button.addEventListener("click", checkInput)

