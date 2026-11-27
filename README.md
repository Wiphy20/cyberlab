# 🛡️ CyberLab — Operação: Servidor Seguro

Um laboratório interativo de aprendizagem em **Segurança da Informação**, desenvolvido para apresentar conceitos de reconhecimento de serviços, investigação de possíveis vulnerabilidades, avaliação de riscos e medidas de prevenção por meio de uma simulação educacional.

## 🎯 Sobre o projeto

No CyberLab, o usuário assume o papel de um profissional responsável por investigar a segurança de um servidor fictício de uma empresa.

Ao longo da experiência, é necessário analisar informações simuladas, interpretar evidências, escolher ferramentas adequadas e tomar decisões relacionadas à proteção dos serviços.

O objetivo é transformar conceitos de Segurança da Informação em uma experiência prática e interativa, incentivando o raciocínio técnico e a tomada de decisões conscientes.

## ✨ Funcionalidades

- **Simulação de investigação:** cenário fictício de análise de um servidor e seus serviços.
- **Seis desafios interativos:** questões sobre reconhecimento, ferramentas de segurança, validação de vulnerabilidades, avaliação de riscos, prevenção e ética profissional.
- **Evidências simuladas:** informações técnicas apresentadas durante as etapas da investigação.
- **Feedback educativo:** explicações após a verificação de cada resposta.
- **Pontuação e classificação:** sistema de desempenho com pontuação de até 100 pontos.
- **Relatório final:** resumo das respostas, desempenho, tempo de sessão e explicações para revisão.
- **Persistência de sessão:** progresso armazenado no `sessionStorage` do navegador.

## 🧪 Conteúdos abordados

| Etapa | Conceitos |
|---|---|
| Reconhecimento | Portas abertas e identificação de serviços |
| Investigação | Ferramentas de segurança e análise de aplicações web |
| Validação | Vulnerabilidades e falsos positivos |
| Avaliação | Exposição de serviços e priorização de riscos |
| Prevenção | Firewall, controle de acesso e redução da superfície de ataque |
| Ética | Autorização, escopo e responsabilidade profissional |

## 🛠️ Tecnologias utilizadas

- **React 19** — construção da interface.
- **TypeScript** — tipagem e organização do código.
- **Vite** — ambiente de desenvolvimento e build.
- **Tailwind CSS 4** — suporte à estilização.

## 🚀 Como executar localmente

### Pré-requisitos

- Node.js instalado.
- pnpm instalado.

### 1. Clone o repositório

```bash
git clone https://github.com/Wiphy20/cyberlab.git
```

### 2. Acesse a pasta do projeto

```bash
cd cyberlab
```

### 3. Instale as dependências

```bash
pnpm install
```

### 4. Inicie o ambiente de desenvolvimento

```bash
pnpm dev
```

O Vite disponibilizará um endereço local no terminal para acessar a aplicação pelo navegador.

### 5. Gere a versão de produção

```bash
pnpm build
```

Para visualizar localmente a versão gerada:

```bash
pnpm preview
```

## ⚠️ Segurança e escopo da simulação

O CyberLab é exclusivamente educacional.

- Nenhuma varredura de rede real é executada.
- Nenhum servidor externo é acessado ou testado.
- Os endereços, resultados e evidências apresentados são fictícios.
- As ferramentas e situações são utilizadas apenas como referências didáticas.

O projeto não substitui ferramentas profissionais de segurança ou ambientes reais de testes de penetração.

## 📚 Objetivo educacional

O projeto foi desenvolvido como uma experiência de aprendizagem para explorar conceitos fundamentais de Segurança da Informação, relacionando conhecimentos teóricos à análise de cenários e à tomada de decisões.

---

**CyberLab — Investigue. Analise. Proteja.**
