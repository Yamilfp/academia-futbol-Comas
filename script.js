
"use strict";

// ========================================
// 1. ACTUALIZAR EL AÑO DEL PIE DE PÁGINA
// ========================================

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// ========================================
// 2. OBTENER LOS ELEMENTOS DEL FORMULARIO
// ========================================

const leadForm = document.getElementById("leadForm");
const successMessage = document.getElementById("successMessage");


// ========================================
// 3. VALIDAR Y PROCESAR EL FORMULARIO
// ========================================
const listaConsultas = document.getElementById("listaConsultas");

// 1. Cargar consultas previas de localStorage (si no hay, inicia vacío [])
const guardadas = localStorage.getItem("consultasAcademia");
const consultas = guardadas ? JSON.parse(guardadas) : [];

// 2. Función para dibujar la lista en pantalla
function mostrarConsultas() {
    if (!listaConsultas) return;
    listaConsultas.innerHTML = "";

    consultas.forEach(function (c) {
        const item = document.createElement("li");
        item.style.padding = "10px";
        item.style.marginBottom = "8px";
        item.style.background = "#ffffff";
        item.style.border = "1px solid #e5e7eb";
        item.style.borderRadius = "8px";
        item.textContent = `👤 ${c.nombre} | 📞 ${c.telefono} | ⚽ ${c.edad} | Nivel: ${c.experiencia || "No indicado"}`;
        listaConsultas.appendChild(item);
    });
}

mostrarConsultas();

if (leadForm) {
    leadForm.addEventListener("submit", function (event) {
        // Evita que la página se recargue al enviar.
        event.preventDefault();

        // Comprueba que los campos obligatorios
        // estén correctamente completados.
        if (!leadForm.checkValidity()) {
            leadForm.reportValidity();
            return;
        }
        //capturar los valores de los inputs
        const nombre = document.getElementById("nombre").value.trim();
        const telefono = document.getElementById("telefono").value.trim();
        const edad = document.getElementById("edad").value;
        const experiencia = document.getElementById("experiencia").value;
        const consulta = document.getElementById("consulta").value.trim();

        // validación  propia en js. celular de 9 digitos
if (telefono.replace(/\s/g, "").length !== 9) {
        // Muestra un mensaje de confirmación.
        if (successMessage) {
            successMessage.style.display = "block";
            successMessage.style.color = "#bc2a37";
            successMessage.textContent = "Por favor, ingresa un número de teléfono válido de 9 dígitos.";
        }
        return;
    }
    // 5. Crear el objeto, guardarlo en el arreglo y en localStorage
        const nuevaConsulta = { nombre, telefono, edad, experiencia, consulta };
        consultas.push(nuevaConsulta);
        localStorage.setItem("consultasAcademia", JSON.stringify(consultas));
        mostrarConsultas();

          // 6. Mostrar confirmación con Template Literal
        if (successMessage) {
            successMessage.style.display = "block";
            successMessage.style.color = "#1b6b32";
            successMessage.textContent = `¡Gracias, ${nombre}! Consulta guardada en prueba local para la categoría ${edad}.`;
            successMessage.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }

        leadForm.reset();
    });
}

//OBTENER EL CLIMA CON FECTH()
const climaInfo =document.getElementById("climaInfo")
async function cargarClima() {
    if (!climaInfo) return;
    try {
        const respuesta = await fetch(
            "https://api.open-meteo.com/v1/forecast?latitude=-11.93&longitude=-77.05&current_weather=true"
        );
        const datos = await respuesta.json();
        const temp = datos.current_weather.temperature;
        const viento = datos.current_weather.windspeed;

        climaInfo.textContent = `Temperatura actual: ${temp}°C | Viento: ${viento} km/h. ¡Listos para entrenar!`;
    } catch (error) {
        climaInfo.textContent = "No se pudo cargar el clima en este momento.";
        console.error("Error al obtener el clima:", error);
    }
}

cargarClima();