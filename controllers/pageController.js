const path = require('path');

function showHome(req, res) {
    res.sendFile(path.join(__dirname, '..', 'views', 'index.html'));
}

function showAbout(req, res) {
    res.sendFile(path.join(__dirname, '..', 'views', 'about.html'));
}

function showContact(req, res) {
    res.sendFile(path.join(__dirname, '..', 'views', 'contact.html'));
}

function showSearch(req, res) {
    const query = req.query.q?.trim();

    if (!query) {
        return res.status(400).send(`
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <title>Search | Outfit Diary</title>
                <link rel="stylesheet" href="/style.css">
            </head>
            <body>
                <nav>
                    <a href="/">Home</a>
                    <a href="/about">About</a>
                    <a href="/contact">Contact</a>
                </nav>
                <main>
                    <h1>Search</h1>
                    <p>Please enter a search query.</p>
                    <a href="/">Back to home</a>
                </main>
            </body>
            </html>
        `);
    }

    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <title>Search | Outfit Diary</title>
            <link rel="stylesheet" href="/style.css">
        </head>
        <body>
            <nav>
                <a href="/">Home</a>
                <a href="/about">About</a>
                <a href="/contact">Contact</a>
            </nav>
            <main>
                <h1>Search results</h1>
                <p>You searched for: ${query}</p>
                <a href="/">Back to home</a>
            </main>
        </body>
        </html>
    `);
}

function showItem(req, res) {
    const itemId = req.params.id;

    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <title>Outfit Item | Outfit Diary</title>
            <link rel="stylesheet" href="/style.css">
        </head>
        <body>
            <nav>
                <a href="/">Home</a>
                <a href="/about">About</a>
                <a href="/contact">Contact</a>
            </nav>
            <main>
                <h1>Outfit item</h1>
                <p>Item ID: ${itemId}</p>
                <a href="/">Back to home</a>
            </main>
        </body>
        </html>
    `);
}


module.exports = {
    showHome,
    showAbout,
    showContact,
    showSearch,
    showItem,
};