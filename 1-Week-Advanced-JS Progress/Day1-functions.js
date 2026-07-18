//Qs1.Write a JavaScript function that returns array elements larger than a number.
// function largerno(){
//     let arr = [12,13,5,6,20];
//     let n = 10;
//     let final = [];
//     for(let i=0;i<arr.length;i++){
//         if(arr[i]>n){
//             final.push(arr[i]);
//         }
//     }
//     return final;
// }
// largerno();
// console.log(largerno());


//Q2. Write a JavaScript function to extract unique characters from a string. Example:str=“abcdabcdefgggh” 
// ans=“abcdefgh”

// function uniqueChar(){
//     let str = "abcdabcdefgggh";
//     let ans = "";
//     for(let i = 0; i<str.length;i++){
//         // let curr = str[i];
//         if(ans.indexOf(str[i])==-1){
//             ans= ans+str[i];
//         }
//     }return ans;
// }
// console.log(uniqueChar());


// Q3. Write a JavaScript function that accepts a list of country names as input and returns the longest country name as output. Example:country=["Australia","Germany","UnitedStatesofAmerica"]
// output:"UnitedStatesofAmerica"

// let country = ["Australia","Germany","UnitedStatesofAmerica"];
// function larCountry(country){
//     let ansIdx = 0;
//     for(let i =0;i<country.length;i++){
//         let anslen = country[ansIdx].length;
//         let currlen = country[i].length;
//         if(anslen < currlen){
//             ansIdx = i;
//     }
// }
// return country[ansIdx];
// }
// console.log(larCountry(country));


//Qs4. Write a JavaScript function to count the number of vowels in a String argument.
// let str = "Hello";
// function vowCount(str){
//     let count = 0;
//     for(let i=0;i<str.length;i++){
//         if(str[i]==="a" ||
//             str[i]==="e" ||
//             str[i]==="i" ||
//             str[i]==="o" ||
//             str[i]==="u"
//         ){
//             count++;
//         }
//     }
//     return count;
// }
// console.log(vowCount(str));

//Qs5.Write a JavaScript function to generate a random number within a range(start,end).
let start = 0;
let end = 0;
function rangNo(start,end){
    let diff = end - start;
    return ranNo = Math.floor(Math.random()*diff)+start;
}
console.log(rangNo(100,150));