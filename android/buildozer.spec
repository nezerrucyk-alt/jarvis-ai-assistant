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
# Python 3.14 in python-for-android uses preadv/pwritev, which Android NDK
# provides only from API 24 / Android 7.0 (also Buildozer 1.6.0's default).
android.minapi = 24
android.archs = arm64-v8a, armeabi-v7a
android.accept_sdk_license = True
# Buildozer 1.6.0 picks invalid preview build-tools ids; CI preinstalls stable
# SDK packages and skips Buildozer's SDK update/install step.
# See https://github.com/kivy/buildozer/issues/2067
android.skip_update = True
# Buildozer's default p4a master predates Android platform tags in the pip
# install step, so Android-tagged wheels like charset-normalizer are rejected.
# Pin the tested develop commit whose p4a CI builds sdl2 apps (Kivy 2.3.2).
p4a.branch = develop
p4a.commit = bb42398b3eb7cf4d8c156b0612d98dd46e76e43b
android.release_artifact = apk
[buildozer]
log_level = 2
warn_on_root = 1
