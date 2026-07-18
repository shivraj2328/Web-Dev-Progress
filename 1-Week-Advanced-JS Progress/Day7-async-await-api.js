//await function

// function getNum(){
//     return new Promise ((resolve,reject)=>{
//         setTimeout(()=>{
//             let num = Math.floor(Math.random()*10)+1;
//            console.log(num);
//            resolve();
//         },1000);
            
//     })
// }

// async function displayNum(){
//     await getNum();
//     getNum();
// }

// displayNum();


// h1 = document.createElement("h1");
// h1.innerText = "Hello World";
// document.body.append(h1);

// async function changeColor(color,delay){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             h1.style.color = color;
//             resolve("color changed!");
//         },delay);
//     })
// }

// changeColor("red",1000)
// .then(()=>{
//     console.log("red color was applied");
//     return changeColor("green",1000);
// })
// .then(()=>{
//     console.log("green color was applied");
//     return changeColor("yellow",1000);
// })
// .then(()=>{
//     console.log("yellow color applied");
// })






//async await method for setting color callback hell problem
// h1 = document.createElement("h1");
// h1.innerText = "Hello World";
// document.body.append(h1);
// function changeColor(color,delay){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             h1.style.color = color;
//             resolve("color changed!");
//         },delay);
//     })
// }

// async function callColor(){
//     await changeColor("red",1000);
//     await changeColor("green",1000);
//     changeColor("yellow",1000);
// }

// callColor();



//await sync and error handling using try and catch
// h1 = document.createElement("h1");
// h1.innerText = "Hello World";
// document.body.append(h1);


// function changeColor(color,delay){
//     return new Promise((resolve,reject)=>{
//         let num = Math.floor(Math.random()*5)+1;
//         if(num>3){
//             reject("promise rejected");
//         }
//         setTimeout(()=>{
//             h1.style.color = color;
//             resolve("color changed!");
//         },delay);
//     })
// }

// async function callColor(){
//     try{
//         await changeColor("red",1000);
//         await changeColor("green",1000);
//         changeColor("yellow",1000);
//     }catch(err){
//         console.log("error detected");
//         console.log(err);
//     }
//     let num = 5;
//     console.log(num);
    
// }

// callColor();




//API data acessing and sending
// let jsonData = '{"fact":"Smuggling a cat out of ancient Egypt was punishable by death. Phoenician traders eventually succeeded in smuggling felines, which they sold to rich people in Athens and other important cities.","length":192}';

// let accessData = JSON.parse(jsonData);
// console.log(accessData.fact);

// let student={
//     name:"Shivraj",
//     marks:89
// }



// let url = "https://catfact.ninja/fact";

// fetch(url)
// .then((res)=>{
//     console.log(res);
//     return res.json();
// })
// .then((data)=>{
//     console.log(data.fact);
//     return fetch(url);
// })
// .then((res)=>{
//     // console.log(res)
//     return res.json();
// })
// .then((data)=>{
//     console.log(data.fact)
// })
// .catch((err)=>{
//     console.log(err);
// })

// let url = "https://catfact.ninja/fact2";

// async function reqData(){
//     try{
//     let res = await fetch(url);
//         let data = await res.json();
//         console.log(data.fact);
    
//         let res2 = await fetch(url);
//         let data2 = await res2.json();
//         console.log(data2.fact);
 
//     }catch(er){
//         console.log("error =",er);
//     }
// }


// // reqData();

