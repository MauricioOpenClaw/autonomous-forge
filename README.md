# Autonomous Forge

## Project Overview

Autonomous Forge is a system designed to receive technical briefings, generate complete, tested, and documented repositories, and deliver them directly to the GitHub profile MauricioOpenClaw.

## Architecture Pillars

### 1. The Engine (Claw-Engine)

#### 1.1. Orchestrator

Utilizes the Core of OpenClaw for task execution.

#### 1.2. Language Models

* Primary: Gemini 1.5 Pro (suitable for projects with up to 2M tokens).
* Failover: Groq (Llama 3 70B) for quick refactoring and linting tasks.

### 2. The Sandbox Environment

Isolates each project execution using Docker Containers. The agent should have no access to the host system, only the project volume.

### 3. The Deployment Pipeline

#### 3.1. Git Automation

The agent should have permission to create repositories, manage branches, and perform commits.

#### 3.2. CI/CD

Automatically generates GitHub Actions for each project to ensure generated code "builds" successfully.

## Scope of Functionality (MVP)

### Phase 1: Receipt and Planning

* **Ingestion of Briefing**: Simple interface for Mauricio to insert architecture.md.
* **Scope Validation**: Agent analyzes the project viability and generates a task list (Backlog).

### Phase 2: Code Generation (The Forge)

* **Scaffolding**: Generates the directory structure (Clean Architecture).
* **Core Coding**: Writes .ts, .go, .py files following senior guidelines from Mauricio.
* **UI Generation**: Implements Tailwind CSS with the Stealth Architect palette.

### Phase 3: Quality and Documentation

* **Auto-Testing**: Agent writes and runs at least 3 critical unit tests.
* **Documentation**: Automatically generates README.md and API_SPEC.md (if backend exists).
* **Linters**: Runs ESLint/Prettier to ensure code doesn't look "machine-generated".

### Phase 4: Delivery

* **GitHub Push**: Pushes the code to MauricioOpenClaw/<project-name>.
* **Final Report**: Sends a report with the project link via Telegram/Discord.

## Security Requirements (Hardened)

* **Secret Masking**: Agent is forbidden from uploading .env files; instead, it generates .env.example.
* **Command Filtering**: Blocks hazardous shell commands (e.g., rm -rf /, chmod).
* **Human-in-the-Loop**: Agent waits for a "OK" response before finalizing the Git Push.

## Project Roadmap

### Day 1: Setting up Docker and API permissions (GitHub/Gemini).

### Day 2: Configuring the System Prompt "ClawSmith DNA".

### Day 3: First project generation test (e.g., High-Performance CRUD).

### Day 4: Adjusting the Failover system (Gemini -> Groq).

### Day 5: Automating the complete Push Pipeline.

## Technology Stack

* Runtime: Node.js (TypeScript).
* Agent Framework: OpenClaw / LangChain Agents.
* Infrastructure: Docker.
* Versioning: GitHub API.