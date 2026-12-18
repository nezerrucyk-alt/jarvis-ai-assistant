# -*- coding: utf-8 -*-
"""UI/UX Redesign 2.1 checks: chat markdown, composer, welcome cards, settings, responsive widths."""
from __future__ import annotations

import tkinter as tk
from types import SimpleNamespace

from tests.helpers import JarvisAppEnv, pump


class RedesignUiTests(JarvisAppEnv):
    def test_markdown_and_code_block_rendered_with_actions(self) -> None:
        app = self.make_app()
        sample = "# Заголовок\nЦе **жирний** і `код`:\n```python\ndef hi():\n    return 1\n```"
        app._log("jarvis", sample)
        pump(app.root, 120)
        text = self.log_text(app)
        self.assertIn("Заголовок", text)
        self.assertIn("жирний", text)
        self.assertIn("def hi():", text)
        self.assertTrue(app._log_action_widgets)

    def test_regenerate_and_error_retry_bars(self) -> None:
        app = self.make_app()
        app._last_user_prompt = "тестовий запит"
        app._show_error_bar("помилка провайдера", ("тестовий запит", False, []))
        pump(app.root, 80)
        self.assertEqual(app._error_bar.winfo_manager(), "pack")
        self.assertEqual(app._retry_btn.winfo_manager(), "pack")
        app._hide_error_bar()
        self.assertEqual(app._error_bar.winfo_manager(), "")
        self.assertIsNone(app._last_error_prompt)

    def test_generating_bar_toggles(self) -> None:
        app = self.make_app()
        app._set_generating(True)
        self.assertEqual(app._generating_bar.winfo_manager(), "pack")
        app._set_generating(False)
        self.assertEqual(app._generating_bar.winfo_manager(), "")

    def test_composer_autoresize_and_ime_guard(self) -> None:
        app = self.make_app()
        app._on_entry_focus_in()
        app.entry.delete("1.0", "end")
        app.entry.insert("1.0", "a\nb\nc\nd\ne")
        app._resize_composer_entry()
        self.assertGreaterEqual(int(app.entry.cget("height")), 5)
        self.assertLessEqual(int(app.entry.cget("height")), 6)

        ime_event = SimpleNamespace(keysym="Process", keycode=229)
        self.assertTrue(app._is_ime_event(ime_event))
        self.assertIsNone(app._on_entry_return(ime_event))

    def test_send_button_swaps_to_stop_when_busy(self) -> None:
        app = self.make_app()
        app._mic_busy(True)
        self.assertEqual(app.send_btn.cget("text"), "■")
        app._mic_busy(False)
        self.assertEqual(app.send_btn.cget("text"), "↑")

    def test_welcome_greeting_and_four_cards(self) -> None:
        app = self.make_app()
        self.assertEqual(app._welcome_title.cget("text"), app.tr("welcome.greeting"))
        self.assertEqual(app._welcome_sub.cget("text"), app.tr("welcome.tagline"))
        self.assertEqual(len(app._welcome_cards), 4)
        app._update_welcome_cards_visibility()
        self.assertEqual(app._welcome_cards_panel.winfo_manager(), "pack")

        app._log("you", "Привіт")
        app._update_welcome_cards_visibility()
        self.assertEqual(app._welcome_cards_panel.winfo_manager(), "")

    def test_settings_has_category_bar_and_shortcuts(self) -> None:
        app = self.make_app()
        app.open_settings()
        pump(app.root, 120)
        dialog = [w for w in app.root.winfo_children() if isinstance(w, tk.Toplevel)][-1]
        texts: list[str] = []

        def walk(widget) -> None:
            try:
                t = widget.cget("text")
                if t:
                    texts.append(str(t))
            except Exception:
                pass
            for child in widget.winfo_children():
                walk(child)

        walk(dialog)
        for key in (
            "settings.cat.models",
            "settings.cat.general",
            "settings.cat.voice",
            "settings.cat.appearance",
            "settings.cat.shortcuts",
        ):
            self.assertIn(app.tr(key), texts)
        self.assertTrue(any("Ctrl+B" in t for t in texts))
        dialog.destroy()

    def test_responsive_widths_do_not_raise_or_overflow(self) -> None:
        app = self.make_app()
        for width in (360, 768, 1280, 1920):
            app._sync_sidebar_visibility(width)
            app._apply_responsive_chrome(width)
            pump(app.root, 40)
            col_w = int(float(app.workspace_col.place_info().get("width", 0) or 0))
            self.assertLessEqual(col_w, 760)
