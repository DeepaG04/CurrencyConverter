const rurl = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies"; //removed the rest of static url to make the dynamic request in thec code later
const dropdown = document.querySelectorAll(".dropdown select");
const butn = document.querySelector("form button");
const fromCur = document.querySelector(".from select"); //has select element for class "from"
const toCur = document.querySelector(".to select"); //has select element for the class "to"

let msg = document.querySelector(".msgdis");

for (let select of dropdown) {
  for (curCode in countryList) {
    let newOpt = document.createElement("option");
    newOpt.innerText = curCode;
    newOpt.value = curCode;
    if (select.name === "from" && curCode === "USD") {
      newOpt.selected = "selected";
    } else if (select.name === "to" && curCode === "INR") {
      newOpt.selected = "selected";
    }
    select.append(newOpt);
  }
  select.addEventListener("change", (evnt) => {
    flagUpdate(evnt.target); //sending the element where the change is happening (select element)
  });
}

const flagUpdate = (element) => {
  let curCode = element.value;
  console.log(curCode);
  let countryCode = countryList[curCode];
  let newsrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
  let img = element.parentElement.querySelector("img");
  img.src = newsrc;
};

butn.addEventListener("click", (evnt) => {
  evnt.preventDefault(); // default action/refresh with click of button is prevented to add our own logic
  updateMsg();
});

const updateMsg = async () => {
  //funtion made async for await
  let amount = document.querySelector(".amount input");
let amt = amount.value;
  if (amt === "" || amt < 1) {
    //no negative value or empty value
    amt = 1;
    amount.value = "1";
    console.log(amt);
  }
  const url = `${rurl}/${fromCur.value.toLowerCase()}.json`; //.value gives the code and api does not work on the uppercase hence change it
  let response = await fetch(url); //fetching the api, an asynchronous call
  let data = await response.json(); //sending the respose to json and render the data
  let exRate = data[fromCur.value.toLowerCase()][toCur.value.toLowerCase()]; //the api used returns the data having date updated and exg rate with code
  let finalAmt = amt * exRate;
  msg.innerText = `${amt} ${fromCur.value} = ${finalAmt} ${toCur.value}`;
};

window.addEventListener("load", () => {
  updateMsg();
});
