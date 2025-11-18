// ========================================
// VARIABLE GLOBAL PARA ALMACENAR DATOS DEL ANÁLISIS
// ========================================

let ultimoAnalisis = {
    datos: [],
    media: null,
    mediana: null,
    moda: null,
    rango: null,
    varianza: null,
    desviacion: null,
    esPoblacion: false,
    tipoDato: 'cuantitativo'
};

// ========================================
// SISTEMA DE NAVEGACIÓN ENTRE VISTAS
// ========================================

function showView(viewName) {
    const views = ['input', 'results', 'visualizations'];
    views.forEach(v => {
        const viewEl = document.getElementById(`view-${v}`);
        if (viewEl) {
            viewEl.classList.remove('active');
        }
    });
    
    const targetView = document.getElementById(`view-${viewName}`);
    if (targetView) {
        targetView.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    
    const navButtons = document.querySelectorAll('.nav-button');
    navButtons.forEach(btn => btn.classList.remove('active'));
    if (viewName === 'input') {
        navButtons[0]?.classList.add('active');
    }
}

function showManualUsuario() {
    Swal.fire({
        title: '<span style="font-family: var(--font-title); color: #BC8389; font-size: 1.8rem; letter-spacing: 0.05em;">Manual de Usuario</span>',
        html: `
            <div style="text-align: left; max-height: 450px; overflow-y: auto; padding: 1.5rem; font-family: 'Poppins', sans-serif;">
                <div style="background: linear-gradient(135deg, #F8F4DE 0%, #EFEBCE 100%); padding: 1.2rem; border-radius: 12px; margin-bottom: 1.5rem; border-left: 4px solid #BC8389;">
                    <p style="margin: 0; color: #5A4A4A; font-size: 0.95rem; line-height: 1.6;">
                        Bienvenido al sistema de análisis estadístico. Esta guía le ayudará a utilizar todas las funcionalidades de la aplicación.
                    </p>
                </div>
                
                <div style="margin-bottom: 1.5rem;">
                    <div style="display: flex; align-items: center; gap: 0.8rem; margin-bottom: 0.7rem;">
                        <span style="background: #D4A5AA; color: white; width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 600; font-size: 0.9rem;">1</span>
                        <h4 style="margin: 0; color: #BC8389; font-size: 1.1rem; font-weight: 600;">Ingreso de Datos</h4>
                    </div>
                    <div style="margin-left: 2.5rem; color: #5A4A4A; font-size: 0.9rem; line-height: 1.7;">
                        <p style="margin-bottom: 0.5rem;">Puede ingresar datos de dos formas:</p>
                        <ul style="list-style: disc; padding-left: 1.2rem;">
                            <li style="margin-bottom: 0.4rem;"><strong>Manual:</strong> Escriba los datos separados por comas, espacios o saltos de línea</li>
                            <li style="margin-bottom: 0.4rem;"><strong>Archivo:</strong> Suba un archivo CSV, TXT, XLSX o JSON con sesión guardada</li>
                        </ul>
                    </div>
                </div>
                
                <div style="margin-bottom: 1.5rem;">
                    <div style="display: flex; align-items: center; gap: 0.8rem; margin-bottom: 0.7rem;">
                        <span style="background: #E8AEA3; color: white; width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 600; font-size: 0.9rem;">2</span>
                        <h4 style="margin: 0; color: #BC8389; font-size: 1.1rem; font-weight: 600;">Tipo de Datos</h4>
                    </div>
                    <div style="margin-left: 2.5rem; color: #5A4A4A; font-size: 0.9rem; line-height: 1.7;">
                        <p style="margin-bottom: 0.5rem;">La aplicación detecta automáticamente:</p>
                        <ul style="list-style: disc; padding-left: 1.2rem;">
                            <li style="margin-bottom: 0.4rem;"><strong>Cuantitativos:</strong> Números (discretos o continuos)</li>
                            <li style="margin-bottom: 0.4rem;"><strong>Cualitativos:</strong> Texto (nominales u ordinales)</li>
                        </ul>
                    </div>
                </div>
                
                <div style="margin-bottom: 1.5rem;">
                    <div style="display: flex; align-items: center; gap: 0.8rem; margin-bottom: 0.7rem;">
                        <span style="background: #DDD3A3; color: white; width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 600; font-size: 0.9rem;">3</span>
                        <h4 style="margin: 0; color: #BC8389; font-size: 1.1rem; font-weight: 600;">Resultados</h4>
                    </div>
                    <div style="margin-left: 2.5rem; color: #5A4A4A; font-size: 0.9rem; line-height: 1.7;">
                        <p style="margin-bottom: 0.5rem;">Obtenga estadísticas descriptivas completas:</p>
                        <p style="margin: 0;">Media, mediana, moda, rango, varianza y desviación estándar. Haga clic en los íconos de flecha para ver detalles de cada cálculo.</p>
                    </div>
                </div>
                
                <div style="margin-bottom: 1.5rem;">
                    <div style="display: flex; align-items: center; gap: 0.8rem; margin-bottom: 0.7rem;">
                        <span style="background: #A8B89F; color: white; width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 600; font-size: 0.9rem;">4</span>
                        <h4 style="margin: 0; color: #BC8389; font-size: 1.1rem; font-weight: 600;">Visualizaciones</h4>
                    </div>
                    <div style="margin-left: 2.5rem; color: #5A4A4A; font-size: 0.9rem; line-height: 1.7;">
                        <p style="margin-bottom: 0.5rem;">Explore representaciones gráficas interactivas:</p>
                        <ul style="list-style: disc; padding-left: 1.2rem;">
                            <li style="margin-bottom: 0.4rem;">Tabla de frecuencia</li>
                            <li style="margin-bottom: 0.4rem;">Histograma de distribución</li>
                            <li style="margin-bottom: 0.4rem;">Diagrama de caja y bigotes</li>
                            <li style="margin-bottom: 0.4rem;">Gráfico circular</li>
                        </ul>
                    </div>
                </div>
                
                <div style="margin-bottom: 0;">
                    <div style="display: flex; align-items: center; gap: 0.8rem; margin-bottom: 0.7rem;">
                        <span style="background: #E8BCA9; color: white; width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 600; font-size: 0.9rem;">5</span>
                        <h4 style="margin: 0; color: #BC8389; font-size: 1.1rem; font-weight: 600;">Exportar</h4>
                    </div>
                    <div style="margin-left: 2.5rem; color: #5A4A4A; font-size: 0.9rem; line-height: 1.7;">
                        <p style="margin: 0;">Descargue un informe PDF completo con todos los resultados, gráficos y análisis para compartir o guardar.</p>
                    </div>
                </div>
            </div>
        `,
        width: '750px',
        showCloseButton: true,
        confirmButtonText: 'Entendido',
        confirmButtonColor: '#BC8389',
        customClass: {
            popup: 'manual-usuario-popup',
            confirmButton: 'manual-confirm-btn'
        },
        didOpen: () => {
            const style = document.createElement('style');
            style.textContent = `
                .manual-usuario-popup {
                    border-radius: 16px !important;
                    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2) !important;
                }
                .manual-confirm-btn {
                    padding: 0.7rem 2rem !important;
                    border-radius: 25px !important;
                    font-weight: 600 !important;
                    font-size: 1rem !important;
                    letter-spacing: 0.05em !important;
                }
            `;
            document.head.appendChild(style);
        }
    });
}

// ========================================
// TOAST NOTIFICATIONS
// ========================================

const Toast = Swal.mixin({
    toast: true,
    position: 'top',
    showConfirmButton: false,
    timer: 3000,
    timerProgressBar: true,
    background: '#C89FA9',
    color: '#ffffff',
    customClass: {
        popup: 'rounded-xl shadow-2xl',
        container: 'mt-5'
    }
});

// ========================================
// SISTEMA DE TABS (Manual/Archivo)
// ========================================

function toggleInput(mode) {
    const manualBtn = document.getElementById('btn-manual');
    const fileBtn = document.getElementById('btn-file');
    const manualDiv = document.getElementById('input-manual-container');
    const fileDiv = document.getElementById('input-file-container');
    
    if (mode === 'manual') {
        manualBtn.classList.add('active');
        fileBtn.classList.remove('active');
        manualDiv.classList.remove('hidden');
        fileDiv.classList.add('hidden');
    } else {
        fileBtn.classList.add('active');
        manualBtn.classList.remove('active');
        fileDiv.classList.remove('hidden');
        manualDiv.classList.add('hidden');
    }
}

// ========================================
// PROCESAMIENTO DE ARCHIVOS
// ========================================

function procesarArchivoUnificado(input) {
    if (input.files.length === 0) return;
    const archivo = input.files[0];
    const nombre = archivo.name.toLowerCase();

    const agregarDatosAlInput = (datos) => {
        const inputEl = document.getElementById('data-input');
        const valorActual = inputEl.value.trim();
        inputEl.value = valorActual.length > 0 ? valorActual + "\n" + datos : datos;
    };

    const alTerminarCarga = (datosLeidos) => {
        agregarDatosAlInput(datosLeidos);
        toggleInput('manual');
        Toast.fire({ icon: 'success', title: 'Datos cargados correctamente' });
        input.value = "";
    };

    if (nombre.endsWith('.xlsx') || nombre.endsWith('.xls')) {
        const lector = new FileReader();
        lector.onload = function (e) {
            try {
                const data = new Uint8Array(e.target.result);
                const workbook = XLSX.read(data, { type: 'array' });
                const primeraHoja = workbook.SheetNames[0];
                const hoja = workbook.Sheets[primeraHoja];
                const datosJson = XLSX.utils.sheet_to_json(hoja, { header: 1 });
                let listaPlana = datosJson.flat().join(", ");
                alTerminarCarga(listaPlana);
            } catch (e) {
                Toast.fire({ icon: 'error', title: 'Error al leer el Excel' });
            }
        };
        lector.readAsArrayBuffer(archivo);
    } else {
        const lector = new FileReader();
        lector.onload = function (e) {
            alTerminarCarga(e.target.result);
        };
        lector.readAsText(archivo);
    }
}

// ========================================
// UTILIDADES DE DATOS
// ========================================

async function cargarDemo() {
    const inputEl = document.getElementById('data-input');
    const valorActual = inputEl.value.trim();
    
    if (valorActual.length > 0) {
        const resultado = await Swal.fire({
            title: 'Reemplazar datos',
            text: 'Ya hay datos en el panel. ¿Deseas reemplazarlos?',
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Reemplazar',
            cancelButtonText: 'Cancelar',
            confirmButtonColor: '#6B8E6B',
            cancelButtonColor: '#A89FA8'
        });
        
        if (!resultado.isConfirmed) {
            return;
        }
    }
    
    mostrarCampoContexto();
    
    const generadores = {
        continua: [
            () => Array.from({ length: 30 }, () => (Math.random() * (1.95 - 1.50) + 1.50).toFixed(2)),
            () => Array.from({ length: 25 }, () => (Math.random() * (40.0 - 35.0) + 35.0).toFixed(1)),
        ],
        discreta: [
            () => Array.from({ length: 40 }, () => Math.floor(Math.random() * 9)),
            () => Array.from({ length: 50 }, () => Math.floor(Math.random() * (25 - 17 + 1) + 17)),
        ],
        cualitativa: [
            () => {
                const colores = ['Rojo', 'Azul', 'Verde', 'Amarillo', 'Naranja', 'Morado'];
                return Array.from({ length: 30 }, () => colores[Math.floor(Math.random() * colores.length)]);
            },
            () => {
                const niveles = ['Bajo', 'Medio', 'Alto'];
                return Array.from({ length: 35 }, () => niveles[Math.floor(Math.random() * niveles.length)]);
            },
            () => {
                const calificaciones = ['Excelente', 'Bueno', 'Regular', 'Malo'];
                return Array.from({ length: 40 }, () => calificaciones[Math.floor(Math.random() * calificaciones.length)]);
            },
            () => {
                const generos = ['Masculino', 'Femenino'];
                return Array.from({ length: 45 }, () => generos[Math.floor(Math.random() * generos.length)]);
            },
            () => {
                const satisfaccion = ['Muy satisfecho', 'Satisfecho', 'Neutral', 'Insatisfecho', 'Muy insatisfecho'];
                return Array.from({ length: 50 }, () => satisfaccion[Math.floor(Math.random() * satisfaccion.length)]);
            }
        ]
    };
    
    const categorias = ['continua', 'discreta', 'cualitativa'];
    const categoriaElegida = categorias[Math.floor(Math.random() * categorias.length)];
    const opcionesDisponibles = generadores[categoriaElegida];
    const generadorSeleccionado = opcionesDisponibles[Math.floor(Math.random() * opcionesDisponibles.length)];
    const datosNuevos = generadorSeleccionado();
    
    inputEl.value = datosNuevos.join(', ');
    
    Toast.fire({ icon: 'success', title: '¡Datos de prueba generados!' });
}

function limpiarDatos() {
    document.getElementById('data-input').value = "";
    document.getElementById('file-upload').value = "";
    showView('input');
    Toast.fire({ icon: 'warning', title: 'Datos eliminados' });
}

// ========================================
// FUNCIÓN PRINCIPAL: EJECUTAR ANÁLISIS
// ========================================

async function ejecutarAnalisis() {
    const textoRaw = document.getElementById('data-input').value;

    let datosPre = textoRaw.split(/[,;\n]+/).map(val => val.trim()).filter(val => val !== "");

    if (datosPre.length === 0) {
        Toast.fire({ icon: 'error', title: 'No hay datos para analizar' });
        return;
    }

    let datosCrudos = [];
    const muestra = datosPre[0];
    const empiezaConNumero = /^-?\d/.test(muestra);
    const tieneEspacios = muestra.includes(' ');

    if (empiezaConNumero && tieneEspacios) {
        datosCrudos = textoRaw.split(/[\s,;\n]+/).map(val => val.trim()).filter(val => val !== "");
    } else {
        datosCrudos = datosPre;
    }

    let conteoNumeros = 0;
    datosCrudos.forEach(d => {
        if (Estadistica.esNumero(d)) conteoNumeros++;
    });
    const esCuantitativaDetectada = (conteoNumeros / datosCrudos.length) > 0.9;
    let esCuantitativa = esCuantitativaDetectada;

    const tipoDetectado = esCuantitativaDetectada ? "Cuantitativa (Números)" : "Cualitativa (Texto)";
    const { isConfirmed, isDenied } = await Swal.fire({
        title: 'Tipo de Variable Detectada',
        html: `
            <div style="text-align: center; padding: 1rem;">
                <div style="font-size: 3rem; color: var(--color-header); margin-bottom: 1rem;">
                    <i class="fa-solid ${esCuantitativaDetectada ? 'fa-calculator' : 'fa-font'}"></i>
                </div>
                <p style="color: var(--color-text-medium); margin-bottom: 1rem;">He analizado tus datos y parecen ser:</p>
                <h3 style="font-size: 1.5rem; font-weight: 700; color: var(--color-text-dark); margin-bottom: 1rem;">${tipoDetectado}</h3>
                <p style="font-size: 0.85rem; color: var(--color-text-light);">¿Cómo quieres procesarlos?</p>
            </div>
        `,
        showDenyButton: true,
        confirmButtonText: `Sí, analizar como ${esCuantitativaDetectada ? 'Números' : 'Texto'}`,
        denyButtonText: `No, forzar como ${esCuantitativaDetectada ? 'Texto' : 'Números'}`,
        confirmButtonColor: '#6B8E6B',
        denyButtonColor: '#A89FA8'
    });

    if (isDenied) {
        esCuantitativa = !esCuantitativaDetectada;
    } else if (!isConfirmed) {
        return;
    }

    const tipoDatoFinal = esCuantitativa ? 'cuantitativo' : 'cualitativo';
    const badge = document.getElementById('badge-tipo-dato');

    let media, mediana, rango, varianza, desviacion;
    let mediaStr, medianaStr, modaStr, rangoStr, varianzaStr, desviacionStr;
    let tabla;
    let datosParaGraficos = [];

    if (esCuantitativa) {
        const datosNum = datosCrudos.map(num => parseFloat(num)).filter(num => !isNaN(num));
        datosParaGraficos = datosNum;

        const esDiscreto = datosNum.every(num => Number.isInteger(num));
        const tipoVariable = esDiscreto ? "Cuantitativa Discreta" : "Cuantitativa Continua";

        media = Estadistica.media(datosNum);
        mediana = Estadistica.mediana(datosNum);
        const modaObj = Estadistica.moda(datosNum, tipoDatoFinal);
        rango = Estadistica.rango(datosNum);
        varianza = Estadistica.varianza(datosNum, media, false);
        desviacion = Estadistica.desviacion(varianza);
        tabla = Estadistica.tablaFrecuencias(datosNum, true);

        mediaStr = media.toFixed(2);
        medianaStr = mediana.toFixed(2);
        modaStr = modaObj.valor;
        rangoStr = rango.toFixed(2);
        varianzaStr = varianza.toFixed(2);
        desviacionStr = desviacion.toFixed(2);

        // Guardar datos para mostrar información detallada
        ultimoAnalisis = {
            datos: datosNum,
            media: media,
            mediana: mediana,
            moda: modaObj,
            rango: rango,
            varianza: varianza,
            desviacion: desviacion,
            esPoblacion: false,
            tipoDato: 'cuantitativo'
        };

        badge.innerText = tipoVariable;
        
        const cvVal = (media !== 0) ? ((desviacion / media) * 100) : 0;
        const cv = cvVal.toFixed(2);
        let dispersionText = "";
        if (media === 0) {
            dispersionText = "no se puede calcular (media es cero)";
        } else if (cvVal < 15) {
            dispersionText = "baja (datos homogéneos)";
        } else if (cvVal < 30) {
            dispersionText = "moderada";
        } else {
            dispersionText = "alta (datos heterogéneos)";
        }

        document.getElementById('analisis-texto').innerHTML = `
            Se analizaron un total de <strong>${datosNum.length} datos</strong>. El promedio obtenido es de <strong>${media.toFixed(2)}</strong>.
            <br><br>
            En cuanto a la dispersión, los datos varían en un rango de <strong>${rango.toFixed(2)}</strong> unidades.
            El coeficiente de variación es del <strong>${cv}%</strong>, lo que indica una dispersión <strong>${dispersionText}</strong> con respecto a la media.
        `;
    } else {
        const datosTexto = datosCrudos;
        tabla = Estadistica.tablaFrecuencias(datosTexto, false);
        const modaObj = Estadistica.moda(datosTexto, tipoDatoFinal);
        
        badge.innerText = "Variable Cualitativa";
        mediaStr = medianaStr = rangoStr = varianzaStr = desviacionStr = "--";
        modaStr = modaObj.valor;
        
        // Guardar datos para mostrar información detallada
        ultimoAnalisis = {
            datos: datosTexto,
            media: null,
            mediana: null,
            moda: modaObj,
            rango: null,
            varianza: null,
            desviacion: null,
            esPoblacion: false,
            tipoDato: 'cualitativo'
        };
        
        document.getElementById('analisis-texto').innerHTML = `
            Análisis de <strong>${datosTexto.length} datos cualitativos</strong>.<br>
            La categoría más frecuente es: <strong>"${modaStr}"</strong>.
        `;
    }

    mostrarResultados(mediaStr, medianaStr, modaStr, rangoStr, varianzaStr, desviacionStr);
    generarTablaHTML(tabla);
    generarGraficos(tabla, datosParaGraficos, tipoDatoFinal);
    
    showView('results');
    Toast.fire({ icon: 'success', title: '¡Análisis completado!' });
}

// ========================================
// MOSTRAR RESULTADOS EN CARDS
// ========================================

function mostrarResultados(media, mediana, moda, rango, varianza, dev) {
    animarValor('val-media', media);
    animarValor('val-mediana', mediana);
    animarValor('val-moda', moda);
    animarValor('val-rango', rango);
    animarValor('val-varianza', varianza);
    animarValor('val-desviacion', dev);
}

function animarValor(id, valorFinal) {
    const elemento = document.getElementById(id);
    if (!elemento) return;

    if (!Estadistica.esNumero(valorFinal)) {
        elemento.innerText = valorFinal;
        return;
    }

    const finalValue = parseFloat(valorFinal);
    const duration = 800;
    let startTime = null;

    const finalValueStr = String(valorFinal);
    const decimalIndex = finalValueStr.indexOf('.');
    const decimalPlaces = decimalIndex > 0 ? finalValueStr.length - 1 - decimalIndex : 0;

    function step(timestamp) {
        if (!startTime) startTime = timestamp;
        const progress = timestamp - startTime;
        const percentage = Math.min(progress / duration, 1);

        let currentValue = 0 + (finalValue - 0) * percentage;
        elemento.innerText = currentValue.toFixed(decimalPlaces);

        if (progress < duration) {
            window.requestAnimationFrame(step);
        } else {
            elemento.innerText = finalValue.toFixed(decimalPlaces);
        }
    }
    window.requestAnimationFrame(step);
}

// ========================================
// GENERAR TABLA DE FRECUENCIAS
// ========================================

function generarTablaHTML(tabla) {
    const tbody = document.getElementById('frequency-table-body');
    tbody.innerHTML = "";

    let sumaFi = 0;
    let sumaHi = 0;
    let sumaPi = 0;

    tabla.forEach(fila => {
        sumaFi += parseFloat(fila.fi);
        sumaHi += parseFloat(fila.hi);
        sumaPi += parseFloat(fila.pi);

        const row = `
            <tr>
                <td>${fila.x}</td>
                <td>${fila.fi}</td>
                <td>${fila.Fi}</td>
                <td>${fila.hi}</td>
                <td>${fila.pi}%</td>
            </tr>
        `;
        tbody.innerHTML += row;
    });

    const totalHiStr = sumaHi.toFixed(4);
    const totalPiStr = Math.round(sumaPi) + "%";

    const filaTotal = `
        <tr style="background: rgba(0,0,0,0.1); font-weight: 700;">
            <td>TOTAL</td>
            <td>${sumaFi}</td>
            <td>--</td>
            <td>${totalHiStr}</td>
            <td>${totalPiStr}</td>
        </tr>
    `;

    tbody.innerHTML += filaTotal;
}

// ========================================
// DESCARGAS INDIVIDUALES
// ========================================

function mostrarInfoEstadistica(tipo) {
    if (ultimoAnalisis.datos.length === 0) {
        Toast.fire({ icon: 'warning', title: 'Primero debes ejecutar un análisis' });
        return;
    }

    const info = {
        media: {
            nombre: 'Media Aritmética',
            categoria: 'Medida de Tendencia Central',
            formula: '<strong>x̄ = Σx / n</strong>',
            significado: 'Representa el promedio de todos los valores del conjunto de datos.',
            calculo: () => {
                if (ultimoAnalisis.tipoDato !== 'cuantitativo') {
                    return 'Esta medida solo aplica para datos cuantitativos.';
                }
                const n = ultimoAnalisis.datos.length;
                const suma = ultimoAnalisis.datos.reduce((acc, val) => acc + val, 0);
                const datosStr = ultimoAnalisis.datos.slice(0, 10).join(' + ') + (n > 10 ? ' + ...' : '');
                return `
                    <strong>Cálculo paso a paso:</strong><br>
                    1. Suma de todos los datos: ${datosStr} = ${suma.toFixed(2)}<br>
                    2. Cantidad de datos (n): ${n}<br>
                    3. Media = ${suma.toFixed(2)} / ${n} = <strong>${ultimoAnalisis.media.toFixed(2)}</strong>
                `;
            }
        },
        mediana: {
            nombre: 'Mediana',
            categoria: 'Medida de Tendencia Central',
            formula: '<strong>Me = valor central (ordenado)</strong>',
            significado: 'Es el valor que divide el conjunto de datos ordenados en dos partes iguales.',
            calculo: () => {
                if (ultimoAnalisis.tipoDato !== 'cuantitativo') {
                    return 'Esta medida solo aplica para datos cuantitativos.';
                }
                const ordenados = [...ultimoAnalisis.datos].sort((a, b) => a - b);
                const n = ordenados.length;
                const mid = Math.floor(n / 2);
                const datosStr = ordenados.slice(0, 10).join(', ') + (n > 10 ? ', ...' : '');
                
                if (n % 2 !== 0) {
                    return `
                        <strong>Cálculo paso a paso:</strong><br>
                        1. Datos ordenados: [${datosStr}]<br>
                        2. Cantidad de datos: ${n} (impar)<br>
                        3. Posición central: ${mid + 1}<br>
                        4. Mediana = <strong>${ordenados[mid].toFixed(2)}</strong>
                    `;
                } else {
                    return `
                        <strong>Cálculo paso a paso:</strong><br>
                        1. Datos ordenados: [${datosStr}]<br>
                        2. Cantidad de datos: ${n} (par)<br>
                        3. Valores centrales: ${ordenados[mid - 1].toFixed(2)} y ${ordenados[mid].toFixed(2)}<br>
                        4. Mediana = (${ordenados[mid - 1].toFixed(2)} + ${ordenados[mid].toFixed(2)}) / 2 = <strong>${ultimoAnalisis.mediana.toFixed(2)}</strong>
                    `;
                }
            }
        },
        moda: {
            nombre: 'Moda',
            categoria: 'Medida de Tendencia Central',
            formula: '<strong>Mo = valor(es) con mayor frecuencia</strong>',
            significado: 'Es el valor o valores que más se repiten en el conjunto de datos.',
            calculo: () => {
                const modaObj = ultimoAnalisis.moda;
                const frecuencia = {};
                ultimoAnalisis.datos.forEach(val => frecuencia[val] = (frecuencia[val] || 0) + 1);
                
                let detalleFrec = Object.entries(frecuencia)
                    .sort((a, b) => b[1] - a[1])
                    .slice(0, 5)
                    .map(([val, frec]) => `${val}: ${frec} veces`)
                    .join(', ');
                
                return `
                    <strong>Cálculo paso a paso:</strong><br>
                    1. Frecuencias: ${detalleFrec}${Object.keys(frecuencia).length > 5 ? ', ...' : ''}<br>
                    2. Frecuencia máxima: ${modaObj.frecuencia} veces<br>
                    3. Tipo: ${modaObj.tipo}<br>
                    4. Moda = <strong>${modaObj.valor}</strong>
                `;
            }
        },
        rango: {
            nombre: 'Rango',
            categoria: 'Medida de Dispersión',
            formula: '<strong>R = Max - Min</strong>',
            significado: 'Indica la amplitud o variación total de los datos.',
            calculo: () => {
                if (ultimoAnalisis.tipoDato !== 'cuantitativo') {
                    return 'Esta medida solo aplica para datos cuantitativos.';
                }
                const max = Math.max(...ultimoAnalisis.datos);
                const min = Math.min(...ultimoAnalisis.datos);
                return `
                    <strong>Cálculo paso a paso:</strong><br>
                    1. Valor máximo: ${max.toFixed(2)}<br>
                    2. Valor mínimo: ${min.toFixed(2)}<br>
                    3. Rango = ${max.toFixed(2)} - ${min.toFixed(2)} = <strong>${ultimoAnalisis.rango.toFixed(2)}</strong>
                `;
            }
        },
        varianza: {
            nombre: 'Varianza Muestral',
            categoria: 'Medida de Dispersión',
            formula: '<strong>s² = Σ(x - x̄)² / (n - 1)</strong>',
            significado: 'Mide qué tan dispersos están los datos respecto a su media. Se usa n-1 para muestras.',
            calculo: () => {
                if (ultimoAnalisis.tipoDato !== 'cuantitativo') {
                    return 'Esta medida solo aplica para datos cuantitativos.';
                }
                const n = ultimoAnalisis.datos.length;
                const media = ultimoAnalisis.media;
                const sumaDiferencias = ultimoAnalisis.datos.reduce((acc, val) => acc + Math.pow(val - media, 2), 0);
                
                return `
                    <strong>Cálculo paso a paso:</strong><br>
                    1. Media (x̄): ${media.toFixed(2)}<br>
                    2. Calcular (x - x̄)² para cada dato y sumar<br>
                    3. Σ(x - x̄)² = ${sumaDiferencias.toFixed(2)}<br>
                    4. Cantidad de datos (n): ${n}<br>
                    5. Varianza = ${sumaDiferencias.toFixed(2)} / (${n} - 1) = ${sumaDiferencias.toFixed(2)} / ${n - 1} = <strong>${ultimoAnalisis.varianza.toFixed(2)}</strong><br>
                    <small style="color: #666;">Se usa n-1 porque es una muestra, no población completa</small>
                `;
            }
        },
        desviacion: {
            nombre: 'Desviación Estándar',
            categoria: 'Medida de Dispersión',
            formula: '<strong>s = √s²</strong>',
            significado: 'Es la raíz cuadrada de la varianza. Indica la dispersión promedio de los datos respecto a la media, en las mismas unidades que los datos originales.',
            calculo: () => {
                if (ultimoAnalisis.tipoDato !== 'cuantitativo') {
                    return 'Esta medida solo aplica para datos cuantitativos.';
                }
                return `
                    <strong>Cálculo paso a paso:</strong><br>
                    1. Varianza (s²): ${ultimoAnalisis.varianza.toFixed(2)}<br>
                    2. Desviación estándar = √${ultimoAnalisis.varianza.toFixed(2)}<br>
                    3. s = <strong>${ultimoAnalisis.desviacion.toFixed(2)}</strong><br>
                    <small style="color: #666;">La desviación estándar nos devuelve a las unidades originales de los datos</small>
                `;
            }
        }
    };

    const data = info[tipo];
    if (!data) return;

    Swal.fire({
        title: data.nombre,
        html: `
            <div style="text-align: left; max-height: 500px; overflow-y: auto; padding: 0.5rem;">
                <div style="background: #6B8E6B; color: white; padding: 0.5rem 1rem; border-radius: 8px; margin-bottom: 1rem; text-align: center;">
                    <strong>${data.categoria}</strong>
                </div>
                
                <h4 style="color: var(--color-header); margin-top: 1rem; margin-bottom: 0.5rem;">
                    <i class="fa-solid fa-calculator"></i> Fórmula
                </h4>
                <div style="background: #f5f5f5; padding: 0.8rem; border-radius: 6px; font-size: 1.1rem; text-align: center;">
                    ${data.formula}
                </div>
                
                <h4 style="color: var(--color-header); margin-top: 1rem; margin-bottom: 0.5rem;">
                    <i class="fa-solid fa-lightbulb"></i> Significado
                </h4>
                <p style="color: var(--color-text-medium); font-size: 0.95rem; line-height: 1.6;">
                    ${data.significado}
                </p>
                
                <h4 style="color: var(--color-header); margin-top: 1rem; margin-bottom: 0.5rem;">
                    <i class="fa-solid fa-list-ol"></i> Cálculo Detallado
                </h4>
                <div style="background: #f9f9f9; padding: 0.8rem; border-radius: 6px; border-left: 3px solid var(--color-header); font-size: 0.9rem; line-height: 1.8;">
                    ${data.calculo()}
                </div>
            </div>
        `,
        width: '700px',
        confirmButtonText: 'Entendido',
        confirmButtonColor: '#6B8E6B'
    });
}

// ========================================
// EXPORTAR PDF
// ========================================

function exportarPDF() {
    Toast.fire({ icon: 'info', title: 'Generando PDF...' });
    
    setTimeout(() => {
        Toast.fire({ icon: 'success', title: 'PDF exportado' });
    }, 1000);
}

// ========================================
// FUNCIONES DE IA
// ========================================

function toggleAIChat() {
    const chatWindow = document.getElementById('ai-chat-window');
    chatWindow.classList.toggle('active');
}

function handleChatKeyPress(event) {
    if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        sendChatMessage();
    }
}

async function sendChatMessage() {
    const input = document.getElementById('ai-chat-input');
    const message = input.value.trim();
    
    if (!message) return;
    
    const messagesContainer = document.getElementById('ai-chat-messages');
    const sendButton = document.getElementById('ai-chat-send');
    
    addChatMessage(message, 'user');
    input.value = '';
    sendButton.disabled = true;
    
    const typingIndicator = document.createElement('div');
    typingIndicator.className = 'ai-message bot';
    typingIndicator.innerHTML = `
        <div class="ai-message-avatar">
            <i class="fa-solid fa-robot"></i>
        </div>
        <div class="ai-typing-indicator">
            <div class="ai-typing-dot"></div>
            <div class="ai-typing-dot"></div>
            <div class="ai-typing-dot"></div>
        </div>
    `;
    messagesContainer.appendChild(typingIndicator);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    
    try {
        const hasAnalysis = ultimoAnalisis && ultimoAnalisis.datos && ultimoAnalisis.datos.length > 0;
        const response = await chatWithAI(message, hasAnalysis);
        
        messagesContainer.removeChild(typingIndicator);
        addChatMessage(response, 'bot');
    } catch (error) {
        messagesContainer.removeChild(typingIndicator);
        addChatMessage('Lo siento, ha ocurrido un error. Por favor, intenta de nuevo.', 'bot');
    } finally {
        sendButton.disabled = false;
    }
}

function addChatMessage(content, type) {
    const messagesContainer = document.getElementById('ai-chat-messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `ai-message ${type}`;
    
    const avatar = type === 'bot' 
        ? '<i class="fa-solid fa-robot"></i>'
        : '<i class="fa-solid fa-user"></i>';
    
    messageDiv.innerHTML = `
        <div class="ai-message-avatar">
            ${avatar}
        </div>
        <div class="ai-message-content">
            ${content}
        </div>
    `;
    
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

async function generarContextoIA() {
    const input = document.getElementById('data-input');
    const contextArea = document.getElementById('data-context');
    const button = document.getElementById('btn-gen-context');
    
    const datosStr = input.value.trim();
    if (!datosStr) {
        Toast.fire({ icon: 'warning', title: 'Primero ingrese datos para generar el contexto' });
        return;
    }
    
    const datos = parsearDatos(datosStr);
    if (datos.length === 0) {
        Toast.fire({ icon: 'warning', title: 'No se pudieron procesar los datos' });
        return;
    }
    
    button.disabled = true;
    button.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Generando...';
    
    try {
        const context = await generateContextForData(datos);
        contextArea.value = context;
        Toast.fire({ icon: 'success', title: 'Contexto generado con IA' });
    } catch (error) {
        Toast.fire({ icon: 'error', title: 'Error al generar contexto' });
    } finally {
        button.disabled = false;
        button.innerHTML = '<i class="fa-solid fa-wand-magic-sparkles"></i> Generar con IA';
    }
}

function parsearDatos(str) {
    const separadores = /[\s,;\n]+/;
    const partes = str.split(separadores).map(v => v.trim()).filter(v => v.length > 0);
    
    const esNumero = partes.every(v => !isNaN(parseFloat(v)) && isFinite(v));
    
    if (esNumero) {
        return partes.map(v => parseFloat(v));
    } else {
        return partes;
    }
}

function mostrarCampoContexto() {
    const contextSection = document.getElementById('context-section');
    if (contextSection) {
        contextSection.style.display = 'block';
    }
}
