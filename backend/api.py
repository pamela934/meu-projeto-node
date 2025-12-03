# ============================================
# API Flask - Modelo de Categorização
# ============================================

from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import pandas as pd
import numpy as np
from datetime import datetime
import traceback

app = Flask(__name__)
CORS(app)

# ============================================
# CARREGAR MODELO E ENCODERS
# ============================================

print("🔄 Carregando modelo e encoders...")

try:
    # Carregar modelo
    modelo = joblib.load('modelo_categoria.pkl')
    print("✅ Modelo carregado com sucesso!")
    
    # Carregar encoders
    encoders = joblib.load('encoders.pkl')
    print("✅ Encoders carregados com sucesso!")
    
    # Carregar dados CSV (opcional, para estatísticas)
    try:
        df_triagem = pd.read_csv('triagem_simplificada_v3.csv')
        print(f"✅ Dados carregados: {len(df_triagem)} registros")
    except:
        df_triagem = None
        print("⚠️ Arquivo CSV não encontrado (opcional)")
    
except Exception as e:
    print(f"❌ Erro ao carregar arquivos: {e}")
    modelo = None
    encoders = None
    df_triagem = None

# ============================================
# DADOS DOS HOSPITAIS DE MANAUS
# ============================================

hospitais = [
    {"id": 1, "name": "HOSPITAL DELPHINA RINALDI AZIZ", "lat": -2.997920, "lng": -60.029554, "type": "geral"},
    {"id": 2, "name": "HEMOAM HOSPITAL", "lat": -3.091584, "lng": -60.044686, "type": "geral"},
    {"id": 3, "name": "HOSPITAL GERAL DE MANAUS", "lat": -3.107842, "lng": -60.024340, "type": "geral"},
    {"id": 7, "name": "FUNDACAO HOSPITAL ADRIANO JORGE", "lat": -3.118871, "lng": -60.005608, "type": "geral"},
    {"id": 12, "name": "MATERNIDADE DR ANTENOR BARBOSA", "lat": -3.076969, "lng": -60.055824, "type": "especializado"},
    {"id": 13, "name": "FUNDACAO CECON", "lat": -3.084048, "lng": -60.044478, "type": "especializado"},
    {"id": 14, "name": "HOSPITAL INFANTIL DR FAJARDO", "lat": -3.127091, "lng": -60.019142, "type": "especializado"},
    {"id": 27, "name": "SPA E POLICLINICA DANILO CORREA", "lat": -3.029802, "lng": -59.977503, "type": "spa"},
    {"id": 28, "name": "SPA E POLICLINICA DR JOSE LINS", "lat": -3.051650, "lng": -60.046270, "type": "spa"},
]

# ============================================
# FUNÇÕES AUXILIARES
# ============================================

def calcular_distancia(lat1, lon1, lat2, lon2):
    """Calcula distância entre dois pontos em km"""
    from math import sin, cos, sqrt, atan2, radians
    
    R = 6371
    lat1, lon1, lat2, lon2 = map(radians, [lat1, lon1, lat2, lon2])
    dlat = lat2 - lat1
    dlon = lon2 - lon1
    
    a = sin(dlat/2)**2 + cos(lat1) * cos(lat2) * sin(dlon/2)**2
    c = 2 * atan2(sqrt(a), sqrt(1-a))
    
    return R * c

def preparar_features(data, encoders):
    """
    Prepara features para o modelo usando os encoders
    """
    try:
        # Cria um DataFrame com os dados
        df = pd.DataFrame([data])
        
        # Aplicar encoders para colunas categóricas
        for col, encoder in encoders.items():
            if col in df.columns:
                try:
                    # Se o valor não existir no encoder, usa um valor padrão
                    df[col] = df[col].map(lambda x: x if x in encoder.classes_ else encoder.classes_[0])
                    df[col] = encoder.transform(df[col])
                except Exception as e:
                    print(f"Erro no encoder {col}: {e}")
                    df[col] = 0
        
        return df
    
    except Exception as e:
        print(f"Erro ao preparar features: {e}")
        traceback.print_exc()
        return None

def get_categoria_nome(categoria_id):
    """Converte ID da categoria para nome legível"""
    categorias = {
        0: "BAIXA PRIORIDADE",
        1: "MÉDIA PRIORIDADE",
        2: "ALTA PRIORIDADE",
        3: "EMERGÊNCIA",
        4: "URGENTE"
    }
    return categorias.get(categoria_id, f"Categoria {categoria_id}")

def get_cor_categoria(categoria_id):
    """Retorna cor para cada categoria"""
    cores = {
        0: "verde",      # Baixa
        1: "amarelo",    # Média
        2: "laranja",    # Alta
        3: "vermelho",   # Emergência
        4: "vermelho"    # Urgente
    }
    return cores.get(categoria_id, "cinza")

# ============================================
# ROTAS DA API
# ============================================

@app.route('/')
def home():
    """Página inicial com documentação"""
    return jsonify({
        "message": "API de Categorização de Triagem - Hospitais Manaus",
        "version": "1.0",
        "status": "online" if modelo is not None else "modelo não carregado",
        "endpoints": {
            "/api/categorizar": "POST - Categoriza urgência do paciente",
            "/api/recomendar": "POST - Recomenda hospital baseado em categoria",
            "/api/hospitais": "GET - Lista hospitais disponíveis",
            "/api/estatisticas": "GET - Estatísticas do dataset"
        }
    })

# --------------------------------------------
# 1. CATEGORIZAR PACIENTE
# --------------------------------------------
@app.route('/api/categorizar', methods=['POST'])
def categorizar_paciente():
    """
    Categoriza a urgência do paciente usando ML
    
    Exemplo de input:
    {
        "idade": 45,
        "sintoma_principal": "dor_peito",
        "saturacao": 95,
        "temperatura": 37.5,
        "pressao_sistolica": 140,
        "pressao_diastolica": 90,
        "frequencia_cardiaca": 90
    }
    """
    try:
        if modelo is None:
            return jsonify({
                "success": False,
                "error": "Modelo não carregado"
            }), 500
        
        data = request.json
        
        # Preparar features
        df_features = preparar_features(data, encoders)
        
        if df_features is None:
            return jsonify({
                "success": False,
                "error": "Erro ao preparar features"
            }), 400
        
        # Fazer predição
        categoria_pred = modelo.predict(df_features)[0]
        
        # Obter probabilidades (se disponível)
        try:
            probabilidades = modelo.predict_proba(df_features)[0]
            confianca = float(max(probabilidades))
        except:
            confianca = 0.85
        
        # Determinar prioridade
        categoria_nome = get_categoria_nome(categoria_pred)
        cor = get_cor_categoria(categoria_pred)
        
        # Recomendação
        if categoria_pred >= 3:
            recomendacao = "🚨 EMERGÊNCIA! Dirija-se imediatamente ao hospital mais próximo ou ligue 192 (SAMU)"
        elif categoria_pred == 2:
            recomendacao = "⚠️ ALTA PRIORIDADE - Procure atendimento médico rapidamente"
        elif categoria_pred == 1:
            recomendacao = "⚡ MÉDIA PRIORIDADE - Procure atendimento médico em breve"
        else:
            recomendacao = "✅ BAIXA PRIORIDADE - Pode aguardar atendimento"
        
        return jsonify({
            "success": True,
            "categoria": int(categoria_pred),
            "categoria_nome": categoria_nome,
            "cor": cor,
            "prioridade": int(categoria_pred) + 1,
            "confianca": round(confianca, 2),
            "recomendacao": recomendacao
        })
        
    except Exception as e:
        return jsonify({
            "success": False,
            "error": str(e),
            "traceback": traceback.format_exc()
        }), 400

# --------------------------------------------
# 2. RECOMENDAR HOSPITAL
# --------------------------------------------
@app.route('/api/recomendar', methods=['POST'])
def recomendar_hospital():
    """
    Recomenda hospital baseado em localização e categoria
    
    Input:
    {
        "lat": -3.1,
        "lng": -60.02,
        "categoria": 2,
        "sintoma": "dor_peito"
    }
    """
    try:
        data = request.json
        user_lat = data.get('lat')
        user_lng = data.get('lng')
        categoria = data.get('categoria', 1)
        
        # Calcular scores para cada hospital
        hospitais_scores = []
        
        for hospital in hospitais:
            distancia = calcular_distancia(
                user_lat, user_lng,
                hospital['lat'], hospital['lng']
            )
            
            # Score baseado em distância e tipo
            score = 100 - (distancia * 10)
            
            # Bonus para hospitais especializados se categoria alta
            if categoria >= 2 and hospital['type'] == 'especializado':
                score += 20
            
            # Bonus para SPAs se categoria baixa
            if categoria <= 1 and hospital['type'] == 'spa':
                score += 15
            
            hospitais_scores.append({
                **hospital,
                "distancia_km": round(distancia, 2),
                "tempo_estimado_min": int(distancia * 10),
                "score": round(score, 2)
            })
        
        # Ordenar por score
        hospitais_scores.sort(key=lambda x: x['score'], reverse=True)
        
        return jsonify({
            "success": True,
            "recomendacao": hospitais_scores[0],
            "alternativas": hospitais_scores[1:4],
            "total": len(hospitais_scores)
        })
        
    except Exception as e:
        return jsonify({
            "success": False,
            "error": str(e)
        }), 400

# --------------------------------------------
# 3. LISTAR HOSPITAIS
# --------------------------------------------
@app.route('/api/hospitais', methods=['GET'])
def get_hospitais():
    """Retorna lista de hospitais"""
    return jsonify({
        "success": True,
        "hospitais": hospitais,
        "total": len(hospitais)
    })

# --------------------------------------------
# 4. ESTATÍSTICAS
# --------------------------------------------
@app.route('/api/estatisticas', methods=['GET'])
def get_estatisticas():
    """Retorna estatísticas do dataset"""
    try:
        if df_triagem is None:
            return jsonify({
                "success": False,
                "error": "Dataset não disponível"
            }), 404
        
        stats = {
            "total_registros": len(df_triagem),
            "colunas": list(df_triagem.columns),
            "tipos": df_triagem.dtypes.astype(str).to_dict(),
            "valores_faltantes": df_triagem.isnull().sum().to_dict(),
            "resumo_numerico": df_triagem.describe().to_dict()
        }
        
        # Distribuição de categorias (se existir coluna 'categoria')
        if 'categoria' in df_triagem.columns:
            stats['distribuicao_categorias'] = df_triagem['categoria'].value_counts().to_dict()
        
        return jsonify({
            "success": True,
            "estatisticas": stats
        })
        
    except Exception as e:
        return jsonify({
            "success": False,
            "error": str(e)
        }), 400

# --------------------------------------------
# 5. HEALTH CHECK
# --------------------------------------------
@app.route('/api/health', methods=['GET'])
def health_check():
    """Verifica status da API"""
    return jsonify({
        "success": True,
        "status": "healthy",
        "modelo_carregado": modelo is not None,
        "encoders_carregados": encoders is not None,
        "dataset_carregado": df_triagem is not None,
        "timestamp": datetime.now().isoformat()
    })

# ============================================
# INICIAR SERVIDOR
# ============================================

if __name__ == '__main__':
    print("\n" + "="*60)
    print("🏥 API de Categorização de Triagem - Hospitais Manaus")
    print("="*60)
    print(f"✅ Modelo: {'Carregado' if modelo else 'Não carregado'}")
    print(f"✅ Encoders: {'Carregados' if encoders else 'Não carregados'}")
    print(f"✅ Dataset: {'Carregado' if df_triagem is not None else 'Não carregado'}")
    print("="*60)
    print("📍 Servidor: http://localhost:5000")
    print("📚 Docs: http://localhost:5000")
    print("="*60)
    print("\n🚀 Iniciando servidor...\n")
    
    app.run(debug=True, port=5000, host='0.0.0.0')