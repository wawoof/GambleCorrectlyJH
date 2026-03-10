//python -m http.server

console.log("hello Wrold!")
let a = 0;
// let buttonList = {
//     name: "fictionalLotto",
//     prize: 123456789,
//     chances: 0.000000000000000000012,
//     expectedValue: prize*chances
// };
let optionsArray = [];
let bestEV = ""

  const form = document.querySelector("form");
  const table = document.getElementById("lottoTable");
  const calculateButton = document.getElementById("calculateButton");
  const deleteButton = document.getElementById("deleteLast");
  const result = document.getElementById("result");

let lottoArray = [];


  


  form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("LottNameButton").value.trim();
    const prizesRaw = document.getElementById("LottPrizeButton").value;
    const chancesRaw = document.getElementById("LottChanceButton").value;

    const prizes = prizesRaw.split(",").map(n => Number(n.trim()));
    const chances = chancesRaw.split(",").map(n => Number(n.trim()));

    if (prizes.some(isNaN) || chances.some(isNaN)) {
      result.textContent = "ERROR: Invalid numbers.";
      return;
    }

    lottoArray.push({ name, prizes, chances });

    const row = table.insertRow();
    row.insertCell(0).textContent = name;
    row.insertCell(1).textContent = prizes.join(", ");
    row.insertCell(2).textContent = chances.join(", ");

    form.reset();
    result.textContent = "";
  });

  calculateButton.addEventListener("click", function() {

  if (lottoArray.length === 0) {
    result.textContent = "ERROR: No lotteries submitted.";
    return;
  }

  for (let lotto of lottoArray) {

    if (lotto.prizes.length !== lotto.chances.length) {
      result.textContent =
        "ERROR: Prize and chance counts do not match for " + lotto.name;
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
        int = int+ lottoArray[i].prizes[j]*lottoArray[i].chances[j];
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
  let bestEVLOTTO = lottoArray[a].name; 
  console.log(a);

  result.textContent = "All lotteries valid. The lottery of highest EV is  " + bestEVLOTTO + "  with an EV of " + bestEV;
});

  deleteButton.addEventListener("click", function() {
    if (table.rows.length > 1) {
      table.deleteRow(table.rows.length - 1);
      lottoArray.pop();
      result.textContent = "";
    }
  });
