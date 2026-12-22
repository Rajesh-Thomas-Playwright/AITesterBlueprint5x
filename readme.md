# AI Tester Blueprint

Hands-on exercises from my AI-assisted QA training. The focus is practical: using AI to speed up test planning, test design and defect management while keeping a human reviewer in control of every result.

**Author:** Rajesh Thomas
**Tools:** Claude, GitHub Copilot, n8n, Groq and Ollama LLMs, Jira Cloud, Playwright (JavaScript), Selenium (Java, TestNG)

## Modules

### 00_SKILL_Basics: Claude Skills for test planning
Reusable Claude Skills that turn requirements into test plans.
- **Basic skill:** creates a test plan from my company-style template.
- **Advanced skill (`testplan-creator-skill_a`):** fetches a Jira ticket with a PowerShell script, checks it against a requirements checklist, lists gaps and questions for the author, and drafts the plan. The plan is never treated as final until a human reviews it.

### 02_Prompt_Engineering: Test case generation and framework prompts
- **TestCaseGeneration:** test cases generated from a PRD (VWO login page) using a simple prompt and the RICE-POT method. Version 2 adds anti-hallucination rules that label every statement as fact, inference or gap, plus traceability, requirements extract and clarification files.
- **PlaywrightFramework:** a JavaScript Playwright suite built from a RICE-POT prompt, using the Page Object Model, role-based locators, `test.step` reporting, data-driven negative tests and test names linked to PRD sections.
- **SeleniumFramework:** the same login scenarios in Java with Selenium, TestNG and Allure reporting.

### 03_Prompt_Engineering: Prompt frameworks and reusable templates
- Prompt frameworks: CLEAR, STAR and CRISP, with shared context files (project, feature, testing, constraints).
- Reusable templates for comprehensive test cases from a PRD, API tests, negative tests, security tests and regression suites.
- A test plan template and a sample generated login test plan.

### 04_AI_Agents_Basics: Intelligent Test Planning AI Agent (built with AI pair programming)
A small web app: enter a Jira issue ID, the backend reads the ticket (read-only), and an LLM fills the test plan template.
- Node.js and Express backend, lightweight React front end, deployable to Vercel.
- Works with Groq (cloud) or Ollama (local) models, at temperature 0.
- Secrets stay on the server; the Settings page shows only whether a key is set.
- See the module's own README for setup and known limitations.

### 05_AIAgents_n8n: AI agents in n8n connected to Jira
Three chat-based agents, each with a written plan describing scope, guardrails and access control:
1. **Test Plan Creator:** reads a Jira ticket and drafts a test plan.
2. **Create Jira Bug:** turns a plain-language bug description into a complete Jira Bug, shows a preview, and creates the ticket only after the user replies YES.
3. **Bug Triage:** reads an open Bug, recommends Severity, Priority and Risk with reasons, and updates Jira (fields, an "AI Triage" comment and an `ai-triaged` label) only after confirmation. Closed tickets and non-Bug issues are refused.

### output
Sample generated test plans (HTML and PDF).

## Principles followed throughout
- **Human in the loop:** AI drafts, a person approves. No agent changes Jira without explicit confirmation.
- **No invented content:** prompts use only the provided requirements and flag gaps as questions instead of guessing.
- **Traceability:** generated test cases link back to requirement sections.
- **Secrets stay out of the repo:** credentials live in a local `.env` file (see `.env-copy` for the variable names).

## Setup notes
- Copy `.env-copy` to `.env` and fill in your Jira and LLM credentials before running the agent app or the Skill's Jira script.
- Playwright: `cd 02_Prompt_Engineering/PlaywrightFramework`, then `npm install` and `npx playwright test`.
- Selenium: `cd 02_Prompt_Engineering/SeleniumFramework`, then `mvn test`.
- n8n agents: import the JSON files from `05_AIAgents_n8n` into n8n and connect your own Jira and LLM credentials.