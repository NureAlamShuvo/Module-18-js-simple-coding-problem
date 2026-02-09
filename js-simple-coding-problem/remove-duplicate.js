// eki array te jodi same value bar bar thake taile sei same value ke remove kore dibe just ekta rakhbe.
function noDuplicate(allArr){
    const singleKhor = [];
    for(const noDupArr of allArr){
        if(singleKhor.includes(noDupArr) === false){
            singleKhor.push(noDupArr);
        }
    }
    return singleKhor;
}
const allFnd = ["Rakib", "Sujon", "Apon", "Rakib", "Arafat", "Sujon"];
const sigaretKhor = noDuplicate(allFnd);
console.log(sigaretKhor);
