// let url = "https://catfact.ninja/fact";

// async function reqData(){
//     try{
//     let res = await axios.get(url);
//     console.log(res.data.fact);
 
//     }catch(er){
//         console.log("error =",er);
//     }
// }

// reqData();


// let url = "https://catfact.ninja/fact";

// let btn = document.querySelector("button");
// btn.addEventListener("click",async ()=>{
//     let fact = await getFact();
//     console.log(fact);
//     let p = document.querySelector("#result");
//     p.innerHTML=fact;
// });

// async function getFact(){
//     try{
//         let res = await axios.get(url);
//         return res.data.fact;
//     }catch(e){
//         console.log("error",e);
//         return "Could not load fact.";
//     }
// }



// let url = "http://universities.hipolabs.com/search?name=";


// let inp = document.querySelector("input");

// let btn = document.querySelector("button");
// btn.addEventListener("click",async()=>{
//    let country = document.querySelector("input").value;
//    let clgs = await getUni(country);
//    show(clgs);
// })
// function show(clgs){
//     let ul=document.querySelector("#list");
//     for (clg of clgs) {
//         let li = document.createElement("li");
//         li.innerText=clg.name;
//         ul.appendChild(li);
//     }
// }


// async function getUni(country){
//     try{
//         let res = await axios.get(url+country);
//         return res.data;
//     }catch(r){
//         console.log("error",e);
//     }
// }

let url = "http://universities.hipolabs.com/search?name="
async function getUni(){
    let res = await axios.get
}

