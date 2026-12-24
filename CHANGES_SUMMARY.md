# J.A.R.V.I.S. — що змінилося (версія 2.8.1)

Оновлено: 24.12.2026 (реліз 2.8.1 від 19.12.2026 + CI follow-up)

## Головне в цьому білді — 2.8.1

- Редизайн 3.0, фаза 1: єдина темно-синя палітра (`#0D1117`, `#151B23`, `#3185FF`), токени відступів/радіусів і центрована робоча колонка до 760 px.
- Редизайн 3.0, фаза 2: сайдбар згортається кнопкою ☰ або Ctrl+B, пошук по розмовах (заголовок і текст повідомлень), власна прокрутка історії, адаптивність до 360 px; на вузьких вікнах сайдбар відкривається як висувна панель із закриттям по ✕, Esc або кліку.
- Редизайн 3.0, фаза 3: Markdown у відповідях (h1–h3, списки, цитати, роздільники, `~~strike~~`, посилання, код-блоки з підсвіткою та кнопкою «Копіювати код»), кнопки «Копіювати» / «Повторити», смуги генерації та помилки з «Спробувати знову», розумна автопрокрутка з кнопкою «↓ Донизу» лише коли користувач прокрутив угору.
- Редизайн 3.0, фаза 4: багаторядковий композер, що росте до 6 рядків без обрізання панелі кнопок, Enter надсилає, Shift+Enter додає рядок, IME-події не надсилають, кнопка надсилання стає «■ Стоп» під час генерації.
- Редизайн 3.0, фаза 5: екран вітання «Привіт, я Джарвіс.» з 4 картками реальних функцій, які зникають після першого повідомлення.
- Редизайн 3.0, фаза 6: налаштування зі смугою категорій (AI-моделі, Загальні, Голос, Вигляд, Гарячі клавіші) та довідкою гарячих клавіш; порожні категорії приховані, збережені значення не змінені.
- Редизайн 3.0, фаза 7: регресійні UI-тести (`tests/test_54_redesign_ui.py`) на Markdown, автопрокрутку/кнопку «↓ Донизу», композер, IME, send/stop, вітання, категорії налаштувань і відсутність переповнення на 360/768/1280/1920 px; виправлено автопрокрутку після віджетів, накладання кнопки прокрутки, рядок підпису `J.A.R.V.I.S.` перед заголовком і зростання контейнера композера.
- Нові Markdown-теги чату перефарбовуються темами й масштабуються шрифтами (`core/customization.py`).
- PowerShell-тести `test_15_security` пропускаються на не-Windows платформах, бо сам інструмент Windows-only; це прибирає відомі падіння advisory Ubuntu/macOS CI.
- Тести: **321 OK**; скриншоти редизайну 3.0 перезняті для 1240, 768 і 360 px (`build/redesign/`, локально, поза git).
- Локальну збірку 2.8.1 перезібрано 19.12.2026: `dist\JARVIS.exe` — 153 909 108 байт, SHA256 `670e0967d5b460effe649b0b694bca35a474980c7b83f4d3ecd59b00dbf33a2b`; копії в корені, `website\downloads` і `OneDrive\Desktop\JARVIS` ідентичні. Smoke-тест: вікно `J.A.R.V.I.S. 2.8.1 · Command Deck` відкривається й відповідає, плагіни/трей ініціалізовані.
- Новий режим відповіді «ДЗ»: реферат, переказ тексту, конспект, розбір літератури; команди «увімкни режим дз» / «вимкни режим дз».
- Заголовок вікна показує версію: `J.A.R.V.I.S. 2.8.1 · Command Deck`.
- Мобільний застосунок Jarvis Mobile: PWA на GitHub Pages (`/mobile/`) для Android та iPhone без App Store, Google Play чи бекенда. Встановлення з Chrome («Встановити застосунок») і Safari («На екран “Домівки”»), 7 OpenAI-сумісних провайдерів, ключі й історія лише в `localStorage`, режими «Розмова» / «Кодер» / «ДЗ», офлайн-оболонка через service worker, markdown без `innerHTML`, зупинка генерації, retry та інструкції для обох платформ.
- На головній сторінці сайту додано банер «Jarvis у твоєму телефоні» з посиланням на PWA, перекладений усіма 18 мовами (`website/assets/i18n.js`); оновлено `website/docs.html` і `README.md`.
- Експериментальний Android APK: `android/buildozer.spec` оновлено до 2.8.1, job `Build Android APK (experimental)` отримав `timeout-minutes: 75`, повніші залежності збірки й лишається необов'язковим (`continue-on-error`, не блокує `publish`). У run `50462011940` цей job упав за 1m 11s (exit 1), тому APK у релізі v2.8.1 немає. Виправлено в CI follow-up 24.12.2026 (див. розділ «CI follow-up»).
- Проміжний прогін після PWA-тестів: **312 OK** (додано `tests/test_53_mobile_pwa.py` — 10 тестів); локальний Playwright-смоук PWA `build/test_mobile_pwa.py` — усі перевірки пройдено; фінальний прогін із `test_54_redesign_ui.py` — **321 OK**.
- Реліз v2.8.1 опубліковано 19.12.2026 (run `50462011940`): `desktop` + `publish` success, необов'язковий Intel-джоб success без ассета в релізі, Android failed; сайт задеплоєно з `19733d9` (run `50463090328`). Деталі — у розділі «Публікація 2.8.1».

## Попередній білд — 2.8.0

Оновлено: 5.12.2026

### Головне в цьому білді — 2.8.0

- Економний режим (`token_saver`, вимкнений за замовчуванням): кнопка «ЕКОНОМ» у композері та перемикач у Налаштуваннях зі збереженням у `config.json` і миттєвим застосуванням до `Brain`.
- Компактний `ECONOMY_SYSTEM_PROMPT` без канцеляриту та жорсткі ліміти на запит: `ECONOMY_MAX_TOKENS = 700`, `ECONOMY_HISTORY = 6` (історія після відповіді обрізається до 12 повідомлень), `ECONOMY_MEMORY_LIMIT = 4`, `ECONOMY_ATTACHMENT_CHARS = 12 000`, стиснення вкладень-зображень до `1024` px і якості `72`.
- Переклад кнопки й статусів економного режиму додано всіма 6 мовами інтерфейсу (`core/i18n.py`).
- Каталог безкоштовних моделей: **62 безкоштовні та free-tier варіанти** зі **114 моделей у 16 провайдерів** — 38 моделей xKiro з ціною 0/0 (20 Qwen, 16 Cohere, SenseNova 6.8 Flash-Lite, Stealth Big Pickle; 21 з vision), 13 моделей OpenRouter із ціною 0/0, 8 free-tier моделей (Groq, Gemini, Cerebras, Mistral, Together) і 3 локальні Ollama.
- У меню моделей додано групу **«Безкоштовні · 62»** з підменю за провайдерами; автоматичний failover починається з 15 курованих безкоштовних моделей (`FREE_FALLBACK_MODELS`). Прибрано застарілі OpenRouter-ідентифікатори, `fetch_openrouter_free_models()` оновлює актуальний каталог.
- Оновлено `MODEL_CHOICES` у `core/config.py`, `website/docs.html` і `README.md`.
- Тести: **288 OK**, нові `tests/test_49_economy_mode.py` (6 тестів) і `tests/test_50_free_models.py` (7 тестів).
- Реліз: https://github.com/nezerrucyk-alt/jarvis-ai-assistant/releases/tag/v2.8.0

## Попередній білд — 2.6.0

Оновлено: 15.11.2026

- Генерація картинок прямо в чаті: інструмент `generate_image` викликає OpenAI Images (`gpt-image-1` / `gpt-image-1-mini`), зберігає PNG у `%APPDATA%\Jarvis\images` і показує мініатюру в розмові.
- Новий UI-незалежний клієнт `core/image_gen.py`: перевірка промпту, ключа, розміру й якості, підтримка `b64_json` та URL, валідація байтів через Pillow, атомарний запис файлу.
- Налаштування `image_model`, `image_size`, `image_quality` у вікні налаштувань поруч із ключем OpenAI; `generate_image` доступний і в обмеженому режимі доступу.
- Історія чату зберігає шлях до картинки й відновлює мініатюру після перезапуску.
- Тести: **256 OK** (було 247), новий `tests/test_46_image_gen.py` (9 тестів).
- TikTok #5 (25 с, 1080×1920): hook, бренд-інтро, Command Deck, голос і моделі, кастомізація, генерація картинок, 78 моделей / 16 провайдерів, end card «ВЖЕ ДОСТУПНО».
- Реліз: https://github.com/nezerrucyk-alt/jarvis-ai-assistant/releases/tag/v2.6.0

## Попередній білд — 2.4.1

Оновлено: 14.11.2026

- Вітальний екран, композер і системні повідомлення чату локалізовані всіма шістьма мовами інтерфейсу.
- Навігація сайту перемикається на компактне меню на 1080 px.
- Третє TikTok-відео (мови 2.4.0) доступне на сайті з MP4.
- Реліз: https://github.com/nezerrucyk-alt/jarvis-ai-assistant/releases/tag/v2.4.1

## Попередній білд — 2.1.0

Оновлено: 11.11.2026

- Новий інтерфейс «Command Deck»: бокова навігація, reactor-hero, стрічка діалогу, черга завдань і нижній командний рядок. Мінімум 900×640, стандарт 1240×860.
- Нижній composer: `+` для файлів/скріншотів/буфера, вибір моделі, вибір режиму (додано «Макс»), «У чергу», стрілка надсилання; Enter / Shift+Enter / Ctrl+Enter.
- Вкладення до 8 файлів: зображення йдуть у vision-моделі, текстові файли — у контекст; назви зберігаються в історії.
- Черга промптів зі знімком моделі, режиму, озвучення й вкладень; наступне завдання стартує після завершення поточного.
- Нові прямі провайдери: OpenAI, Anthropic (нативний Messages API + tools), xAI, Moonshot/Kimi, Qwen/DashScope, Cursor (експериментальний OpenAI-сумісний endpoint).
- Налаштування й `selftest` розширено новими ключами; `core/config.py` і `core/model_router.py` синхронізовано.
- Додано `tests/test_17_providers_queue.py` (8 тестів). Повний прогін: 115 тестів, 2 давні failures у `test_15_security`, які відтворюються на HEAD `8d236b6`.
- Сайт оновлено новими скріншотами (Command Deck 1240×860, налаштування 700×980), цифрами 78 моделей / 16 провайдерів і chips.
- Windows-збірка: `dist/JARVIS.exe`, 89 567 989 байт, SHA256 `6D31F77B8EE221062CE728D6747A1C2E6213DBEEC40FE7532A86EAF40431A3EC`.
- macOS: `JARVIS-macOS.zip`, 75 728 703 байти, SHA256 `E8652BFD32E9338D316ACBE2E27B8329E3AC9804B539FF369105B4A0D5D19ABE`.
- Linux: `JARVIS-Linux.tar.gz`, 105 274 532 байти, SHA256 `928B932B8DBB9FD75CCA790DE063D36566A05938D4FA517EB48EE828553337F0`.
- Реліз: https://github.com/nezerrucyk-alt/jarvis-ai-assistant/releases/tag/v2.1.0

## Попередній білд — 2.0.0

### Плагіни
- Система локальних плагінів: `%APPDATA%\Jarvis\plugins\*.py`.
- API: список `TOOLS` + `run(name, args, ctx)`, доступні `ctx.confirm`, `ctx.log`, `ctx.run`, `ctx.cfg`, `ctx.data_dir`.
- 5 стартових плагінів, 9 інструментів:
  - `quick_notes.py` — нотатки: додати, показати, шукати, видалити.
  - `weather.py` — погода й прогноз без API-ключа.
  - `currency.py` — курси НБУ та конвертація.
  - `pc_stats.py` — CPU, RAM, диск, аптайм, батарея, топ процесів.
  - `roblox_status.py` — живий статус Roblox через status.io.
- Гаряче перезавантаження командою `plugin_reload`.

### Виправлення
- Падіння на старті: `_ui_queue` тепер створюється до `PcTools` і завантаження плагінів.
- `modules/mobile_bridge.py`: правильний імпорт `hashes, serialization` з cryptography.
- Налаштування: прокручуваний діалог, закріплені кнопки ЗБЕРЕГТИ / СКАСУВАТИ.
- Статус Roblox переведено з неіснуючого `status.roblox.com/api/v2` на `https://api.status.io/1.0/status/59db90dbcdeb2f04dadcf16d`.
- У збірку додано `cryptography`, `psutil`, `pycaw`, `comtypes`.

### Кросплатформність
- Додано збірки для macOS (Apple Silicon, `.app` у `.zip`) і Linux (x86_64, один файл у `.tar.gz`).
- macOS: дані в `~/Library/Application Support/Jarvis`; Linux: `~/.local/share/Jarvis` (або `$XDG_DATA_HOME`).
- Глобальні гарячі клавіші, повне керування ПК, ґеймерський оверлей і Roblox Studio залишилися Windows-only; на macOS/Linux доступні чат, голос, плагіни, vision, переклад і Home Assistant.
- Linux: потрібні X11/XWayland і `libportaudio2`/`libasound2`; macOS: непідписаний `.app`, Gatekeeper обходиться через «Open» або `xattr`.
- `release.yml`: публікація релізу більше не блокується падінням Android; `pycaw`/`comtypes` стали Windows-only в `requirements.txt`.

### Сайт
- Повністю переписаний `website/index.html` + `assets/styles.css` + `assets/app.js`.
- Розділи: hero, статистика, можливості, провайдери, скріншоти, демо-відео, плагіни, changelog, встановлення, сценарії використання, завантаження/Pro, FAQ, footer, JSON-LD.
- Встановлення розділене на вкладки Windows / macOS / Linux з покроковими інструкціями й застереженнями для кожної ОС.
- Три картки завантаження з розмірами, SHA256 і копіюванням у буфер; посилання підтягуються з GitHub Releases API з fallback на `releases/latest/download/...`.
- Перемикач UA/EN, мобільне меню, lightbox для скріншотів.
- Преміум-редизайн: aurora-фон, скляна навігація, hero з tilt-мокапом і orbit-кільцями, окрема секція `#deck` з макетом Command Deck (черга, composer, модель/режим), scroll-reveal, spotlight-картки, анімовані лічильники, рекомендована ОС, копіювання коду плагіна, прогрес скролу, кнопка «вгору».
- У футері — блок «Соцмережі творця» з TikTok `@jarvisnewera`; посилання також у JSON-LD `sameAs`.
- Лічильник завантажень через GitHub Releases API; локальний fallback — `downloads/JARVIS.exe`.
- Пояснювальне відео 2:02, 1920×1080, 30 fps, H.264/AAC: `website/assets/how-it-works.mp4`; постер `how-it-works-poster.jpg`.
- Українська озвучка `uk-UA-OstapNeural`, тиха фонова музика, 10 сцен: голос і чат, фейловер провайдерів, керування ПК, Roblox Studio, зір екрана й переклад, плагіни, приватність, платформи, фінал.
- Субтитри `how-it-works.uk.vtt` і `how-it-works.en.vtt` — окремі речення з пропорційним таймінгом; обидві доріжки підключені до `<video>`.
- Старий 30-секундний `demo.mp4` / `demo-poster.jpg` лишилися в assets як архів, але сайт на них більше не посилається.
- Свіжі скріншоти головного вікна (1180×820) і налаштувань (700×980) з актуального білда.
- Вигадані відгуки замінено на чесні «Сценарії використання».

### Збірка
- `dist\JARVIS.exe`, `--onefile --windowed`.
- Розмір: 89 393 601 байт.
- SHA256: `1465CCC7AFF82355953E47E319FCACE1FA512BD2358C3C82B71B771073A190DB`.
- Скопійовано в `C:\Users\nezer\Jarvis\JARVIS.exe`, на робочий стіл і в `website\downloads\JARVIS.exe`.
- Перевірено запуск: 5 плагінів / 9 інструментів, без `ModuleNotFoundError`.

## Важливо
- **Ключ Ashna був показаний у чаті — його треба відкликати й згенерувати новий.** Зовнішній Ashna API потребує платного плану; Jarvis автоматично перемикається на xKiro.
- Плагіни не вбудовані в exe — вони читаються з `%APPDATA%\Jarvis\plugins` під час старту або після `plugin_reload`.
- Конфіг, чати та плагіни живуть у `%APPDATA%\Jarvis`, тому заміна exe не стирає дані.
- Home Assistant ще не підключений: потрібно вписати URL і токен у Налаштуваннях.

## Що далі
1. Живий тест мікрофона: «Hey Jarvis», поріг `wake_word_threshold`, cooldown і три репліки продовження.
2. Перевірити офлайн-режим на реальній Ollama; за бажанням підключити whisper.cpp/Piper.
3. Перевірити marketplace (встановлення/видалення, SHA256 mismatch) і автоматизації (once/daily/weekly/every).
4. Розібрати 10 Dependabot PR і оновити залежності, якщо CI зелений.
5. Home Assistant URL/токен, ротація ключа Ashna, комерційний підпис, перевірка `publish-intel` на наступному тезі та встановлення Android APK на реальному пристрої (Android CI і прив'язку Intel zip виправлено в CI follow-up 24.12.2026).

## Публікація
- Сайт: https://nezerrucyk-alt.github.io/jarvis-ai-assistant/
- Реліз: https://github.com/nezerrucyk-alt/jarvis-ai-assistant/releases/tag/v2.2.0
- Ассети:
  - `JARVIS-Windows.exe` — Windows 10/11 x64, 98 732 260 байт, SHA256 `9970333DD0183D5EE64F8E448DAB3DCC8EE7DCD6B5CC4A6DAAFFC3C76528296A`.
  - `JARVIS-macOS.zip` — macOS 11+ Apple Silicon, 81 075 776 байт, SHA256 `3DD71456378108316122B3B0720085E70D75649C05B66529DE820BB087CB5D11`.
  - `JARVIS-Linux.tar.gz` — Linux x86_64, 110 618 107 байт, SHA256 `933D05E6E17FBDE348BC48FE711F4C3409215302F08D1068B06EC4C577BBF060`.
- `SHA256SUMS.txt` і GitHub build provenance опубліковані; атестації пройшли.

## Публікація 2.8.1 (19.12.2026)

- GitHub Release: https://github.com/nezerrucyk-alt/jarvis-ai-assistant/releases/tag/v2.8.1 (опубліковано 07:54:02Z; тег на `a86f5ba`).
- CI run `50462011940`: `desktop` (Windows/macOS/Linux) — success, `publish` — success; `Build desktop (macOS Intel, optional)` — success, але артефакт не додано в реліз; `Build Android APK (experimental)` — failed (1m 11s, exit 1).
- `JARVIS-Setup.exe` — 96 283 670 Б (96.3 МБ), SHA256 `6feb85924de471c9e8531da1354d8c550ab6fde6202e71231ebd415ddf93a1f1`.
- `JARVIS-Windows.exe` — 99 070 181 Б (99.1 МБ), SHA256 `41aa2e0bcfc258b00ab64f9f011060aa24cddae9d9f944333cd39e47c72f1d42`.
- `JARVIS-macOS.zip` — 81 435 162 Б (81.4 МБ), SHA256 `251e6f6d27245fc56d7f4ddd396b4f1708eef5bd76297b6e1996fa106b4d2f1d` (Apple Silicon).
- `JARVIS-Linux.tar.gz` — 111 031 265 Б (111.0 МБ), SHA256 `217cec948ace7e9966663e9491731b54e622a7c5accaea09f9f0a83bf5736bdb`.
- `SHA256SUMS.txt` — 337 Б, SHA256 `b62a2e9b164295b2063389fc4a23cb1267808456876b335bf2567f5fd2df690f`.
- Intel macOS zip і Android APK у релізі відсутні.
- Сайт: https://nezerrucyk-alt.github.io/jarvis-ai-assistant/ (деплой з `19733d9`, run `50463090328` → success), PWA: https://nezerrucyk-alt.github.io/jarvis-ai-assistant/mobile/.

## CI follow-up (24.12.2026)

- `release.yml`: `publish` (`needs: [desktop]`, тег-only, `needs.desktop.result == 'success'`) тепер явно завантажує лише обов'язкові `desktop-windows`, `desktop-macos`, `desktop-linux` — необов'язкові Intel/Android не впливають на таймінг основного релізу.
- Додано необов'язковий `publish-intel` (`needs: [publish, desktop-intel]`, тег-only, `continue-on-error: true`): після успішного `publish` і `desktop-intel` завантажує `desktop-macos-intel`, долучає `JARVIS-macOS-Intel.zip` до `SHA256SUMS.txt` (ідемпотентно) і заливає обидва файли в реліз (`--clobber`) з build provenance. Для тегу ще не запускався; у v2.8.1 Intel zip досі немає.
- Android CI: Buildozer 1.6.0 + Cython 0.29.36; попереднє встановлення стабільних `platform-tools`, `platforms;android-35`, `build-tools;35.0.1` (обхід buildozer#2067 з preview build-tools); `android.skip_update = True`; `android.minapi = 24` (Python 3.14 потребує `preadv`/`pwritev` з API 24); зафіксований коміт python-for-android develop `bb42398b3eb7cf4d8c156b0612d98dd46e76e43b` (Kivy 2.3.2, Python 3.14; виправляє встановлення Android-коліс на кшталт `charset-normalizer` через `--platform`); Java 17 для Android Gradle plugin. Job лишається необов'язковим (`continue-on-error`, не блокує `publish`).
- Перевірка: run `51640288930` (workflow_dispatch, гілка `ci/verify-android-intel`, коміт `4a6440d`) — `Build Android APK (experimental)` **success** (22m50s); `Build APK` success (18:06:11→18:28:04Z); `BUILD SUCCESSFUL in 42s`; APK `jarvis-2.8.1-arm64-v8a_armeabi-v7a-debug.apk` → `release/JARVIS-Android.apk`. Артефакт запуску `android`: 41 157 145 Б, digest `sha256:47dc4801c4d20fc0a1d9bc22a1c0fc57ecfb0dcaf12fbb8e2ab99615321f2326`, містить `JARVIS-Android.apk` (41 326 701 Б, SHA256 `752e921d79a4b64c888d30ac0757e69d1b65a7272046f4d2d9fe7e97ec7ba894`; `arm64-v8a` + `armeabi-v7a`, `AndroidManifest.xml`, `classes.dex`, `libpython3.14.so`). Це артефакт запуску, не ассет релізу; у v2.8.1 APK немає, встановлення на пристрої не тестовано.
- Той самий run: `desktop` windows/ubuntu success, `macos-latest` скасовано планувальником GitHub після 15 хв у черзі (у `51348882006` macOS success), `desktop-intel` success (артефакт `desktop-macos-intel` 82 840 371 Б), `publish` і `publish-intel` skipped (ref не тег). Попередні перевірні запуски: `51343008077` (Aidl/SDK), `51348882006` (API 23 `preadv`/`pwritev`), `51352672009` (Gradle/Java 11) — усі Android failed і виправлені наступними комітами.
- Тести на `origin/main` + CI-фікси: **322 OK** (`tests.test_53_mobile_pwa` — 11 тестів).
- Документація й сайт: оновлено `README.md`, `JARVIS_STATE.md`, `CHANGES_SUMMARY.md`, `website/roadmap.html` (дата 24.12.2026, картки Intel/Android), `website/docs.html` (Buildozer/Java 17/API 24, APK — артефакт запуску, у v2.8.1 APK немає) та `website/sitemap.xml`. Сайт задеплоєно з `fb47670` (Pages run `51644938598`, job `deploy` success 24.12.2026 18:35:26Z); `verify_live.py` — **59/59 PASS**; Playwright-аудит сайту (desktop 1440 / mobile 390) — `pageerrors: []`, 35 карток roadmap (31 done / 3 progress / 1 planned).
