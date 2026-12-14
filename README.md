# Avram Riza Deen: Portfolio (MERN)

A full-stack portfolio website I built for a client, an interior and exterior designer.

## Live demo

https://riza-portfolio-liard.vercel.app/

Note: the server runs on a free plan and sleeps when unused, so the first load can take a few seconds.

## Features

- Dark theme and a light theme
- Animated intro where the name appears large, then shrinks into place
- Animated 2D room hero section

## Tech stack

- **Frontend:** React
- **Backend:** Node.js, Express
- **Database:** MongoDB Atlas
- **Hosting:** Vercel (client), Render (server)

## Project structure

- `portfolio/client/`: React frontend
- `portfolio/server/`: Express API
- `portfolio/shared/`: code shared by both

## Run it locally

1. Clone the repo and go inside the project folder:
   `git clone https://github.com/raaazziiiii/riza-portfolio.git`
   `cd riza-portfolio/portfolio`
2. In one terminal, start the server:
   `cd server`
   `npm install`
   `npm run dev`
3. In a second terminal, start the client:
   `cd client`
   `npm install`
   `npm run dev`

## Environment variables

Create a `.env` file inside `portfolio/server/` (use your own values, and never commit it):

- CLOUDINARY_CLOUD_NAME
-EMAIL_USER

## Author

Raazi Deen: https://www.linkedin.com/in/raazi-deen-9b89b0370/
