# -*- coding: utf-8 -*-
"""Режим ДЗ: реферат, переказ тексту, конспект і література."""
from __future__ import annotations

from core.config import RESPONSE_MODES as CORE_RESPONSE_MODES
from tests.helpers import JarvisAppEnv, pump, read_json


class HomeworkModeTests(JarvisAppEnv):
    app_config = {
        "plugins_enabled": False,
        "mute": True,
        "greet": False,
        "response_mode": "natural",
    }

    def test_homework_mode_definition_covers_school_tasks(self) -> None:
        mode = self.jarvis.RESPONSE_MODES["homework"]
        self.assertEqual(mode["label"], "ДЗ")
        instruction = mode["instruction"].lower()
        for keyword in ("реферат", "переказ", "конспект", "літератур"):
            self.assertIn(keyword, instruction)
        self.assertEqual(CORE_RESPONSE_MODES["homework"], "ДЗ")
        self.assertEqual(self.jarvis.RESPONSE_MODE_BY_LABEL["ДЗ"], "homework")
        self.assertGreaterEqual(mode["max_tokens"], 1800)

    def test_homework_instruction_is_sent_to_model(self) -> None:
        cfg = dict(self.jarvis.DEFAULT_CONFIG)
        cfg["response_mode"] = "homework"
        brain = self.jarvis.Brain(cfg)
        messages, mode = brain._build_messages(
            "Напиши реферат про Лесю Українку"
        )
        self.assertEqual(mode["label"], "ДЗ")
        self.assertIn(mode["instruction"], messages[0]["content"])
        self.assertIn("реферат", messages[0]["content"].lower())

    def test_mode_change_persists_homework_mode(self) -> None:
        app = self.make_app()
        app._on_mode_change("ДЗ")
        self.assertEqual(app.cfg["response_mode"], "homework")
        self.assertEqual(app.mode_var.get(), "ДЗ")
        saved = read_json(self.jarvis.CONFIG_PATH)
        self.assertEqual(saved["response_mode"], "homework")

    def test_voice_commands_toggle_homework_mode(self) -> None:
        app = self.make_app()
        reply = app._quick_action("увімкни режим дз")
        pump(app.root, 120)
        self.assertIn("ДЗ", reply)
        self.assertEqual(app.cfg["response_mode"], "homework")
        self.assertEqual(app.mode_var.get(), "ДЗ")

        reply = app._quick_action("вимкни режим дз")
        pump(app.root, 120)
        self.assertEqual(app.cfg["response_mode"], "natural")
        self.assertEqual(app.mode_var.get(), "Розмова")
        self.assertIn("вимкнено", reply.lower())
