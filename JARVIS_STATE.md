# J.A.R.V.I.S. — стан проєкту та точка відновлення

Оновлено: 2026-12-24 (2.8.1 + follow-up CI: Intel macOS `publish-intel`,
Android APK збирається в CI як артефакт запуску, 322 тести OK на `origin/main`;
v2.8.1 опубліковано, сайт оновлено й задеплоєно).
Поточна гілка: `main`; останній релізний коміт: `a86f5ba` (тег `v2.8.1`);
сайт оновлено 24.12.2026 (`fb47670`, деплой `pages.yml` — run `51644938598`).

Версія в коді: **2.8.1** (`APP_VERSION`, `modules.__version__`).
Публічний реліз: **v2.8.1** (19.12.2026), https://github.com/nezerrucyk-alt/jarvis-ai-assistant/releases/tag/v2.8.1 — без Intel macOS zip і без Android APK.
CI follow-up (24.12.2026): Android APK `JARVIS-Android.apk` збирається в workflow як артефакт запуску `android`; Intel zip додається необов'язковим `publish-intel` лише для тегів.
Мобільний PWA: `https://nezerrucyk-alt.github.io/jarvis-ai-assistant/mobile/`
(деплоїться разом із сайтом через `pages.yml`).

## Де що лежить

| Що | Шлях |
|---|---|
| Основний код | `C:\Users\nezer\Jarvis\jarvis.py` |
| Модулі | `C:\Users\nezer\Jarvis\modules\` |
| Віртуальне середовище | `C:\Users\nezer\Jarvis\.venv\` |
| Збірка | `C:\Users\nezer\Jarvis\dist\JARVIS.exe` |
| Робоча копія | `C:\Users\nezer\Jarvis\JARVIS.exe` |
| Конфіг і ключі | `C:\Users\nezer\AppData\Roaming\Jarvis\config.json` |
| Історія чатів | `C:\Users\nezer\AppData\Roaming\Jarvis\chats.json` |
| Пам'ять | `C:\Users\nezer\AppData\Roaming\Jarvis\memory.json` |
| Нагадування | `C:\Users\nezer\AppData\Roaming\Jarvis\reminders.json` |
| Автоматизації | `C:\Users\nezer\AppData\Roaming\Jarvis\automations.json` |
| Історія буфера | `C:\Users\nezer\AppData\Roaming\Jarvis\clipboard.json` |
| Кастомізація | `C:\Users\nezer\AppData\Roaming\Jarvis\customization.json` |
| Плагіни | `C:\Users\nezer\AppData\Roaming\Jarvis\plugins\` |
| Лог | `C:\Users\nezer\AppData\Roaming\Jarvis\jarvis.log` |
| Сайт | `C:\Users\nezer\Jarvis\website\` |
| Мобільний PWA | `C:\Users\nezer\Jarvis\website\mobile\` |
| Адреса PWA | `https://nezerrucyk-alt.github.io/jarvis-ai-assistant/mobile/` |
| Marketplace-реєстр | `C:\Users\nezer\Jarvis\assets\marketplace\registry.json` |
| Marketplace-плагіни | `C:\Users\nezer\Jarvis\assets\marketplace\plugins\` |
| GitHub-репозиторій | `nezerrucyk-alt/jarvis-ai-assistant` |
| GitHub Pages | `https://nezerrucyk-alt.github.io/jarvis-ai-assistant/` |
| Останній реліз | `https://github.com/nezerrucyk-alt/jarvis-ai-assistant/releases/tag/v2.8.1` |
| Лог останньої збірки | `C:\Users\nezer\Jarvis\build_last.log` |
| Журнал змін | `C:\Users\nezer\Jarvis\CHANGES_SUMMARY.md` |
| Стан проєкту | `C:\Users\nezer\Jarvis\JARVIS_STATE.md` (цей файл) |

## Актуальний білд і реліз

Опублікований v2.8.1 (19.12.2026, тег `v2.8.1` на `a86f5ba`, CI run `50462011940`):

- Обов'язкова матриця `desktop` (Windows job `155703517908`, macOS `155703517925`, Linux `155703517971`) — success; `publish` (job `155704031705`) — success за 23 с. Необов'язковий `Build desktop (macOS Intel, optional)` (`155703517721`) — success за 3m 42s (`macos-15-intel` з повідомленням про непідтримувану платформу), але його артефакт не потрапив у реліз, бо `publish` має `needs: [desktop]` і завантажує лише обов'язкову матрицю. `Build Android APK (experimental)` (`155703517933`) — failed за 1m 11s, exit code 1.
- Windows installer `JARVIS-Setup.exe` — 96 283 670 байт (96.3 МБ), SHA256 `6feb85924de471c9e8531da1354d8c550ab6fde6202e71231ebd415ddf93a1f1`.
- Windows portable `JARVIS-Windows.exe` — 99 070 181 байт (99.1 МБ), SHA256 `41aa2e0bcfc258b00ab64f9f011060aa24cddae9d9f944333cd39e47c72f1d42`.
- macOS `JARVIS-macOS.zip` — 81 435 162 байт (81.4 МБ), SHA256 `251e6f6d27245fc56d7f4ddd396b4f1708eef5bd76297b6e1996fa106b4d2f1d` (лише Apple Silicon).
- Linux `JARVIS-Linux.tar.gz` — 111 031 265 байт (111.0 МБ), SHA256 `217cec948ace7e9966663e9491731b54e622a7c5accaea09f9f0a83bf5736bdb`.
- `SHA256SUMS.txt` — 337 байтів, SHA256 `b62a2e9b164295b2063389fc4a23cb1267808456876b335bf2567f5fd2df690f`; build provenance/атестації створені для збірок, хеші збігаються з `SHA256SUMS.txt` і сайтом.
- `JARVIS-macOS-Intel.zip` і Android APK у релізі відсутні (див. jobs вище).
- 2.8.1: редизайн 3.0 фази 1–7, режим «ДЗ», мобільний PWA `/mobile/` (7 провайдерів, режими «Розмова» / «Кодер» / «ДЗ»), заголовок вікна `J.A.R.V.I.S. 2.8.1 · Command Deck`, 321 тест OK.
- 2.8.0 (12.12.2026): економний режим `token_saver` (відповідь до 700 токенів), каталог 62 безкоштовних/free-tier моделей серед 114 у 16 провайдерів, група «Безкоштовні · 62», 15 курованих безкоштовних fallback, 288 тестів OK; реліз https://github.com/nezerrucyk-alt/jarvis-ai-assistant/releases/tag/v2.8.0.
- Windows/macOS непідписані; SmartScreen і Gatekeeper попереджають.

Локальна збірка 2.8.1 (19.12.2026, редизайн 3.0, фази 1–7):

- `dist\JARVIS.exe` — 153 909 108 байт (146.8 МБ), змінено 19.12.2026 09:45,
  PE-підсистема 2 (GUI), SHA256
  `670e0967d5b460effe649b0b694bca35a474980c7b83f4d3ecd59b00dbf33a2b`.
- Збірка: `build_exe.py --kill-running` (PyInstaller 6.22.3, Python 3.12.10).
  Локальний розмір більший за релізний, бо у venv стоять `openWakeWord`,
  `onnxruntime`, `scikit-learn` і `scipy`; CI збирає без них.
- Копії збігаються з `dist` за розміром і SHA256: `JARVIS.exe` у корені,
  `website\downloads\JARVIS.exe` (обидві ігноруються git) та
  `C:\Users\nezer\OneDrive\Desktop\JARVIS\JARVIS.exe`.
- Smoke-тест запуску: процес живий, відповідає, вікно
  `J.A.R.V.I.S. 2.8.1 · Command Deck`, у лозі 6 плагінів / 10 інструментів
  і активний трей; інтерактивний UI саме в exe не перевірявся (UI тестовано
  з вихідного коду).

Попередній опублікований v2.7.0 (15.11.2026):

- Windows portable `JARVIS-Windows.exe` — 98 849 778 байт,
  SHA256 `1c25e5cc0a9f3227430c86f01db5909dab211a9e981256298427406a5e6386c3`.
- Windows installer `JARVIS-Setup.exe` — 96 059 486 байт,
  SHA256 `cb09d4be613f162e220fe4864c7d466decfd647d228b0f8e1be6fa3ef59b2ee9`.
- macOS `JARVIS-macOS.zip` — 81 198 541 байт,
  SHA256 `1b0495e1c80d9ec9031bb2df50a25aab6bb00fd9a59ebc7e7b13fecc832e91ed`.
- Linux `JARVIS-Linux.tar.gz` — 110 734 435 байт,
  SHA256 `189e0801e5b8f73c747de5d8c25e93a0691c889d78e23ed8d021aff14c1bc6e3`.
- `SHA256SUMS.txt` — 337 байтів; GitHub build provenance/атестації створені
  для всіх збірок.
- 2.7.0: локальний бекенд ComfyUI + SDXL-Turbo (без квот, офлайн), безкоштовний
  Pollinations (публічний, з водяним знаком), селектор бекенду в налаштуваннях,
  авто-ланцюжок ComfyUI → OpenAI → хмара, автозапуск ComfyUI в low-VRAM;
  275 тестів OK. Інсталятор не містить ComfyUI — локальний бекенд потребує
  окремого встановлення (див. нижче).
- Патч 2.6.1: промпт для картинки готує чат-модель (ChatGPT-стиль
  промпт-інженер), таймаут 300 с із повторним запитом, fallback на gpt-image-1
  без опційних параметрів на 400, явна помилка для промптів >4000 символів,
  папка `images` тримає останні 200 файлів.
- TikTok #5 (у релізі v2.6.0): `JARVIS-TikTok-05.mp4` — 4 597 603 Б (1080×1920, 25.0 с,
  H.264 + AAC) та `JARVIS-TikTok-05-cover.png` — 288 023 Б.
- Intel macOS і Android у цьому релізі не з'явилися (необов'язкові jobs).
- Рендери TikTok (`*.mp4`, `*.wav`, `*.png` у `assets/social`) не комітяться:
  у git живе лише `render_tiktok_01.py`, медіа їде в GitHub Release.
- Windows/macOS непідписані; SmartScreen і Gatekeeper попереджають.

Сайт оновлено й задеплоєно з `19733d9` (19.12.2026, `pages.yml` run `50463090328`,
job `deploy` success): `index.html`/`docs.html`/`roadmap.html`/`sitemap.xml` на
2.8.1, 114 моделей / 62 безкоштовні, режим «ДЗ», PWA `/mobile/`, нові скріншоти
редизайну 3.0 (`screenshot-main.png`, `screenshot-settings.png`), розміри
96.3/99.1/81.4/111.0 МБ, хеші й кнопки `v2.8.1`; статичний Intel-лінк
прихований, доки ассета немає. Live-перевірка: index/docs/roadmap/mobile/
sitemap/app.js — 200, плейсхолдери замінені, скріншоти збігаються з локальними
за SHA256, завантаження віддають очікуваний Content-Length, `SHA256SUMS.txt`
містить 4 хеші v2.8.1; mobile SW активний із кешем `jarvis-mobile-2.8.1`.

Дизайн сайту переведено на плоский стиль (`aed902d`): майже чорний фон,
тонкі лінії, суцільні сині кнопки, двоколонковий редакційний список
можливостей, без aurora/glass/орбіт і градієнтного тексту. Липка навігація
непрозора, мобільне меню на всю ширину, картки відгуків очищають HTML-маркер
і `**` перед показом.

## Десктопний редизайн (17.11.2026)

Головне вікно `jarvis.py` переведено на ту саму плоску мову, що й сайт:
майже чорний фон, тонкі рамки, заокруглені картки, жодних орбіт і градієнтів.

- Палітра: `BG #07090F`, `PANEL #10141F`, `PANEL_ALT #171C28`,
  `SIDEBAR #0A0D14`, `LINE #242A38`, акцент `#4D6BFE`, золотий `#FFCF6E`,
  текст `#EEF1F8`, приглушений `#8E99AE`, зелений `#46E6A2`, червоний `#FF7B7B`.
  Ті самі значення в `DEFAULT_THEME` (`core/customization.py`); старі конфіги
  зі стандартною палітрою 2.7.0 тихо мігрують на нову, ручні теми не чіпаються.
- Каркас: бокова панель 252 px із секціями CORE / SYSTEM / RECENT, верхня смуга
  з вкладкою поточної розмови та кнопкою нової, повноширинний нижній статус-бар.
- `RoundedPanel` — Canvas-обгортка із заокругленими кутами та внутрішнім
  фреймом; для композера й картки стану використовується `fit=True`, щоб висота
  йшла за вмістом.
- Реактор замінено на плоский шестикутний знак із тонким кільцем і дугою.
- Чат: підписи `ВИ` / `J.A.R.V.I.S.`, теми тегів `you_label`, `jarvis_label`,
  `sys`; вкладення й меню показуються геометричними гліфами замість емодзі.
- Шрифти підбираються під систему: `Segoe UI Variable Text` → `Segoe UI`,
  `Cascadia Mono` → `Cascadia Code` → `Consolas`.
- Скріншоти сайту (`website/assets/screenshot-*.png`) перезняті з нового UI.
- Перевірка: 275 тестів OK, візуально перевірено чат, вкладення, тему matrix
  і діалог кастомізації.

## Редизайн 3.0 (18–19.12.2026)

Реалізовано фази 1–7; змінені `jarvis.py`, `core/customization.py`,
`core/i18n.py`, `tests/test_54_redesign_ui.py`.

- Фази 1–2: темно-синя палітра, токени, центрована колонка до 760 px,
  згортуваний сайдбар із пошуком і висувною панеллю на вузьких вікнах.
- Фаза 3 (`6a3409a`): Markdown (h1–h3, списки, цитати, роздільники,
  `~~strike~~`, посилання, код-блоки з підсвіткою та «Копіювати код»),
  «Копіювати»/«Повторити», смуги генерації та помилки з «Спробувати знову»,
  розумна автопрокрутка з кнопкою «↓ Донизу» лише поза низом.
- Фаза 4 (`5d7332c`): багаторядковий композер (2→6 рядків), Enter надсилає,
  Shift+Enter додає рядок, IME-події не надсилають, «■ Стоп» під час генерації.
- Фаза 5 (`6a773f3`): екран вітання з 4 картками реальних функцій.
- Фаза 6 (`2e9af0e`): категорії налаштувань і довідка гарячих клавіш;
  порожні категорії приховані, збережені значення не змінені.
- Фаза 7 (`ca05bd4`) і виправлення (`e014a7d`): регресійні UI-тести,
  стабільна автопрокрутка після Markdown/код-блоків/дій, кнопка «↓ Донизу»
  без хибної появи, підпис `J.A.R.V.I.S.` на окремому рядку, ріст контейнера
  композера без обрізання кнопок; Markdown-теги теми/шрифтів оновлюються
  в `core/customization.py`.
- Тести (`e2a415e`): **321 OK** локально; `test_15_security` пропускає
  Windows-only PowerShell-тести на інших ОС, тому Ubuntu/macOS CI більше
  не падають на них.
- Запушено в `main`: `6a3409a`, `5d7332c`, `6a773f3`, `2e9af0e`, `ca05bd4`,
  `e014a7d`, `e2a415e` (19.12.2026). Скриншоти: `build/redesign/`
  (локально, поза git; 1240, 768 і 360 px).
- Не перевірено на реальному залозі/платних API: мікрофон/wake word, TTS/STT,
  `gpt-image-1`, Ollama/whisper, реальні ключі, Home Assistant, Android/iPhone PWA.

## Оновлення 2.8.0 (5.12.2026)

### Економний режим

- Перемикач `token_saver` у композері (`ЕКОНОМ`) і в Налаштуваннях.
  Стан зберігається в `config.json` і одразу застосовується до `Brain`.
- Компактний `ECONOMY_SYSTEM_PROMPT`: характер, точність, безпека й правило
  «сер» збережені, але прибрані довгі пояснення та канцелярит.
- Ліміти на запит: `ECONOMY_MAX_TOKENS = 700`, `ECONOMY_HISTORY = 6`,
  `ECONOMY_MEMORY_LIMIT = 4`, `ECONOMY_ATTACHMENT_CHARS = 12 000`.
- Зображення у вкладеннях стискаються до `ECONOMY_IMAGE_EDGE = 1024` px
  і `ECONOMY_IMAGE_QUALITY = 72` замість 1600 px / 82.
- Після відповіді історія обрізається до 12 повідомлень, щоб режим не
  розростався; у промпт іде останні 6.
- Переклад кнопки й статусів додано всіма 6 мовами інтерфейсу.

### Безкоштовні моделі

- **62 безкоштовні та free-tier варіанти** в каталозі:
  - 38 моделей xKiro з ціною 0/0:
    - 20 Qwen: 3.8 Max / Max Preview / Omni Flash, 3.7 Max / Plus / Flash,
      3.6 Max Preview / Plus / 35B A3B / 27B, 3.5 397B A17B / Plus / Flash /
      Omni Plus / Omni Flash, 3 Max, 3 Coder Plus, 3 VL Plus, 3 Omni Flash,
      Plus 0728.
    - 16 Cohere: Aya Expanse / Aya Vision, Command A / A+ / Reasoning /
      Translate / Vision, Command R / R+ / R7B, North Mini Code / Small
      Translate, Tiny Aya Earth / Fire / Global / Water.
    - SenseNova 6.8 Flash-Lite і Stealth Big Pickle.
    - 21 модель підтримує vision; решта — текстові, tools залежить від моделі.
  - 13 моделей OpenRouter з ціною 0/0: Particle-1, Tinsel Alpha,
    ERNIE-5.5 Flash Preview, Nemotron 3 Ultra / 3.5 Lightning /
    3.5 Super VL / 3 Nano Omni, ScaleDown Toolcall, Gemma 4 26B / 31B,
    LFM3-1.7B, Flint 1.1, `openrouter/free`.
  - 8 free-tier моделей Groq, Gemini, Cerebras, Mistral і Together.
  - 3 локальні Ollama.
- Усього в каталозі **114 моделей у 16 провайдерів**; безкоштовних — 62.
- У меню моделей з'явилася окрема група **«Безкоштовні · 62»** з
  підменю за провайдерами; решта груп лишилися повними.
- Автоматичний fallback починається з 15 курованих безкоштовних моделей
  (`FREE_FALLBACK_MODELS`), далі — решта провайдерів. Повний каталог
  доступний вручну, щоб failover не робив десятки повільних спроб.
- `fetch_openrouter_free_models()` і кнопка «Оновити» в Налаштуваннях
  і далі підтягують актуальний каталог OpenRouter; застарілі
  OpenRouter-ідентифікатори `dots-studio/...`,
  `cohere/north-mini-code:free` і `flint-v1.0:free` прибрані.
- Перевірено реальними запитами 5.12.2026: xKiro Qwen 3.8 Max,
  3.7 Flash, 3 Coder Plus, Cohere Command A / Command A+ / Command A
  Vision / North Mini Code / Tiny Aya Earth, SenseNova 6.8 Flash-Lite,
  Stealth Big Pickle, `openrouter/free` і Nemotron 3.5 Lightning —
  усі відповіли HTTP 200.
- Оновлено `MODEL_CHOICES` у `core/config.py`, меню композера й
  документацію `website/docs.html`.
- Тести: **288 OK** (було 280), нові `tests/test_49_economy_mode.py`
  (6 тестів) і `tests/test_50_free_models.py` (7 тестів).
- Закомічено й запушено в `main` 5.12.2026 (`176cd1b`, `df332da`);
  робоче дерево чисте, Windows-CI — 288 OK, Ubuntu-CI — ті самі 4
  давні PowerShell-падіння в `test_15_security`.

## Локальна генерація зображень (2.7.0)

- ComfyUI: `C:\Users\nezer\ComfyUI` (git clone, venv у `C:\Users\nezer\ComfyUI\venv`).
- Torch: **2.6.0+cu124** (Pascal sm_61 працює; `torch.cuda.is_available()` = True).
- Модель: `C:\Users\nezer\ComfyUI\ComfyUI\models\checkpoints\sd_xl_turbo_1.0_fp16.safetensors`
  (6 938 081 905 байт).
- Патч залежності: у `venv\Lib\site-packages\comfy_kitchen` типи `list[int]`
  замінено на `typing.List[int]`, інакше torch відхиляє custom-op (infer_schema).
  Після оновлення ComfyUI патч може знадобитися знову.
- Запуск вручну: `C:\Users\nezer\ComfyUI\start_comfyui.bat`
  (`--lowvram --port 8188`). Jarvis також запускає його сам, якщо
  `comfyui_autostart=true`.
- Швидкість: 1024x1024, 6 кроків, SDXL-Turbo — ~53 с на Quadro P4200 8 ГБ.
- Перевірено end-to-end 16.11.2026: `generate_with_backend` з
  `image_backend=comfyui` віддав валідний PNG 1024×1024 (1.67 МБ) за 120 с
  разом із холодним стартом сервера.
- Бекенди Jarvis: `image_backend` = auto/comfyui/openai/pollinations;
  Pollinations без ключа, але публічний і з водяним знаком.
- Pollinations перевірено 16.11.2026: відповідь за 5.5 с, але анонімний тариф
  повернув JPG 768×768 замість 1024×1024 і водяний знак попри `nologo=true`.

## Що нового у 2.6.0 (15.11.2026)

- Генерація зображень у чаті: `core/image_gen.py` + інструмент `generate_image`
  (OpenAI Images `gpt-image-1` / `gpt-image-1-mini`). Підтримка `b64_json` і URL,
  перевірка байтів через Pillow, атомарний запис у `%APPDATA%\Jarvis\images`.
- Налаштування `image_model`, `image_size`, `image_quality` у вікні налаштувань;
  інструмент доданий у `RESTRICTED_TOOL_NAMES`.
- `_answer` забирає згенеровані картинки з черги `take_generated_images()` і
  показує їх у чаті через `_log(image=...)`; історія зберігає шлях.
- `SYSTEM_PROMPT` навчає модель переписувати короткі запити в детальні промпти.
- Тести: **256 OK**, новий `tests/test_46_image_gen.py` (9 тестів).
- TikTok #5: `assets/social/tiktok-01-intro-final.mp4` — 1080×1920, 25.0 с,
  H.264 + AAC, процедурна музика; cover і endcard поруч.
- Сайт: changelog 2.6.0, docs-секція «Генерація зображень», roadmap 2.6.0,
  п'яте TikTok-відео, кнопки завантаження v2.6.0.

## Що нового у 2.3.0 (випущено 14.11.2026)

- Провайдери: свій OpenAI-сумісний endpoint (`custom_provider_name`,
  `custom_api_url`, `custom_api_key`, `custom_model`, `custom_vision`) і модель
  `custom/<model>`; у вікні налаштувань v2 тепер усі 16 ключів + «Вставити».
- Буфер обміну: локальна історія (до 120 записів, дедуп), вікно з пошуком,
  копіюванням, «Пояснити»/«Перекласти»; інструменти `clipboard_history`,
  `clipboard_copy`.
- Порядок файлів: сортування «Завантажень» за категоріями з dry-run і
  безпечним перейменуванням; вікно попереднього перегляду; інструмент
  `organize_downloads`.
- Проактивність: брифінг (погода Open-Meteo, курс НБУ, нагадування, активні
  автоматизації), дія автоматизації `briefing`, щоденний брифінг о 09:00;
  інструмент `daily_briefing`; стеження за «Завантаженнями».
- HUD: прозорий орб станів (idle/listening/thinking/speaking), перетягування,
  подвійний клік повертає вікно; вмикається в налаштуваннях.
- Telegram: long-polling бот, дозволений лише один chat id; команди `/status`,
  `/briefing`, `/ask`; інструменти ПК через Telegram вимкнені.
- Нові модулі: `core/clipboard_history.py`, `core/file_organizer.py`,
  `core/proactive.py`, `core/telegram_bot.py`, `ui/hud.py`.
- Тести: 242 OK (було 197), нові файли test_37–test_44.
- Білд: `dist\JARVIS.exe` — 151 008 930 байт, SHA256
  `F96A10CB2E2967CAAC3AAC545D165ED644747AAF5CE851D40DA641C40B42F545`
  (14.11.2026); скопійовано в `JARVIS.exe`.

## Соцмережі

- Перше вертикальне TikTok-відео: `build\tiktok_unsloop\jarvis_tiktok_01.mp4`
  (1080×1920, 30 fps, 30.9 с, H.264 + AAC, озвучка edge-tts
  `uk-UA-OstapNeural`). Кадри — реальні скріншоти live-сайту і застосунку.
- Пайплайн: `build\tiktok_unsloop\capture_site.py` (Playwright, вертикальні
  кадри), `render.py` (PIL-кадри + ffmpeg з `imageio_ffmpeg`), `post.txt`,
  `cover.png`. Копії готового відео: `C:\Users\nezer\Downloads\JARVIS_TikTok_01*`.
- Концепція — анти-слоп у дусі референсу Unslop: без стокових 3D і градієнтів
  в оздобленні, великі підписи, чесні факти. Музику додавати в самому TikTok.
- Четверте відео (інструкція): `build	iktok_04\jarvis_tiktok_04.mp4` —
  24.6 с, сайт → реліз → інсталятор → застосунок; ассети
  `JARVIS-TikTok-04.mp4` і cover у релізі v2.4.1.
- Третє відео (2.4.0): `build	iktok_24\jarvis_tiktok_03.mp4` — 26.4 с,
  реальні кадри сайту німецькою/польською та застосунку з локалізованим
  меню; ассети `JARVIS-TikTok-03.mp4` і cover у релізі v2.4.0.
- Друге відео (2.3.0): `build\tiktok_23\jarvis_tiktok_02.mp4` — 1080×1920,
  31.2 с, сцени: 2.3.0, буфер обміну, брифінг, HUD, Telegram, CTA. Реальні
  вікна зняті `capture_features.py` (PrintWindow, демо-дані, без ключів),
  Telegram-чат — макет, бо бот ще не налаштований. Пост — `post.txt`.

## Що зроблено у 2.2.0 (Batch 1 + Batch 2)

### Сайт, SEO, інфраструктура (Batch 1, коміт `8259a81`)

- Преміум-редизайн: aurora-фон, скляна навігація, hero з orbit-кільцями,
  Command Deck, scroll-reveal, spotlight-картки, лічильники, TikTok.
- 3D-анімація логотипа JARVIS: повноекранний skippable-overlay, один раз за
  сесію на початку сторінки, повтор по кліку на логотип, поважає
  `prefers-reduced-motion`. Майстер: `assets/logo/`, веб-копії: `website/assets/`.
- Реальні відгуки через публічні GitHub issues з маркером
  `<!-- jarvis-review -->`: нік, оцінка 1–5, текст до 5000 символів, середній
  рейтинг, кеш 10 хвилин.
- Окрема сторінка `website/docs.html`: Plugin API, Android bridge, провайдери,
  Roblox MCP, Customize, безпека, troubleshooting; пошук «/» і scrollspy.
- Секція перевірки збірок: `SHA256SUMS.txt`, команди `Get-FileHash` /
  `shasum` / `sha256sum`, `gh attestation verify`, чесна примітка про
  відсутність комерційного підпису. `docs/CODE_SIGNING.md` виправлено:
  заявка SignPath **ще не подана**.
- `website/roadmap.html`: випущене / у роботі / заплановано / заблоковане.
- `sitemap.xml`, `robots.txt`, canonical, OG/Twitter-обкладинка, FAQ JSON-LD.
- CI: `tests.yml` (Windows обов'язковий, macOS/Linux advisory), `pip-audit`,
  `review-triage.yml`, Dependabot, `SECURITY.md`.
- `release.yml`: `SHA256SUMS.txt`, `actions/attest-build-provenance@v4`,
  Intel macOS (`macos-15-intel`), Android experimental з `continue-on-error`.
- Автооновлення приймає і `JARVIS-Windows.exe`, і `JARVIS.exe`.

### Голос і офлайн (Batch 2)

- Wake word «Hey Jarvis»: `modules/voice/wake.py`.
  - Основний бекенд — openWakeWord (офлайн), модель `hey_jarvis_v0.1.onnx`
    завантажується в `DATA_DIR/wakeword`.
  - Без openWakeWord — резервний VAD + Google STT (потрібен інтернет).
  - `WakeGate`: нормалізація тексту, фрази, cooldown, пауза під час відповіді.
  - Після відповіді — до 3 реплік продовження без натискання кнопки.
  - Налаштування: `wake_word`, `wake_word_continuous`, `wake_word_model`,
    `wake_word_threshold`, `wake_word_cooldown`.
  - `requirements-wake.txt` — опційний extra; у основний `requirements.txt`
    openWakeWord не входить, тому зібраний exe використовує STT fallback.
- Офлайн-режим: `modules/voice/offline.py`.
  - whisper.cpp (`whisper-cli`) для STT, Piper для TTS; шляхи задаються
    вручну, нічого не завантажується автоматично.
  - `stt_backend` / `tts_backend`: `auto`, `google`/`offline`.
  - В офлайн-режимі хмарні STT/TTS не використовуються.
  - Brain у `offline_mode` ходить лише до Ollama; будь-яка назва
    `ollama/<model>` приймається, URL — `offline_ollama_url`.
  - Vision-моделі Ollama визначаються евристично за назвою
    (`llava`, `moondream`, `gemma3`, `qwen2-vl` тощо).
  - Якщо Ollama/модель недоступні — зрозуміла помилка, без тихого fallback
    у хмару.

### Пам'ять, автоматизації, marketplace (Batch 2)

- `core/memory_index.py`: локальні детерміновані хеш-embeddings `hash-v1`
  (384 виміри, BLAKE2b, слова + біграми + триграми). Косинусна схожість,
  топ-8 релевантних записів у промпті замість останніх 30. Без мережі й
  без завантаження нейромережі. Старі записи отримують embedding автоматично.
  У менеджері пам'яті є семантичний пошук.
- `core/automations.py`: розклади `once YYYY-MM-DDTHH:MM`, `daily 09:00`,
  `weekly mon 09:00`, `every 30m`; дії `prompt` і `notify`; ліміт 100 задач,
  текст до 500 символів, інтервал 5 хв – 7 днів. Планувальник — у процесі
  Jarvis кожні 20 с, без фонового демона. Інструменти:
  `automation_create`, `automation_list`, `automation_cancel`.
  Вікно менеджера — бічна панель «Автоматизації».
- `core/marketplace.py`: локальний JSON-реєстр, перевірка id/назви/файлу/
  SHA256, ліміт 512 КБ, захист від path traversal, атомарне копіювання,
  явне підтвердження. Вікно «Плагіни»: встановити / видалити / свій `.py` /
  папка / перезавантажити. Сервера й авто-встановлення немає.
- `assets/marketplace/registry.json` + 3 приклади: `hello_market.py`,
  `quick_note.py`, `word_stats.py`. Хеші збігаються.
- `.gitattributes`: `assets/marketplace/plugins/*.py -text`, щоб Windows
  checkout не змінював байти й SHA256 не ламався.

### Налаштування, UI, документація

- Вкладка «Кастомізація»: теми, пресети, порядок/видимість блоків, шрифти,
  анімації, живе прев'ю, редактор кастомного коду з прев'ю. Зберігається в
  `customization.json`, застосовується без перезапуску. `SYSTEM_PROMPT`
  знає про цю вкладку й не має казати, що її не існує.
- Нові пункти бічної панелі: «Автоматизації», «Плагіни»; додано в
  `core/customization.py`.
- Налаштування: чекбокс офлайн-режиму, поле моделі, URL Ollama, вибір
  STT/TTS-бекенду, шляхи до whisper.cpp/Piper і моделей, кнопка «Перевірити».
- `SYSTEM_PROMPT` оновлено: пам'ять із embeddings, автоматизації,
  marketplace, офлайн-режим, нові інструменти.
- Сайт: 4 нові картки можливостей, 5 нових пунктів changelog 2.2.0,
  FAQ + FAQ JSON-LD, docs-секції `#offline`, `#automations`, `#marketplace`,
  roadmap Batch 2 у «у роботі».

## Мобільний PWA (18.12.2026)

- Новий клієнт `website/mobile/`: `index.html`, `mobile.css`, `mobile.js`, `manifest.webmanifest`, `sw.js`, іконки 192/512/maskable 512/apple-touch 180. Версія 2.8.1 синхронізована з `APP_VERSION`, `sw.js` (`jarvis-mobile-2.8.1`) і `android/buildozer.spec`.
- Встановлення: Android Chrome → меню ⋮ → «Встановити застосунок» (ловиться `beforeinstallprompt`, кнопка «Встановити» вгорі); iPhone/iPad Safari → «Поділитися» → «На екран “Домівки”». Нативний підписаний IPA без Apple Developer неможливий, тому для iPhone використовується PWA.
- Провайдери (7, OpenAI-сумісні, CORS перевірено): OpenRouter, Google Gemini, Groq, DeepSeek, Cerebras, Mistral, Together. Ключі й моделі зберігаються окремо для кожного провайдера в `localStorage` (`jarvis.mobile.settings.v1`), історія — `jarvis.mobile.history.v1` (до 60 повідомлень).
- Режими відповіді: `chat` (Розмова), `coder` (Кодер), `homework` (ДЗ), інструкції дзеркалять десктопні `RESPONSE_MODES`.
- Безпека: CSP дозволяє `connect-src` лише до 7 провайдерів; markdown рендериться DOM-API без `innerHTML`, посилання тільки http/https із `noopener noreferrer nofollow`; service worker не торкається cross-origin/API-запитів, кешує лише same-origin оболонку.
- UX: індикатор набору, зупинка генерації через `AbortController`, помилки з розшифровкою HTTP-статусів і кнопкою retry, офлайн-бар, збереження чернеток при перемиканні провайдера, `visualViewport` для клавіатури iOS, toast у top layer `<dialog>`.
- Сайт: банер у секції завантажень `website/index.html` (`mobile-banner`) з перекладами `mobTitle/mobLead/mobOpen` для 18 мов; документація `website/docs.html#mobile`; README.
- CI: `release.yml` → `android` job оновлено (Buildozer, `timeout-minutes: 75`, `continue-on-error`, повніші apt-залежності), `publish` і далі має `needs: [desktop]`. `pages.yml` автоматично деплоїть PWA разом із сайтом на push у `main`.
- Локальні перевірки: `node --check` для `mobile.js` і `sw.js`; `build/test_mobile_pwa.py` (Playwright + Chrome) — усі перевірки пройдено, скріншоти `build/mobile/01..09*.png`.
- Незроблено/не перевірено на реальних пристроях: встановлення й запити з власним ключем на справжніх Android та iPhone; зеленої збірки Android APK досі немає.

## Тести та перевірки

- Повний прогін: `.\.venv\Scripts\python.exe -m unittest discover -s tests`
  → **321 тест OK** (2026-12-19, коміт `a86f5ba`; раніше 312 OK після PWA і 288 OK для 2.8.0).
- Нові тести:
  - `tests/test_53_mobile_pwa.py` — 10 тестів (PWA-активи, manifest, CSP, service worker, версії, i18n банера, workflow).
  - `tests/test_51_sidebar.py`, `tests/test_52_homework_mode.py` — сайдбар і режим ДЗ.
  - `tests/test_49_economy_mode.py` — 6 тестів (економний режим).
  - `tests/test_50_free_models.py` — 7 тестів (каталог безкоштовних).
  - `tests/test_31_wake_word.py` — 15 тестів.
  - `tests/test_32_memory_index.py` — 12 тестів.
  - `tests/test_33_automations.py` — 17 тестів.
  - `tests/test_34_marketplace.py` — 9 тестів.
  - `tests/test_35_offline_voice.py` — 8 тестів.
  - `tests/test_36_offline_routing.py` — 6 тестів.
- `tests/test_10_jarvis_app.py`: headless-перевірка, що діалог налаштувань
  містить офлайн-контроли.
- Website audit: `.\.venv\Scripts\python.exe build\check_website.py`
  → 1440 і 390 px, 0 JS/console errors, 0 горизонтального overflow,
  docs search працює. Звіт: `build/webcheck/report.json`.
- HTML/JSON-LD: без дублів `id`, валідний JSON-LD на index/docs/roadmap.
- `node --check website/assets/app.js` — OK; YAML workflows — OK.
- Live-сайт після деплою `19733d9`: 2.8.1 / 19.12.2026, 114 моделей / 62 безкоштовні,
  «ДЗ», PWA `/mobile/`, нові хеші/розміри/лінки; плейсхолдери
  `__GITHUB_REPOSITORY__` / `__SITE_URL__` замінені; деталі — у розділі
  «Актуальний білд і реліз».
- Live-сайт після оновлення 24.12.2026 (`fb47670`, Pages run `51644938598` →
  job `deploy` success): roadmap «Оновлено 24.12.2026», картки Intel/Android
  описують `publish-intel` і збірку APK у CI, docs оновлено (Buildozer 1.6.0,
  Java 17, Android API 24+, у v2.8.1 APK немає); `verify_live.py` — **59/59 PASS**.

## Стан CI

- `Cross-platform release` для `a86f5ba` (тег `v2.8.1`): run `50462011940` —
  `desktop` (Windows/macOS/Linux) success, `publish` success (23 с);
  `Build desktop (macOS Intel, optional)` success, але артефакт не додано в
  реліз; `Build Android APK (experimental)` failed (1m 11s, exit 1).
- Follow-up CI (24.12.2026, `ci/verify-android-intel` → `main`):
  - `publish` має `needs: [desktop]`, умову
    `if: always() && startsWith(github.ref, 'refs/tags/') && needs.desktop.result == 'success'`
    і явно завантажує лише `desktop-windows`, `desktop-macos`, `desktop-linux`;
    необов'язкові Intel/Android не потрапляють в основний реліз через таймінг.
  - Додано необов'язковий `publish-intel` (`needs: [publish, desktop-intel]`,
    `if: always() && startsWith(github.ref, 'refs/tags/') && needs.publish.result == 'success' && needs.desktop-intel.result == 'success'`,
    `continue-on-error: true`): завантажує `desktop-macos-intel`, додає
    `JARVIS-macOS-Intel.zip` до `SHA256SUMS.txt` (ідемпотентно, `LC_ALL=C sort -k2`),
    заливає zip і `SHA256SUMS.txt` через `gh release upload --clobber` (нотатки
    релізу зберігаються) та створює build provenance. Для тегу ще не запускався;
    у v2.8.1 Intel zip немає.
  - Android: `android/buildozer.spec` — `android.minapi = 24` (Python 3.14
    потребує `preadv`/`pwritev`, NDK/bionic дає їх з API 24),
    `p4a.branch = develop`, `p4a.commit = bb42398b3eb7cf4d8c156b0612d98dd46e76e43b`
    (p4a master 2026.05.09 не передає `--platform` у pip і відкидає Android-колеса
    на кшталт `charset-normalizer`; у develop це виправлено), `android.skip_update = True`.
    Workflow: Buildozer 1.6.0 + Cython 0.29.36, попереднє встановлення
    `platform-tools`, `platforms;android-35`, `build-tools;35.0.1` (обхід
    buildozer#2067), `JAVA_HOME_17_X64` → Java 17 для Android Gradle plugin,
    `timeout-minutes: 75`, `continue-on-error: true`.
  - Перевірні запуски: `51343008077` — Android failed (Aidl/SDK);
    `51348882006` — Android failed (`preadv`/`pwritev` на API 23);
    `51352672009` — компіляція пройшла, але Gradle failed (Java 11);
    `51640288930` (24.12.2026) — job `Build Android APK (experimental)`
    **success** (22m50s), step `Build APK` success (18:06:11→18:28:04Z),
    artifact `android` (41 157 145 Б, digest
    `sha256:47dc4801c4d20fc0a1d9bc22a1c0fc57ecfb0dcaf12fbb8e2ab99615321f2326`)
    містить `JARVIS-Android.apk` (41 326 701 Б, SHA256
    `752e921d79a4b64c888d30ac0757e69d1b65a7272046f4d2d9fe7e97ec7ba894`;
    `arm64-v8a` + `armeabi-v7a`, AndroidManifest.xml, classes.dex, libpython3.14.so).
    APK — лише артефакт запуску, не ассет релізу; у v2.8.1 його немає.
    `desktop` windows/ubuntu success, `macos-latest` скасовано GitHub-планувальником
    після 15 хв у черзі (це не зміна workflow; у `51348882006` macOS success),
    `desktop-intel` success (artifact 82 840 371 Б), `publish` і `publish-intel`
    skipped (ref не тег).
  - Тести на `origin/main` + CI-фікси: **322 тести OK** (`tests.test_53_mobile_pwa` — 11 тестів).
- `Publish download site` для `19733d9`: run `50463090328` — job `deploy` success.
- `Publish download site` для `fb47670`: run `51644938598` — job `deploy` success (24.12.2026, 18:35:09→18:35:26Z).
- `Cross-platform release` для `c7f04bb` (тег `v2.2.0`): job
  `Publish GitHub release` — **success**, Windows/macOS/Linux зібрано,
  `SHA256SUMS.txt` і GitHub build provenance/атестації створені. Сам run
  пізніше скасовано, бо необов'язковий Intel-джоб завис на `macos-13`.
- Перший прогін `c313b52` опублікував реліз, але впав на атестації:
  бракувало дозволу `attestations: write`. Виправлено в `c7f04bb`.
- `release.yml` більше не чекає на Android/Intel: `publish` має
  `needs: [desktop]`, тому необов'язкові job не блокують реліз.
  Intel-джоб переведено на підтримуваний `macos-15-intel`.
- `Tests` для `c9828b9`: Windows — success, Website syntax — success,
  Dependency audit — success; Ubuntu — advisory failure, macOS — у процесі.
- Dependabot: усі 10 PR розібрано. Злито pillow 13, sounddevice 0.5.6,
  requests 2.34.2, pyttsx3 2.99 і п'ять GitHub Actions bump-ів
  (attest v4, setup-node v7, github-script v9, configure-pages v6,
  upload-pages-artifact v5). PR із numpy 2.5.4 закрито: він вимагає
  Python >=3.12, а матриця збірок на Python 3.11.

## Що ще зробити

1. ~~Зібрати й опублікувати v2.2.0~~ — зроблено 14.11.2026.
2. ~~Оновити статичні версії/дати/хеші/посилання на сайті~~ — зроблено.
3. ~~Додати `attestations: write` і прибрати блокування релізу Android/Intel~~
   — зроблено в `c7f04bb`.
4. ~~Перевірити live-сайт після деплою~~ — версія, дата, посилання, хеші
   й roadmap перевірені 14.11.2026.
5. Живий тест мікрофона: «Hey Jarvis», поріг `wake_word_threshold`,
   cooldown, 3 репліки продовження. Без openWakeWord — перевірити STT fallback.
6. Перевірити офлайн-режим на реальній Ollama; за бажанням підключити
   whisper.cpp/Piper і протестувати голос без інтернету.
7. Перевірити marketplace: встановлення/видалення прикладів, SHA256 mismatch,
   локальний `.py`.
8. Перевірити автоматизації: once/daily/weekly/every, prompt/notify,
   перезапуск Jarvis, пропущені слоти.
9. ~~Розібрати Dependabot PR~~ — 7 злито, 3 закрито; numpy 2.5.x відкладено
   до переходу збірок на Python 3.12.
10. Home Assistant URL/токен — досі не налаштовано.
11. Відкликати/перегенерувати ключ Ashna, який був показаний у чаті.
12. ~~Android APK CI — ремонт~~ — зроблено 24.12.2026: `Build Android APK (experimental)` у run `51640288930` success, `JARVIS-Android.apk` є артефактом запуску `android` (не ассетом релізу; у v2.8.1 APK немає). Основний Android-шлях — PWA `/mobile/`; встановлення й запуск APK на реальному пристрої не тестовано.
13. Intel macOS — `publish-intel` додано у workflow (тег-only, після `publish` + `desktop-intel`), але для тегу ще не запускався; `v2.8.1` без Intel zip. Перевірити долучення `JARVIS-macOS-Intel.zip` і `SHA256SUMS.txt` на наступному тезі.
14. Комерційний підпис — немає; заявка SignPath не подана.
15. ~~Зібрати Windows exe для 2.8.1, прогнати CI-реліз, оновити хеші,
    розміри й кнопки завантаження на сайті~~ — зроблено 19.12.2026 (`v2.8.1`, сайт `19733d9`).
16. Перевірити решту безкоштовних моделей реальними запитами (5 уже
    перевірено 5.12.2026); за потреби прибрати ті, що зникли з каталогу.
17. Перевірити PWA на реальних Android (Chrome) та iPhone (Safari):
    встановлення на екран Домівки, запит із власним API-ключем, офлайн-оболонка.

## Важливі нюанси

- PowerShell у консолі плутає кирилицю; логи/JSON читати Python-ом з
  `encoding="utf-8"`, файли писати через write-tool або UTF-8 Python.
- Перед заміною exe зупиняти всі `JARVIS.exe` (onefile = батько + дитина).
- Плагіни не вбудовані в exe: читаються з `%APPDATA%\Jarvis\plugins` під час
  старту або після `plugin_reload`.
- Marketplace-хеші чутливі до байтів: не редагувати файли плагінів без
  перегенерації `registry.json`; `.gitattributes` зберігає LF.
- `render_custom_code` обмежений, але це не повноцінна пісочниця.
- Автоматизації працюють лише коли Jarvis відкритий; фонового сервісу немає.
- Офлайн-режим не завантажує whisper.cpp/Piper; без них — лише текст.
- openWakeWord не входить у основний `requirements.txt`; для офлайн wake word
  треба `pip install -r requirements-wake.txt`.
- GitHub Pages підставляє `__GITHUB_REPOSITORY__` / `__SITE_URL__` у
  HTML/XML/TXT через `pages.yml`; локально JS має fallback.
- Мобільна PWA (`website/mobile/`) не має бекенда: ключі й історія — лише в
  `localStorage` браузера, запити йдуть напряму до провайдера. CSP
  `connect-src` обмежений 7 провайдерами; service worker кешує лише
  same-origin оболонку й не торкається API-запитів.
- iPhone: нативний підписаний IPA без Apple Developer неможливий; установка
  через Safari → «Поділитися» → «На екран “Домівки”». Android: Chrome →
  «Встановити застосунок». `pages.yml` деплоїть PWA разом із сайтом на push
  у `main` (шлях `/jarvis-ai-assistant/mobile/`).
- `android/buildozer.spec` версія 2.8.1: `android.minapi = 24` (Python 3.14 у p4a
  потребує `preadv`/`pwritev` з API 24), `p4a.branch = develop` і
  `p4a.commit = bb42398b3eb7cf4d8c156b0612d98dd46e76e43b` (p4a master 2026.05.09
  не передає `--platform` у pip і відкидає Android-колеса; у develop виправлено),
  `android.skip_update = True`. APK job у `release.yml` має
  `continue-on-error: true` і `timeout-minutes: 75`, не входить у `needs`
  для `publish` і не блокує реліз; APK лише артефакт запуску `android`.
- `website/downloads/JARVIS.exe` ігнорується git.
- macOS/Linux: чат, голос, плагіни, vision, переклад, Home Assistant;
  повне керування ПК, глобальні гарячі клавіші, ґеймерський оверлей і
  Roblox Studio — лише Windows.
- `release.yml`: `publish` має `needs: [desktop]`, умову
  `if: always() && needs.desktop.result == 'success'` і завантажує лише
  `desktop-windows`, `desktop-macos`, `desktop-linux`. Intel-джоб на
  `macos-15-intel`; `publish-intel` (`needs: [publish, desktop-intel]`,
  `continue-on-error: true`, тег-only) долучає Intel zip, оновлює
  `SHA256SUMS.txt` і додає provenance, не блокуючи реліз. Для атестацій
  потрібен дозвіл `attestations: write`. У v2.8.1 Intel zip і APK відсутні.
- GitHub-hosted `ubuntu-22.04` має `JAVA_HOME` за замовчуванням Java 11, тому
  Android job виставляє `JAVA_HOME_17_X64` для Gradle; `macos-latest` інколи
  скасовується планувальником GitHub після 15 хв у черзі (інфраструктура, не workflow).
- Windows-ассет релізу називається `JARVIS-Windows.exe`; автооновлення
  приймає і його, і `JARVIS.exe` (другий має пріоритет).
- `requirements.txt`: `pycaw`/`comtypes` лише для Windows.
- Відгуки: унікальна марка `<!-- jarvis-review -->`, GitHub Issues API без
  токена (60 запитів/год), кеш 10 хв.

## Команда збірки Windows

```powershell
cd C:\Users\nezer\Jarvis
& ".venv\Scripts\python.exe" -m PyInstaller --noconfirm --clean --onefile --windowed --name JARVIS --icon "assets\jarvis.ico" --add-data "assets;assets" --collect-all edge_tts --collect-all pygame --collect-all speech_recognition --collect-all pyttsx3 --collect-all cryptography --collect-all psutil --collect-all pycaw --collect-all comtypes --collect-all pystray --hidden-import PIL.Image --hidden-import pystray._win32 --hidden-import modules.mobile_bridge --hidden-import modules.coding_workspace --hidden-import modules.voice.offline --hidden-import core.automations --hidden-import core.marketplace --hidden-import core.memory_index jarvis.py
```

Після збірки: закрити всі `JARVIS.exe`, скопіювати `dist\JARVIS.exe` у
`JARVIS.exe` і `website\downloads\JARVIS.exe`, запустити й перевірити хвіст
`jarvis.log`, оновити розмір/SHA256/дату на сайті.

Інсталятор Windows (Inno Setup 6):

```powershell
cd C:\Users\nezer\Jarvis
New-Item -ItemType Directory -Force installer\payload | Out-Null
Copy-Item dist\JARVIS.exe installer\payload\JARVIS-Windows.exe
& "$env:LOCALAPPDATA\Programs\Inno Setup 6\ISCC.exe" installer\JARVIS.iss
```

Результат — `dist\JARVIS-Setup.exe`; ассет заливається в реліз через GitHub API,
`installer/payload/` у git ігнорується. Інсталятор не має build provenance —
його перевіряють лише за SHA256.
