async function ejecutarAnalisisConIA() {
    const resultado = await ejecutarAnalisisOriginal();
    
    if (resultado && resultado.datos && resultado.datos.length > 0) {
        const contextArea = document.getElementById('data-context');
        const userContext = contextArea ? contextArea.value.trim() : '';
        
        const analysisData = {
            datos: resultado.datos,
            media: resultado.media,
            mediana: resultado.mediana,
            moda: resultado.moda,
            rango: resultado.rango,
            desviacion: resultado.desviacion,
            varianza: resultado.varianza,
            tipoDato: resultado.tipoDato,
            context: userContext
        };
        
        setAnalysisContext(JSON.stringify(analysisData));
        
        if (userContext && resultado.tipoDato === 'cuantitativo') {
            try {
                const analisisTexto = document.getElementById('analisis-texto');
                if (analisisTexto) {
                    analisisTexto.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Generando análisis con IA...';
                }
                
                const statsObj = {
                    media: resultado.media,
                    mediana: resultado.mediana,
                    moda: resultado.moda,
                    rango: resultado.rango,
                    desviacion: resultado.desviacion
                };
                
                const analisisIA = await generateAnalysisWithContext(statsObj, userContext, resultado.datos);
                
                if (analisisTexto) {
                    analisisTexto.textContent = analisisIA;
                }
            } catch (error) {
                console.error('Error generando análisis IA:', error);
            }
        }
    }
}

async function mejorarCargarDemo() {
    mostrarCampoContexto();
    await cargarDemoOriginal();
}
