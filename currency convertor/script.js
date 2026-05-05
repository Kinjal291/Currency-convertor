

const fts= document.querySelectorAll(".ft select");
const btn= document.querySelector(".btn1");
const fromCurr=document.querySelector(".from select");
const toCurr=document.querySelector(".to select");
const msg=document.querySelector(".msg");

for(let ft of fts){
for(code in countryList){
    let newOp= document.createElement("option");
    newOp.value=code;
    newOp.innerText=code;
    if(ft.name === "from" && code ==="USD"){
        newOp.selected="selected";
    }else if(ft.name === "to" && code ==="INR"){
        newOp.selected="selected";
    }
    ft.append(newOp);
}
ft.addEventListener("change",(evt)=>{
    updateFlag(evt.target);
})
}
const updateFlag=(ele)=>{
let code=ele.value;
let countryCode=countryList[code];
let newSrc=`https://flagsapi.com/${countryCode}/flat/64.png`;
let img =ele.parentElement.querySelector("img");
img.src=newSrc;
};

btn.addEventListener("click",async(evt)=>{
    evt.preventDefault();
    let amount=document.querySelector(".amount input");
    let amtVal=amount.value;
    if(amtVal ===""  || amtVal<1 ){
        amtVal=1;
        amount.value="1";

    }
    const url=`https://latest.currency-api.pages.dev/v1/currencies/${fromCurr.value.toLowerCase()}.json`;
    let rep=await fetch(url);
    let data=await rep.json();
      let rate=data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];
      let finalAmount=amtVal*rate;
    msg.innerText=`${amtVal}${fromCurr.value}=${finalAmount}${toCurr.value}`;
});