function leapYear(year){
    if(year % 100 !== 0 && year % 4 === 0){
        return true;
    }
    else if(year % 400 === 0 && year % 100 ===0){
        return true;
    }
    else{
       return false;
    }
}
const leapyearsal = leapYear(2052);
console.log("Is Leap Year :",leapyearsal);
const leapyearsal2 = leapYear(2014);
console.log("Is Leap Year :", leapyearsal2);
const leapyearsal3 = leapYear(2000);
console.log("Is Leap Year :",leapyearsal3);


// kono year ke 100 dia vag korle vagsesh thaka lagbe and 4 dia vag korle kono vag sesh thaka jabe na.
// And 400 dia vag korle vag sesh 0 thakbe and 100 dia vag korle vag sesh 0 thakbe.
// jodi 4 dia divissible hoy kintu abar 100 diao divissible taile hobe na .
