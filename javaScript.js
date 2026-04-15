//python -m http.server

console.log("hello Wrold!")
let a = 0;
// let buttonList = {
//     name: "fictionalLotto",Í
//     prize: 123456789,
//     chances: 0.000000000000000000012,
//     expectedValue: prize*chances
// };

//variables
let optionsArray = [];
let bestEV = ""

  
const form = document.getElementById("lottoForm")
let table = document.getElementById("lottoTable")
let calculateButton = document.getElementById("calculateButton")
let deleteButton = document.getElementById("deleteLast")

let result = document.getElementById("result")

let lottoArray = [];

const Sound = new Audio("SFX.mp3");

calculateButton.addEventListener("click", function() {
  sound.currentTime = 2; // skip first 3 seconds
  sound.play();
  console.log("sound played");
});
  
 
// submit button
  form.addEventListener("submit", function(event) {
//console.log("submit func started");
    event.preventDefault();

    const naem = document.getElementById("LottNameButton").value
    const priz = document.getElementById("LottPrizeButton").value;
    const chan = document.getElementById("LottChanceButton").value;

    const prizes = priz.split(",").map(n => Number(n.trim()));
    
    const chances = chan.split(",").map(n => Number(n.trim()));

      if (prizes.some(isNaN) || chances.some(isNaN)) {
      result.textContent = "ERROR: Invalid numbers.";
      return;         
  }
  if (prizes.length !== chances.length) {
      result.textContent = "ERROR: chances and prizes do not match up.";
      return;
  }
    
//push object
    lottoArray.push({ naem, prizes, chances })

    const row = table.insertRow();
    row.insertCell(0).textContent = naem;
    row.insertCell(1).textContent = prizes.join(", ");//seperate by commas
    row.insertCell(2).textContent = chances.join(", ");

    form.reset();
    result.textContent = "";
  });

function DeleteFunction() {
    if (table.rows.length > 1) {
      table.deleteRow(table.rows.length - 1)
      lottoArray.pop();
      result.textContent = "";
    }
  }

  calculateButton.addEventListener("click", function() {
// check if it's allowed
    if (lottoArray.length === 0) {
    result.textContent = "ERROR: No lotteries submitted.";
    return;
   }

  for (let lotto of lottoArray) {

    if (lotto.prizes.length !== lotto.chances.length) {
      result.textContent =
        "ERROR: Prize and chance counts do not match for " + lotto.naem;
      return;
    }
  }
    
  //console.log(lottoArray);
    // calculation
    //let x = lottoArray[1].prizes[2];
    //remember: lottoArray = [ {"name" [p,r,i,z,e,s] [c,h,a,n,c,e]}, {"name" [p,r,i,z,e,s] [c,h,a,n,c,e]}, {"name" [p,r,i,z,e,s] [c,h,a,n,c,e]} ]
    //                  optionsArr.push p*c + r*h +...+s*e
    let int = 0;
    for(let i=0; i<lottoArray.length; i++){
      for(let j=0; j<lottoArray[i].prizes.length ;j++){
        int = int+ lottoArray[i].prizes[j]/lottoArray[i].chances[j];
        //console.log("int" + int);
      }
      optionsArray.push(int);
      int = 0
    }
    bestEV = 0;
    for(let i=0; i<optionsArray.length; i++){
      if(optionsArray.length == 1){
        bestEV = optionsArray[0]
      }
      if(optionsArray.length == 0){
        
      }  
      if(optionsArray[i] > bestEV){
        bestEV = optionsArray[i]
        a = i;
    }
  }

  //now you know what the number is, find what the name is. use optionArray?
  let bestEVLOTTO = lottoArray[a].naem; 
  console.log(a);

  result.textContent = "All lotteries valid. The lottery of highest EV is  " + bestEVLOTTO + "  with an EV of " + bestEV; 
});

  deleteButton.addEventListener("click", DeleteFunction)
   
  
