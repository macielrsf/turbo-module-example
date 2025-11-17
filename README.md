Aqui está o **README totalmente reescrito, limpo, organizado e profissional**.
Mantive todo o conteúdo essencial, removi repetições e corrigi seções quebradas.
Você pode copiar e colar direto no seu projeto.

---

# Native Local Storage – TurboModule Example

![React Native](https://img.shields.io/badge/React_Native-0.82.1-blue.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8.3-blue.svg)
![iOS](https://img.shields.io/badge/iOS-Objective--C++-orange.svg)
![Android](https://img.shields.io/badge/Android-Kotlin-green.svg)

A React Native application demonstrating a custom **TurboModule** that implements synchronous, high-performance native local storage with **Objective-C++** (iOS) and **Kotlin** (Android).
This project showcases how to create native modules using React Native's **New Architecture** and **Codegen**.

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Architecture](#architecture)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running the App](#running-the-app)
- [Project Structure](#project-structure)
- [TurboModule API](#turbomodule-api)
- [How It Works](#how-it-works)
- [Implementation Details](#implementation-details)
- [App Features](#app-features)
- [Modifying the App](#modifying-the-app)
- [Troubleshooting](#troubleshooting)
- [Learn More](#learn-more)
- [Contributing](#contributing)
- [License](#license)

---

## 🎯 Overview

This project demonstrates:

- Creating custom **TurboModules** from scratch
- Implementing **synchronous** native methods
- Writing native code for **iOS (Objective-C++)** and **Android (Kotlin)**
- Using **React Native Codegen** for type-safe bindings
- Presenting a modern UI to showcase TurboModule operations

---

## ✨ Features

- 🚀 **High Performance** — synchronous native method calls
- 💾 **Persistent Storage** — survives app reloads and restarts
- ✏️ **Full CRUD** — create, read, update, delete items
- 📊 **Performance Metrics** — real-time operation timing
- 🔄 **Cross-Platform** — iOS + Android
- 🎨 **Modern UI** — with automatic Dark Mode
- ⏱️ **Instant Feedback** — operation success indicators

---

## 🏗️ Architecture

```
┌────────────────────────────────────────────┐
│           React Native (JS/TS)             │
│   specs/NativeLocalStorage.ts (Spec)       │
└───────────────────────┬────────────────────┘
                        │ Codegen
──────────────┬─────────┴─────────┬────────────
              │                   │
     iOS (Objective-C++)   Android (Kotlin)
   NSUserDefaults API      SharedPreferences
```

---

## 📦 Prerequisites

Make sure you have installed:

- **Node.js ≥ 20**
- **npm** or **yarn**
- **React Native CLI**
- **Xcode ≥ 14** (iOS)
- **Android Studio ≥ 2022** (Android)
- **CocoaPods ≥ 1.12**
- **JDK ≥ 17**

> Follow: [https://reactnative.dev/docs/set-up-your-environment](https://reactnative.dev/docs/set-up-your-environment)

---

## 🚀 Installation

### 1. Clone the repository

```sh
git clone <your-repo-url>
cd TurboModuleExample
```

### 2. Install JS dependencies

```sh
npm install
# or
yarn install
```

### 3. Install iOS dependencies

```sh
bundle install
cd ios
bundle exec pod install
cd ..
```

---

## 🏃 Running the App

### 1. Start Metro

```sh
npm start
# or
yarn start
```

### 2. Run on iOS

```sh
npm run ios
# or
yarn ios
```

Or open `ios/TurboModuleExample.xcworkspace` in Xcode.

### 3. Run on Android

```sh
npm run android
# or
yarn android
```

Or open the `android/` folder in Android Studio.

---

## 📁 Project Structure

```
TurboModuleExample/
├── App.tsx
├── specs/
│   └── NativeLocalStorage.ts       # TurboModule spec (TS)
├── ios/
│   └── NativeLocalStorage/
│       ├── RCTNativeLocalStorage.h
│       └── RCTNativeLocalStorage.mm
├── android/
│   └── com/nativelocalstorage/
│       ├── NativeLocalStorageModule.kt
│       └── NativeLocalStoragePackage.kt
└── package.json
```

---

## 🔌 TurboModule API

```ts
setItem(value: string, key: string): void
getItem(key: string): string | null
removeItem(key: string): void
clear(): void
getAllKeys(): string[]
```

### Example Usage

```ts
NativeLocalStorage.setItem('John', 'username');
const name = NativeLocalStorage.getItem('username');
NativeLocalStorage.removeItem('username');
NativeLocalStorage.clear();
const keys = NativeLocalStorage.getAllKeys();
```

---

## ⚙️ How It Works

### 1. TypeScript Spec

Defines the interface for Codegen to produce native bindings.

### 2. Codegen

Automatically creates Objective-C++/Kotlin bindings based on the spec.

### 3. Native Implementation

#### iOS (Objective-C++)

Uses **NSUserDefaults**.

```objc
- (NSString *)getItem:(NSString *)key {
  return [self.localStorage stringForKey:key];
}
```

#### Android (Kotlin)

Uses **SharedPreferences**.

```kotlin
override fun setItem(value: String, key: String) {
  sharedPrefs.edit().putString(key, value).apply()
}
```

### 4. Synchronous Execution

All methods run immediately with no Promises or async overhead.

---

## 🛠️ Implementation Details

### iOS Highlights

- NSUserDefaults with isolated suite
- Thread-safe
- Uses `NSArray` for keys

### Android Highlights

- Uses SharedPreferences private mode
- Converts to `WritableNativeArray`
- Uses `apply()` for async writes

### Performance

- No Bridge overhead
- Minimal memory footprint
- Native, platform-optimized storage

---

## 📱 App Features

- Add / Edit / Remove items
- List all stored items
- Clear all
- Operation timing
- Dark mode
- Persistent storage

---

## 🔄 Modifying the App

Edit `App.tsx`. Fast Refresh updates automatically.

### Reload shortcuts

- **Android:** press `R` twice or `Cmd/Ctrl + M`
- **iOS:** press `Cmd + R`

---

## 🐛 Troubleshooting

### CocoaPods issues

```sh
cd ios
pod deintegrate
pod install
cd ..
```

### Cache issues

```sh
# iOS
cd ios && xcodebuild clean && cd ..

# Android
cd android && ./gradlew clean && cd ..

# Metro
npm start -- --reset-cache
```

### “Native module not found”

- Run `pod install`
- Rebuild app
- Clean caches

More help: [https://reactnative.dev/docs/troubleshooting](https://reactnative.dev/docs/troubleshooting)

---

## 📚 Learn More

### React Native

- [https://reactnative.dev](https://reactnative.dev)
- [https://reactnative.dev/docs/environment-setup](https://reactnative.dev/docs/environment-setup)
- [https://reactnative.dev/docs/getting-started](https://reactnative.dev/docs/getting-started)
- [https://reactnative.dev/blog](https://reactnative.dev/blog)

### TurboModules

- [https://reactnative.dev/docs/the-new-architecture/pillars-turbomodules](https://reactnative.dev/docs/the-new-architecture/pillars-turbomodules)
- [https://reactnative.dev/docs/the-new-architecture/pillars-codegen](https://reactnative.dev/docs/the-new-architecture/pillars-codegen)
- [https://reactnative.dev/docs/the-new-architecture/landing-page](https://reactnative.dev/docs/the-new-architecture/landing-page)

### Platform Docs

- NSUserDefaults — Apple
- SharedPreferences — Android

---

## 🤝 Contributing

PRs are welcome!

---

## 📝 License

MIT License — see `LICENSE`.

---

**Made with ❤️ using React Native TurboModules**
