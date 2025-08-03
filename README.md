# Trepo

A modern Expo + React Native app starter with NativeWind (Tailwind CSS for React Native), TypeScript, and custom theming support.

## Features

- **Expo** for fast development and cross-platform support
- **React Native** for building native mobile apps
- **NativeWind** for Tailwind CSS utility classes in React Native
- **TypeScript** for type safety
- **Custom Themed Components** for easy dark/light mode
- **Pre-configured navigation** with tabs and modals
- **Global CSS** support for web

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/)
- [Yarn](https://yarnpkg.com/) or [npm](https://www.npmjs.com/)
- [Expo CLI](https://docs.expo.dev/get-started/installation/)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/trepo-inc/trepo.git
   cd trepo
   ```
2. Install dependencies:
   ```bash
   yarn install
   # or
   npm install
   ```
3. Start the development server:
   ```bash
   yarn start
   # or
   npm run start
   ```

## Project Structure

```
app/                # App entry and navigation
  _layout.tsx       # Main layout
  (tabs)/           # Tab navigation screens
components/         # Reusable UI components
constants/          # App-wide constants
assets/             # Images and fonts
```

## Styling
- Uses [NativeWind](https://www.nativewind.dev/) for Tailwind CSS classes in React Native.
- Global CSS for web support.

## Theming
- Custom `Themed` components for light/dark mode.
- Easily extendable for your own theme logic.

## Scripts
- `yarn start` — Start Expo development server
- `yarn android` — Run on Android device/emulator
- `yarn ios` — Run on iOS simulator
- `yarn web` — Run on web
