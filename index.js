require("dotenv").config();
const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Maintenance</title>
      <style>
        body {
          background-color: #f4f4f9;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          display: flex;
          align-items: center;
          justify-content: center;
          height: 100vh;
          margin: 0;
        }
        .message-box {
          text-align: center;
          background: white;
          padding: 40px 30px;
          border-radius: 12px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }
        h1 {
          color: #333;
          margin-bottom: 10px;
        }
        p {
          color: #555;
          font-size: 18px;
        }
      </style>
    </head>
    <body>
      <div class="message-box">
        <h1>🚧 We'll be back soon</h1>
        <p>We're currently performing scheduled maintenance.<br>
        Thank you for your patience.</p>
      </div>
    </body>
    </html>
  `);
});

const port = process.env.PORT;

app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});
