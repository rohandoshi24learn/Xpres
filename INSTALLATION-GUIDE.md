# INSTALLATION GUIDE - Step by Step

## For Complete Beginners

This guide will walk you through every step to get your Prezi-style presentation running.

---

## STEP 1: Install Node.js

### Windows:
1. Go to https://nodejs.org/
2. Download the "LTS" (Long Term Support) version
3. Run the installer (.msi file)
4. Keep clicking "Next" with default settings
5. Click "Install"
6. Wait for installation to complete
7. Click "Finish"

### Mac:
1. Go to https://nodejs.org/
2. Download the "LTS" version for macOS
3. Open the downloaded .pkg file
4. Follow the installation wizard
5. Enter your password when prompted
6. Click "Install Software"

### Linux (Ubuntu/Debian):
```bash
sudo apt update
sudo apt install nodejs npm
```

---

## STEP 2: Verify Installation

### Open Terminal/Command Prompt:

**Windows:**
- Press `Windows Key + R`
- Type `cmd` and press Enter

**Mac:**
- Press `Command + Space`
- Type "Terminal" and press Enter

**Linux:**
- Press `Ctrl + Alt + T`

### Check Node.js:
Type this command and press Enter:
```bash
node --version
```

You should see something like: `v18.17.0` or similar

### Check npm:
Type this command and press Enter:
```bash
npm --version
```

You should see something like: `9.6.7` or similar

✅ If you see version numbers, you're ready to proceed!
❌ If you see "command not found", go back to Step 1

---

## STEP 3: Create Your Project

### Open Terminal/Command Prompt (if not already open)

### Navigate to where you want to create the project:

**Example - Create in Documents folder:**

Windows:
```bash
cd Documents
```

Mac/Linux:
```bash
cd ~/Documents
```

### Create the React app:
```bash
npx create-react-app my-prezi-presentation
```

⏳ **This will take 2-5 minutes**. Wait until you see "Happy hacking!"

### Enter the project folder:
```bash
cd my-prezi-presentation
```

---

## STEP 4: Install Required Packages

Type these commands one by one:

```bash
npm install lucide-react
```

Wait for it to finish, then:

```bash
npm install -D tailwindcss postcss autoprefixer
```

Wait for it to finish, then:

```bash
npx tailwindcss init -p
```

---

## STEP 5: Configure Tailwind CSS

### Open the project in a code editor

**Option 1 - VS Code (Recommended):**
1. Download VS Code from https://code.visualstudio.com/
2. Install it
3. Open VS Code
4. Click "File" → "Open Folder"
5. Navigate to `Documents/my-prezi-presentation`
6. Click "Select Folder"

**Option 2 - Any text editor:**
- Use Notepad++, Sublime Text, or any code editor

### Edit tailwind.config.js

1. Open the file `tailwind.config.js`
2. Replace everything with:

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

3. Save the file (Ctrl+S or Cmd+S)

### Edit src/index.css

1. Open the file `src/index.css`
2. Delete everything in the file
3. Replace with these three lines:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

4. Save the file

---

## STEP 6: Add the Presentation Component

### Copy the presentation file

1. Locate the file `prezi-style-presentation.jsx` (that I provided)
2. Copy it into the `src` folder of your project

**Full path should be:**
`my-prezi-presentation/src/prezi-style-presentation.jsx`

---

## STEP 7: Update App.js

1. Open the file `src/App.js`
2. Delete everything in the file
3. Replace with:

```javascript
import React from 'react';
import PreziStylePresentation from './prezi-style-presentation';

function App() {
  return (
    <div className="App">
      <PreziStylePresentation />
    </div>
  );
}

export default App;
```

4. Save the file

---

## STEP 8: Run Your Presentation!

### In Terminal/Command Prompt, type:

```bash
npm start
```

⏳ **Wait 10-30 seconds**

Your browser should automatically open to `http://localhost:3000`

🎉 **You should see your presentation!**

---

## STEP 9: Stop the Application

When you're done presenting:

1. Go back to Terminal/Command Prompt
2. Press `Ctrl + C` (Windows/Linux) or `Cmd + C` (Mac)
3. Type `Y` and press Enter if asked to confirm

---

## STEP 10: Run Again Later

### To run your presentation again:

1. Open Terminal/Command Prompt
2. Navigate to your project:
   ```bash
   cd Documents/my-prezi-presentation
   ```
3. Run:
   ```bash
   npm start
   ```

---

## Common Errors and Solutions

### Error: "npm: command not found"
**Solution:** Node.js is not installed. Go back to Step 1.

### Error: "Port 3000 is already in use"
**Solution:** 
- Stop other apps using port 3000, OR
- Run: `npm start` and when asked, type `Y` to run on a different port

### Error: White/blank screen
**Solution:**
1. Press F12 in your browser
2. Look for red error messages
3. Usually means a file wasn't copied correctly - recheck Step 6 and 7

### Error: "Module not found: Can't resolve 'lucide-react'"
**Solution:**
```bash
npm install lucide-react
```

### Error: Styles not showing
**Solution:**
- Verify Step 5 was done correctly
- Make sure `src/index.css` has the three `@tailwind` lines
- Restart: Stop the app (Ctrl+C) and run `npm start` again

---

## Folder Structure Explained

```
my-prezi-presentation/
├── node_modules/           ← All installed packages (don't touch)
├── public/                 ← Public files (don't need to modify)
├── src/
│   ├── prezi-style-presentation.jsx  ← Main component (EDIT THIS)
│   ├── App.js              ← App setup (already edited)
│   ├── index.css           ← Styles (already edited)
│   └── index.js            ← Entry point (don't touch)
├── package.json            ← Project info (don't touch)
├── tailwind.config.js      ← Tailwind setup (already edited)
└── README.md               ← Documentation
```

**Files you'll customize:**
- `src/prezi-style-presentation.jsx` - Your slides and content

**Files you've already set up:**
- `src/App.js` - Done in Step 7
- `src/index.css` - Done in Step 5
- `tailwind.config.js` - Done in Step 5

---

## Next Steps - Customizing Your Presentation

See the main README.md file, section "Customization" for:
- How to change slide content
- How to add more slides
- How to change colors
- How to adjust positions

---

## Video Tutorial (Steps)

If you prefer video, search YouTube for:
- "How to install Node.js"
- "Create React App tutorial"
- "React beginner setup"

---

## Need Help?

If you're stuck:
1. Read the error message carefully
2. Check which step you're on
3. Make sure you didn't skip any steps
4. Try restarting your computer and starting from Step 3

---

## Congratulations! 🎉

You've successfully set up your Prezi-style presentation!

**Remember:**
- `npm start` - To run your presentation
- `Ctrl+C` - To stop it
- Edit `src/prezi-style-presentation.jsx` to customize your slides

**Happy presenting!** 🚀
