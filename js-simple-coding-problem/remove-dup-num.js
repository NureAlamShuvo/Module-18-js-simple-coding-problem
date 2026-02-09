function noDuplicateNum(numbers){
    const uniqueNum = [];
    for(const sameNum of numbers){
        if(uniqueNum.includes(sameNum) === false){
            uniqueNum.push(sameNum);
        }
    }
    return uniqueNum;
}

const numArr = [1, 2, 3, 1, 2, 5, 5, 3, 4, 4];
const finalNumber = noDuplicateNum(numArr);
console.log(finalNumber);