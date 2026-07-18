// let arr = [
//     {name:"Shivraj",
//     age:21,
//     city:"pune"
//     },
//     {
//         name:"Ritesh",
//         age:23,
//         city:"jalna"
//     },
//     {
//         name:"Onkar",
//         age:24,
//         city:"Karad",
//     }
// ];

// arr.forEach((student)=>{
//     console.log(student.marks);
// })

// let num = [1,2,3,4,];
// let arr = [10,20,25,30,15,9,65];
// let check = arr.every((el)=>(el%10==0));
// console.log(check);

// function getMin(){
//     let minimum = arr.reduce((min,el)=>{
//         if(min<el){
//             return min;
//         }else{
//             return el;
//         }
//     })

//     return minimum;
// }
// console.log(getMin());

//Qs1.Square and sum the array elements using the arrow function and then find the average of the array.
// let arr = [1,2,3,4,5];
// let sq = arr.map((el)=>{
//     return el*el;
// })
// let sum = sq.reduce((sum,el)=>(sum+el));
// console.log(`The Sqaure is ${sq}`);
// console.log(`The sum is ${sum}`);
// console.log(avg = sum/arr.length);


//Qs2. Create a newarray using the map function whose each element is equal to the original element plus 5.
// let newArr = arr.map((el)=>el+5);
// console.log(newArr);


//Qs3. Create a new array whose elements are in uppercase of words present in the original array.
// let arr = ["shivraj","ramesh","jagtap"];
// let upper = arr.map((el)=>(el.toUpperCase()));
// console.log(upper);


// Qs4. Write a function called doubleAndReturnArgs which accepts an array and a variable number of arguments.The function should return a new array with the original array values and all of the additional arguments doubled.
function doubleAndReturnArgs(arr){
    let newarr = arr.map((arr)=>{
        console.log(arr*2)
    })
}
let arr = [1,2,3,4,5];
doubleAndReturnArgs(arr);

