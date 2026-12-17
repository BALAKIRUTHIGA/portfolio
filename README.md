# Bala Kiruthiga M: Full-Stack Portfolio (React + Node.js + MySQL)

- Frontend: React (Vite) in `client/`
- Backend: Node.js + Express in `server/`
- Database: MySQL (`schema.sql`). Projects and skills load from MySQL; contact messages are saved to MySQL.

## Run on your laptop
1. Install Node.js (LTS) and MySQL.
2. `mysql -u root -p < schema.sql`
3. Copy `.env.example` to `.env` and put your MySQL password in it.
4. `npm install`
5. `npm run build`   (installs and builds the React app)
6. `npm start`  then open http://localhost:3000

## Develop with live reload
Terminal 1: `npm run server`   Terminal 2: `npm run client`  then open http://localhost:5173

## Photo and resume
- Photo: `client/public/images/profile.jpg` (without it, "BK" shows)
- Resume: `client/public/resume.pdf` (the button appears automatically)
Run `npm run build` again after adding them.

## Edit projects and skills
Change the INSERT lines in `schema.sql` (add GitHub and live links) and run step 2 again.

## Deploy (free)
Netlify and Vercel static hosting cannot run Express + MySQL, so:
1. Create a free cloud MySQL database (Aiven or TiDB Cloud) and run `schema.sql` there
   (delete the first two lines, CREATE DATABASE and USE, if the provider gives you a ready database).
2. Push this folder to GitHub (`.env` is ignored).
3. On Render create a Web Service from the repo.
   Build command: `npm install && npm run build`   Start command: `npm start`
4. Add environment variables: DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME, DB_SSL=true
5. Open the URL Render gives you. Free plan limits change, so check each provider.
