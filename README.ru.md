# AI Workflow Investigation & Validation — Portfolio

<p align="center">
  <a href="README.md">English</a> · <a href="README.ru.md">Русский</a>
</p>

Портфолио технического исследования программных систем и проверки AI-workflow.

**Главная страница:** https://ekatmoz88-alt.github.io/github-profile-dashboard-vite/  
**GitHub:** https://github.com/ekatmoz88-alt

## Профессиональный фокус

Исследование работы AI-агентов и программных систем: анализ последовательности выполнения задач, решений, обмена данными и созданных артефактов. Результаты сопоставляются с исходным кодом, контрактами, тестами и другими доступными доказательствами.

## Основные проекты

### UMMS — исследование программной системы
- Анализ исторических сборок и декомпилированного исходного кода.
- Исследование SOAP-контрактов, WSDL, XML и моделей данных.
- Прослеживание отдельных путей обмена и сохранения данных.
- Разделение подтверждённого поведения, сведений только из документации и открытых вопросов.

[Документационный проект](https://github.com/ekatmoz88-alt/territory-descriptor-unified) · [UMMS SOAP Reference](https://umms-soap-reference.vercel.app/)

### Agentic AI Workbench
- Прототип с пятью специализированными ролями: Analyst, Architect, Developer, Technical Writer и QA.
- Передача типизированных артефактов между этапами.
- Детерминированный демонстрационный режим, локальная Ollama и поддержка удалённых LLM API.
- AI Evaluation Lab для оценки ответов; автоматическая оценка не заменяет ручную проверку.

[Репозиторий](https://github.com/ekatmoz88-alt/agentic-ai-workbench)

### AI Claim Verification
- Python CLI проверяет структурированные записи утверждений и доказательств по JSON Schema, сверяет локальные Git-якоря (commit, blob, диапазон строк и хэш строк) и применяет правила ACV-METHOD 2.0.
- Формирует `verification_status` и `publication_allowed`; этот флаг сам ничего не публикует в GitHub, а статус `unconfirmed` не обязательно означает запрет по флагу.
- Инструмент не вызывает LLM и не загружает внешние URL. CI репозитория запускает тесты и проверку fixture, но не блокирует публикацию в других репозиториях.

[Репозиторий](https://github.com/ekatmoz88-alt/ai-claim-verification) · [Исходный код проверяющего модуля](https://github.com/ekatmoz88-alt/ai-claim-verification/blob/main/src/verify.py) · [CI workflow](https://github.com/ekatmoz88-alt/ai-claim-verification/blob/main/.github/workflows/verify.yml)

## Другие работы

В дашборде также представлены проекты по API-документации, архитектурному анализу, сетевым моделям и технической документации, а также Film Optics Analyzer.

## Принцип доказательности

Описание проекта не должно выходить за пределы того, что подтверждают доступные материалы. Анализ исходного кода, локальная сборка, тест заглушки и вызов реального сервиса — разные виды проверки. Успешный тест в локальной среде не считается доказательством работы закрытой системы в production.

В публичных материалах не раскрываются закрытые данные, внутренние адреса и сведения, позволяющие идентифицировать заказчиков или пользователей.

## О самом дашборде

React 18 · Vite 6 · JavaScript · GitHub REST API · GitHub Actions

Карточки проектов и их описания находятся в `src/PortfolioShowcase.jsx`. Данные публичного GitHub-профиля загружаются скриптом `npm run data:fetch`.

### Локальный запуск

Требуется Node.js и npm.

```bash
npm ci
npm run dev
```

Проверка ссылок и структуры портфолио:

```bash
npm run check:portfolio
```

Сборка:

```bash
npm run build
```
