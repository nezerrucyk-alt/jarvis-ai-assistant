# -*- coding: utf-8 -*-
"""Мобільний PWA-клієнт J.A.R.V.I.S. для Android та iPhone через GitHub Pages."""
from __future__ import annotations

import json
import re
import struct
import unittest
from pathlib import Path

from core.config import RESPONSE_MODES

ROOT = Path(__file__).resolve().parents[1]
WEBSITE = ROOT / "website"
MOBILE = WEBSITE / "mobile"
MOBILE_INDEX = MOBILE / "index.html"
MOBILE_JS = MOBILE / "mobile.js"
MOBILE_CSS = MOBILE / "mobile.css"
MANIFEST = MOBILE / "manifest.webmanifest"
SERVICE_WORKER = MOBILE / "sw.js"
RELEASE_WORKFLOW = ROOT / ".github" / "workflows" / "release.yml"
PAGES_WORKFLOW = ROOT / ".github" / "workflows" / "pages.yml"

PROVIDER_HOSTS = {
    "openrouter.ai",
    "api.groq.com",
    "generativelanguage.googleapis.com",
    "api.deepseek.com",
    "api.cerebras.ai",
    "api.mistral.ai",
    "api.together.xyz",
}


def read_text(path: Path) -> str:
    return path.read_text(encoding="utf-8")


def png_dimensions(path: Path) -> tuple[int, int]:
    header = path.read_bytes()[:24]
    if header[:8] != b"\x89PNG\r\n\x1a\n" or header[12:16] != b"IHDR":
        raise AssertionError(f"not a PNG file: {path}")
    return struct.unpack(">II", header[16:24])


def meta_content(html: str, attribute: str, value: str) -> str:
    pattern = (
        r"<meta\b(?=[^>]*\b" + re.escape(attribute) + r"=\""
        + re.escape(value) + r"\")[^>]*\bcontent=\"([^\"]+)\""
    )
    match = re.search(pattern, html)
    if not match:
        raise AssertionError(f"meta {attribute}={value!r} not found")
    return match.group(1)


def language_blocks(source: str) -> dict[str, str]:
    body = source.split("window.SITE_I18N = {", 1)[1]
    return {
        code: block
        for code, block in re.findall(r"\n  ([a-z]{2}): \{\n(.*?)\n  \}", body, re.S)
    }


class MobilePwaAssetsTests(unittest.TestCase):
    def setUp(self) -> None:
        self.app_version = re.search(
            r'^APP_VERSION\s*=\s*"([^"]+)"', read_text(ROOT / "jarvis.py"), re.M
        ).group(1)
        self.html = read_text(MOBILE_INDEX)
        self.js = read_text(MOBILE_JS)
        self.sw = read_text(SERVICE_WORKER)
        self.manifest = json.loads(read_text(MANIFEST))

    def test_core_files_exist_and_are_self_hosted(self) -> None:
        for path in (MOBILE_INDEX, MOBILE_JS, MOBILE_CSS, MANIFEST, SERVICE_WORKER):
            self.assertTrue(path.is_file(), path)
            self.assertGreater(path.stat().st_size, 500, path)

        for placeholder in ("__SITE_URL__", "__GITHUB_REPOSITORY__"):
            for path in (MOBILE_INDEX, MOBILE_JS, MOBILE_CSS, MANIFEST, SERVICE_WORKER):
                self.assertNotIn(placeholder, read_text(path), path)

        # GitHub Pages serves the app from /<repo>/mobile/, so asset URLs must stay relative.
        for attr in ("src", "href"):
            for value in re.findall(rf'\b{attr}="([^"]+)"', self.html):
                self.assertFalse(value.startswith(("http://", "https://", "//", "/")), value)

        srcs = re.findall(r"<script\b[^>]*\bsrc=\"([^\"]+)\"", self.html)
        self.assertEqual(srcs, ["./mobile.js"])
        inline_scripts = re.findall(r"<script\b(?![^>]*\bsrc=)[^>]*>", self.html)
        self.assertEqual(inline_scripts, [], "CSP script-src 'self' forbids inline scripts")
        self.assertNotRegex(self.html, r"\son[a-z]+\s*=", "no inline event handlers")

    def test_version_is_consistent_everywhere(self) -> None:
        self.assertRegex(self.app_version, r"^\d+\.\d+\.\d+$")
        self.assertEqual(
            re.search(r'const APP_VERSION = "([^"]+)"', self.js).group(1), self.app_version
        )
        self.assertEqual(
            re.search(r'const CACHE_NAME = "jarvis-mobile-([^"]+)"', self.sw).group(1),
            self.app_version,
        )
        self.assertRegex(
            self.html, rf'id="versionLabel">\s*{re.escape(self.app_version)}\s*<'
        )
        self.assertRegex(
            self.html, rf'class="js-version">\s*{re.escape(self.app_version)}\s*<'
        )
        self.assertRegex(
            read_text(ROOT / "android" / "buildozer.spec"),
            rf"(?m)^version = {re.escape(self.app_version)}$",
        )
        docs = read_text(WEBSITE / "docs.html")
        self.assertIn(f"v{self.app_version}", docs)
        self.assertIn(f"коду {self.app_version}", docs)

    def test_manifest_is_installable_and_icons_match(self) -> None:
        manifest = self.manifest
        self.assertEqual(manifest["start_url"], "./")
        self.assertEqual(manifest["scope"], "./")
        self.assertEqual(manifest["display"], "standalone")
        self.assertIn("standalone", manifest["display_override"])
        self.assertEqual(manifest["theme_color"], "#0D1117")
        self.assertEqual(manifest["background_color"], "#0D1117")
        self.assertEqual(manifest["lang"], "uk")

        icons = manifest["icons"]
        by_size = {}
        for icon in icons:
            path = MOBILE / icon["src"]
            self.assertTrue(path.is_file(), path)
            width, height = png_dimensions(path)
            self.assertEqual(icon["sizes"], f"{width}x{height}", icon["src"])
            self.assertEqual(icon["type"], "image/png")
            by_size[(width, height, icon["purpose"])] = icon["src"]

        self.assertIn((192, 192, "any"), by_size)
        self.assertIn((512, 512, "any"), by_size)
        self.assertIn((512, 512, "maskable"), by_size)

        apple_icon = MOBILE / "icons" / "apple-touch-icon.png"
        self.assertEqual(png_dimensions(apple_icon), (180, 180))
        self.assertIn('rel="apple-touch-icon"', self.html)
        self.assertIn('rel="manifest"', self.html)

        self.assertEqual(manifest["name"], "J.A.R.V.I.S. Mobile")
        self.assertEqual(manifest["short_name"], "JARVIS")

    def test_index_has_mobile_meta_and_strict_csp(self) -> None:
        self.assertIn('name="theme-color" content="#0D1117"', self.html)
        self.assertIn('name="apple-mobile-web-app-capable" content="yes"', self.html)
        self.assertIn('name="apple-mobile-web-app-title" content="JARVIS"', self.html)
        self.assertIn('name="mobile-web-app-capable" content="yes"', self.html)
        viewport = meta_content(self.html, "name", "viewport")
        self.assertIn("viewport-fit=cover", viewport)
        self.assertIn("interactive-widget=resizes-content", viewport)

        csp = meta_content(self.html, "http-equiv", "Content-Security-Policy")
        directives = {
            part.strip().split(" ", 1)[0]: part.strip().split(" ", 1)[1]
            for part in csp.split(";")
            if part.strip()
        }
        self.assertEqual(directives["default-src"], "'self'")
        self.assertEqual(directives["script-src"], "'self'")
        self.assertEqual(directives["worker-src"], "'self'")
        self.assertEqual(directives["base-uri"], "'none'")
        self.assertNotIn("unsafe-eval", csp)
        connect_tokens = directives["connect-src"].split()
        self.assertIn("'self'", connect_tokens)
        connect_hosts = {
            token.split("://", 1)[1].rstrip("/")
            for token in connect_tokens
            if token.startswith("https://")
        }
        self.assertEqual(connect_hosts, PROVIDER_HOSTS)

    def test_app_shell_works_without_network(self) -> None:
        shell_match = re.search(r"const APP_SHELL = \[(.*?)\n\];", self.sw, re.S)
        self.assertIsNotNone(shell_match)
        shell = re.findall(r'"([^"]+)"', shell_match.group(1))
        for required in (
            "./",
            "./index.html",
            "./mobile.css",
            "./mobile.js",
            "./manifest.webmanifest",
            "./icons/icon-192.png",
            "./icons/icon-512.png",
            "./icons/icon-maskable-512.png",
            "./icons/apple-touch-icon.png",
        ):
            self.assertIn(required, shell)
        for entry in shell:
            self.assertTrue((MOBILE / entry).resolve().exists(), entry)

        self.assertIn("request.method !== \"GET\"", self.sw)
        self.assertIn("url.origin !== self.location.origin", self.sw)
        self.assertIn("skipWaiting()", self.sw)
        self.assertIn("clients.claim()", self.sw)
        self.assertIn("event.respondWith", self.sw)
        for host in PROVIDER_HOSTS:
            self.assertNotIn(host, self.sw, "service worker must never intercept provider APIs")

    def test_js_has_no_html_sinks_and_escapes_links(self) -> None:
        for sink in (
            ".innerHTML",
            ".outerHTML",
            ".insertAdjacentHTML",
            "document.write(",
            "eval(",
            "new Function",
        ):
            self.assertNotIn(sink, self.js)
        self.assertIn("document.createElement", self.js)
        self.assertIn("noopener noreferrer nofollow", self.js)
        self.assertIn('parsed.protocol === "http:" || parsed.protocol === "https:"', self.js)
        self.assertIn("Bearer ${key}", self.js)
        self.assertIn('credentials: "omit"', self.js)
        self.assertIn("status === 401", self.js)

    def test_providers_and_modes_match_desktop_choices(self) -> None:
        endpoints = re.findall(r'endpoint: "(https://[^"]+)"', self.js)
        self.assertEqual(len(endpoints), 7)
        hosts = {url.split("/")[2] for url in endpoints}
        self.assertEqual(hosts, PROVIDER_HOSTS)

        for label in ("OpenRouter", "Google Gemini", "Groq", "DeepSeek", "Cerebras", "Mistral", "Together"):
            self.assertIn(f'label: "{label}"', self.js)
        self.assertIn('defaultModel: "openrouter/free"', self.js)
        self.assertIn('defaultModel: "deepseek-chat"', self.js)

        self.assertEqual(RESPONSE_MODES["coder"], "Кодер")
        self.assertEqual(RESPONSE_MODES["homework"], "ДЗ")
        for fragment in ('label: "Розмова"', 'label: "Кодер"', 'label: "ДЗ"'):
            self.assertIn(fragment, self.js)
        for keyword in ("реферат", "переказ", "конспект", "літератур"):
            self.assertIn(keyword, self.js.lower())

    def test_settings_persist_keys_per_provider_and_reset_history(self) -> None:
        self.assertIn('const SETTINGS_KEY = "jarvis.mobile.settings.v1"', self.js)
        self.assertIn('const HISTORY_KEY = "jarvis.mobile.history.v1"', self.js)
        self.assertIn("const MAX_HISTORY = 60", self.js)
        self.assertIn("localStorage.setItem(SETTINGS_KEY", self.js)
        self.assertIn("localStorage.setItem(HISTORY_KEY", self.js)
        self.assertIn("draft.keys[draft.provider]", self.js)
        self.assertIn("delete draft.keys[draft.provider]", self.js)
        self.assertIn('showModal()', self.js)
        self.assertIn('addEventListener("beforeinstallprompt"', self.js)
        self.assertIn("serviceWorker.register", self.js)

    def test_landing_page_links_mobile_app_in_all_languages(self) -> None:
        landing = read_text(WEBSITE / "index.html")
        self.assertIn('class="mobile-banner" href="mobile/"', landing)
        for key in ("mobTitle", "mobLead", "mobOpen"):
            self.assertIn(f'data-i18n="{key}"', landing)

        i18n = read_text(WEBSITE / "assets" / "i18n.js")
        blocks = language_blocks(i18n)
        self.assertEqual(len(blocks), 18)
        for code, block in blocks.items():
            for key in ("mobTitle", "mobLead", "mobOpen"):
                self.assertIn(f"{key}:", block, f"{code} is missing {key}")
        self.assertIn(".mobile-banner", read_text(WEBSITE / "assets" / "styles.css"))

    def test_github_workflows_publish_pwa_and_keep_apk_optional(self) -> None:
        pages = read_text(PAGES_WORKFLOW)
        self.assertIn('- "website/**"', pages)
        self.assertIn("path: website", pages)
        self.assertIn("actions/deploy-pages@", pages)

        release = read_text(RELEASE_WORKFLOW)
        android_block = release.split("  android:\n", 1)[1].split("\n  publish:\n", 1)[0]
        self.assertIn("continue-on-error: true", android_block)
        self.assertIn("timeout-minutes: 75", android_block)
        self.assertIn("buildozer --verbose android debug", android_block)
        self.assertIn("release/JARVIS-Android.apk", android_block)
        # Buildozer 1.6.0 picks an invalid preview build-tools id, so CI
        # preinstalls stable SDK packages and skips Buildozer's SDK update.
        self.assertIn('buildozer==1.6.0', android_block)
        self.assertIn("build-tools;35.0.1", android_block)
        self.assertIn("platforms;android-35", android_block)
        self.assertIn("platform-tools", android_block)
        self.assertIn("--licenses", android_block)
        # p4a's Android Gradle plugin needs Java 17, not the runner's Java 11.
        self.assertIn("JAVA_HOME_17_X64", android_block)
        self.assertIn('echo "JAVA_HOME=$java17" >> "$GITHUB_ENV"', android_block)
        spec = read_text(ROOT / "android" / "buildozer.spec")
        self.assertIn("android.skip_update = True", spec)
        # Python 3.14 needs preadv/pwritev, available in Android NDK from API 24.
        self.assertIn("android.minapi = 24", spec)
        # p4a must install Android-tagged wheels with the target platform tags.
        self.assertIn("p4a.branch = develop", spec)
        self.assertIn(
            "p4a.commit = bb42398b3eb7cf4d8c156b0612d98dd46e76e43b", spec
        )

        publish_block = release.split("  publish:\n", 1)[1].split(
            "\n  publish-intel:\n", 1
        )[0]
        self.assertIn("needs: [desktop]", publish_block)
        pre_runs_on = publish_block.split("runs-on:", 1)[0]
        self.assertNotIn("android", pre_runs_on)
        self.assertNotIn("desktop-intel", pre_runs_on)
        self.assertIn("needs.desktop.result == 'success'", publish_block)
        # The main release downloads only the required desktop artifacts.
        for artifact in ("desktop-windows", "desktop-macos", "desktop-linux"):
            self.assertIn(f"name: {artifact}", publish_block)
        self.assertNotIn("desktop-macos-intel", publish_block)

    def test_optional_intel_artifact_is_attached_after_release(self) -> None:
        release = read_text(RELEASE_WORKFLOW)
        intel_block = release.split("  publish-intel:\n", 1)[1]
        self.assertIn("needs: [publish, desktop-intel]", intel_block)
        self.assertIn("needs.publish.result == 'success'", intel_block)
        self.assertIn("needs.desktop-intel.result == 'success'", intel_block)
        self.assertIn("continue-on-error: true", intel_block)
        self.assertIn("name: desktop-macos-intel", intel_block)
        self.assertIn("JARVIS-macOS-Intel.zip", intel_block)
        self.assertIn("SHA256SUMS.txt", intel_block)
        self.assertIn("gh release upload", intel_block)
        self.assertIn("actions/attest-build-provenance@", intel_block)


if __name__ == "__main__":
    unittest.main()
