(function(){
"use strict";
var WA="918168040734",$=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
var wa=function(t){return"https://wa.me/"+WA+"?text="+encodeURIComponent(t)};
/* what each door asks. Keep answers short: they become the WhatsApp message */
var Q={
 home:{t:"Home Loan",h:"Tell us about the home",q:[["Amount","How much do you need?",["Up to ₹15 lakh","₹15 to 30 lakh","₹30 to 50 lakh","₹50 to 75 lakh","Above ₹75 lakh"]],["For","What is it for?",["Ready house or flat","Plot + construction","Building on my plot","Moving my running loan","Still searching"]],["Income","How do you earn?",["Salary","Business","Farming or other"]]]},
 shop:{t:"Business Loan",h:"Tell us about the business",q:[["Amount","How much do you need?",["Up to ₹5 lakh","₹5 to 15 lakh","₹15 to 50 lakh","Above ₹50 lakh"]],["For","What is it for?",["Stock","Machine or vehicle","New shop or expansion","Closing costly loans"]],["Business age","How old is the business?",["Under 1 year","1 to 3 years","Over 3 years"]]]},
 gate:{t:"Loan Against Property",h:"Tell us about the property",q:[["Amount","How much do you need?",["Up to ₹10 lakh","₹10 to 25 lakh","₹25 to 50 lakh","₹50 lakh to 1 crore","Above ₹1 crore"]],["Property","Which property?",["House or flat","Shop or office","Plot","Factory or godown"]],["Income","How do you earn?",["Salary","Business","Farming or other"]]]},
 flat:{t:"Personal Loan",h:"Tell us what you need",q:[["Amount","How much do you need?",["Up to ₹1 lakh","₹1 to 3 lakh","₹3 to 5 lakh","₹5 to 10 lakh","Above ₹10 lakh"]],["For","What is it for?",["Marriage","Medical","Education","Closing costly loans","Something else"]],["Income","How do you earn?",["Government job","Private job","Self-employed"]]]},
 shut:{t:"my rejected loan",h:"Tell us what happened",q:[["Loan","Which loan was rejected?",["Home","Business","Against property","Personal","Something else"]],["Reason given","What reason did they give?",["Low CIBIL","Income or EMIs","Property papers","Documents","They did not say"]],["When","When was it?",["This month","1 to 6 months ago","Older"]]]}
};
var form=$("#ask-form");
if(form){
 var cur=form.dataset.k,ans={},box=$("#qs"),msg=$("#msg");
 var text=function(){
  var q=Q[cur],l=[cur==="shut"?"Namaste, my loan was rejected. I need help.":"Namaste, I need a "+q.t+"."];
  q.q.forEach(function(x){if(ans[x[0]])l.push(x[0]+": "+ans[x[0]])});
  var c=form.city.value.trim(),n=form.nm.value.trim();
  if(c)l.push("City: "+c);if(n)l.push("Name: "+n);return l.join("\n")};
 var show=function(){msg.textContent=text()};
 var draw=function(){
  ans={};$("#ask-h").textContent=Q[cur].h;
  box.innerHTML=Q[cur].q.map(function(x,i){return'<fieldset class="f"><legend>'+x[1]+'</legend><div class="chips">'+x[2].map(function(o){return'<label><input type="radio" name="q'+i+'" value="'+o+'" data-n="'+x[0]+'"><span>'+o+"</span></label>"}).join("")+"</div></fieldset>"}).join("");show()};
 form.addEventListener("change",function(e){if(e.target.dataset.n)ans[e.target.dataset.n]=e.target.value;show()});
 form.addEventListener("input",show);
 form.addEventListener("submit",function(e){e.preventDefault();var u=wa(text()),w=window.open(u,"_blank");if(w)w.opener=null;else location.href=u});
 var ds=$$(".doors button"),pick=function(k,go){cur=k;ds.forEach(function(b){b.setAttribute("aria-pressed",String(b.dataset.k===k))});draw();
  if(go){var r=$("#ask").getBoundingClientRect();if(r.top>innerHeight*.62)window.scrollBy({top:r.top-innerHeight*.45,behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"})}};
 ds.forEach(function(b){b.addEventListener("click",function(){pick(b.dataset.k,true)})});
 draw();
 $$("[data-open]").forEach(function(a){a.addEventListener("click",function(){pick(a.dataset.open,false)})});
 var h=location.hash.slice(1);if(ds.length&&Q[h])pick(h,false);else if(ds.length)setTimeout(function(){pick("home",false)},500);
}
/* the shut door opens a little more with every reason you read */
var rd=$(".rej .art .dr"),rs=$$(".rej details");
if(rd&&rs.length){var seen={};rs.forEach(function(d,i){d.addEventListener("toggle",function(){if(d.open){seen[i]=1;rs.forEach(function(o){if(o!==d)o.open=false})}
 var n=Object.keys(seen).length;rd.style.setProperty("--o",Math.min(1,n/3));$$(".lock,.note",rd).forEach(function(g){g.style.opacity=n?0:1;g.style.transform=n?"translateY(80px) rotate(14deg)":""})})})}
/* EMI */
var ef=$("#emi-form");
if(ef){
 var inr=function(n){return"₹"+Math.round(n).toLocaleString("en-IN")},sh=function(n){return n>=1e7?"₹"+(n/1e7).toFixed(2).replace(/\.?0+$/,"")+" crore":"₹"+(n/1e5).toFixed(1).replace(/\.0$/,"")+" lakh"};
 var calc=function(){
  var P=+ef.amt.value*1e5,r=+ef.rate.value/1200,n=+ef.yrs.value*12,p=Math.pow(1+r,n),e=P*r*p/(p-1),I=e*n-P;
  $("#o-amt").textContent=sh(P);$("#o-rate").textContent=(+ef.rate.value).toFixed(2).replace(/0$/,"")+"%";$("#o-yrs").textContent=ef.yrs.value+(ef.yrs.value==="1"?" year":" years");
  $("#r-emi").textContent=inr(e);$("#r-p").textContent=inr(P);$("#r-i").textContent=inr(I);$("#r-t").textContent=inr(e*n);$("#r-bar").style.width=(P/(P+I)*100)+"%";
  [ef.amt,ef.rate,ef.yrs].forEach(function(s){s.style.setProperty("--v",((s.value-s.min)/(s.max-s.min)*100)+"%")});
  $("#r-wa").href=wa("Namaste, I used your EMI calculator.\nLoan: "+sh(P)+"\nTime: "+ef.yrs.value+" years\nEMI shown: "+inr(e)+" at "+ef.rate.value+"%\nWhat can I get?")};
 ef.addEventListener("input",calc);calc();
}
})();
