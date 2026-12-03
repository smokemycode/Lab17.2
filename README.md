# Lab 17.2: Full-Stack Deployment

A MERN task app (from jmsv/simple-mern) deployed on Render, with MongoDB Atlas as the database.

## 🔗 Live Links
- **Frontend:** https://lab17-2-iw9j.onrender.com
- **Backend API:** https://lab17-2-iw9j.onrender.com/api/tasks

## 🛠️ How it's deployed
- Followed the dev.to guide "Deploying Your MERN Stack Application on Render"
- One Render **Web Service**, Root Directory `server`
- Build: `npm run build` (builds React, then installs server packages)
- Start: `npm start` (Express serves the API and the React build)
- Env vars on Render: `MONGODB_URI`, `CI=false`

## 🔧 Changes I made to the starter
- Moved the backend into `server/` and renamed `index.js` to `server.js`
- Converted all server code from `require()` to ES modules (`import`/`export`)
- Upgraded to Express 5 + Mongoose 9 and fixed `res.json(500, err)` → `res.status(500).json(...)`
- Added the Express code to serve `client/build` (the guide skipped it)
- Upgraded `react-scripts` 2.1.2 → 5.0.1 so React builds on modern Node
- Connected to Atlas with `MONGODB_URI` from `.env` (kept out of Git)

## 💻 Run it locally
1. Add `server/.env` with `MONGODB_URI=your_atlas_string`
2. `cd server && npm run build && npm start`
3. Open http://localhost:5000

## 💭 Reflection
- **What was hard:** The starter app was from 2018, so almost nothing worked on modern tools. It used `require()`, an old `react-scripts` that crashes on new Node, and Express 4 code that breaks in Express 5. The dev.to guide also left out the Express code that serves the React build, so I had to figure that part out. My `git add .` crashed once because `client/node_modules` wasn't in my `.gitignore`.
- **What I learned:** Deploying is more than pushing code. The server needs a build command, a start command and environment variables, because Render can't see my `.env` file. I learned how one Express server can send both the API (`/api/tasks`) and the React page from the same link, and how to check that my data really saves by looking in MongoDB Atlas.
