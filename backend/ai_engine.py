# ai_engine.py - Motor da IA (OpenAI)

from openai import OpenAI
from dotenv import load_dotenv
from pathlib import Path
import os
from prompts import get_prompt_config
from database import db_manager

# Carregar variáveis de ambiente
root_path = Path(__file__).parent.parent
load_dotenv(dotenv_path=root_path / ".env")


class AIEngine:
    """Motor de conversação com IA"""
    
    def __init__(self):
        """Inicializa a conexão com OpenAI"""
        api_key = os.getenv("OPENAI_API_KEY")
        self.client = OpenAI(api_key=api_key)
        self.model = "gpt-4o-mini"  # Modelo rápido e barato
    
    
    def gerar_resposta(self, empresa_id: str, conversa_id: str, mensagem_usuario: str) -> str:
        """
        Gera resposta da IA baseada na mensagem do usuário
        
        Args:
            empresa_id: ID da empresa
            conversa_id: ID da conversa
            mensagem_usuario: Mensagem enviada pelo cliente
        
        Returns:
            Resposta gerada pela IA
        """
        
        # 1. Buscar dados da empresa
        empresa = db_manager.buscar_empresa(empresa_id)
        if not empresa:
            return "Desculpe, houve um erro. Tente novamente."
        
        # 2. Buscar histórico da conversa
        historico = db_manager.buscar_historico(conversa_id)
        
        # 3. Gerar o system prompt personalizado
        system_prompt = get_prompt_config(
            nicho=empresa.get("nicho", "clinica_estetica"),
            dados_empresa=empresa
        )
        
        # 4. Montar as mensagens para a OpenAI
        mensagens = [
            {"role": "system", "content": system_prompt}
        ]
        
        # Adicionar histórico
        mensagens.extend(historico)
        
        # Adicionar mensagem atual do usuário
        mensagens.append({"role": "user", "content": mensagem_usuario})
        
        # 5. Chamar a OpenAI
        try:
            response = self.client.chat.completions.create(
                model=self.model,
                messages=mensagens,
                temperature=0.7,  # Criatividade moderada
                max_tokens=500     # Respostas concisas
            )
            
            resposta_ia = response.choices[0].message.content
            
            # 6. Salvar mensagens no banco
            db_manager.adicionar_mensagem(conversa_id, "user", mensagem_usuario)
            db_manager.adicionar_mensagem(conversa_id, "assistant", resposta_ia)
            
            return resposta_ia
            
        except Exception as e:
            print(f"Erro na OpenAI: {e}")
            return "Desculpe, tive um problema técnico. Pode repetir?"


# Instância global
ai_engine = AIEngine()