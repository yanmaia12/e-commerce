# 🛒 TechStore - Loja Online em React

Projeto de Frontend desenvolvido no âmbito da disciplina de Desenvolvimento Web. A aplicação simula um e-commerce funcional consumindo uma API externa.

## 📋 Funcionalidades Implementadas
- [x] **Listagem de Produtos:** Visualização de grelha com imagem, nome e preço.
- [x] **Detalhe do Produto:** Página dedicada com informações completas e avaliação (estrelas).
- [x] **Filtros e Pesquisa:** Barra de pesquisa por nome e filtro por categorias (traduzido para PT).
- [x] **Carrinho de Compras:**
  - Adicionar/Remover itens.
  - Alterar quantidades (+/-).
  - Cálculo automático do total.
  - **Persistência:** O carrinho não se perde ao atualizar a página (LocalStorage).
- [x] **Feedback Visual:** Notificações (Toasts) ao adicionar itens ou finalizar compra.
- [x] **Loading States:** Indicadores de carregamento enquanto os dados são procurados.

## 🚀 Tecnologias Usadas
- React (Vite)
- React Router Dom (Navegação)
- Context API (Gestão de Estado Global do Carrinho)
- Lucide React (Ícones)
- React Hot Toast (Notificações)
- CSS Puro (Variáveis CSS e Design Responsivo)

## 🔌 API Escolhida
Foi utilizada a **FakeStore API**.
**Endpoints utilizados:**
- `GET /products` (Listar todos os produtos)
- `GET /products/:id` (Detalhe de um produto)
- `GET /products/categories` (Listar categorias para o filtro)

## 🛠️ Como executar o projeto localmente

1. **Clonar o repositório:**
   ```bash
   git clone https://github.com/yanmaia12/e-commerce.git