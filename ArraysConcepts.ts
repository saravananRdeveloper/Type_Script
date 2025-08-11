let firstname :(string | boolean) []=["Ram","sita","124",true];
console.log(firstname[0]);
firstname.push("testing");

console.log("------------------");
for(let e in firstname){
    console.log(firstname[e]);
}


// let numbers : number[]=[1,2,3,4,5];
// console.log(numbers[2]);
// let EmpDetails : any[]=["Ram",1,"sita",true];
// console.log(EmpDetails[3]);
// let Lastname : Array<any>=[9,6585,true,"sita"];
// console.log(Lastname[3]);

// //iteration over an array
// let fruits : string[]=["apple","banana","orange"];
// for(let i=0;i<fruits.length;i++){
//     console.log(fruits[i]);
// }
// console.log("------------------");
// //in Loop
// for(let e in fruits){
//     console.log(fruits[e]) 
// } 
