# AI Workflow Investigation & Validation — Portfolio

<p align="center">
  <a href="README.md">English</a> · <a href="README.ru.md">Русский</a>
</p>

A portfolio of technical investigation of software systems and validation of AI workflows.

**Portfolio dashboard:** https://ekatmoz88-alt.github.io/github-profile-dashboard-vite/  
**GitHub:** https://github.com/ekatmoz88-alt

## Professional focus

Investigation of AI agents and software systems: examining task execution, decisions, data exchange, and generated artifacts. Findings are checked against source code, interface contracts, tests, and other available evidence.

## Core projects

### UMMS — software system investigation
- Analysis of historical builds and decompiled source code.
- Investigation of SOAP contracts, WSDL, XML, and data models.
- Tracing selected data-exchange and persistence paths.
- Separating code-confirmed behavior, documentation-only information, and open questions.

[Documentation project](https://github.com/ekatmoz88-alt/territory-descriptor-unified) · [UMMS SOAP Reference](https://umms-soap-reference.vercel.app/)

### Agentic AI Workbench
- A prototype with five specialist roles: Analyst, Architect, Developer, Technical Writer, and QA.
- Typed artifacts passed between workflow stages.
- Deterministic demo mode, local Ollama, and support for remote LLM APIs.
- An AI Evaluation Lab for response evaluation; automated scoring does not replace manual review.

[Repository](https://github.com/ekatmoz88-alt/agentic-ai-workbench)

### AI Claim Verification
- Verification of technical claims against source code, configuration, and CI results.
- The LLM proposes a status and supporting evidence.
- A deterministic controller sets the final status and publication permission.

[Repository](https://github.com/ekatmoz88-alt/ai-claim-verification)

## Additional work

The dashboard also features API documentation, architecture analysis, network models, technical documentation, and Film Optics Analyzer.

## Evidence standard

Project descriptions must not go beyond what the available materials support. Source-code analysis, a local build, a mock-endpoint test, and a call to a real service are different kinds of verification. A successful local test is not evidence that a closed production system works.

Public materials exclude confidential data, internal addresses, and information that could identify customers or users.

## About the dashboard

React 18 · Vite 6 · JavaScript · GitHub REST API · GitHub Actions

Project cards and descriptions are maintained in `src/PortfolioShowcase.jsx`. Public GitHub profile data is retrieved by the `npm run data:fetch` script.

### Run locally

Node.js and npm are required.

```bash
npm ci
npm run dev
```

Validate portfolio links and structure:

```bash
npm run check:portfolio
```

Build:

```bash
npm run build
```
