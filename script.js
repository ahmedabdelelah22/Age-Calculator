const calculotrBtn = document.querySelector(".calculotrBtn")
let dateInput = document.querySelector("#date")
const calculator = document.querySelector(".calculator")
const p = document.querySelector(".p")

// future dates are disable 
dateInput.max = new Date().toISOString().split("T")[0];

calculotrBtn.addEventListener("click",calculateAge)

function calculateAge(){
let birthDate = new Date(dateInput.value)

let d1 = birthDate.getDate();
let m1 = birthDate.getMonth()+1;
let y1 = birthDate.getFullYear();


let today = new Date()
let d2 = today.getDate();
let m2 = today.getMonth()+1;
let y2 = today.getFullYear();


 let d3, m3,y3;
 d3 = d2 - d1;

y3= y2 - y1;

 if (m2 >= m1){
  m3= m2 - m1;
 }else{
  y3--;
  m3= 12+m2-m1
 }
 if (d2 >= d1){
  d3= d2 - d1;
 }else{
   m3--;
  d3= getDayesInMonth(y1,m1)+d2-d1
 }
 // if month = -1 negative value m3=-1+12 and y3--
 if(m3 < 0){
  m3 = 11;
  y3--;
 }
 
 displayAge(y3,m3,d3)
}

function getDayesInMonth(year,month){
  // 0=> return last day of month
return new Date(year,month,0).getDate();
}

function displayAge(year,month,day){
 p.innerHTML = `you are <span> ${year} </span> years , <span> ${month} </span> months and <span> ${day} </span> days old`
}
