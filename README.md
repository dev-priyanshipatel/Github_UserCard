# GitHub User Card

A minimal React + Vite app that lets you search a GitHub username and instantly see a clean, card-style profile with avatar, bio, and key stats (public repos, followers, following). Built for speed and simplicity.

---

## ✨ Features

- 🔎 **Search by username** (e.g., `octocat`)
- 👤 **Profile card** with avatar, name, login, bio
- 📊 **Quick stats**: public repos • followers • following
- 🔗 Helpful links: GitHub profile, blog/website (if available)
- ⚠️ **Error handling** for invalid/empty usernames
- ⚡ Built with **React + Vite** for fast dev experience

> Data is fetched from the public GitHub API: `https://api.github.com/users/<username>`.

---

## 🧰 Tech Stack

- **React 18**
- **Vite**
- Plain **CSS** (easy to style)
- Bootsrap for styling 

---

## 📁 Project Structure

Github_UserCard/
├─ public/
│ └─ favicon.svg
├─ src/
│ ├─ components/
│ │ ├─ Searchbox.jsx
│ │ └─ UserCard.jsx
│ ├─ App.jsx
│ ├─ main.jsx
│ └─ styles.css # or index.css (depending on your file names)
├─ index.html
├─ package.json
├─ vite.config.js
└─ README.md

> Component names are based on the repository code you’ve used (`Searchbox`, `UserCard`). Adjust file names here if yours differ.

---

## 🚀 Getting Started

### 1) Clone & install

```bash
git clone https://github.com/dev-priyanshipatel/Github_UserCard.git
cd Github_UserCard
npm install

2) Run locally
npm run dev


