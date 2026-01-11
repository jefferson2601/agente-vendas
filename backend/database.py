# database.py - Gerenciador do Firebase

import firebase_admin
from firebase_admin import credentials, firestore
from datetime import datetime
import os
from pathlib import Path
from typing import List, Dict, Optional


class FirebaseManager:
    """Gerencia todas as operações com o Firebase"""
    
    def __init__(self):
        """Inicializa a conexão com Firebase"""
        # Pegar o caminho raiz do projeto (pasta pai de backend/)
        root_path = Path(__file__).parent.parent
        cred_path = os.getenv(
            "FIREBASE_CREDENTIALS", 
            str(root_path / "config" / "firebase-credentials.json")
        )
        
        # Inicializar Firebase apenas uma vez
        if not firebase_admin._apps:
            cred = credentials.Certificate(cred_path)
            firebase_admin.initialize_app(cred)
        
        self.db = firestore.client()
    
    
    def criar_empresa(self, dados_empresa: dict) -> str:
        """Cria uma nova empresa"""
        dados_empresa["criado_em"] = datetime.now()
        dados_empresa["ativo"] = True
        
        doc_ref = self.db.collection("empresas").document()
        doc_ref.set(dados_empresa)
        
        return doc_ref.id
    
    
    def buscar_empresa(self, empresa_id: str) -> Optional[dict]:
        """Busca uma empresa pelo ID"""
        doc = self.db.collection("empresas").document(empresa_id).get()
        
        if doc.exists:
            return {"id": doc.id, **doc.to_dict()}
        return None
    
    
    def criar_conversa(self, empresa_id: str, dados_lead: dict) -> str:
        """Inicia uma nova conversa"""
        conversa = {
            "empresa_id": empresa_id,
            "lead": dados_lead,
            "mensagens": [],
            "status": "ativa",
            "criado_em": datetime.now(),
            "atualizado_em": datetime.now()
        }
        
        doc_ref = self.db.collection("conversas").document()
        doc_ref.set(conversa)
        
        return doc_ref.id
    
    
    def adicionar_mensagem(self, conversa_id: str, role: str, conteudo: str):
        """Adiciona uma mensagem na conversa"""
        mensagem = {
            "role": role,
            "content": conteudo,
            "timestamp": datetime.now()
        }
        
        conversa_ref = self.db.collection("conversas").document(conversa_id)
        conversa_ref.update({
            "mensagens": firestore.ArrayUnion([mensagem]),
            "atualizado_em": datetime.now()
        })
    
    
    def buscar_historico(self, conversa_id: str) -> List[dict]:
        """Retorna o histórico de mensagens"""
        doc = self.db.collection("conversas").document(conversa_id).get()
        
        if doc.exists:
            mensagens = doc.to_dict().get("mensagens", [])
            return [{"role": m["role"], "content": m["content"]} for m in mensagens]
        
        return []
    
    
    def listar_conversas_empresa(self, empresa_id: str) -> List[dict]:
        """Lista todas as conversas de uma empresa"""
        conversas = (
            self.db.collection("conversas")
            .where("empresa_id", "==", empresa_id)
            .order_by("criado_em", direction=firestore.Query.DESCENDING)
            .limit(50)
            .stream()
        )
        
        resultado = []
        for doc in conversas:
            resultado.append({"id": doc.id, **doc.to_dict()})
        
        return resultado


# Instância global
db_manager = FirebaseManager()