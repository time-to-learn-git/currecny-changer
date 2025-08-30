let api="https://v6.exchangerate-api.com/v6/1e25396e8a565068a6081b78/latest/USD"
let image=document.querySelector("#change");
let selects=document.querySelectorAll(".diff");
let btn=document.querySelector(".btn");
let input=document.querySelector(".input");
let toselect=document.querySelector("#To");
let fromselect=document.querySelector("#from");
let text=document.querySelector("#text");
selects.forEach(select =>{
for (currency  in countryList) {
  let option=document.createElement("option");
    option.innerText=currency;
    option.value=countryList[currency];
    select.appendChild(option);

}
select.addEventListener("change",()=>{
  let flag=select.value;
  let img=document.querySelector(`#${select.id}change`);
  let url=`https://flagsapi.com/${flag}/flat/64.png`;
  img.src=url;
})



})

btn.addEventListener("click",async()=>{
  let toValue=toselect.options[toselect.selectedIndex].text;
  let fromValue=fromselect.options[fromselect.selectedIndex].text;
  let value=input.value;
  console.log("the value of To is",toValue);

  console.log("the value of from is",fromValue)
  let  apis= `https://v6.exchangerate-api.com/v6/1e25396e8a565068a6081b78/latest/${fromValue}`

  console.log("working......")
let convert=await fetch( `https://v6.exchangerate-api.com/v6/1e25396e8a565068a6081b78/latest/${fromValue}`);
console.log(convert);
let data= await convert.json();
let valfrom=data.conversion_rates[`${toValue}`];
rate=valfrom*value;
text.innerText=`${value} ${fromValue} is equal to  ${rate}`;
console.log(data.conversion_rates[`${toValue}`])
})