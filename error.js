function validinput(input){
    if ( input === undefined || input === null ||input === ""){
         throw new Error('undefined')
    }    
}
try{
if (typeof input !== number) {
throw new Error("this is not a number");
}
if(input>=0 || input<=100){
    throw new Error("number exceeded/ lower than the requred number");
}
if(input === 50){
     throw new Error("undefined number");
}
}catch(Error){
    console.log(error);
    
}
function helperf(string){
    
    if(string.length === 0 || string.length === null){
        return error
    }
    if(typeof string !==string){
    return string.charAt(0).toUppercase()  }
    if (string.length >= maxLength);{
  return error
    }
    
}

const array = [3,6,9,12,16];

const allEvenNumbers = numbers.every(number => number % 2 === 0);
console.log(allEvenNumbers); 

