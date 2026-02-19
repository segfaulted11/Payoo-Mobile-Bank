document.getElementById("add-money-btn").addEventListener("click",function(){

    // getting the selected bank value and if user doesnt slect any bank by default 'select a bank' gets stored as the value and if thats the case then user cant go any further, they must select a valid bank from the options.
    let bankAccount = document.getElementById("add-money-bank")
    let bankAccount1 = bankAccount.value

    if(bankAccount1 === "Select A Bank"){
        alert("ERROR! pls select a bank")
        return
    }

// getting the bank acc number & checking if the acc number is valid
    let bankAccountNumber = document.getElementById("add-money-acc-number")
    let bankAccountNumber1 = bankAccountNumber.value

if(bankAccountNumber1.length != 11){
    alert("ERROR! pls enter a valid acc number")
    return
}

// getting the entered amount and checking if the user entered a valid amount (that is not zero, negative or left it empty)

let enteredAmount = document.getElementById("add-money-amount")
let enteredAmount1 = enteredAmount.value

if (enteredAmount1 == "" || enteredAmount1 < 0 || enteredAmount1 == "0"  ){
    console.log("BRRRRRRRRRRRRRRRR")
    return;
}

// getting the current balance and adding it w the enterAmount to get the new balance

let currentBalance = document.getElementById("current-balance")
let currentBalance1 = currentBalance.innerText

let newBalance= Number(currentBalance1) + Number(enteredAmount1)


// getting the pin and checking if its right, if its right, then setting the new balance in the html and lastly creating a div to show the addMoney transaction record n timing.
let enteredPin = document.getElementById("add-money-pin")
let enteredPin1 = enteredPin.value

if(Number(enteredPin1) !== 2240){
    alert("ERROR! pins dont match!")
    return;

}else{
    //setting the current balance from the html page as the new balance.
    currentBalance.innerText = newBalance;



    // ********addMoney transaction record n timing-----

    // getting the transactions-container
    let transactions_container = document.getElementById("transactions-container")
    
    // creating a new div
    let newDiv = document.createElement("div")

    // adding innerHtml to the new div
    newDiv.innerHTML = `
            <div class="transactions-card p-5 bg-base-100">
    <h1>you added ${enteredAmount1} taka at ${new Date()} </h1>
        </div>
    `
    // appending the new div in the transactions-container
    transactions_container.appendChild(newDiv)
}
  
})


// choose one 
document.getElementById("add-money-b1").addEventListener("click", function () {

  let addMoney = document.getElementById("add-money");
  let cashout = document.getElementById("cashout");

  addMoney.style.display = "block";
  cashout.style.display = "none";

});

