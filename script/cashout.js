let withdrawBtn = document.getElementById("withdraw-btn")
withdrawBtn.addEventListener("click",function(){

// getting the entered agent number and checking if the number is valid
let cashoutNumber = document.getElementById("cashout-number")
let cashoutNumber1 = cashoutNumber.value

if(cashoutNumber1.length !=11){
    alert("invalid number")
return; //if the entered agent number is not of 11 digits, user cant any go further. so the user must enter an 11 digit number.
}

// getting the entered amount 
let cashoutAmount = document.getElementById("cashout-amount")
let cashoutAmount1 = cashoutAmount.value

// getting the current balance
let currentBalance = document.getElementById("current-balance")
let currentBalance1 = currentBalance.innerText


// calculating the new balance and checking if the entered cashout amount is bigger than user's current balance.

let newBalance = Number(currentBalance1) - Number(cashoutAmount1)

if(newBalance < 0){
    alert("Invalid Amount")
    return
}


// getting the entered pin and checking if the pin is correct if its correct, then setting the new balance in the html and lastly creating a div to show the cashOut transaction record n timing.
let cashoutPin = document.getElementById("cashout-pin")
let cashoutPin1 = cashoutPin.value


if(Number(cashoutPin1) === 2240){

//setting the current balance from the html page as the new balance.
currentBalance.innerText = newBalance


    // ********cashOut transaction record n timing-----

    // getting the transactions-container
    let transactions_container = document.getElementById("transactions-container")
    
    // creating a new div
    let newDiv = document.createElement("div")

    // adding innerHtml to the new div
    newDiv.innerHTML = `
            <div class="transactions-card p-5 bg-base-100">
    <h1>you cashed out ${cashoutAmount1} taka at ${new Date()} </h1>
        </div>
    `
    // appending the new div in the transactions-container
    transactions_container.appendChild(newDiv)

}
else{
    alert("wrong pin")
    return
}
})



// choose one 
document.getElementById("cash-out-b2").addEventListener("click", function () {

let addMoney = document.getElementById("add-money");
let cashout = document.getElementById("cashout");

  cashout.style.display = "block";
  addMoney.style.display = "none";

});