# Drunk Captain 🎮

## 📌 Project Overview
**Drunk Captain** is a browser-based adventure game developed as part of a Multimedia Technology project. The game features multiple levels, interactive gameplay mechanics, and visual effects that simulate different levels of drunkenness.

The core logic is implemented in `index.js`, which handles game state management, rendering, physics, and user interaction.

---

## 🧠 Core Functionality

### Game Initialization
- `setup()`: Initializes the game canvas and sets the initial state.
- `resetGame()`: Resets score and reloads obstacles, platforms, and collectibles.

### Game Rendering & Logic
- `updateGame()`: Updates game state per frame (gravity, movement, collisions).
- `drawGame()`: Renders all game elements including player, platforms, and score.

### Levels
- `setupLevel1()`, `setupLevel2()`, `setupLevel3()`: Create different levels with platforms, obstacles, walls, and collectibles.

### Navigation
- `nextLevel()`: Moves to the next level or shows victory screen.
- `previousLevel()`: Returns to the previous level.

---

## 🍻 Drunkenness Effects

- `applyTipsyEffects()`: Slight tilt effect.
- `applyBuzzedEffects()`: Medium tilt effect.
- `applyWastedEffects()`: Strong tilt effect.

These effects dynamically alter the player's visual perception, increasing game difficulty.

---

## 🎮 User Interface

- `drawEntryScreen()`: Main menu with:
  - Story Mode
  - Freeplay
  - Creators Page
- `drawButton()`: Handles UI button interactions.
- `keyPressed()`: Detects ENTER key to restart after Game Over.

---

## ⚙️ Dynamic Elements

- `updateMovingPlatforms()`: Updates moving platforms.
- `updateDangerousPlatforms()`: Increases danger levels over time.

---

## 👨‍💻 Authors

- Antonios Rousettos
- Nikolaos Marios Fountas

---

## 🚀 Installation & Execution

To run the game locally:

```bash
python -m http.server 8000


