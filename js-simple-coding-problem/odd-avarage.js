function oddAvarage(number){
    const oddsNumber = [];
    for(let num of number){
        if(num % 2 === 1){
            oddsNumber.push(num);
        }
    }
    let sum = 0;
    for(const sumOdds of oddsNumber){
        sum+= sumOdds;
    }
    return sum / oddsNumber.length;
}
const arr = [1, 3, 5, 4, 9, 12, 11];
const addArray = oddAvarage(arr);
console.log(addArray);