# Complex Numbers Web Examination Application

An interactive, premium single-page web application designed for examining complex number mathematical concepts. It features structured diagnostic breakdowns and automated score tracking.

## Live Demo & GitHub Pages Hosting
You can easily host this quiz online for free. To set up **GitHub Pages**:
1. Go to your GitHub repository: `https://github.com/Ahmedfahmy7755/ruinai18plus`
2. Click on the **Settings** tab.
3. Scroll down to the **Pages** menu on the left sidebar.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Choose your main branch (e.g. `main` or `master`) and folder (`/ (root)`).
6. Click **Save**.
7. In a few minutes, your site will be live at `https://ahmedfahmy7755.github.io/ruinai18plus/`

---

## Features

- **Double-Category Curriculum**:
  - **Part One (Questions 1-25)**: True/False questions (1 point each).
  - **Part Two (Questions 26-50)**: Multiple Choice questions (3 points each).
- **Interactive Question Control**: A sidebar panel allows test-takers to immediately see which questions they've completed, jump to any question, and review their work.
- **Immediate Diagnostic Explanations**: When a user selects an answer, the app locks in the response, shows whether they got it correct or incorrect, and displays the mathematical reasoning.
- **LaTeX Math Rendering**: Equations (e.g. polar forms, moduli, complex variables) are rendered using KaTeX via CDN.
- **Sleek Premium Design**: Custom slate dark theme with glassmorphism card styles, smooth hover transitions, and progress ring animations.
- **State Persistence**: Progress is automatically saved to the browser's `localStorage` so a page refresh does not erase a test session.

---

## Running Locally

To run the application locally without any build pipelines:
1. Clone the repository.
2. Open `index.html` directly in any modern web browser.
3. Alternatively, run a local development server in the repository directory:
   - **VS Code**: Install the *Live Server* extension, right-click `index.html`, and select *Open with Live Server*.
   - **Python**: Run `python -m http.server 8000` in the directory, then open `http://localhost:8000` in your browser.
   - **Node.js / npm**: Run `npx serve` in the folder.
