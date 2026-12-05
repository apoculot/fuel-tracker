# Fuel Tracker launcher

A small page that gives the Fuel Tracker web app its own icon on a phone's home screen.
Apps Script pages always show Google's icon, so the home screen shortcut points here and this page opens the app.

- `/` – open the app, or follow the steps to add the icon.
- `/?app=1` – what the home screen icon opens: it goes straight to the app.
- `/add/` – a second icon, **Add fill-up**, that opens the app straight to the new fill-up form (`exec?add=1`).
- `/poker/` – Poker Points Tracker: a separate offline app that tracks points, turns and the pot for a poker game played with real cards. Add it to the home screen and it works without internet.
- `/poker-table/` – Poker Table: the iPad version of the poker tracker, with players seated around an oval table, the pot in the middle and a set number of rounds.
- `/poker-live/` – Poker Live: the online version. The iPad shows the table and each player plays from their own phone (join by QR code or table code). Needs internet; uses Firebase Realtime Database. Bundles qrcode-generator (MIT) and the Firebase JS SDK (Apache-2.0).
