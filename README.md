# Expo Router sorts all routes of a layout on every navigation

The root layout has 400 screens. The app opens and closes one of them 50 times, and counts how often Expo Router sorts all 400 routes meanwhile. The order never changes, so one sort would be enough.

1. `npm install`
2. `npm run ios` or `npm run android` (Expo Go, production mode)
3. Press **Open a screen 50 times** and wait until it stops.
4. Press **Show the sorts**.

`npm run routes -- 200` makes the same app with 200 screens.
