document.getElementById("btn").addEventListener("click",function(){
    // getting the mobile number
    let inputNumber = document.getElementById("input-number")
    let inputNumberValue =  inputNumber.value

    //getting the pin
    let inputPin = document.getElementById("input-pin")
    let inputPinValue =  inputPin.value

// matching the pins n mobile numbers
if(inputNumberValue== "01780201534" && inputPinValue=="2240"){
alert("LOG IN SUCCESFUL")

// window.location.replace("/home.html")//once the button is clicked and if the numbers and pins match, after showing the alert message, its gonna take the user to a new page(home.html). however from that new the user cant return to the login page.

window.location.assign("/home.html")//same as the previous one but this time user can actually return to the previous page.


}else{
    alert("LOG IN FAILED")
    return
}

})