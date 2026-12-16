# Systems Analysis & Software Audit — Portfolio

<p align="center">
  <a href="README.md">English</a> · <a href="README.ru.md">Русский</a>
</p>

A portfolio focused on systems analysis, technical documentation, software auditing, and verification of AI-generated outputs.

**Portfolio dashboard:** https://ekatmoz88-alt.github.io/github-profile-dashboard-vite/  
**GitHub:** https://github.com/ekatmoz88-alt

## Professional focus

I specialize in software systems analysis, technical documentation, and verification of AI-generated outputs. I work with source code, API contracts (OpenAPI and SOAP), and tests: turning ambiguous requirements into structured specifications and AI outputs into documented findings with evidence and risk assessment.

## Working approach

- Analyze system components, interfaces, dependencies, and data flows.
- Compare requirements and documentation with source code, API contracts, and tests.
- Review AI-generated technical claims for evidence, contradictions, and unsupported statements.
- Record findings, supporting evidence, validation limits, and risk assessment.
- Distinguish confirmed facts, documentation-only information, and open questions.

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
- A Python CLI validates structured claim/evidence records against JSON Schema, checks local Git commit, blob, line-range and line-hash anchors, and applies ACV-METHOD 2.0 rules.
- It emits `verification_status` and `publication_allowed`; that flag does not publish to GitHub and an unconfirmed status is not automatically equivalent to a denied flag.
- The tool does not call an LLM or fetch external URLs. The repository CI runs the test suite and a fixture check; it is not an integration that gates publication in other repositories.

[Repository](https://github.com/ekatmoz88-alt/ai-claim-verification) · [Verifier source](https://github.com/ekatmoz88-alt/ai-claim-verification/blob/main/src/verify.py) · [CI workflow](https://github.com/ekatmoz88-alt/ai-claim-verification/blob/main/.github/workflows/verify.yml)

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
