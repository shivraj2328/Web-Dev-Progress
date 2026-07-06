let input = document.createElement("input");
let btn = document.createElement("button");
btn.innerHTML="Click Me!";
let body = document.querySelector("body");
body.appendChild(input);
body.appendChild(btn);

//attributes
input.setAttribute("placeholder","username");
btn.setAttribute("id","btn");
document.querySelector("#btn").classList.add("bordering");
console.log(document.querySelector("#btn").classList);

//h1
let h1 = document.createElement("h1");
h1.innerHTML="DOM practice!";
h1.classList.add("blue");
body.prepend(h1);

//p
let p = document.createElement("p");
p.innerHTML = "Apna college <b>Delta</b> Practice";
body.appendChild(p);