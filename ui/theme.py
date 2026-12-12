# -*- coding: utf-8 -*-
"""
JARVIS ULTIMATE — UI Palette and Theme Definitions.
Unified dark design tokens with blue identity.
"""

# Core Backgrounds
BG_DARK = "#0D1117"       # Background
BG_PANEL = "#151B23"      # Surface / cards
BG_INPUT = "#1C2430"      # Elevated surface / input fields
BG_SIDEBAR = "#10151C"    # Sidebar background
BORDER = "#27303F"        # Subtle dark gray borders

# Accent Colors (Jarvis Blue Identity)
ACCENT = "#3185FF"        # Primary blue accent
ACCENT_HOVER = "#55A6FF"  # Accent hover
ACCENT_DEEP = "#1D4E96"   # Deep blue surface / subtle border
ACCENT_MUTED = "#16263E"  # Muted blue highlight
ACCENT_FG = "#0D1117"     # High-contrast foreground on accent buttons

# Legacy aliases preserved for modular v2 widget imports
RED_ACCENT = ACCENT
RED_GLOW = ACCENT_HOVER
RED_DEEP = ACCENT_DEEP
RED_MUTED = ACCENT_MUTED

# Status Indicators
CYAN_STATUS = "#55A6FF"   # Info / ready / network
GOLD_WARN = "#F5B841"     # Warning / requires approval
GREEN_OK = "#3FB97C"      # Success / online
GRAY_INACTIVE = "#4B5563" # Inactive / offline

# Typography Colors
TEXT_PRIMARY = "#F1F5F9"  # Crisp off-white
TEXT_MUTED = "#929EAD"    # Soft secondary gray
TEXT_DIM = "#64748B"      # Hints and timestamps

# Fonts
FONT_TITLE = ("Segoe UI", 14, "bold")
FONT_SUBTITLE = ("Segoe UI", 11, "bold")
FONT_BODY = ("Segoe UI", 10)
FONT_MONO = ("Consolas", 9)
FONT_BADGE = ("Segoe UI", 8, "bold")
