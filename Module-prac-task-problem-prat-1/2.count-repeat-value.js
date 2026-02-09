function repetedValue (numbers, find){
    let repeatValue = 0;
    for (let repeatElement of numbers){
        if(repeatElement === find){
            repeatValue++;
        }
    }
    return repeatValue;
}
const arr = [5, 6, 11, 12, 98, 5];
const arrNumbers = repetedValue(arr, 5);
console.log(arrNumbers);

const arr2 = [5, 6, 11, 12, 98, 5];
const result = repetedValue(arr2, 25);
console.log(result);