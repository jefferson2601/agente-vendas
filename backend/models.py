# models.py - Modelos de dados do projeto

from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime


class Empresa(BaseModel):
    """Modelo de dados de uma empresa"""
    nome: str
    nicho: str  # clinica_estetica, academia, restaurante, etc
    servicos: List[str]
    localizacao: str
    horario: str
    telefone: str
    email: str


class Lead(BaseModel):
    """Modelo de dados de um lead/cliente"""
    nome: Optional[str] = None
    telefone: Optional[str] = None
    email: Optional[str] = None
    origem: str = "widget_web"  # widget_web, whatsapp, instagram


class MensagemChat(BaseModel):
    """Modelo de uma mensagem no chat"""
    conversa_id: str
    mensagem: str


class RespostaChat(BaseModel):
    """Modelo da resposta da IA"""
    resposta: str
    conversa_id: str
    status: str  # ativa, agendamento_realizado, finalizada