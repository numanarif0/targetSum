# Target Sum

**A falling-block number puzzle for Android, iOS and the web.** Numbered blocks drop onto the board; pick a straight line of neighbouring blocks whose values add up to the target before the board fills up.

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![React Native](https://img.shields.io/badge/React%20Native%200.81-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo%2054-000020?style=flat-square&logo=expo&logoColor=white)

---

## How to play

- Select **2 to 4 adjacent blocks in a straight line** (horizontal, vertical or diagonal) whose sum equals the target.
- A correct selection clears the blocks, the blocks above fall down, and you score points.
- Higher numbers are worth more: a 1 gives 1 point, a 9 gives 20.
- Three wrong answers trigger a **penalty**: a new block drops into every column.
- The game ends when the board overflows, and your score goes to the leaderboard.

## Features

- **Always solvable targets:** a depth-first search over the board picks a target that at least one valid line can reach
- **Rising difficulty:** the drop interval shrinks from 5 seconds to 1 second as the score grows
- **Path validation:** only connected straight lines are accepted
- **Local leaderboard** stored on the device with AsyncStorage
- **Cross-platform:** Android, iOS and web through Expo and react-native-web

## Project structure

```
targetSum/
├── App.tsx              # Screen routing: home, game, leaderboard
├── index.ts             # Entry point
├── src/
│   ├── screens/         # HomeScreen, GameScreen, LeaderboardScreen
│   ├── components/      # OneBlock
│   └── utils/
│       ├── gameLogic.ts # Scoring, adjacency, line check, target search, speed
│       └── storage.ts   # Leaderboard persistence
└── assets/
```

## Getting started

**Requirements:** Node.js with npm.

```bash
npm install
npm start          # Expo dev server
npm run android    # or: npm run ios, npm run web
```

To play on a phone, install **Expo Go** and scan the QR code shown in the terminal.

## Team

Developed by [@numanarif0](https://github.com/numanarif0) and [@UTQcloud](https://github.com/UTQcloud).
