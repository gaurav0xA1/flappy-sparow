# 🐦 Flappy Sparrow

A mobile-first, responsive Flappy Bird clone featuring a sparrow navigating through banana obstacles. Optimized for desktop, mobile, and smartwatch devices!

[![Live Demo](https://img.shields.io/badge/demo-live-brightgreen)](https://gaurav0xA1.github.io/flappy-sparrow)
[![React](https://img.shields.io/badge/React-18.2.0-blue)](https://reactjs.org/)
[![License](https://img.shields.io/badge/license-MIT-green)](LICENSE)

## ✨ Features

- 🎮 Classic Flappy Bird gameplay with custom graphics
- 🐦 Sparrow character with custom sprite
- 🍌 Banana-themed obstacles
- 🎵 Dynamic background music with intro theme
- 🔊 Mute/Unmute controls
- 📱 Fully responsive (Desktop, Mobile, Smartwatch)
- 🎯 Score tracking
- 💥 Collision detection with sound effects
- ⚡ Smooth 60 FPS gameplay

## 🎮 Controls

- **Desktop**: Click anywhere or press **Spacebar** to jump
- **Mobile/Touch**: Tap anywhere on screen to jump
- **Sound**: Use mute button in intro screen

## 📱 Device Compatibility

- 💻 **Desktop**: Full-size gameplay (1920x1080+)
- 📱 **Mobile/Tablet**: Optimized for phones (768px and below)
- ⌚ **Smartwatch**: Specially optimized for watches (<300px)

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/gaurav0xA1/flappy-sparrow.git
cd flappy-sparrow
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to play!

## 🏗️ Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## 🌐 Deployment

### Deploy to GitHub Pages

1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Add to `package.json`:
```json
"homepage": "https://gaurav0xA1.github.io/flappy-sparrow",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d build"
}
```

3. Deploy:
```bash
npm run deploy
```

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

### Deploy to Netlify

1. Build the project: `npm run build`
2. Drag and drop the `build` folder to [Netlify](https://app.netlify.com)

## 📁 Project Structure

```
flappy-sparrow/
├── public/
│   └── index.html
├── src/
│   ├── App.js          # Main game logic
│   ├── App.css         # Styles and responsive design
│   ├── sparrow.png     # Sparrow character sprite
│   ├── banana.svg      # Banana obstacle graphic
│   ├── sparrow.mp3     # Collision sound effect
│   ├── intro.mp3       # Intro music
│   ├── intro-bgm.mp3   # Intro background music
│   └── bhag-bgm.mp3    # Game background music
└── package.json
```

## 🎨 Customization

### Adjust Difficulty
Edit responsive values in `App.js`:
```javascript
PIPE_SPEED: 3,      // Increase for faster gameplay
PIPE_SPACING: 320,  // Decrease for more obstacles
PIPE_GAP: 250,      // Decrease for harder difficulty
```

### Change Theme
Modify colors in `App.css`:
```css
.game-area {
  background: linear-gradient(...); /* Sky and ground colors */
}

.pipe {
  background: linear-gradient(...); /* Obstacle colors */
}
```

## 🎵 Audio Credits

- Custom sound effects and music included
- All audio files are in the `src` directory

## 🐛 Known Issues

- Audio autoplay may be blocked on some browsers (use mute button)
- Performance may vary on older devices

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Gaurav** - [@gaurav0xA1](https://github.com/gaurav0xA1)

## 🙏 Acknowledgments

- Inspired by the classic Flappy Bird game
- Built with React
- Optimized for mobile and smartwatch devices

---

⭐ Star this repo if you enjoyed the game!
