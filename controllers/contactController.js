const fs = require('fs');
const path = require('path');

function showContactForm(req, res) {
    res.sendFile(path.join(__dirname, '..', 'views', 'contact.html'));
}

function saveContactMessage(req, res) {
    const { name, email, message } = req.body;

    if (!name?.trim() || !email?.trim() || !message?.trim()) {
        return res.status(400).send('Please fill in all fields.');
    }

    const filePath = path.join(__dirname, '..', 'data', 'messages.json');

    let messages = [];

    try {
        messages = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    } catch (error) {
        return res.status(500).send('Could not read saved messages.');
    }

    messages.push({
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
        date: new Date().toISOString(),
    });

    try {
        fs.writeFileSync(filePath, JSON.stringify(messages, null, 2));
    } catch (error) {
        return res.status(500).send('Could not save your message.');
    }

    res.sendFile(path.join(__dirname, '..', 'views', 'success.html'));
}

module.exports = {
    showContactForm,
    saveContactMessage,
};