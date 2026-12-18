import { useEffect, useState } from 'react'
import { applyTheme, getStoredLanguage, getStoredTheme, saveLanguage } from './shared/preferences'

const REPO = 'https://github.com/ekatmoz88-alt/film-optics-analyzer'
const RELEASE = `${REPO}/releases/tag/v1.0.0`
const DOCS = `${REPO}/tree/main/docs`
const EXAMPLES = `${REPO}/tree/main/examples`
const TESTS = `${REPO}/tree/main/tests`
const CI = `${REPO}/actions/workflows/ci.yml`

const COPY = {
  ru: {
    back: '← Все проекты портфолио',
    eyebrow: 'ENGINEERING SOFTWARE · OPEN SOURCE',
    title: 'Film Optics Analyzer',
    positioning: 'Системный аналитик | Верификация API и ИИ-систем',
    subtitle: 'Инженерное ПО для моделирования, оптимизации и анализа стабильности многослойных оптических покрытий.',
    badges: ['Релиз v1.0.0', 'Python 3.11 / 3.12', 'PySide6 Desktop GUI', '55 тестов в CI'],
    download: 'Скачать релиз · Linux / Windows',
    source: 'Исходный код · GitHub',
    docs: 'Документация',
    problemTitle: 'Какие задачи решает',
    problem: [
      'Рассчитывает спектральные характеристики интерференционных покрытий: отражение, пропускание и поглощение.',
      'Открывает проекты FilmMgr в формате .dan и работает с legacy-базами материалов Material.dat.',
      'Помогает оценивать чувствительность результата к параметрам слоёв и производственным допускам.',
    ],
    featuresTitle: 'Ключевые возможности',
    features: [
      ['Матричный оптический расчёт', 'Расчёт R(λ), T(λ) и A(λ) для многослойных структур, TE/TM-поляризаций и углов падения.'],
      ['Библиотеки материалов', 'Импорт Delphi Material.dat, YAML-библиотек и наборов RefractiveIndex.INFO; дисперсионные формулы 1–9 и табличные n, k.'],
      ['Совместимость с FilmMgr', 'Чтение .dan в Windows-1251, сеток по длине волны и волновому числу, реперных точек и диагностик структуры.'],
      ['Оптимизация', 'Оценка функции качества, производных по толщине слоёв и локальная оптимизация параметров.'],
      ['Анализ допусков', 'Статистическое моделирование производственных отклонений методом Монте-Карло.'],
      ['GUI и CLI', 'Настольный интерфейс PySide6 + pyqtgraph, консольный запуск и экспорт данных в CSV/SVG.'],
    ],
    interfaceTitle: 'Интерфейс программы',
    screenshots: [
      ['./images/film-optics/01-structure-rt.png', 'Структура покрытия и расчёт R/T', 'Интерактивная таблица слоёв, графики отражения/пропускания и локальная оптимизация толщин.'],
      ['./images/film-optics/02-materials-db.png', 'База оптических материалов (98 материалов)', 'Просмотр дисперсионных кривых n(λ) и k(λ), импорт Material.dat и библиотек YAML.'],
      ['./images/film-optics/03-monte-carlo.png', 'Анализ допусков методом Монте-Карло', 'Производные функции качества по толщинам и статистическое моделирование производственных отклонений.'],
    ],
    qaTitle: 'Проверка и верификация',
    qa: [
      ['Регрессионная сверка', '99 точек эталонного проекта FilmMgr 22.dan; расхождение в пределах точности округления экспорта ≤ 0,0015%.'],
      ['Автоматические тесты', '55 тестов ядра, импортёров и headless-сценариев GUI.'],
      ['Непрерывная интеграция', 'GitHub Actions: ruff, pytest и compileall на Python 3.11 и 3.12.'],
      ['Сборка релизов', 'При публикации тега v* собираются Python wheel/sdist и автономные GUI-сборки для Linux и Windows.'],
    ],
    specsTitle: 'Технические характеристики',
    specs: [
      ['Язык и версии', 'Python 3.11 / 3.12'],
      ['GUI', 'PySide6, pyqtgraph'],
      ['Вычисления', 'NumPy, SciPy'],
      ['Форматы', '.dan (Windows-1251), Material.dat, YAML, CSV, SVG'],
      ['Модели материалов', 'Дисперсионные формулы 1–9 и табличные n, k'],
      ['Лицензия', 'MIT'],
    ],
    linksTitle: 'Ссылки на продукт',
    links: [['Исходный код', REPO], ['Релиз v1.0.0', RELEASE], ['Документация и архитектура', DOCS], ['Примеры проектов', EXAMPLES], ['Набор тестов', TESTS], ['GitHub Actions · CI', CI]],
    footer: 'Film Optics Analyzer · инженерное приложение для тонкоплёночной оптики',
  },
  en: {
    back: '← All portfolio projects',
    eyebrow: 'ENGINEERING SOFTWARE · OPEN SOURCE',
    title: 'Film Optics Analyzer',
    positioning: 'Systems Analyst | API & AI Systems Verification',
    subtitle: 'Engineering software for modeling, optimizing, and analyzing the stability of multilayer optical coatings.',
    badges: ['v1.0.0 Release', 'Python 3.11 / 3.12', 'PySide6 Desktop GUI', '55 CI tests'],
    download: 'Download release · Linux / Windows',
    source: 'Source code · GitHub',
    docs: 'Documentation',
    problemTitle: 'What it solves',
    problem: [
      'Calculates spectral properties of interference coatings: reflectance, transmittance, and absorption.',
      'Opens FilmMgr .dan projects and works with legacy Material.dat material databases.',
      'Helps evaluate sensitivity to layer parameters and manufacturing tolerances.',
    ],
    featuresTitle: 'Key capabilities',
    features: [
      ['Transfer-matrix optical calculation', 'Calculates R(λ), T(λ), and A(λ) for multilayer stacks, TE/TM polarization, and incidence angles.'],
      ['Material libraries', 'Imports Delphi Material.dat, YAML libraries, and RefractiveIndex.INFO datasets; dispersion formulas 1–9 and tabulated n, k.'],
      ['FilmMgr compatibility', 'Reads Windows-1251 .dan projects, wavelength and wavenumber grids, reference points, and structural diagnostics.'],
      ['Optimization', 'Quality-function evaluation, thickness derivatives, and local parameter optimization.'],
      ['Tolerance analysis', 'Monte Carlo statistical modeling of manufacturing deviations.'],
      ['GUI and CLI', 'PySide6 + pyqtgraph desktop interface, command-line execution, and CSV/SVG export.'],
    ],
    interfaceTitle: 'Application interface',
    screenshots: [
      ['./images/film-optics/01-structure-rt.png', 'Coating Stack & R/T Simulation', 'Interactive layer builder, reflectance/transmittance plots, and local thickness optimization.'],
      ['./images/film-optics/02-materials-db.png', 'Optical Materials Database (98 Materials)', 'Dispersion curves n(λ) and k(λ) inspection, Delphi Material.dat and YAML library import.'],
      ['./images/film-optics/03-monte-carlo.png', 'Monte Carlo Tolerance & Sensitivity Analysis', 'Quality-function derivatives and statistical modeling of manufacturing thickness deviations.'],
    ],
    qaTitle: 'Verification and quality',
    qa: [
      ['Regression comparison', '99 reference points from FilmMgr project 22.dan; deviation within export rounding tolerance ≤ 0.0015%.'],
      ['Automated tests', '55 tests covering the core, importers, and headless GUI workflows.'],
      ['Continuous integration', 'GitHub Actions runs ruff, pytest, and compileall on Python 3.11 and 3.12.'],
      ['Release builds', 'Publishing a v* tag builds Python wheel/sdist packages and standalone GUI builds for Linux and Windows.'],
    ],
    specsTitle: 'Technical specifications',
    specs: [
      ['Language and versions', 'Python 3.11 / 3.12'],
      ['GUI', 'PySide6, pyqtgraph'],
      ['Computing', 'NumPy, SciPy'],
      ['Formats', '.dan (Windows-1251), Material.dat, YAML, CSV, SVG'],
      ['Material models', 'Dispersion formulas 1–9 and tabulated n, k'],
      ['License', 'MIT'],
    ],
    linksTitle: 'Product links',
    links: [['Source code', REPO], ['v1.0.0 release', RELEASE], ['Documentation and architecture', DOCS], ['Example projects', EXAMPLES], ['Test suite', TESTS], ['GitHub Actions · CI', CI]],
    footer: 'Film Optics Analyzer · engineering software for thin-film optics',
  },
}

export default function FilmOpticsProduct() {
  const [language, setLanguage] = useState(() => getStoredLanguage())
  const [theme, setTheme] = useState(() => getStoredTheme())
  useEffect(() => { applyTheme(theme) }, [theme])
  const t = COPY[language]
  return (
    <div className="fo-page">
      <header className="fo-topbar">
        <a href="./" className="fo-brand">PORTFOLIO <span>/ PRODUCT</span></a>
        <div className="fo-top-actions">
          <button className="fo-theme-toggle" type="button" onClick={() => setTheme(theme === "light" ? "dark" : "light")}>{t.theme || (language === "ru" ? "Тема" : "Theme")}: {theme === "light" ? (language === "ru" ? "Светлая" : "Light") : (language === "ru" ? "Жёлтая тёмная" : "Yellow dark")}</button>
          <div className="fo-language" aria-label="Page language">
            <button className={language === 'ru' ? 'active' : ''} onClick={() => setLanguage(saveLanguage('ru'))}>RU</button>
            <button className={language === 'en' ? 'active' : ''} onClick={() => setLanguage(saveLanguage('en'))}>EN</button>
          </div>
          <a href="./" className="fo-back">{t.back}</a>
        </div>
      </header>

      <main className="fo-main">
        <section className="fo-hero">
          <div className="fo-hero-copy">
            <p className="fo-eyebrow">{t.eyebrow}</p>
            <h1>{t.title}</h1>
            <p className="fo-positioning">{t.positioning}</p>
            <p className="fo-lead">{t.subtitle}</p>
            <div className="fo-badges">{t.badges.map((badge) => <span key={badge}>{badge}</span>)}</div>
            <div className="fo-cta">
              <a className="primary" href={RELEASE} target="_blank" rel="noreferrer">{t.download} ↗</a>
              <a href={REPO} target="_blank" rel="noreferrer">{t.source} ↗</a>
              <a href={DOCS} target="_blank" rel="noreferrer">{t.docs} ↗</a>
            </div>
          </div>
          <div className="fo-hero-visual" aria-label="Optical multilayer concept illustration">
            <div className="fo-light-beam" />
            <div className="fo-stack">
              {['fo-layer-a', 'fo-layer-b', 'fo-layer-c', 'fo-layer-d', 'fo-layer-e', 'fo-layer-f'].map((layer) => <i className={layer} key={layer} />)}
            </div>
            <div className="fo-spectrum">
              <span>R(λ)</span><span>T(λ)</span><span>A(λ)</span>
              <svg viewBox="0 0 360 150" role="img" aria-label="Schematic spectral curves, not measured output">
                <path d="M4 130 C35 120 48 30 88 34 S140 115 176 85 S226 20 258 38 S315 112 356 15" />
                <path d="M4 18 C42 30 54 115 92 110 S143 28 180 58 S226 125 262 108 S320 28 356 130" />
                <path d="M4 142 C80 138 110 130 160 132 S260 135 356 138" />
              </svg>
              <small>SCHEMATIC · NOT MEASURED DATA</small>
            </div>
          </div>
        </section>

        <section className="fo-section">
          <div className="fo-section-heading"><p>01 / VALUE</p><h2>{t.problemTitle}</h2></div>
          <div className="fo-problem-grid">{t.problem.map((item, i) => <article key={item}><span>0{i + 1}</span><p>{item}</p></article>)}</div>
        </section>

        <section className="fo-section">
          <div className="fo-section-heading"><p>02 / FEATURES</p><h2>{t.featuresTitle}</h2></div>
          <div className="fo-feature-grid">{t.features.map(([title, body], i) => <a key={title} href={i === 5 ? RELEASE : DOCS} target="_blank" rel="noreferrer" style={{ textDecoration: "none", color: "inherit", display: "block" }}><article style={{ height: "100%", cursor: "pointer" }}><span>0{i + 1} ↗</span><h3>{title}</h3><p>{body}</p></article></a>)}</div>
        </section>

        <section className="fo-section fo-interface">
          <div className="fo-section-heading"><p>03 / UI SHOWCASE</p><h2>{t.interfaceTitle}</h2></div>
          <div className="fo-feature-grid">
            {t.screenshots.map(([src, title, caption]) => (
              <figure key={src} style={{ margin: 0, display: "flex", flexDirection: "column", gap: "10px" }}>
                <a href={src} target="_blank" rel="noreferrer">
                  <img src={src} alt={title} loading="lazy" style={{ width: "100%", borderRadius: "8px", border: "1px solid rgba(128, 128, 128, 0.25)", display: "block" }} />
                </a>
                <figcaption>
                  <strong style={{ display: "block", marginBottom: "4px" }}>{title}</strong>
                  <span style={{ fontSize: "0.9em", opacity: 0.85 }}>{caption}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="fo-section">
          <div className="fo-section-heading"><p>04 / BENCHMARKS & QA</p><h2>{t.qaTitle}</h2></div>
          <div className="fo-qa-grid">{t.qa.map(([title, body]) => <article key={title}><h3>{title}</h3><p>{body}</p></article>)}</div>
        </section>

        <section className="fo-section fo-specs">
          <div className="fo-section-heading"><p>05 / SPECS</p><h2>{t.specsTitle}</h2></div>
          <dl>{t.specs.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>
        </section>

        <section className="fo-section fo-links">
          <div className="fo-section-heading"><p>06 / RESOURCES</p><h2>{t.linksTitle}</h2></div>
          <div>{t.links.map(([label, url]) => <a key={label} href={url} target="_blank" rel="noreferrer">{label}<span>↗</span></a>)}</div>
        </section>
      </main>
      <footer className="fo-footer"><span>{t.footer}</span><a href="./">Portfolio ↗</a></footer>
    </div>
  )
}
