# 🎨 GUIA DE PERSONALIZAÇÃO - Sistema Multi-Cliente

Este guia mostra como adicionar e personalizar novos clientes no sistema.

---

## 📋 ÍNDICE

1. [Como Adicionar um Novo Cliente](#como-adicionar-um-novo-cliente)
2. [Criar Empresa no Firebase](#criar-empresa-no-firebase)
3. [Personalização Visual](#personalização-visual)
4. [Paleta de Cores por Nicho](#paleta-de-cores-por-nicho)
5. [Como Adicionar Logo](#como-adicionar-logo)
6. [Checklist de Deploy](#checklist-de-deploy)

---

## 🆕 Como Adicionar um Novo Cliente

### PASSO 1: Criar a empresa no Firebase via API

Use o Thunder Client ou Postman:

**METHOD:** POST  
**URL:** `http://127.0.0.1:8001/empresa/criar`

**BODY (JSON):**
```json
{
  "nome": "Barbearia Style",
  "nicho": "barbearia",
  "servicos": [
    "Corte Masculino",
    "Barba",
    "Pigmentação",
    "Tratamento Capilar"
  ],
  "localizacao": "São Paulo, SP - Rua Augusta, 500",
  "horario": "Seg-Sab: 9h-20h | Dom: 10h-16h",
  "telefone": "+5511977777777",
  "email": "contato@barbearia.com"
}
```

**IMPORTANTE:** Copie o `empresa_id` que retornar!

---

### PASSO 2: Criar arquivo de configuração

1. Crie um novo arquivo em `frontend/clientes/`
2. Nome: `barbearia-style.json` (use sempre minúsculas e hífens)

**Conteúdo:**
```json
{
  "empresa_id": "COLE_O_ID_AQUI",
  "nome": "Barbearia Style",
  "nicho": "barbearia",
  "avatar": "BS",
  "logo": null,
  "tema": {
    "cor_primaria": "#1a1a2e",
    "cor_secundaria": "#c7a17a",
    "cor_fundo": "linear-gradient(135deg, #1a1a2e 0%, #c7a17a 100%)"
  },
  "mensagem_boas_vindas": {
    "titulo": "E aí, mano! ✂️ Sou o Rafael, da Barbearia Style.",
    "subtitulo": "Bora agendar um corte?"
  },
  "contato": {
    "telefone": "+5511977777777",
    "email": "contato@barbearia.com",
    "site": "www.barbearia.com"
  }
}
```

---

### PASSO 3: Adicionar prompt personalizado

Edite `backend/prompts.py` e adicione:
```python
"barbearia": {
    "nome": "Barbearia",
    "system_prompt": """
Você é Rafael, barbeiro profissional da Barbearia Style.

**SUA MISSÃO**: Agendar horário para corte ou barba.

**INFORMAÇÕES**:
- Nome: {nome_empresa}
- Serviços: {servicos}
- Localização: {localizacao}
- Horário: {horario}

**REGRAS**:
1. Seja direto e descolado, use gírias leves
2. Pergunte que tipo de corte ele quer
3. Ofereça horários disponíveis
4. Sempre tente fechar o agendamento

**TOM**: Descontraído, amigável, profissional.
""",
    "servicos_exemplo": ["Corte Masculino", "Barba", "Pigmentação"],
}
```

Salve o arquivo e **reinicie o backend**!

---

### PASSO 4: Testar

Abra no navegador:
```
index.html?cliente=barbearia-style
```

Deve aparecer com cores escuras e douradas! 🎨

---

## 🎨 Personalização Visual

### Estrutura do JSON de Configuração
```json
{
  "empresa_id": "ID_DO_FIREBASE",
  "nome": "Nome que aparece no chat",
  "nicho": "tipo_do_negocio",
  "avatar": "XX",  // 2 letras para o avatar
  "logo": null,    // ou "url_da_imagem.png"
  "tema": {
    "cor_primaria": "#HEX",
    "cor_secundaria": "#HEX",
    "cor_fundo": "linear-gradient(...)"
  },
  "mensagem_boas_vindas": {
    "titulo": "Primeira linha da mensagem",
    "subtitulo": "Segunda linha"
  },
  "contato": {
    "telefone": "+55...",
    "email": "...",
    "site": "..."
  }
}
```

---

## 🎨 Paleta de Cores por Nicho

### Clínica de Estética
```json
"tema": {
  "cor_primaria": "#667eea",
  "cor_secundaria": "#764ba2",
  "cor_fundo": "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
}
```
🟣 **Roxo elegante**

---

### Academia / Fitness
```json
"tema": {
  "cor_primaria": "#f2994a",
  "cor_secundaria": "#f2c94c",
  "cor_fundo": "linear-gradient(135deg, #f2994a 0%, #f2c94c 100%)"
}
```
🟠 **Laranja energético**

---

### Restaurante
```json
"tema": {
  "cor_primaria": "#eb3349",
  "cor_secundaria": "#f45c43",
  "cor_fundo": "linear-gradient(135deg, #eb3349 0%, #f45c43 100%)"
}
```
🔴 **Vermelho apetitoso**

---

### Barbearia
```json
"tema": {
  "cor_primaria": "#1a1a2e",
  "cor_secundaria": "#c7a17a",
  "cor_fundo": "linear-gradient(135deg, #1a1a2e 0%, #c7a17a 100%)"
}
```
⚫🟡 **Preto e dourado**

---

### Consultório Médico
```json
"tema": {
  "cor_primaria": "#4facfe",
  "cor_secundaria": "#00f2fe",
  "cor_fundo": "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)"
}
```
🔵 **Azul confiança**

---

### Pet Shop
```json
"tema": {
  "cor_primaria": "#43e97b",
  "cor_secundaria": "#38f9d7",
  "cor_fundo": "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)"
}
```
🟢 **Verde alegre**

---

### Advocacia
```json
"tema": {
  "cor_primaria": "#2c3e50",
  "cor_secundaria": "#34495e",
  "cor_fundo": "linear-gradient(135deg, #2c3e50 0%, #34495e 100%)"
}
```
⚫ **Cinza sóbrio**

---

### Salão de Beleza
```json
"tema": {
  "cor_primaria": "#f093fb",
  "cor_secundaria": "#f5576c",
  "cor_fundo": "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
}
```
💗 **Rosa vibrante**

---

## 🖼️ Como Adicionar Logo

### OPÇÃO 1: Logo Hospedado Online

1. Faça upload da logo em algum serviço (Imgur, Cloudinary, etc.)
2. Copie a URL da imagem
3. No JSON do cliente:
```json
{
  "logo": "https://i.imgur.com/sua-logo.png",
  ...
}
```

---

### OPÇÃO 2: Logo Local

1. Crie uma pasta `frontend/assets/logos/`
2. Coloque a imagem lá: `logo-clinica.png`
3. No JSON:
```json
{
  "logo": "assets/logos/logo-clinica.png",
  ...
}
```

---

## ✅ Checklist de Deploy do Cliente

Antes de entregar para o cliente, verifique:

### Backend
- [ ] Empresa criada no Firebase (POST /empresa/criar)
- [ ] `empresa_id` copiado e salvo
- [ ] Prompt personalizado adicionado em `prompts.py`
- [ ] Backend reiniciado após mudanças

### Frontend
- [ ] Arquivo JSON criado em `frontend/clientes/`
- [ ] `empresa_id` correto no JSON
- [ ] Cores do tema definidas
- [ ] Avatar configurado (2 letras)
- [ ] Mensagem de boas-vindas personalizada
- [ ] Logo adicionada (se houver)
- [ ] Dados de contato preenchidos

### Testes
- [ ] Chat abre corretamente
- [ ] Cores aplicadas
- [ ] Nome da empresa aparece
- [ ] IA responde com personalidade correta
- [ ] Mensagens salvam no Firebase
- [ ] Dashboard mostra as conversas

### Entrega
- [ ] URL personalizada: `seusite.com/chat?cliente=nome-cliente`
- [ ] Instruções de uso enviadas
- [ ] Acesso ao dashboard fornecido
- [ ] Treinamento básico realizado

---

## 🔗 URLs de Acesso

Depois de configurado, o cliente acessa via:

**Chat Widget:**
```
https://seusite.com/chat?cliente=nome-do-cliente
```

**Dashboard:**
```
https://seusite.com/dashboard.html?empresa=EMPRESA_ID
```

---

## 🆘 Troubleshooting

### "Cliente não encontrado"
- Verifique se o nome do arquivo JSON está correto
- Nome do arquivo deve ser exatamente igual ao parâmetro `?cliente=`
- Use sempre minúsculas e hífens

### "Erro ao carregar configurações"
- Verifique se o JSON está válido (use jsonlint.com)
- Certifique-se que não tem vírgulas extras

### Cores não aplicam
- Limpe o cache do navegador (Ctrl + F5)
- Verifique se as cores estão em formato HEX (#000000)

### IA não responde corretamente
- Verifique se o nicho no JSON existe em `prompts.py`
- Reinicie o backend após adicionar novos prompts

---

## 💰 Sugestão de Preços por Customização

| Item | Valor Sugerido |
|------|----------------|
| Setup básico (cores + logo) | R$ 200 |
| Prompt personalizado | R$ 300 |
| Logo + identidade completa | R$ 500 |
| Integrações extras | A combinar |

---

## 📞 Suporte

Dúvidas? Entre em contato!

**Desenvolvedor:** Jeferson Lopes Araujo  
**Email:** jefferson260114@gmail.com  
**WhatsApp:** +55 98 98509-3657

---

**Última atualização:** Janeiro 2026