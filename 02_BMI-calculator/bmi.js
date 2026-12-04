const form = document.querySelector('form')

form.addEventListener('submit', function (e){
    e.preventDefault();

    
    const height = parseInt(document.querySelector('#height').value);
    const weigth = parseInt(document.querySelector('#weight').value);
    const results = document.querySelector('#results')


    if (height === "" || height < 0 || isNaN(height)) {
       results.innerHTML = `pls give a valid height ${height}`
    } else if (weigth === "" || weigth < 0 || isNaN(weigth)) {
        results.innerHTML = `pls give a valid weight ${weigth}`
    } else {
        const bmi = (weigth / ((height * height) / 10000)).toFixed(2);

        // to show the result
        results.innerHTML = `<span>${bmi}</span>`

        if (bmi < 18.6) {
            results.innerHTML = `${bmi} - Under Weight`
        } else if (bmi >= 18.6 && bmi <= 24.9) {
            results.innerHTML = ` ${bmi} - Normal Weight`
        } else {
            results.innerHTML = ` ${bmi} - Over Weight`
        }
        
        }
})

