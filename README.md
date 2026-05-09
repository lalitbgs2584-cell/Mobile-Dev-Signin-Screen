# React Native Sign In Assignment

This project is a React Native sign-in screen built with Expo and Expo Router. It recreates a clean mobile authentication UI with a centered brand mark, email and password inputs, a prominent sign-in button, and social login icons.

## App Preview

![Sign in screen](assets/screenshots/sign-in-screen.jpeg)

## Features

- Mobile-first sign-in screen built with React Native components
- Safe area and keyboard-aware layout for better form usability
- Email and password inputs with Ionicons-based field icons
- Social sign-in icon row for Facebook, Google, and Instagram
- Simple sign-in button interaction with success feedback

## Tech Stack

- React Native
- Expo
- Expo Router
- TypeScript
- React Native Safe Area Context
- Expo Vector Icons / Ionicons

## Project Structure

```text
src/
  app/
    _layout.tsx
    index.tsx
assets/
  logo.png
  screenshots/
    sign-in-screen.jpeg
```

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Start the Expo development server:

```bash
npm start
```

3. Run the app on a device or emulator:

```bash
npm run android
```

You can also use:

```bash
npm run ios
npm run web
```

## Main Screen

The main UI lives in `src/app/index.tsx` and uses `SafeAreaView`, `KeyboardAvoidingView`, and `ScrollView` to keep the form accessible across different screen sizes and keyboard states.
