# -*- coding: utf-8 -*-
"""Економний режим: менший промпт, історія, вкладення й ліміт відповіді."""
from __future__ import annotations

import base64
import io
import unittest
from unittest import mock

from tests.helpers import JarvisAppEnv, read_json


class EconomyBrainTests(JarvisAppEnv):
    app_config = {
        "plugins_enabled": False,
        "mute": True,
        "greet": False,
        "response_mode": "max",
        "max_history": 12,
        "token_saver": True,
    }

    def _brain(self, **changes):
        cfg = dict(self.jarvis.DEFAULT_CONFIG)
        cfg.update(
            {
                "response_mode": "max",
                "max_history": 12,
                "token_saver": True,
            }
        )
        cfg.update(changes)
        return self.jarvis.Brain(cfg)

    def test_limits_cap_tokens_history_and_attachments(self) -> None:
        brain = self._brain()
        mode = self.jarvis.RESPONSE_MODES["max"]
        self.assertEqual(
            brain._effective_max_tokens(mode),
            self.jarvis.ECONOMY_MAX_TOKENS,
        )
        self.assertEqual(brain._history_limit(), self.jarvis.ECONOMY_HISTORY)

        long_text = "x" * 20_000
        block = brain._attachment_text_block(
            {"kind": "text", "name": "big.txt", "text": long_text}
        )
        self.assertIn("x" * self.jarvis.ECONOMY_ATTACHMENT_CHARS, block)
        self.assertNotIn("x" * (self.jarvis.ECONOMY_ATTACHMENT_CHARS + 1), block)

    def test_limits_are_off_without_token_saver(self) -> None:
        brain = self._brain(token_saver=False)
        mode = self.jarvis.RESPONSE_MODES["max"]
        self.assertEqual(brain._effective_max_tokens(mode), mode["max_tokens"])
        self.assertEqual(brain._history_limit(), 12)
        block = brain._attachment_text_block(
            {"kind": "text", "name": "big.txt", "text": "x" * 20_000}
        )
        self.assertIn("x" * 20_000, block)

    def test_images_are_downscaled_in_economy_mode(self) -> None:
        from PIL import Image

        path = self.tmp_dir / "wide.png"
        Image.new("RGB", (2000, 1000), (30, 40, 50)).save(path)

        def width(data_url: str) -> int:
            raw = base64.b64decode(data_url.split(",", 1)[1])
            with Image.open(io.BytesIO(raw)) as image:
                return image.width

        self.assertEqual(
            width(self._brain()._image_data_url(str(path))),
            self.jarvis.ECONOMY_IMAGE_EDGE,
        )
        self.assertEqual(
            width(self._brain(token_saver=False)._image_data_url(str(path))),
            1600,
        )

    def test_build_messages_uses_compact_prompt_and_history(self) -> None:
        brain = self._brain()
        brain.history = [
            {"role": "user" if index % 2 == 0 else "assistant", "content": f"m{index}"}
            for index in range(20)
        ]

        messages, _ = brain._build_messages("привіт")
        system = messages[0]["content"]
        self.assertIn("J.A.R.V.I.S.", system)
        self.assertIn("спочатку пряма відповідь", system)
        self.assertNotIn("ХАРАКТЕР І ПРИСУТНІСТЬ", system)

        history = messages[1:-1]
        self.assertEqual(len(history), self.jarvis.ECONOMY_HISTORY)
        self.assertEqual(history[0]["content"], "m14")
        self.assertEqual(messages[-1]["content"], "привіт")

    def test_ask_keeps_history_short(self) -> None:
        brain = self._brain()
        brain.history = [
            {"role": "user" if index % 2 == 0 else "assistant", "content": f"m{index}"}
            for index in range(20)
        ]
        candidate = {
            "provider": "Test",
            "model": "test/model",
            "api_model": "test",
            "url": "https://example.invalid",
            "key": "",
            "label": "Test",
            "api_style": "openai",
            "vision": False,
        }

        with mock.patch.object(brain, "_candidates", return_value=[candidate]), \
                mock.patch.object(brain, "_ask_candidate", return_value="готово"):
            self.assertEqual(brain.ask("питання"), "готово")

        self.assertEqual(
            len(brain.history), self.jarvis.ECONOMY_HISTORY * 2
        )
        self.assertEqual(brain.history[-2]["content"], "питання")
        self.assertEqual(brain.history[-1]["content"], "готово")


class EconomyToggleTests(JarvisAppEnv):
    app_config = {
        "plugins_enabled": False,
        "mute": True,
        "greet": False,
        "clipboard_history": False,
        "token_saver": False,
    }

    def test_composer_button_toggles_and_persists(self) -> None:
        app = self.make_app()
        self.assertEqual(app.economy_btn.cget("text"), "ЕКОНОМ")
        self.assertFalse(app.cfg["token_saver"])

        app.economy_btn.invoke()

        self.assertTrue(app.cfg["token_saver"])
        self.assertTrue(app.brain.cfg["token_saver"])
        self.assertIn("Економний режим", app.status.cget("text"))
        self.assertEqual(read_json(self.jarvis.CONFIG_PATH)["token_saver"], True)

        app.economy_btn.invoke()

        self.assertFalse(app.cfg["token_saver"])
        self.assertEqual(read_json(self.jarvis.CONFIG_PATH)["token_saver"], False)


if __name__ == "__main__":
    unittest.main()
