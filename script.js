// DARK MODE

document.getElementById("darkToggle").onclick=function(){
document.body.classList.toggle("dark")
}

// MOBILE MENU

const menu=document.getElementById("menu")
const nav=document.getElementById("navLinks")

menu.onclick=function(){
nav.classList.toggle("active")
}

// TYPING EFFECT

const text=["Web Developer","Electronics Engineer","JavaScript Learner"]

let count=0
let index=0
let currentText=""
let letter=""

function type(){

if(count===text.length){
count=0
}

currentText=text[count]

letter=currentText.slice(0,++index)

document.getElementById("typing").textContent=letter

if(letter.length===currentText.length){

count++
index=0

}

setTimeout(type,120)

}

type()