# J.A.R.V.I.S.

Персональний ШІ-помічник із голосовим керуванням, режимом кодера та підтримкою кількох AI-провайдерів.

## Безкоштовні моделі

У застосунку є 62 безкоштовні та free-tier варіанти: 38 моделей xKiro (Qwen, Cohere, SenseNova, Stealth), 13 моделей OpenRouter з нульовою ціною, безкоштовні тарифи Groq, Gemini, Cerebras, Mistral і Together, а також локальні Ollama. У меню моделей вони зібрані в групі «Безкоштовні · 62», а 15 із них входять до автоматичного ланцюжка fallback. Каталог OpenRouter оновлюється кнопкою «Оновити» в Налаштуваннях.

## Завантаження

[Відкрити сторінку Jarvis](https://nezerrucyk-alt.github.io/jarvis-ai-assistant/) або одразу [мобільний Jarvis](https://nezerrucyk-alt.github.io/jarvis-ai-assistant/mobile/):

- Windows — JARVIS-Windows.exe
- macOS — JARVIS-macOS.zip
- Linux — JARVIS-Linux.tar.gz
- Android та iPhone — PWA-застосунок Jarvis Mobile (встановлюється з браузера)
- Android APK — експериментальний артефакт `Build Android APK (experimental)` у GitHub Actions

Сторінка завантаження й мобільний застосунок працюють на GitHub Pages. Настільні програми збираються на цільовій ОС, Android APK — через Buildozer/Kivy в необов'язковому job. PyInstaller не є крос-компілятором: збірки Windows, macOS і Linux виконуються окремо на відповідних раннерах GitHub Actions.

## Мобільний застосунок (Android та iPhone)

Jarvis Mobile — PWA на GitHub Pages: https://nezerrucyk-alt.github.io/jarvis-ai-assistant/mobile/. Їй не потрібні App Store, Google Play чи власний сервер Jarvis.

- **Android (Chrome):** відкрийте посилання → меню ⋮ → «Встановити застосунок» або кнопка «Встановити» вгорі.
- **iPhone / iPad (Safari):** відкрийте посилання → «Поділитися» → «На екран “Домівки”» → «Додати».

Є режими «Розмова», «Кодер» і «ДЗ», 7 OpenAI-сумісних провайдерів (OpenRouter, Google Gemini, Groq, DeepSeek, Cerebras, Mistral, Together), історія чату й офлайн-оболонка. API-ключі та історія зберігаються лише в `localStorage` браузера, а запити йдуть напряму до обраного провайдера. Нативний підписаний IPA для iPhone неможливий без Apple Developer, тому PWA — основний мобільний шлях. Експериментальний Android APK збирається окремим необов'язковим job у `.github/workflows/release.yml` і не блокує реліз.

## Android APK і міст до ПК

Застосунок має два варіанти роботи:

1. **На телефоні** — чат і режим кодера через OpenAI-сумісний API. Ключ зберігається у приватному сховищі застосунку на пристрої.
2. **Через Jarvis на ПК** — введіть URL, токен і SHA-256 відбиток, які показує кнопка Android у настільному застосунку. Обидва пристрої мають бути в одній Wi-Fi мережі. Перед кожним запитом Android перевіряє відбиток TLS-сертифіката. У цьому режимі телефон отримує відповіді чату, але не може запускати команди на ПК.

Сертифікат і токен генеруються при ввімкненні підключення. Вимикайте його в Jarvis, коли воно більше не потрібне.

## Запуск із вихідного коду

Потрібен Python 3.11 або новіший. Встановіть залежності з requirements.txt, потім запустіть jarvis.py.

Android-застосунок збирається через Buildozer у Linux/macOS або WSL. Початкове налаштування завантажує Android SDK/NDK і може потребувати кількох хвилин.

Збірка macOS не має підпису Apple, а Android APK для релізу збирається у debug-режимі. Для Play Store потрібна окрема підписана AAB-збірка.
