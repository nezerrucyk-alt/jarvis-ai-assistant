# -*- coding: utf-8 -*-
"""Каталог безкоштовних моделей: xKiro, OpenRouter і free-tier провайдери."""
from __future__ import annotations

import unittest
from unittest import mock

from core.config import MODEL_CHOICES
from tests.helpers import JarvisAppEnv


class FreeModelCatalogTests(JarvisAppEnv):
    def _brain(self):
        cfg = dict(self.jarvis.DEFAULT_CONFIG)
        cfg.update(
            {
                "model": "openai-direct/gpt-6.1-sol",
                "openrouter_key": "test-openrouter",
                "xkiro_api_key": "test-xkiro",
            }
        )
        return self.jarvis.Brain(cfg)

    def test_xkiro_free_models_are_registered(self) -> None:
        self.assertGreaterEqual(len(self.jarvis.XKIRO_FREE_MODELS), 38)
        self.assertGreaterEqual(len(self.jarvis.XKIRO_FREE_VISION), 21)
        self.assertTrue(
            self.jarvis.XKIRO_FREE_VISION.issubset(
                self.jarvis.XKIRO_FREE_MODELS
            )
        )
        for model_id in self.jarvis.XKIRO_FREE_MODELS:
            key = f"xkiro/{model_id}"
            self.assertIn(key, self.jarvis.DIRECT_MODEL_CONFIG)
            entry = self.jarvis.DIRECT_MODEL_CONFIG[key]
            self.assertEqual(entry["api_key"], "xkiro_api_key")
            self.assertTrue(entry.get("free"), key)
            self.assertEqual(
                bool(entry.get("vision")),
                model_id in self.jarvis.XKIRO_FREE_VISION,
                key,
            )
            self.assertIn("free", entry["label"].lower())
            self.assertIn(key, self.jarvis.MODELS)

    def test_openrouter_free_models_are_listed(self) -> None:
        self.assertGreaterEqual(len(self.jarvis.OPENROUTER_FREE_MODELS), 13)
        for model_id in self.jarvis.OPENROUTER_FREE_MODELS:
            self.assertIn(model_id, self.jarvis.MODELS)

    def test_free_models_are_automatic_candidates(self) -> None:
        models = {candidate["model"] for candidate in self._brain()._candidates()}
        for model_id in self.jarvis.XKIRO_FREE_MODELS:
            self.assertIn(f"xkiro/{model_id}", models)
        for model_id in self.jarvis.OPENROUTER_FREE_MODELS:
            self.assertIn(model_id, models)

    def test_free_fallback_chain_is_subset_of_catalog(self) -> None:
        for model_id in self.jarvis.FREE_FALLBACK_MODELS:
            self.assertIn(model_id, self.jarvis.Brain.FALLBACK_MODELS)
            self.assertIn(model_id, self.jarvis.MODELS)

    def test_free_tier_models_are_marked_free(self) -> None:
        for model_id in (
            "groq-direct/openai/gpt-oss-20b",
            "gemini-direct/gemini-3.8-flash",
            "ollama/llama3.2",
            "openrouter/free",
            "stealth/tinsel-alpha",
            "xkiro/qwen/qwen3.8-max:free",
            "xkiro/cohere/command-a",
            "xkiro/sensenova/sensenova-6.8-flash-lite",
            "xkiro/stealth/big-pickle",
        ):
            self.assertTrue(self.jarvis.JarvisApp._is_free_model(model_id), model_id)
        self.assertFalse(
            self.jarvis.JarvisApp._is_free_model("openai-direct/gpt-6.1-sol")
        )

    def test_model_choices_include_new_free_models(self) -> None:
        for model_id in self.jarvis.XKIRO_FREE_MODELS:
            self.assertIn(f"xkiro/{model_id}", MODEL_CHOICES)
        for model_id in self.jarvis.OPENROUTER_FREE_MODELS:
            self.assertIn(model_id, MODEL_CHOICES)


class FreeModelMenuTests(JarvisAppEnv):
    app_config = {
        "plugins_enabled": False,
        "mute": True,
        "greet": False,
        "clipboard_history": False,
    }

    def test_model_menu_has_free_group(self) -> None:
        app = self.make_app()
        current = app.cfg.get("model") or self.jarvis.DEFAULT_CONFIG["model"]
        expected = len({
            model_id
            for model_id in dict.fromkeys([*self.jarvis.MODELS, current])
            if app._is_free_model(model_id)
        })
        self.assertGreaterEqual(expected, 62)

        with mock.patch.object(app, "_popup_menu_above", lambda *_args: None):
            app._show_model_menu()

        menu = app._model_menu
        entries = [
            (index, menu.entrycget(index, "label"))
            for index in range(menu.index("end") + 1)
            if menu.type(index) in ("command", "cascade")
        ]
        labels = [label for _index, label in entries]
        free_label = next(
            label for label in labels if label.startswith("Безкоштовні")
        )
        self.assertIn(str(expected), free_label)

        index = next(
            index for index, label in entries if label == free_label
        )
        free_menu = menu.nametowidget(menu.entrycget(index, "menu"))
        sub_labels = [
            free_menu.entrycget(item, "label")
            for item in range(free_menu.index("end") + 1)
            if free_menu.type(item) in ("command", "cascade")
        ]
        self.assertTrue(any(label.startswith("xKiro") for label in sub_labels))
        self.assertTrue(any(label.startswith("OpenRouter") for label in sub_labels))
        self.assertTrue(any(label.startswith("Groq") for label in sub_labels))


if __name__ == "__main__":
    unittest.main()
