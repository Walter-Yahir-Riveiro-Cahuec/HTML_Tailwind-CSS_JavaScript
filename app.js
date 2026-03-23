const inputX1 = document.getElementById('x_1');
const inputY1 = document.getElementById('y_1');
const inputX2 = document.getElementById('x_2');
const inputY2 = document.getElementById('y_2');

const btn_calculate = document.getElementById('btn_calculate');
const btn_clear = document.getElementById('btn_clear');
const results_box = document.getElementById('results_box');
const result_text = document.getElementById('result_text');

btn_calculate.addEventListener('click', function() {

    const x_1 = parseFloat(inputX1.value);
    const y_1 = parseFloat(inputY1.value);
    const x_2 = parseFloat(inputX2.value);
    const y_2 = parseFloat(inputY2.value);

    if (isNaN(x_1) || isNaN(y_1) || isNaN(x_2) || isNaN(y_2)){
        alert('Porfavor, ingrese valores numéricos válidos para las coordenadas.');
        return;
    }

    const numerator = y_2 - y_1;
    const denominator = x_2 - x_1;
    let slope;

    if (denominator === 0) {
        slope = 'La pendiente es indefinida (línea vertical)';
    } else {
        slope = numerator / denominator;
    }

    result_text.textContent = `La pendiente de la recta que pasa por los puntos es: ${slope}`;

    results_box.classList.remove('hidden');
});

btn_clear.addEventListener('click', function() {
    inputX1.value = '';
    inputY1.value = '';
    inputX2.value = '';
    inputY2.value = '';
    results_box.classList.add('hidden');
});