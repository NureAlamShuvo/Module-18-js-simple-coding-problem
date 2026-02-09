function evenAvarage(number){
    let evenAarr = [];
    for(let num of number){
        if(num % 2 === 0){
            evenAarr.push(num);
        }
    }
    let sum = 0;
    for(let evenNum of evenAarr){
        sum += evenNum;
    }
    const avgEven = sum / evenAarr.length;
    return avgEven;
}
const arr = [2, 5, 12, 8, 9, 1, 4, 10];
const allArr = evenAvarage(arr);
console.log(allArr);
