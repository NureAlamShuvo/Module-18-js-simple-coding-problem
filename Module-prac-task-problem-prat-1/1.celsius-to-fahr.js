// celsius to fahrenheit convert
function celsiusToFahrenheit (celsius) {
    const fahrenheit = (celsius * 9/5) + 32;
    return fahrenheit;

}
const temperatureCelsius = 25;
const temperature  = celsiusToFahrenheit(temperatureCelsius);
console.log(temperature,"Fahrenheit");



// fahrentheit to celsius conver
function fahrentheitToCelsius (fahrenheit) {
    const fahrToCel = (fahrenheit-32) * 5 / 9;
    return fahrToCel;
}
const temperatureFahrentheit = 68;
const temperatureThrow = fahrentheitToCelsius(temperatureFahrentheit);
console.log(temperatureThrow,"Celsius");