// Inch to feet
function inchToFeet(inch){
    const feetFraction = inch / 12;
    const feetNumber = parseInt(feetFraction);
    const mainInch =  inch % 12;
    const result = feetNumber + " feet " + mainInch + " inch";
    return result;
}
const inchSize = inchToFeet(75);
console.log(inchSize);

// Miles to kilometers
function mileToKilometer(mile){
    const kiloMeter = mile * 1.60934;
    return kiloMeter;
}
const milessize = mileToKilometer(2);
console.log(milessize);

// kilometers to miles
function kilometersToMile(kilo){
    const mile = kilo * 0.621371;
    return mile;
}
const kilos = kilometersToMile(2);
console.log(kilos);