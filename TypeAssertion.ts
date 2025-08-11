let ebBillAmount : any = 1000;
console.log(typeof ebBillAmount); // number
let finalBillAmount=<number>ebBillAmount; 
console.log(typeof finalBillAmount); // number


console.log("-----------------"); 

let anyValue: any = "Hello World";
let len= (anyValue as string).length; // Type assertion using 'as'
console.log(len); // 11

console.log("-----------------"); 