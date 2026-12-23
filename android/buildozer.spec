[app]
title = JARVIS
package.name = jarvis
package.domain = org.jarvisassistant
source.dir = .
source.include_exts = py,png,jpg,kv,atlas
version = 2.8.1
requirements = python3,kivy
orientation = portrait
fullscreen = 0
android.permissions = INTERNET
android.api = 35
android.minapi = 23
android.archs = arm64-v8a, armeabi-v7a
android.accept_sdk_license = True
# Buildozer 1.6.0 picks invalid preview build-tools ids; CI preinstalls stable
# SDK packages and skips Buildozer's SDK update/install step.
# See https://github.com/kivy/buildozer/issues/2067
android.skip_update = True
android.release_artifact = apk
[buildozer]
log_level = 2
warn_on_root = 1
