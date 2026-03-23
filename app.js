// 1. Traemos los elementos del HTML a JavaScript
const inputX1 = document.getElementById('x_1');
const inputY1 = document.getElementById('y_1');
const inputX2 = document.getElementById('x_2');
const inputY2 = document.getElementById('y_2');

const btn_calculate = document.getElementById('btn_calculate');
const btn_clear = document.getElementById('btn_clear');
const results_box = document.getElementById('results_box');
const result_text = document.getElementById('result_text');

// 2. Le decimos al botón que "escuche" cuando le hagan clic
btn_calculate.addEventListener('click', function() {
// 3. Extraemos el 'value' (lo que el usuario escribió) y lo convertimos a número decimal con parseFloat

    const x_1 = parseFloat(inputX1.value);
    const y_1 = parseFloat(inputY1.value);
    const x_2 = parseFloat(inputX2.value);
    const y_2 = parseFloat(inputY2.value);

// 4. Pequeña validación: Si alguno NO es un número (isNaN(Significa "Is Not a Number")), avisamos y detenemos el código
    if (isNaN(x_1) || isNaN(y_1) || isNaN(x_2) || isNaN(y_2)){
        alert('Porfavor, ingrese valores numéricos válidos para las coordenadas.');
        return; // Esto hace que la función se detenga aquí y no intente calcular nada
    }

// 5. Aplicamos la fórmula matemática
    const numerator = y_2 - y_1;
    const denominator = x_2 - x_1;
    let slope;

// 6. Prevenimos la división por cero (que daría infinito en JS o error en la vida real)
    if (denominator === 0) {
        slope = 'La pendiente es indefinida (línea vertical)';
    } else {
        slope = numerator / denominator;
    }

// 7. Inyectamos el resultado en el HTML
    result_text.textContent = `La pendiente de la recta que pasa por los puntos es: ${slope}`;

// 8. Le quitamos la clase 'hidden' de Tailwind a la caja para que se haga visible
    results_box.classList.remove('hidden');
});

// 9. Le decimos al botón de limpiar que, al hacer clic, borre los valores de los inputs y oculte la caja de resultados
btn_clear.addEventListener('click', function() {
    inputX1.value = '';
    inputY1.value = '';
    inputX2.value = '';
    inputY2.value = '';
    results_box.classList.add('hidden');
});