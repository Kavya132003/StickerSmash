# StickerSmash 😎

A small app for adding emoji stickers to your photos. It runs on Android and in the browser from the same code.

## What you can do

- Choose a photo from your device
- Add as many stickers as you like
- Drag a sticker anywhere on the photo
- Double-tap a sticker to make it bigger or smaller
- Save the picture to your gallery, or download it in the browser

## Built with

- Expo SDK 58, React Native and TypeScript
- Expo Router for the Home and About tabs
- Gesture Handler and Reanimated for dragging and resizing
- React Native View Shot and Expo Media Library for saving
- Maestro for testing

## Run it yourself

```bash
git clone https://github.com/Kavya132003/StickerSmash.git
cd StickerSmash
npm install
npx expo start
```

Press `w` to open it in the browser, or scan the QR code with Expo Go on your phone.

## Tests

The `maestro` folder has two UI tests that use the app like a person would:

- `about-tab.yaml` opens the About tab and comes back
- `add-sticker.yaml` adds a crown sticker and checks that it appears

To run them, start the app, open the folder in [Maestro Studio](https://maestro.dev), choose the Chromium browser and click Run Test.

## What I changed from the tutorial

I started with the official [Expo tutorial](https://docs.expo.dev/tutorial/introduction/) and made two changes of my own:

- **Many stickers:** the tutorial allows one sticker, so I changed it to a list.
- **A layout fix:** a Maestro test showed that a button was cut off on short browser windows, so I made the photo shorter on the web.

Made by Kavya