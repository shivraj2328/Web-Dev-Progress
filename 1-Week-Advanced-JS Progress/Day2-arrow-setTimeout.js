//Qs1. Write an arrow function named arrayAverage that accepts an array of numbers and returns the average of those numbers.
// let arr = [1,2,3,4,5];
// let total = 0;
// const func = (arr) =>{
//     for(let i = 0;i<arr.length;i++){
//         total = total+arr[i];
//     }
//     return total/arr.length;
// }
// console.log(func(arr));


//Qs2.Write an arrow function named isEven() that takes a single number as argument and returns if it is even or not.
// let n = 0;;
// const isEven = (n) => n%2==0;
// console.log(isEven(14));


//Q5.
// const object={
//     message:'Hello,World!',
//     logMessage(){
//         console.log(this.message);
//     }
// };
// setTimeout(object.logMessage,1000);


// //Q6.
// let length=4; 
// function callback(){
//     console.log(this.length);
//     }
//     const object={
//         length:5,
//         method(callback){
//             callback();
//         },
//     };
//     object.method(callback,1,2); 


function one(){
    return 1;
}

function two(){
    return one() + one();
}

function three(){
    let ans = one() + two();
    console.log(ans);
}

three();
