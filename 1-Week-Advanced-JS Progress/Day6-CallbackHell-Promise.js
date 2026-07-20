//promise setup for color example (callback hell)-----------------------------------------------------
// h1 = document.createElement("h1");
// h1.innerText = "Hello World";
// document.body.append(h1);

// function changeColor(color,delay,nextcolorChange){
//     setTimeout(()=>{
//         h1.style.color = color;
//         nextcolorChange();
//     },delay);
// }

// changeColor("red",1000,()=>{
//     changeColor("blue",1000,()=>{
//         changeColor("pink",1000,()=>{
//             changeColor("yellow",1000);
//         })
//     })
// })




//-------------------------------------------------------------------------------------------------------------

// h1 = document.createElement("h1");
// h1.innerText = "Hello World";
// document.body.append(h1);

// function changeColor(color,delay,nextcolorChange){
//     setTimeout(()=>{
//         h1.style.color = color;
//         nextcolorChange();
//     },delay);
// }

// changeColor("red",1000,()=>{
//     changeColor("blue",1000,()=>{
//         changeColor("pink",1000,()=>{
//             changeColor("yellow",1000);
//         })
//     })
// })


//async
async function greet(data,resolve,reject){
    let internetSpeed = Math.floor(Math.random()*10)+1;
    if(internetSpeed>4){
        resolve: "Data Saved"
    }else{
        reject: "Weak connection";
    }
}

greet("Shivraj")
.then((resolve)=>{
    console.log("promise was resolved");
    console.log(data)
})
.catch((reject)=>{
    console.log("promise was rejected");
    console.log(data)
})




























//Callback Hell Example and setting for promise;
// function saveDb(data, success, failure){
//     let internetSpeed = Math.floor(Math.random()*10)+1;
//     if(internetSpeed>4){
//         success();
//     }else{
//         failure();
//     }
// }

// saveDb("shivraj jagtap",()=>{
//     console.log("Data was saved");
//     saveDb("apna college",()=>{
//         console.log("data2 was saved");
//         saveDb("ritesh hood",()=>{
//             console.log("data3 was saved");
//         },()=>{
//             console.log("data3 was not saved");
//         })
//     },()=>{
//         console.log("data2 was not saved");
//     })
// },()=>{
//     console.log("weak connection, data was not saved");
// })

//use of promise
// function saveDb(data){
//     return new Promise((resolve,reject)=>{
//         let internetSpeed=Math.floor(Math.random()*10)+1;
//         if(internetSpeed>4){
//             resolve("resolve: data was saved");
//         }else{
//             reject("reject: weak connection");
//         }
//     });
// }

// saveDb("apna college")
// .then(()=>{
//     console.log("data1 was saved");
//     return saveDb("Shivraj Jagtap"); 
// })
// .then(()=>{
//     console.log("data2 was saved");
//     return saveDb("Hello World");
// })
// .then(()=>{
//     console.log("data3 was saved");
// })
// .catch(()=>{
//     console.log("promise was rejected");
// });