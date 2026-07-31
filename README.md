
# Módulo de Autenticação e Autorização - Rocketseat

Este projeto é parte do curso da Rocketseat e foca nos conceitos fundamentais de segurança em aplicações web: autenticação e autorização, utilizando JSON Web Tokens (JWT) como principal ferramenta.

## 🚀 O que aprendi neste módulo

Neste módulo, aprofundei meus conhecimentos sobre como proteger rotas e garantir que apenas usuários autorizados tenham acesso a determinados recursos da aplicação.

### 1. Autenticação vs. Autorização

-   **Autenticação**: É o processo de **verificar quem o usuário é**. Aprendi a implementar o fluxo de login onde o usuário envia suas credenciais (como e-mail e senha) e o back-end valida se essas informações estão corretas. Se estiverem, o usuário é considerado "autenticado".

-   **Autorização**: Após a autenticação, é o processo de **verificar o que um usuário pode fazer**. Entendi como controlar o acesso a rotas e recursos específicos com base em permissões ou papéis (como `admin` ou `member`) associados ao usuário autenticado.

### 2. JWT (JSON Web Token)

O JWT foi a tecnologia central para implementar um fluxo de autenticação *stateless* (sem estado), onde o servidor não precisa armazenar informações da sessão do usuário.

-   **O que é um JWT?**: É um padrão aberto (RFC 7519) que define uma forma compacta e autônoma de transmitir informações de forma segura entre partes como um objeto JSON. Essa informação pode ser verificada e confiável porque é assinada digitalmente.

-   **Estrutura de um JWT**: Aprendi que um token JWT é dividido em três partes, separadas por pontos (`.`):
    1.  **Header (Cabeçalho)**: Contém o tipo do token (JWT) e o algoritmo de assinatura utilizado (ex: HS256).
    2.  **Payload (Carga Útil)**: Contém as "claims" (reivindicações), que são as informações sobre o usuário (como o ID, nome, papéis) e metadados adicionais (como a data de expiração do token `exp`).
    3.  **Signature (Assinatura)**: É usada para verificar que o remetente do JWT é quem diz ser e para garantir que a mensagem não foi alterada ao longo do caminho. É criada usando o Header, o Payload e uma chave secreta (`secret`).

-   **Fluxo de Autenticação com JWT**:
    1.  O usuário faz login com suas credenciais.
    2.  O servidor valida as credenciais e, se corretas, gera um JWT contendo informações do usuário (o "payload").
    3.  O servidor envia este token de volta para o cliente.
    4.  O cliente armazena o token (por exemplo, em `localStorage` ou `Cookies`).
    5.  Para cada requisição subsequente a uma rota protegida, o cliente envia o JWT no cabeçalho `Authorization` (geralmente no formato `Bearer <token>`).
    6.  O servidor possui um *middleware* que intercepta a requisição, verifica a validade da assinatura do token e, se válido, extrai as informações do usuário do payload para autorizar (ou não) o acesso ao recurso solicitado.

Este módulo foi essencial para construir uma base sólida em segurança de APIs, um requisito indispensável para qualquer desenvolvedor back-end.
