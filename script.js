const pantalla = document.getElementById("pantalla");
const input = document.getElementById("inputDato");
const btn = document.getElementById("btnEnviar");
const instruccion = document.getElementById("instruccion");

let paso = 1;
let datosCargados = {};

function mostrarEnPantalla(num, titulo, res) {
    pantalla.innerHTML += `<span class="ej-num">#${num} ${titulo}:</span><br>`;
    pantalla.innerHTML += `<span class="ej-res">> ${res}</span><br><br>`;
    pantalla.scrollTop = pantalla.scrollHeight; // Auto-scroll hacia abajo
}

function procesar() {
    let valor = input.value.trim();
    if (valor === "") return;

    switch (paso) {
        case 1:
            datosCargados.nombre = valor;
            mostrarEnPantalla(1, "Nombre", valor);
            instruccion.innerHTML = "2. Ingresa el <b>Número A</b>:";
            paso++;
            break;
        case 2:
            datosCargados.a = Number(valor);
            instruccion.innerHTML = "2. Ingresa el <b>Número B</b>:";
            paso++;
            break;
        case 3:
            datosCargados.b = Number(valor);
            mostrarEnPantalla(2, "Suma A+B", datosCargados.a + datosCargados.b);
            instruccion.innerHTML = "3. Ingresa tu <b>Edad</b>:";
            paso++;
            break;
        case 4:
            let edad = Number(valor);
            mostrarEnPantalla(3, "Edad", edad + " años");
            mostrarEnPantalla(4, "toString", (100).toString());
            mostrarEnPantalla(5, "PI", Math.PI.toFixed(4));
            instruccion.innerHTML = "6. <b>Base</b> del rectángulo:";
            paso++;
            break;
        case 5:
            datosCargados.base = Number(valor);
            instruccion.innerHTML = "6. <b>Altura</b> del rectángulo:";
            paso++;
            break;
        case 6:
            let alt = Number(valor);
            mostrarEnPantalla(6, "Área Rectángulo", datosCargados.base * alt);
            mostrarEnPantalla(11, "Par/Impar (A)", (datosCargados.a % 2 === 0 ? "Par" : "Impar"));
            instruccion.innerHTML = "14. Ingresa una <b>Nota (0-20)</b>:";
            paso++;
            break;
        case 7:
            let nota = Number(valor);
            mostrarEnPantalla(14, "Nota", nota >= 11 ? "Aprobado" : "Desaprobado");
            instruccion.innerHTML = "18. ¿Tabla de qué número?";
            paso++;
            break;
        case 8:
            let t = Number(valor);
            let tabla = ""; for(let i=1; i<=10; i++) tabla += `${t}x${i}=${t*i} | `;
            mostrarEnPantalla(18, "Tabla", tabla);
            
            // Ejercicios automáticos finales
            mostrarEnPantalla(19, "Cuenta atrás", "10 9 8 7 6 5 4 3 2 1");
            mostrarEnPantalla(20, "Arreglo", "💻 - 🖱️ - ⌨️");
            
            instruccion.innerHTML = "<b>¡Todo completado! ✅</b>";
            input.disabled = true;
            btn.disabled = true;
            break;
    }
    input.value = "";
    input.focus();
}

// Escuchar clic y tecla Enter
btn.addEventListener("click", procesar);
input.addEventListener("keypress", (e) => { if (e.key === "Enter") procesar(); });