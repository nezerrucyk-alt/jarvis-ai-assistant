# -*- coding: utf-8 -*-
"""Сайдбар редизайну: згортання, адаптивність і пошук по розмовах."""
from __future__ import annotations

import tkinter as tk

from tests.helpers import JarvisAppEnv


class SidebarRedesignTests(JarvisAppEnv):
    def test_toggle_collapses_and_restores(self) -> None:
        app = self.make_app()
        self.assertEqual(app.sidebar.winfo_manager(), "pack")
        app._toggle_sidebar()
        self.assertEqual(app.sidebar.winfo_manager(), "")
        app._toggle_sidebar()
        self.assertEqual(app.sidebar.winfo_manager(), "pack")

    def test_narrow_window_autohides_sidebar(self) -> None:
        app = self.make_app()
        app._sidebar_user_state = None
        app._sync_sidebar_visibility(720)
        self.assertEqual(app.sidebar.winfo_manager(), "")
        app._toggle_sidebar()
        self.assertEqual(app.sidebar.winfo_manager(), "pack")

    def test_narrow_open_drawer_and_wide_returns_to_pack(self) -> None:
        app = self.make_app()
        app._sidebar_user_state = True
        app._sync_sidebar_visibility(360)
        self.assertEqual(app.sidebar.winfo_manager(), "place")
        self.assertTrue(app._sidebar_overlay)
        self.assertEqual(app.sidebar_close_bar.winfo_manager(), "pack")

        app._sync_sidebar_visibility(1240)
        self.assertEqual(app.sidebar.winfo_manager(), "pack")
        self.assertFalse(app._sidebar_overlay)
        self.assertEqual(app.sidebar_close_bar.winfo_manager(), "")

    def test_ctrl_b_shortcut_is_bound(self) -> None:
        app = self.make_app()
        self.assertTrue(app.root.bind("<Control-b>"))

    def test_customization_disable_wins_over_toggle(self) -> None:
        app = self.make_app()
        data = dict(app.customization)
        data["layout"] = dict(data["layout"])
        data["layout"]["sidebar_enabled"] = False
        app.apply_customization_data(data, persist=False)
        self.assertEqual(app.sidebar.winfo_manager(), "")
        app._toggle_sidebar()
        self.assertEqual(app.sidebar.winfo_manager(), "")

    def test_placeholder_is_not_a_query(self) -> None:
        app = self.make_app()
        self.assertEqual(app.sidebar_search_var.get(), app.tr("sidebar.search"))
        self.assertEqual(app._sidebar_query(), "")

    def test_search_filters_recent_chats(self) -> None:
        app = self.make_app()
        app.chats = [
            {
                "id": "c1",
                "title": "Roblox server reset",
                "updated": "2026-12-15T10:00:00",
                "messages": [{"who": "you", "text": "reset roblox server"}],
            },
            {
                "id": "c2",
                "title": "Morning briefing",
                "updated": "2026-12-14T10:00:00",
                "messages": [{"who": "you", "text": "weather and rates"}],
            },
        ]
        app.current_chat = app.chats[0]
        app._render_history_sidebar()

        app.sidebar_search_var.set("roblox")
        app._on_sidebar_search_key()
        buttons = [
            widget for widget in app.history_list.winfo_children()
            if isinstance(widget, tk.Button)
        ]
        self.assertEqual(len(buttons), 1)
        self.assertIn("Roblox", buttons[0].cget("text"))

    def test_search_matches_message_body(self) -> None:
        app = self.make_app()
        app.chats = [
            {
                "id": "c1",
                "title": "Ledger review",
                "updated": "2026-12-15T10:00:00",
                "messages": [{"who": "you", "text": "перевір robLOX inventory"}],
            },
            {
                "id": "c2",
                "title": "Morning briefing",
                "updated": "2026-12-14T10:00:00",
                "messages": [{"who": "you", "text": "weather and rates"}],
            },
        ]
        app.current_chat = app.chats[1]
        app._render_history_sidebar()

        app.sidebar_search_var.set("ROBLOX")
        app._on_sidebar_search_key()
        buttons = [
            widget for widget in app.history_list.winfo_children()
            if isinstance(widget, tk.Button)
        ]
        self.assertEqual(len(buttons), 1)
        self.assertIn("Ledger review", buttons[0].cget("text"))

    def test_search_empty_state_and_clear(self) -> None:
        app = self.make_app()
        app.sidebar_search_var.set("zzz-no-match")
        app._on_sidebar_search_key()
        labels = [
            widget.cget("text")
            for widget in app.history_list.winfo_children()
            if isinstance(widget, tk.Label)
        ]
        self.assertIn(app.tr("sidebar.no_results"), labels)

        app._on_sidebar_search_clear()
        self.assertEqual(app._sidebar_query(), "")
