

const operator_btn = document.getElementsByClassName("operator");
const operand_btn = document.getElementsByClassName("operand");

const clearAll_btn=document.getElementById("clear_all");
const clearOne_btn=document.getElementById("clear_one");
const ans_btn=document.getElementById("result");

const display = document.getElementById("display");

let equation = "";

for (let btn of operand_btn) {
  btn.addEventListener("click", () => {
    console.log("operand clicked");

    if (display.innerText === "answer") {
      display.innerText = `${equation}`;
    }

    equation += `${btn.value}`;

    display.innerText = `${equation}`;
  });
}

for (let btn of operator_btn) {
  btn.addEventListener("click", () => {
    console.log("operator clicked");

    if (display.innerText === "answer") {
      display.innerText = `${equation}`;
    }

    equation += `${btn.value}`;

    display.innerText = `${equation}`;
  });
}

clearAll_btn.addEventListener("click",()=>{
    console.log("clear all");
    equation = "";
    display.innerText = `${equation}`;

});

clearOne_btn.addEventListener("click",()=>{
    console.log("clear one");
    equation=equation.slice(0,-1);
    display.innerText =`${equation}`;
});

ans_btn.addEventListener("click", () => {
  try {
    const result = Function('"use strict";return (' + equation + ')')();
    display.innerText = result;
  } catch (err) {
    display.innerText = "Error";
  }
});