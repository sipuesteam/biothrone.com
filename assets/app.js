
(function(){
"use strict";
var CHECKOUT_URL = ""; // owner slot: paste a real public checkout URL to enable buying
document.querySelectorAll("[data-buy]").forEach(function(a){
  if(CHECKOUT_URL){ a.href = CHECKOUT_URL; a.textContent = "Buy BioThrone"; }
});
var year=document.getElementById("year"); if(year) year.textContent=new Date().getFullYear();
var btns=document.querySelectorAll("[data-filter]");
btns.forEach(function(b){ b.addEventListener("click",function(){
  btns.forEach(function(x){x.setAttribute("aria-pressed","false");});
  b.setAttribute("aria-pressed","true");
  var f=b.getAttribute("data-filter");
  document.querySelectorAll("[data-cat]").forEach(function(el){
    el.style.display=(f==="all"||el.getAttribute("data-cat")===f)?"":"none";});
});});
if("serviceWorker" in navigator){ navigator.serviceWorker.register("/sw.js").catch(function(){}); }
})();
