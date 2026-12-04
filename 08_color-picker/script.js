const inputVal = document.querySelector('#color')
const colorValue = document.querySelector('#color-value')

inputVal.addEventListener('input', function (){
    document.body.style.backgroundColor = inputVal.value
    colorValue.textContent = inputVal.value
})