# Prezi-Style Interactive Presentation

A beautiful, interactive presentation tool inspired by Prezi's signature zooming canvas interface. Create engaging presentations with smooth animations, spatial navigation, and dynamic content flow.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![React](https://img.shields.io/badge/react-18.x-61dafb.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

## 🎯 Features

- **Zooming Canvas Navigation** - Smooth transitions between slides with dynamic scaling
- **Spatial Layout** - Position slides anywhere in 2D space for a unique "iceberg view"
- **Animated Pointers** - Bullet points cascade from top to bottom as you navigate
- **Auto-Play Mode** - Automatic presentation mode with configurable timing
- **Keyboard Navigation** - Arrow keys and spacebar support
- **Interactive Controls** - Click, zoom, and navigate with ease
- **Customizable Themes** - Beautiful gradient backgrounds for each slide

---

## 📋 Table of Contents

1. [Installation](#installation)
2. [Quick Start](#quick-start)
3. [How to Use](#how-to-use)
4. [Customization](#customization)
5. [Keyboard Shortcuts](#keyboard-shortcuts)
6. [Troubleshooting](#troubleshooting)
7. [Advanced Usage](#advanced-usage)

---

## 🚀 Installation

### Prerequisites

Before you begin, ensure you have the following installed on your laptop:

- **Node.js** (version 16.x or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- A code editor (VS Code, Sublime Text, etc.)

### Step 1: Check Node.js Installation

Open your terminal/command prompt and run:

```bash
node --version
npm --version
```

You should see version numbers. If not, install Node.js first.

### Step 2: Create a New React Project

```bash
# Using Create React App
npx create-react-app my-prezi-presentation

# Navigate into the project folder
cd my-prezi-presentation
```

### Step 3: Install Required Dependencies

```bash
# Install Lucide React for icons
npm install lucide-react

# Or if you use yarn
yarn add lucide-react
```

### Step 4: Add Tailwind CSS (for styling)

```bash
# Install Tailwind CSS
npm install -D tailwindcss postcss autoprefixer

# Initialize Tailwind
npx tailwindcss init -p
```

### Step 5: Configure Tailwind CSS

**Edit `tailwind.config.js`:**

```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

**Edit `src/index.css`:**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

### Step 6: Add the Presentation Component

1. Copy the `prezi-style-presentation.jsx` file into your `src` folder
2. Rename it to `PreziPresentation.jsx` (optional, for consistency)

### Step 7: Update App.js

**Edit `src/App.js`:**

```javascript
import React from 'react';
import PreziStylePresentation from './prezi-style-presentation';
// or './PreziPresentation' if you renamed it

function App() {
  return (
    <div className="App">
      <PreziStylePresentation />
    </div>
  );
}

export default App;
```

### Step 8: Run the Application

```bash
npm start
```

Your presentation will open in your browser at `http://localhost:3000`

---

## ⚡ Quick Start

Once the application is running:

1. **Navigate** - Click the arrow buttons or use keyboard arrows
2. **Auto-play** - Click the play button to start automatic slideshow
3. **Zoom** - Use the zoom controls in the top-right corner
4. **Jump to Slide** - Click any slide in the navigation panel (top-left)
5. **Click Slides** - Click any visible slide to zoom to it

---

## 📖 How to Use

### Basic Navigation

#### Using Mouse/Click
- **Next Slide**: Click the right arrow button (bottom center)
- **Previous Slide**: Click the left arrow button (bottom center)
- **Jump to Slide**: Click any slide card in the navigation panel (top-left)
- **Direct Navigation**: Click any visible slide on the canvas

#### Using Keyboard
- **→ (Right Arrow)**: Next slide
- **← (Left Arrow)**: Previous slide
- **Spacebar**: Next slide

### Auto-Play Presentation

1. Click the **Play** button (▶) in the bottom control bar
2. The presentation will automatically advance every 4 seconds
3. Click the **Pause** button (⏸) to stop auto-play

### Zoom Controls

Located in the top-right corner:
- **+** : Zoom in (enlarge view)
- **−** : Zoom out (shrink view)
- **⛶** : Reset view (return to home position)

### Navigation Panel

The left sidebar shows all slides:
- **Blue highlight** indicates the current slide
- Click any slide title to jump directly to it
- Shows slide number and title for easy reference

---

## 🎨 Customization

### Adding Your Own Content

Open `prezi-style-presentation.jsx` and find the `slides` array (around line 13):

```javascript
const slides = [
  {
    id: 0,
    title: "Your Slide Title",
    content: "Your main content here",
    position: { x: 0, y: 0 },        // X and Y coordinates
    scale: 1,                         // Zoom level (0.5 to 2)
    color: "from-blue-500 to-purple-600",  // Gradient colors
    pointers: [
      "First point",
      "Second point",
      "Third point"
    ]
  },
  // Add more slides...
];
```

### Customization Options

#### 1. **Slide Position** (`position`)
- Controls where the slide appears in 2D space
- `x: 0, y: 0` is the center
- Positive x moves right, negative x moves left
- Positive y moves down, negative y moves up

```javascript
position: { x: 800, y: -200 }  // Right and up
position: { x: -600, y: 400 }  // Left and down
```

#### 2. **Slide Scale** (`scale`)
- Controls the zoom level when viewing this slide
- Range: 0.5 (zoomed out) to 2 (zoomed in)
- Default: 1 (normal size)

```javascript
scale: 1.2    // Slightly zoomed in
scale: 0.8    // Slightly zoomed out
```

#### 3. **Color Gradients** (`color`)
- Uses Tailwind CSS gradient classes
- Format: `from-{color}-{shade} to-{color}-{shade}`

**Available color combinations:**
```javascript
"from-blue-500 to-purple-600"    // Blue to purple
"from-green-500 to-teal-600"     // Green to teal
"from-orange-500 to-red-600"     // Orange to red
"from-pink-500 to-rose-600"      // Pink to rose
"from-indigo-500 to-blue-600"    // Indigo to blue
"from-yellow-500 to-orange-600"  // Yellow to orange
```

#### 4. **Pointers/Bullets** (`pointers`)
- Array of text strings
- Each appears with a cascading animation
- Appears from top to bottom with 0.2s delay between each

```javascript
pointers: [
  "First key point",
  "Second important detail",
  "Third takeaway"
]
```

### Example: Creating a 3-Slide Presentation

```javascript
const slides = [
  {
    id: 0,
    title: "Introduction",
    content: "Welcome to My Presentation",
    position: { x: 0, y: 0 },
    scale: 1,
    color: "from-blue-500 to-purple-600",
    pointers: [
      "Today's agenda",
      "What we'll cover",
      "Expected outcomes"
    ]
  },
  {
    id: 1,
    title: "Main Topic",
    content: "Deep Dive into the Subject",
    position: { x: 700, y: -300 },
    scale: 1.2,
    color: "from-green-500 to-teal-600",
    pointers: [
      "Core concepts explained",
      "Real-world examples",
      "Best practices"
    ]
  },
  {
    id: 2,
    title: "Conclusion",
    content: "Summary & Next Steps",
    position: { x: -700, y: 400 },
    scale: 0.9,
    color: "from-orange-500 to-red-600",
    pointers: [
      "Key takeaways",
      "Action items",
      "Thank you!"
    ]
  }
];
```

### Adjusting Auto-Play Speed

Find this line (around line 54):

```javascript
}, 4000);  // 4000 milliseconds = 4 seconds
```

Change the number to adjust timing:
- `3000` = 3 seconds per slide
- `5000` = 5 seconds per slide
- `10000` = 10 seconds per slide

---

## ⌨️ Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `→` (Right Arrow) | Next slide |
| `←` (Left Arrow) | Previous slide |
| `Space` | Next slide |

---

## 🔧 Troubleshooting

### Issue: "npm: command not found"
**Solution**: Install Node.js from [nodejs.org](https://nodejs.org/)

### Issue: Blank screen after running
**Solutions**:
1. Check browser console for errors (F12)
2. Ensure all dependencies are installed: `npm install`
3. Clear cache and restart: `npm start`

### Issue: Styles not appearing
**Solutions**:
1. Verify Tailwind CSS is configured correctly
2. Check that `@tailwind` directives are in `src/index.css`
3. Restart the development server

### Issue: Slides not animating smoothly
**Solutions**:
1. Close other heavy applications
2. Try a different browser (Chrome recommended)
3. Reduce the number of slides

### Issue: Cannot find module 'lucide-react'
**Solution**: Install the dependency:
```bash
npm install lucide-react
```

---

## 🎓 Advanced Usage

### Changing Animation Duration

Find this line (around line 124):

```javascript
className="absolute inset-0 transition-transform duration-1000 ease-in-out"
```

Change `duration-1000` to:
- `duration-500` - Faster (0.5 seconds)
- `duration-1500` - Slower (1.5 seconds)
- `duration-2000` - Very slow (2 seconds)

### Adding More Slides

Simply copy a slide object and modify it:

```javascript
{
  id: 5,  // Make sure ID is unique
  title: "New Slide",
  content: "New content",
  position: { x: 1000, y: 0 },
  scale: 1,
  color: "from-cyan-500 to-blue-600",
  pointers: ["Point 1", "Point 2"]
}
```

### Removing the Navigation Panel

Comment out or delete lines 258-281 (the left sidebar section)

### Customizing Canvas Background

Find line 115 and change the background:

```javascript
<div className="w-full h-screen bg-gray-900 overflow-hidden relative">
```

Change `bg-gray-900` to:
- `bg-black` - Pure black
- `bg-slate-800` - Dark slate
- `bg-gradient-to-br from-purple-900 to-blue-900` - Gradient background

---

## 📦 Project Structure

```
my-prezi-presentation/
├── node_modules/
├── public/
├── src/
│   ├── prezi-style-presentation.jsx  ← Main component
│   ├── App.js                         ← App entry point
│   ├── index.css                      ← Tailwind imports
│   └── index.js
├── package.json
├── tailwind.config.js
└── README.md
```

---

## 🎬 Usage Tips

### For Best Results:

1. **Keep It Simple**: 5-7 slides work best
2. **Spatial Layout**: Place related slides near each other
3. **Contrast**: Use different colors for different topics
4. **Brevity**: Keep pointers short and punchy (5-8 words max)
5. **Rehearse**: Practice navigating before presenting

### Presentation Flow Ideas:

**Linear Flow**: Place slides in a line (left to right or top to bottom)
```
Slide 1 → Slide 2 → Slide 3 → Slide 4
```

**Circular Flow**: Arrange slides in a circle
```
     Slide 2
Slide 1   Slide 3
     Slide 4
```

**Hub and Spoke**: Central topic with details around it
```
    Detail 1
       |
Detail 2 - Main Topic - Detail 3
       |
    Detail 4
```

---

## 📝 License

MIT License - Feel free to use and modify for your presentations!

---

## 🤝 Support

If you encounter issues:
1. Check the [Troubleshooting](#troubleshooting) section
2. Verify all installation steps were completed
3. Ensure Node.js and npm are up to date

---

## 🎉 You're Ready!

You now have everything you need to create stunning Prezi-style presentations. Start customizing your slides and impress your audience!

**Happy Presenting! 🚀**
