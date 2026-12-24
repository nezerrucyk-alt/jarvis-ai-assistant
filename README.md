# J.A.R.V.I.S.

Персональний ШІ-помічник із голосовим керуванням, режимом кодера та підтримкою кількох AI-провайдерів.

## Безкоштовні моделі

У застосунку є 62 безкоштовні та free-tier варіанти: 38 моделей xKiro (Qwen, Cohere, SenseNova, Stealth), 13 моделей OpenRouter з нульовою ціною, безкоштовні тарифи Groq, Gemini, Cerebras, Mistral і Together, а також локальні Ollama. У меню моделей вони зібрані в групі «Безкоштовні · 62», а 15 із них входять до автоматичного ланцюжка fallback. Каталог OpenRouter оновлюється кнопкою «Оновити» в Налаштуваннях.

## Завантаження

[Відкрити сторінку Jarvis](https://nezerrucyk-alt.github.io/jarvis-ai-assistant/) або одразу [мобільний Jarvis](https://nezerrucyk-alt.github.io/jarvis-ai-assistant/mobile/):

- Windows — JARVIS-Windows.exe
- macOS — JARVIS-macOS.zip (Apple Silicon); JARVIS-macOS-Intel.zip для Intel Mac додається необов'язковим follow-up джобом `publish-intel` після успішного `desktop-intel` (у релізі v2.8.1 його немає)
- Linux — JARVIS-Linux.tar.gz
- Android та iPhone — PWA-застосунок Jarvis Mobile (встановлюється з браузера)
- Android APK — експериментальний артефакт `Build Android APK (experimental)` у GitHub Actions (артефакт запуску, не ассет релізу; у v2.8.1 APK немає)

Сторінка завантаження й мобільний застосунок працюють на GitHub Pages. Настільні програми збираються на цільовій ОС, Android APK — через Buildozer/Kivy в необов'язковому job, який не блокує реліз. PyInstaller не є крос-компілятором: збірки Windows, macOS і Linux виконуються окремо на відповідних раннерах GitHub Actions.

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

Android-застосунок збирається через Buildozer 1.6.0 у Linux/macOS або WSL; CI попередньо встановлює стабільні пакети Android SDK (platforms;android-35, build-tools;35.0.1), фіксує `android.minapi = 24` (Android 7.0+) і коміт python-for-android develop `bb42398` (Kivy 2.3.2, Python 3.14) та використовує Java 17 для Gradle. `android.minapi = 24` потрібен, бо Python 3.14 у python-for-android потребує API 24. Початкове налаштування завантажує Android SDK/NDK і може потребувати кількох хвилин. У CI run `51640288930` (24.12.2026) job `Build Android APK (experimental)` успішно зібрав `JARVIS-Android.apk` як артефакт запуску `android` (не ассет релізу; у v2.8.1 APK немає); встановлення на реальному пристрої не тестовано.

Збірка macOS не має підпису Apple, а Android APK для релізу збирається у debug-режимі. Для Play Store потрібна окрема підписана AAB-збірка.
