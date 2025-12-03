# teste_modelo.py
import joblib
import pandas as pd
import numpy as np

print("🔍 Testando modelo...\n")

# 1. Carregar modelo
print("1️⃣ Carregando modelo_categoria.pkl...")
try:
    modelo = joblib.load('modelo_categoria.pkl')
    print(f"   ✅ Modelo carregado: {type(modelo)}")
except Exception as e:
    print(f"   ❌ Erro: {e}")
    exit()

# 2. Carregar encoders
print("\n2️⃣ Carregando encoders.pkl...")
try:
    encoders = joblib.load('encoders.pkl')
    print(f"   ✅ Encoders carregados: {len(encoders)} encoders")
    print(f"   📋 Colunas: {list(encoders.keys())}")
except Exception as e:
    print(f"   ❌ Erro: {e}")
    exit()

# 3. Carregar CSV
print("\n3️⃣ Carregando triagem_simplificada_v3.csv...")
try:
    df = pd.read_csv('triagem_simplificada_v3.csv')
    print(f"   ✅ CSV carregado: {len(df)} registros")
    print(f"   📋 Colunas: {list(df.columns)}")
    print(f"\n   📊 Primeiras linhas:")
    print(df.head(2))
except Exception as e:
    print(f"   ❌ Erro: {e}")
    exit()

# 4. Verificar features do modelo
print("\n4️⃣ Verificando features do modelo...")
try:
    if hasattr(modelo, 'feature_names_in_'):
        print(f"   📋 Features esperadas: {list(modelo.feature_names_in_)}")
    if hasattr(modelo, 'n_features_in_'):
        print(f"   🔢 Número de features: {modelo.n_features_in_}")
except:
    print("   ⚠️ Não foi possível verificar features")

# 5. Teste de predição
print("\n5️⃣ Testando predição...")
try:
    # Pegar primeira linha do CSV como teste
    teste_data = df.iloc[0:1].copy()
    
    # Se existir coluna 'categoria' ou 'target', remover
    if 'categoria' in teste_data.columns:
        teste_data = teste_data.drop('categoria', axis=1)
    if 'target' in teste_data.columns:
        teste_data = teste_data.drop('target', axis=1)
    
    print(f"   📝 Dados de teste: {dict(teste_data.iloc[0])}")
    
    # Fazer predição
    predicao = modelo.predict(teste_data)
    print(f"   🎯 Predição: {predicao[0]}")
    
    # Probabilidades (se disponível)
    if hasattr(modelo, 'predict_proba'):
        probs = modelo.predict_proba(teste_data)
        print(f"   📊 Probabilidades: {probs[0]}")
    
    print("\n✅ TESTE CONCLUÍDO COM SUCESSO!")
    
except Exception as e:
    print(f"   ❌ Erro na predição: {e}")
    import traceback
    traceback.print_exc()

print("\n" + "="*60)
print("💡 Dica: Se o teste funcionou, rode: python api.py")
print("="*60)