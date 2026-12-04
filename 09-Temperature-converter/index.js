const celciusE = document.getElementById('celsius')
const fahrenheitE = document.getElementById('fahrenheit')
const kelvinE = document.getElementById('kelvin')

function computeTemp(event) {
    const currentValue = +event.target.value;

    switch(event.target.name) {
           case "celsius":
            kelvinE.value  = (currentValue + 273.32).toFixed(2)
            fahrenheitE.value = (currentValue*1.8 + 32).toFixed(2)
            break;
           case "fahrenheitE":
            celciusE.value = ((currentValue - 32)/1.8).toFixed(2);
            kelvinE.value = ((currentValue - 32)/1.8 + 273.32).toFixed(2);
            break;

           case "kelvin":
                celciusE.value = (currentValue - 273.32).toFixed(2);
                fahrenheitE.value = ((currentValue - 273.32)*1.8 + 32).toFixed(2);
                break;
                default:
                break;
    }
}