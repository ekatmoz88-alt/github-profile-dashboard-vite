# GitHub Portfolio Dashboard

<p align="center">
  <a href="README.md"><img src="https://img.shields.io/badge/ENGLISH-Read-243447?style=for-the-badge" alt="English version"></a>
  <a href="README.ru.md"><img src="https://img.shields.io/badge/РУССКИЙ-Читать-9b5b3f?style=for-the-badge" alt="Русская версия"></a>
</p>

**Публичный дашборд:** https://github-profile-dashboard-vite.vercel.app/  
**GitHub Pages:** https://ekatmoz88-alt.github.io/github-profile-dashboard-vite/  
**Двуязычный реестр и аудит:** https://ekatmoz88-alt.github.io/github-profile-dashboard-vite/portfolio-audit.html

> Исследую сложные программные системы, восстанавливаю их архитектуру и превращаю технические источники в структурированную, достоверную и поддерживаемую документацию.

Портфолио показывает не только готовые инструкции, но и инженерно-аналитическую работу: исследование исходного кода и технических материалов, определение границ систем, реконструкцию архитектуры, моделирование данных и интерфейсов, подготовку спецификаций и контроль качества документации. Профессиональная роль — **Technical Writer с инженерно-аналитической специализацией**, а не системный архитектор или разработчик.

## Доказательная основа резюме и дашборда

Для резюме и карточек дашборда действует [принцип «Доказательства + текст одновременно»](docs/documentation/resume-and-dashboard-evidence-policy.md): каждое существенное утверждение связывается с подтверждающим артефактом, получает evidence marker и не выходит за пределы того, что действительно доказывает источник. Метрики и достижения без проверяемых оснований не добавляются. Перед публикацией проводится проверка ПДн и секретов.

[Реестр канонических проектов и устранённых дублей](docs/portfolio-consolidation-index.md): основные документы, объединённые группы проектов, очищенные репозитории и границы доказательств.

## Назначение

Дашборд показывает отобранные кейсы технического письма и динамический список публичных репозиториев GitHub-аккаунта. Каждый кейс сохраняет границы исходного проекта и ведёт к соответствующей документации или репозиторию.

## Главная витрина (11 основных карточек)

В компоненте витрины (`src/PortfolioShowcase.jsx`) представлены **11 курируемых карточек** с двуязычным (RU/EN) описанием и прямыми ссылками на живую документацию и репозитории:

1. **[API Documentation & Integration Analysis](https://ekatmoz88-alt.github.io/api-docs-portfolio-v2/)** ([репозиторий](https://github.com/ekatmoz88-alt/api-docs-portfolio-v2)) — REST API reference (OpenAPI 3.1), контракты Supabase Edge Function, модели данных PostgreSQL и проверки Docs-as-Code.
2. **[Oracle Global11 — Data Model & OLAP Architecture](https://ekatmoz88-alt.github.io/global11-demo-data-platform/)** ([репозиторий](https://github.com/ekatmoz88-alt/global11-demo-data-platform)) — документация реляционной схемы, словарь данных, размерное проектирование в SQL Developer Data Modeler, спецификация `Cube_1111` и каталог метаданных DMRS.
3. **[ППО «Территория» и АРМ «Дешифратор»](https://ekatmoz88-alt.github.io/territory-descriptor-unified/)** ([репозиторий](https://github.com/ekatmoz88-alt/territory-descriptor-unified)) — единый документационный хаб с сохранением границ систем и контуров исполнения: ППО «Территория» (структуры БД Oracle, анализ SOAP и интеграций) и автономный АРМ «Дешифратор» (спецификация рабочего места, обзор SQLite data-access, фрагменты C#). См. [Интерактивный архитектурный каталог EN/RU](https://ekatmoz88-alt.github.io/territory-descriptor-unified/materials/architecture/architecture.html).
4. **[Architecture Case Studies](https://github-profile-dashboard-vite.vercel.app/architecture-case-studies.html)** — четыре кейса анализа архитектуры и протоколов по исходному коду (`RUDP Emulator`, `Infotainment Services`, `Embedded TLS / WolfSSL`, `Valhalla Routing Engine`) со статусами сборок GitHub Actions CI.
5. **[Network Schedule & Technical Documentation](https://ekatmoz88-alt.github.io/network-schedule-docs/)** ([репозиторий](https://github.com/ekatmoz88-alt/network-schedule-docs)) — доказательная документация модели сети (топология SpaceWire/Ethernet, передача пакетов, wormhole routing, анализ deadlock и границы моделирования временных слотов).
6. **[QuietGridLabs C4 Editor](https://ekatmoz88-alt.github.io/quietgridlabs-c4-editor/)** ([репозиторий](https://github.com/ekatmoz88-alt/quietgridlabs-c4-editor)) — интерактивный редактор C4-диаграмм для моделирования компонентов, связей и уровней архитектуры.
7. **[UMMS SOAP Reference](https://umms-soap-reference.vercel.app/)** ([репозиторий с исходными материалами](https://github.com/ekatmoz88-alt/territory-descriptor-unified)) — отдельный справочник по историческому .NET SOAP proxy. Описаны девять операций клиента; .NET 8-клиент скомпилирован и создан с локальной тестовой конечной точкой. Вызов настоящего сервиса UMMS не подтверждён.
8. **[UMMS Local SOAP Stand](https://github.com/ekatmoz88-alt/umms-local-stand)** — локальная SOAP 1.1-заглушка, тестовый C#-запуск и успешная проверка Python-тестов в GitHub Actions; совместимость с реальным сервером не заявляется.
9. **[Agentic AI Workbench](https://github.com/ekatmoz88-alt/agentic-ai-workbench)** — прототип команды из пяти специализированных агентов (Analyst, Architect, Developer, Technical Writer и QA) с детерминированным demo-режимом, локальной Ollama, удалённым LLM API и набором оценочных тестов.
10. **[Film Optics Analyzer](https://github.com/ekatmoz88-alt/film-optics-analyzer/releases/tag/v1.0.0)** ([репозиторий](https://github.com/ekatmoz88-alt/film-optics-analyzer)) — Python-приложение с лицензией MIT для расчёта оптических характеристик многослойных плёнок, поддержкой FilmMgr `.dan` и настольными сборками.
11. **[AI Claim Verification](https://github.com/ekatmoz88-alt/ai-claim-verification)** — детерминированная проверка технических утверждений ИИ по исходному коду, конфигурации и CI с контролем допуска к публикации.

## Дополнительные независимые репозитории и кейсы

- **[Technical Writing Portfolio](https://ekatmoz88-alt.github.io/technical-writing-portfolio/)** ([репозиторий](https://github.com/ekatmoz88-alt/technical-writing-portfolio)) — независимый образец контракта REST API и [обзор Enterprise Technical Documentation](https://ekatmoz88-alt.github.io/technical-writing-portfolio/enterprise-documentation/).
- **[Technical Writing Workflows](https://ekatmoz88-alt.github.io/technical-writing-workflows/)** — автоматизированные проверки OpenAPI, Markdown и качества ссылок.
- **[SOIS Onboard Interface Architecture](https://ekatmoz88-alt.github.io/sois-onboard-interface-architecture/)** — демонстрационное исследование бортовых интерфейсных сервисов CCSDS SOIS.
- **[VIWI / VSM — Sanitized Architecture Documentation](https://ekatmoz88-alt.github.io/viwi-vsm-architecture/)** — обезличенная документация архитектурных концепций service mapping, валидации и генерации кода.
- **[Cobalt UI Navigation](https://github.com/ekatmoz88-alt/cobalt-ui-navigation-docs)** — документация C++ UI-компонентов по исходному коду.
- **[Fintech Operations Documentation](https://ekatmoz88-alt.github.io/fintech-docs-demo/)** — обезличенная эксплуатационная документация операторской консоли крипто-онрампа.
- **[SS-TMK — Technical Monitoring System](https://ekatmoz88-alt.github.io/ss-tmk-specification/)** — спецификация системы мониторинга и XML/WSDL-интерфейса; граница MCP-шлюза сохранена отдельно.
- **[ADP201P4 Hardware Documentation](https://ekatmoz88-alt.github.io/adp201p4-hardware-spec/)** — документация архитектуры и интерфейсов аппаратного модуля обработки сигналов.
- **[High-Security Work Patent — System Architecture](https://ekatmoz88-alt.github.io/github-profile-dashboard-vite/docs/high-security-patent-architecture.html)** — аналитический кейс предлагаемого пилотного проекта защищённой идентификационной карты.

## Границы тестирования проектов портфолио

Тестирование заявляется только в отношении сред и материалов, к которым есть публичный и разрешённый доступ.

Для закрытых корпоративных систем и исторических проектных сред (включая ППО «Территория» / АРМ «Дешифратор», исходную среду Global11 и корпоративные SOAP/UMMS-интеграции) runtime- и end-to-end-тестирование оригинальных систем не проводится: эти среды закрыты или недоступны для разрешённого доступа. Публичная работа ограничивается анализом разрешённых исходных фрагментов, спецификаций, схем, SQL, generated proxy, диаграмм и документации. Локальная компиляция, статические проверки, демонстрационные схемы и mock-endpoint указываются только как конкретные выполненные проверки и не доказывают тестирование исходной закрытой системы.

Это ограничение не распространяется автоматически на самостоятельно разработанные публичные демонстрационные продукты и отдельно развёрнутые sample-сервисы. Например, у QuietGridLabs C4 Editor и демонстрационного Orders API есть собственная область публичных сборок и проверок. Их результаты описываются отдельно и не выдаются за тестирование закрытых корпоративных систем.

## Логика работы дашборда

- Информация профиля и активность репозиториев загружаются из GitHub REST API.
- Описания и ссылки 11 основных карточек поддерживаются в `src/PortfolioShowcase.jsx`.
- Индекс репозиториев скрывает незавершённые черновики и выведенные из оборота дубли.
- Обзор C# / SQLite (`DbStationary`) относится к контуру АРМ «Дешифратор» и не смешивается с БД Oracle ППО «Территория» и платформой Global11.

## Технологический стек

- React 18, Vite 6, JavaScript
- GitHub REST API, GitHub Actions
- Vercel и GitHub Pages

## Теги

`portfolio-dashboard` · `react` · `vite` · `github-api` · `technical-writing` · `repository-audit` · `en-ru`
