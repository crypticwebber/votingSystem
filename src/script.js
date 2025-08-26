let age;
let haveVotersCard;
const btn = document.getElementById("submitBtn");
const ctn = document.getElementById("CTN");

document.getElementById("submitBtn").onclick = () => {
  age = document.getElementById("input").value;
  age = Number(age);
  if (age < 18) {
    document.getElementById("check").textContent =
      "You are not old enough to vote";
  } else if (age >= 18) {
    document.getElementById("check").textContent =
      "Congrats, you are eligible to vote";
      ctn.style.display = "block";
  } else {
    document.getElementById("check").textContent = "You need to enter your age";
  }
};

// let number;
// let Celsius;
// let Fahrenheit;

// document.getElementById("Celsius").onclick = function(){
// number = document.getElementById("number").value;
// number = Number(number);
// Celsius = 5 / 9 * (number - 32);
// document.getElementById("result").textContent = `${number} °F to °C is ${Celsius}°C`
// }

// document.getElementById("Fahrenheit").onclick = function(){
// number = document.getElementById("number").value;
// number = Number(number);
// Fahrenheit = (9 / 5 * number) + 32;
// document.getElementById("result").textContent = `${number} °C to °F is ${Fahrenheit}°F `
// }

// let age = 13;
// let hasLicense = true;

// if(age >= 16){
//     console.log("you are old enough to drive");

//     if(hasLicense){
//         console.log("you have your license");
//     }
//     else{
//         console.log("you do not have your license yet")
//     }
// }
// else{
//     console.log("you must be 16+ to have a license");
// }

// if(age >= 18){
//     console.log("You are old enough to enter this site");

//     if(hasLicense){
//         console.log("you have your license");
//     }
//     else{
//         console.log("you don't have your license yet");
//     }
// }
// else if(age < 0){
//     console.log("your age can't be below 0")
// }
// else{
//     console.log("you must be 18+ to enter this site");
// }
