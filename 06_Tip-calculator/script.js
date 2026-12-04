const bills = document.getElementById('bill')
const tips = document.getElementById('tip')
const cals = document.getElementById('calculate')
const Total = document.getElementById('total')

function calculateTotal(){
    const billvalue = Number(bills.value);
    const  tipvalue = Number(tips.value);

    const tipAmount = billvalue * tipvalue / 100;
    const totalAmount = billvalue + tipAmount;

    Total.textContent = totalAmount;
}

cals.addEventListener('click', calculateTotal);

/*
Bill = 500
Tip = 20%

Tip amount = 500 × 20 / 100
           = 100

Total = 500 + 100
      = 600
*/