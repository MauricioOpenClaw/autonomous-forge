# Architecture Overview

## I. Introduction
Este documento descreve a arquitetura da infraestrutura baseada em agentes autônomos (OpenClaw) da Autodesk Forge, implementada para suportar o desenvolvimento de projetos de alto desempenho.

## II. Descrição da Arquitetura

### A. O Motor (Claw-Engine)
O motor é o coração da nossa arquitetura, responsável por orquestrar as tarefas de desenvolvimento. Esse motor é baseado no OpenClaw, que nos permite utilizar diferentes tipos de modelos de linguagem (LLMs) para diferentes tarefas.

#### 1. LLMs
* Modelo Primário: Gemini 1.5 Pro
* Modelo Secundário (Failover): Groq (Llama 3 70B)

### B. O Ambiente de Execução (The Sandbox)
Para garantir a isolamento e segurança, cada execução de projeto é realizada em um container Docker, que não tem acesso ao sistema host.

### C. O Fluxo de Entrega (Deployment Pipeline)
O fluxo de entrega é automatizado com a utilização de GitHub Actions, que gera a execução do pipeline de acordo com o projeto.

## III. Descriçãodetalhada das Fase

### A. Fase 1: Recebimento e Planejamento
#### Ingressão de Briefing: Interface Simples
A interface simpática deve ser responsável por ingressar os arquivos do briefing técnicos.

```typescript
interface briefing {
  title: string;
  description: string;
  requirements: string[];
}
```

#### Validação de Escopo
Aqui, o ambiente deve validar se o escopo está dentro dos padrões sênior (projeto de alto desempenho).

```typescript
interface backlog {
  title: string;
  description: string;
  tasks: string[];
}
```

### B. Fase 2: Geração de Código (The Forge)
#### 1. Scaffolding
- criar estrutura de pasta do Clean Architecture

```typescript
interface scaffold {
  root: string;
  modules: string[];
}
```

#### 2. Core Coding
- escrever código .ts, .go, .py em pastas específicas

```typescript
interface core {
  scripts: string[];
  paths: string[];
}
```

#### 3. UI Generation
- implementar Tailwind CSS com a paleta Stealth Architect

```typescript
interface ui {
  layout: string;
  styles: string;
}
```

### C. Fase 3: Qualidade e Documentação
#### 1. Auto-Testing
- escrever pelo menos 3 testes unitários críticos

```typescript
interface tests {
  unit: string[];
  integration: string[];
}
```

#### 2. Docs
- geração automática de README.md profissional e API_SPEC.md

```typescript
interface documentation {
  README: string;
  API_SPEC: string;
}
```

#### 3. Linters
- execução de ESLint/Prettier para garantir que o código não pareça "gerado por máquina"

```typescript
interface linters {
  eslint: boolean;
  prettier: boolean;
}
```

### D. Fase 4: Entrega
#### 1. GitHub Push
- enviar o código para MauricioOpenClaw/<nome-do-projeto>

```typescript
interface push {
  repository: string;
  branch: string;
}
```

#### 2. Final Report
- enviar um relatório no Telegram/Discord de Mauricio com o link do repo pronto

```typescript
interface report {
  link: string;
  message: string;
}
```

## IV. Requisitos de Segurança

### A. Secret Masking
- Bloqueio de subir arquivos .env, criando sempre um .env.example

```typescript
interface env {
  example: boolean;
}
```

### B. Command Filtering
- bloqueio de comandos perigosos via shell (ex: rm -rf /, chmod)

```typescript
interface commands {
  safe: boolean;
}
```

### C. Human-in-the-Loop
- aguardar um "OK" via terminal/chat antes de realizar o git push final

```typescript
interface prompt {
  confirmation: boolean;
}
```