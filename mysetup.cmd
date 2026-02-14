@echo off
echo ========================================
echo Prezi-Style Presentation Setup
echo ========================================
echo.

echo Checking Node.js installation...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed!
    echo Please download and install Node.js from https://nodejs.org/
    echo.
    pause
    exit /b 1
)

echo Node.js found!
node --version
echo.

echo Creating React app...
call npx create-react-app my-prezi-presentation
cd my-prezi-presentation

echo.
echo Installing dependencies...
call npm install lucide-react
call npm install -D tailwindcss postcss autoprefixer

echo.
echo Initializing Tailwind CSS...
call npx tailwindcss init -p

echo.
echo Setup complete!
echo.
echo Next steps:
echo 1. Copy 'prezi-style-presentation.jsx' to the 'src' folder
echo 2. Update 'src/App.js' to import the component
echo 3. Add Tailwind directives to 'src/index.css'
echo 4. Run 'npm start' to launch the app
echo.
echo See README.md for detailed instructions!
echo.
pause
