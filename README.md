# Outfit Diary

Outfit Diary is a web application for organizing clothes and planning outfits. Planned features include uploading clothing photos, creating outfits, and saving favorite looks.

## Team

- Tileuova Ulsaya — IT-2510

## Project Structure

- `public/` — shared CSS file
- `views/` — HTML pages
- `routes/` — Express route definitions
- `controllers/` — functions that handle requests
- `middleware/` — custom request logger
- `data/messages.json` — saved contact messages
- `app.js` — Express application setup

## Routes

- `GET /` — home page
- `GET /about` — project information
- `GET /contact` — contact form
- `POST /contact` — validates and saves a contact message
- `GET /search?q=...` — displays the search query
- `GET /item/:id` — displays the item ID
- Any unknown route — displays the 404 page

## Run the Project

1. Install Node.js.
2. Open the project folder in a terminal.
3. Install dependencies with `npm install`.
4. Start the server with `node app.js`.
5. Open `http://localhost:3000` in a browser.

## Team Contributions

Tileuova Ulsaya created the project pages, Express routes, controllers, middleware, contact form, and JSON message storage.
