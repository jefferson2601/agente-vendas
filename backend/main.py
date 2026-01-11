# main.py - Servidor FastAPI

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
from pathlib import Path
import os

from models import Empresa, Lead, MensagemChat, RespostaChat
from database import db_manager
from ai_engine import ai_engine

# Carregar variáveis de ambiente do arquivo .env na raiz do projeto
root_path = Path(__file__).parent.parent
load_dotenv(dotenv_path=root_path / ".env")

# Criar aplicação FastAPI
app = FastAPI(title="Agente de Vendas IA", version="1.0.0")

# Configurar CORS (permitir requisições do frontend)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Em produção, especifique os domínios
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ========== ROTAS DA API ==========

@app.get("/")
def home():
    """Rota de teste"""
    return {"status": "online", "message": "Agente de Vendas IA funcionando!"}


@app.post("/empresa/criar")
def criar_empresa(empresa: Empresa):
    """Cria uma nova empresa no sistema"""
    try:
        empresa_id = db_manager.criar_empresa(empresa.dict())
        return {"success": True, "empresa_id": empresa_id}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/empresa/{empresa_id}")
def buscar_empresa(empresa_id: str):
    """Busca dados de uma empresa"""
    empresa = db_manager.buscar_empresa(empresa_id)
    if not empresa:
        raise HTTPException(status_code=404, detail="Empresa não encontrada")
    return empresa


@app.post("/conversa/iniciar")
def iniciar_conversa(empresa_id: str, lead: Lead):
    """Inicia uma nova conversa"""
    try:
        # Verificar se empresa existe
        empresa = db_manager.buscar_empresa(empresa_id)
        if not empresa:
            raise HTTPException(status_code=404, detail="Empresa não encontrada")
        
        # Criar conversa
        conversa_id = db_manager.criar_conversa(empresa_id, lead.dict())
        
        return {
            "success": True,
            "conversa_id": conversa_id,
            "mensagem": "Conversa iniciada! Envie a primeira mensagem."
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/chat/mensagem", response_model=RespostaChat)
def enviar_mensagem(dados: MensagemChat):
    """Envia mensagem e recebe resposta da IA"""
    try:
        # 1. Buscar a conversa para pegar o empresa_id
        from database import db_manager as db
        conversa_doc = db.db.collection("conversas").document(dados.conversa_id).get()
        
        if not conversa_doc.exists:
            raise HTTPException(status_code=404, detail="Conversa não encontrada")
        
        conversa_data = conversa_doc.to_dict()
        empresa_id = conversa_data.get("empresa_id")
        
        if not empresa_id:
            raise HTTPException(status_code=400, detail="Empresa não identificada na conversa")
        
        # 2. Gerar resposta da IA com o empresa_id correto
        resposta = ai_engine.gerar_resposta(
            empresa_id=empresa_id,
            conversa_id=dados.conversa_id,
            mensagem_usuario=dados.mensagem
        )
        
        return RespostaChat(
            resposta=resposta,
            conversa_id=dados.conversa_id,
            status="ativa"
        )
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/conversas/{empresa_id}")
def listar_conversas(empresa_id: str):
    """Lista todas as conversas de uma empresa"""
    try:
        conversas = db_manager.listar_conversas_empresa(empresa_id)
        return {"success": True, "conversas": conversas}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


# ========== INICIAR SERVIDOR ==========

if __name__ == "__main__":
    import uvicorn
    port = int(os.getenv("PORT", 8000))
    uvicorn.run("main:app", host="0.0.0.0", port=port, reload=True)