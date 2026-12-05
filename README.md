# Fuel Tracker launcher

A small page that gives the Fuel Tracker web app its own icon on a phone's home screen.
Apps Script pages always show Google's icon, so the home screen shortcut points here and this page opens the app.

- `/` – open the app, or follow the steps to add the icon.
- `/?app=1` – what the home screen icon opens: it goes straight to the app.
- `/add/` – a second icon, **Add fill-up**, that opens the app straight to the new fill-up form (`exec?add=1`).
- `/poker-app/` – Poker Tracker: one app with three ways to play — one phone passed around (offline), an iPad table where everyone taps their own seat (offline), or an iPad table with each player on their own phone (online, Firebase). `/poker/`, `/poker-table/` and `/poker-live/` redirect here. Bundles qrcode-generator (MIT) and the Firebase JS SDK (Apache-2.0).
