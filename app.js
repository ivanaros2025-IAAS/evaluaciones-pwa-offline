/* ---------------- CONFIG ---------------- */
const respuestasMC = {1:"C", 2:"D", 3:"C", 4:"A", 5:"D"};
const respuestasVF = {1:"V", 2:"F", 3:"V", 4:"V", 5:"F"};
const respuestasIII = {1:1, 2:4, 3:5, 4:2, 5:3, 6:7, 7:6};
const respuestasIV = {
    1:7, // Rueda Guía
    2:8, // Cadena de Oruga
    3:3, // Rodillos Guías Superiores
    4:1, // Corona dentada (Sprocket)
    5:2, // Mando Final
    6:4, // Rueda Tensora
    7:5, // Bastidor
    8:6  // Rodillos Guía Inferiores
};

// Tabla de conversión de puntaje a porcentaje
const tablaPuntaje = {
    0: 1,
    2: 8.5,
    4: 16,
    5: 19.8,
    10: 38.6,
    20: 76.2,
    21: 80, // Mínimo para aprobar
    28: 90,
    30: 92.9,
    35: 100
};

/* ---------------- GENERAR FORMULARIO ---------------- */
function crearSelect(opciones, nombre){
    let html = `<select name="${nombre}"><option value="">---</option>`;
    opciones.forEach(num => html += `<option value="${num}">${num}</option>`);
    html += "</select>";
    return html;
}

// Sección 2 (V/F) - Generar dinámicamente
document.getElementById("seccion2").innerHTML =
    Array.from({length:5}, (_,i) => `
        <div class="preg">
            ${i+1})  
            V <input type="radio" name="s2_${i+1}" value="V">
            F <input type="radio" name="s2_${i+1}" value="F">
        </div>
    `).join("");

// Sección 3 (1–7) - Generar dinámicamente
document.getElementById("seccion3").innerHTML =
    Array.from({length:7}, (_,i) => `
        <div class="preg">
            ${i+1})  
            1 <input type="radio" name="s3_${i+1}" value="1">
            2 <input type="radio" name="s3_${i+1}" value="2">
            3 <input type="radio" name="s3_${i+1}" value="3">
            4 <input type="radio" name="s3_${i+1}" value="4">
            5 <input type="radio" name="s3_${i+1}" value="5">
            6 <input type="radio" name="s3_${i+1}" value="6">
            7 <input type="radio" name="s3_${i+1}" value="7">
        </div>
    `).join("");

// Sección 4 (1–8) - Generar dinámicamente
const nombresS4 = [
    "Rueda Guía",
    "Cadena de Oruga",
    "Rodillos Superiores",
    "Corona dentada,Sprocket",
    "Mando Final",
    "Rueda Tensora",
    "Bastidor",
    "Rodillos Guía Inferiores"
];

document.getElementById("seccion4").innerHTML =
    nombresS4.map((txt, i) => `
        <div class="preg">
            ${txt}:  
            1 <input type="radio" name="s4_${i+1}" value="1">
            2 <input type="radio" name="s4_${i+1}" value="2">
            3 <input type="radio" name="s4_${i+1}" value="3">
            4 <input type="radio" name="s4_${i+1}" value="4">
            5 <input type="radio" name="s4_${i+1}" value="5">
            6 <input type="radio" name="s4_${i+1}" value="6">
            7 <input type="radio" name="s4_${i+1}" value="7">
            8 <input type="radio" name="s4_${i+1}" value="8">
        </div>
    `).join("");

/* ---------------- EVALUAR ---------------- */
function evaluar(){
    let puntaje = 0;

    // Sección 1 (2 puntos por respuesta correcta) - usando radios
    for(let i = 1; i <= 5; i++){
        const radio = document.querySelector(`input[name="s1_${i}"]:checked`);
        if(radio && radio.value === respuestasMC[i]) puntaje += 2;
    }

    // Sección 2 (2 puntos por respuesta correcta) - usando radios
    for(let i = 1; i <= 5; i++){
        const radio = document.querySelector(`input[name="s2_${i}"]:checked`);
        if(radio && radio.value === respuestasVF[i]) puntaje += 2;
    }

    // Sección 3 (1 punto por respuesta correcta) - usando radios
    for(let i = 1; i <= 7; i++){
        const radio = document.querySelector(`input[name="s3_${i}"]:checked`);
        if(radio && radio.value === respuestasIII[i].toString()) puntaje += 1;
    }

    // Sección 4 (1 punto por respuesta correcta) - usando radios
    for(let i = 1; i <= 8; i++){
        const radio = document.querySelector(`input[name="s4_${i}"]:checked`);
        if(radio && radio.value === respuestasIV[i].toString()) puntaje += 1;
    }

    return puntaje;
}

/* ---------------- CALCULAR PORCENTAJE ---------------- */
function calcularPorcentaje(puntaje) {
    // Si el puntaje está exactamente en la tabla
    if(tablaPuntaje.hasOwnProperty(puntaje)) {
        return tablaPuntaje[puntaje];
    }

    // Si no, hacer interpolación lineal
    const puntajes = Object.keys(tablaPuntaje).map(Number).sort((a, b) => a - b);
    let puntajeInferior = 0;
    let puntajeSuperior = 35;

    for(let i = 0; i < puntajes.length; i++) {
        if(puntaje < puntajes[i]) {
            puntajeSuperior = puntajes[i];
            puntajeInferior = i > 0 ? puntajes[i-1] : 0;
            break;
        }
    }

    const porcInferior = tablaPuntaje[puntajeInferior];
    const porcSuperior = tablaPuntaje[puntajeSuperior];

    // Interpolación lineal
    return porcInferior + ((puntaje - puntajeInferior) * (porcSuperior - porcInferior)) / (puntajeSuperior - puntajeInferior);
}

/* ---------------- BOTONES ---------------- */
document.getElementById("enviarBtn").addEventListener("click", () => {
    const puntaje = evaluar();
    const porcentaje = calcularPorcentaje(puntaje).toFixed(1);
    
    const resultadoDiv = document.getElementById("resultado");
    resultadoDiv.style.display = "block";
    
    if(porcentaje >= 80) {
        resultadoDiv.className = "aprobado";
        resultadoDiv.innerHTML = `
            <h3>✅ APROBADO</h3>
            Puntaje: <b>${puntaje}/35</b><br>
            Porcentaje: <b>${porcentaje}%</b><br>
            <strong>¡Felicidades! Has aprobado la evaluación.</strong>
        `;
    } else {
        resultadoDiv.className = "reprobado";
        resultadoDiv.innerHTML = `
            <h3>❌ REPROBADO</h3>
            Puntaje: <b>${puntaje}/35</b><br>
            Porcentaje: <b>${porcentaje}%</b><br>
            <strong>Necesitas al menos 80% para aprobar.</strong>
        `;
    }
});

// NUEVO BOTÓN: Calcular Porcentaje
document.getElementById("calcularBtn").addEventListener("click", () => {
    const puntaje = evaluar();
    const porcentaje = calcularPorcentaje(puntaje).toFixed(1);
    
    const resultadoDiv = document.getElementById("resultado");
    resultadoDiv.style.display = "block";
    resultadoDiv.className = "";
    
    if(porcentaje >= 80) {
        resultadoDiv.innerHTML = `
            <h3>Porcentaje Obtenido</h3>
            Puntaje: <b>${puntaje}/35</b><br>
            Porcentaje: <b>${porcentaje}%</b><br>
            <strong>APROBADO</strong>
        `;
    } else {
        resultadoDiv.innerHTML = `
            <h3>Porcentaje Obtenido</h3>
            Puntaje: <b>${puntaje}/35</b><br>
            Porcentaje: <b>${porcentaje}%</b><br>
            <em>Nota: Necesitas al menos 80% para aprobar</em>
        `;
    }
});