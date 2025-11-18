#!/usr/bin/env python3
from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import os
from openai import OpenAI

app = Flask(__name__, static_folder='.')
CORS(app)

client = OpenAI(api_key=os.environ.get('OPENAI_API_KEY'))

@app.route('/')
def index():
    return send_from_directory('.', 'index.html')

@app.route('/<path:path>')
def serve_static(path):
    return send_from_directory('.', path)

@app.route('/api/generate-context', methods=['POST'])
def generate_context():
    try:
        data = request.get_json()
        print(f"[DEBUG] Datos recibidos: {data}")
        datos = data.get('datos', [])
        
        if not datos:
            print("[DEBUG] No se proporcionaron datos")
            return jsonify({'error': 'No se proporcionaron datos'}), 400
        
        try:
            datos_numericos = [float(d) for d in datos]
            min_val = min(datos_numericos)
            max_val = max(datos_numericos)
            cantidad = len(datos_numericos)
            
            son_enteros = all(d == int(d) for d in datos_numericos)
            tipo_numero = "enteros" if son_enteros else "decimales"
            
            datos_str = ', '.join(map(str, datos[:20]))
            if len(datos) > 20:
                datos_str += '...'
            
            print(f"[DEBUG] Análisis: {cantidad} valores, rango {min_val}-{max_val}, tipo {tipo_numero}")
            
            prompt = f"""Analiza estos datos estadísticos y genera un contexto realista (2-3 oraciones):
Datos: {datos_str}
Cantidad: {cantidad} valores
Rango: de {min_val} a {max_val}
Tipo: números {tipo_numero}

Basándote en el rango, tipo y cantidad de valores, deduce qué podrían representar estos datos de forma específica y creativa. Por ejemplo:
- Si están entre 0-100 y son enteros → calificaciones de estudiantes
- Si están entre 0-20 y son enteros → edades de niños
- Si son miles → ventas, salarios, precios
- Si son decimales pequeños → mediciones, pesos, alturas

Genera un contexto específico que coincida con las características de estos datos."""
            
            print("[DEBUG] Llamando a OpenAI...")
            response = client.chat.completions.create(
                model="gpt-4o",
                messages=[{"role": "user", "content": prompt}],
                max_tokens=150,
                temperature=0.7
            )
            
            context = response.choices[0].message.content.strip()
            print(f"[DEBUG] Contexto generado: {context}")
            return jsonify({'context': context})
        except Exception as inner_e:
            print(f"[DEBUG] Error procesando datos numéricos: {inner_e}")
            datos_str = ', '.join(map(str, datos[:20]))
            if len(datos) > 20:
                datos_str += '...'
            
            prompt = f"""Genera un contexto breve y realista (2-3 oraciones) para estos datos cualitativos: {datos_str}.
            
El contexto debe explicar qué representan estos valores de forma concreta y específica."""
            
            print("[DEBUG] Llamando a OpenAI para datos cualitativos...")
            response = client.chat.completions.create(
                model="gpt-4o",
                messages=[{"role": "user", "content": prompt}],
                max_tokens=150,
                temperature=0.7
            )
            
            context = response.choices[0].message.content.strip()
            print(f"[DEBUG] Contexto generado (cualitativo): {context}")
            return jsonify({'context': context})
        
    except Exception as e:
        print(f"[ERROR] Error en generate_context: {str(e)}")
        import traceback
        traceback.print_exc()
        return jsonify({'error': str(e)}), 500

@app.route('/api/generate-analysis', methods=['POST'])
def generate_analysis():
    try:
        data = request.get_json()
        stats = data.get('stats', {})
        context = data.get('context', '')
        datos = data.get('datos', [])
        
        datos_str = ', '.join(map(str, datos[:15]))
        if len(datos) > 15:
            datos_str += '...'
        
        prompt = f"""Contexto: {context}

Datos analizados (muestra): {datos_str}

Estadísticas calculadas:
- Media: {stats.get('media')}
- Mediana: {stats.get('mediana')}
- Moda: {stats.get('moda')}
- Rango: {stats.get('rango')}
- Desviación estándar: {stats.get('desviacion')}

Genera un análisis interpretativo en 3-4 oraciones que explique qué significan estos resultados en el contexto dado. Sé claro y conciso. No uses formato markdown."""
        
        response = client.chat.completions.create(
            model="gpt-4o",
            messages=[{"role": "user", "content": prompt}],
            max_tokens=300,
            temperature=0.7
        )
        
        analysis = response.choices[0].message.content.strip()
        return jsonify({'analysis': analysis})
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/chat', methods=['POST'])
def chat():
    try:
        data = request.get_json()
        message = data.get('message', '')
        chat_history = data.get('history', [])
        analysis_context = data.get('analysisContext')
        
        system_prompt = """Eres un asistente de estadística amigable y útil. Ayudas a los usuarios a entender:
1. Cómo usar la aplicación de análisis estadístico
2. Qué significan las diferentes estadísticas (media, mediana, moda, etc.)
3. Cómo interpretar los gráficos

Responde de forma clara, concisa y amigable. Usa un lenguaje sencillo sin tecnicismos innecesarios."""
        
        if analysis_context:
            system_prompt += f"\n\nDatos del análisis actual:\n{analysis_context}"
        
        messages = [{"role": "system", "content": system_prompt}]
        messages.extend(chat_history[-10:])
        messages.append({"role": "user", "content": message})
        
        response = client.chat.completions.create(
            model="gpt-4o",
            messages=messages,
            max_tokens=500,
            temperature=0.7
        )
        
        reply = response.choices[0].message.content.strip()
        return jsonify({'reply': reply})
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.after_request
def add_header(response):
    response.headers['Cache-Control'] = 'no-cache, no-store, must-revalidate'
    response.headers['Pragma'] = 'no-cache'
    response.headers['Expires'] = '0'
    return response

if __name__ == "__main__":
    PORT = 5000
    print(f"Server running at http://0.0.0.0:{PORT}/")
    app.run(host="0.0.0.0", port=PORT, debug=False)
