// count vowels of an string 
function vowelsCount (vowelsString){
    let countVowels = 0;
    const vowels = "aeiou";
    for (let latter of vowelsString){
        if(vowels.includes(latter)){
            countVowels++;
        }
    }
    return countVowels;
}
const str = "my name is nure alam shuvo and i am a programmer";
const strInto = vowelsCount(str);
console.log(strInto);