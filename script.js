const input = document.getElementById('snils');
const error = document.getElementById('error');

input.addEventListener('input', function(){
    let numbers = input.value.replace(/\D/g, '');
    if (numbers.length> 11){
        numbers = numbers.slice(0, 11);
    }

    let result = '';

    if (numbers.length > 0) result += numbers.slice(0, 3);
    if (numbers.length > 3) result += '-' + numbers.slice(3, 6);
    if (numbers.length > 6) result += '-' + numbers.slice(6, 9);
    if (numbers.length > 9) result += ' ' + numbers.slice(9, 11);

    input.value = result;
    error.style.display = 'none';
});

input.addEventListener('blur', function () {
    const numbers = input.value.replace(/\D/g, '');

    if (numbers.length !== 11 || !checkSnils(numbers)) {
        error.style.display = 'block';
    }

});

function checkSnils(snils){
    let sum = 0;

    for (let i = 0; i < 9; i++){
        sum += (+snils[i]) * (9 - i);
    } 
    
    let control;

    if(sum < 100) {
        control = sum;
    } else if (sum === 100 || sum === 101) {
        control = 0;
    } else {
        control = sum % 101;
        if(control === 100){
           control = 0;
        }   
         
    }
 
   const inputControl = +snils.slice(9, 11);

    return control === inputControl;
};