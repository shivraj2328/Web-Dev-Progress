// let btns = document.querySelectorAll("button");
// for(btn of btns){
//     // btn.onclick=()=>alert("Hello");
//     // btn.onmouseenter=()=>console.log("You entered the button area!");
//     btn.addEventListener("click",()=>console.log("You clicked me!"));
// }

//----------------------------------------------------------------------------------------------------------
//Activity
// let btn = document.querySelector("button");//accessing the button
// btn.addEventListener("click",function(){ //adding the eventListener
//     let h3 = document.querySelector("h3"); //creating the h3 heading
//     let rColor = randomColor(); //assigning the randomColor function to rColor
//     h3.innerText = rColor; //assigning the value of rColor to h3 heading
//     console.log("Created");
//     let div = document.querySelector("div"); //accessing the div
//     div.style.backgroundColor=rColor; //assigning rColor as a background color to div 
//     btn.style.backgroundColor=rColor; //assigning rColor as a background color to div 
// });

// function randomColor(){ //defining the function randomColor that returns the rgb color value.
//     let r = Math.floor(Math.random()*255);          
//     let g = Math.floor(Math.random()*255);          
//     let b = Math.floor(Math.random()*255);   
//     let rgb = `rgb(${r},${g},${b})`;  
//     return rgb;    
// }


// let form = document.querySelector("form");
// form.addEventListener("submit",function(event){
//     event.preventDefault();
// });
// let input = document.querySelector("#user");
// input.addEventListener("change",function(){
//     console.dir(input);
//     console.log(input.value);
// });
// ----------------------------------------------------------------------------------------------------------------------------------
//Event-Bubbling
// let div = document.querySelector("div");
// let ul = document.querySelector("ul");
// let li = document.querySelector("li");

// div.addEventListener("click",function(){
//     console.log("div was clicked");
// })
// ul.addEventListener("click",function(event){
//     event.stopPropagation
//     console.log("ul was clicked");
// })
// li.addEventListener("click",function(event){
//     event.stopPropagation;
//     console.log("li was clicked");
// });

let btn = document.querySelector("button");//accessing the button
let color = "green";
btn.addEventListener("click",function(){
    let r = Math.floor(Math.random()*225);
    let g = Math.floor(Math.random()*255);
    let b = Math.floor(Math.random()*255);
    let rgb = `rgb(${r},${g},${b})`;
    let div = document.querySelector("div");
    div.innerText="You Love Green";
    div.style.backgroundColor=rgb;
    console.log(document.querySelector("div").style.backgroundColor);
}); //adding the eventListener