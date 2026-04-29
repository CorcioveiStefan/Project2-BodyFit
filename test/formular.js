const express = require("express");
const bodyParser = require("body-parser");
const nodemailer = require("nodemailer");

const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.static("public"));

app.post("/submit", (req, res) => {
  const { nume, email, mesaj } = req.body;

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "emailultau@gmail.com",
      pass: "parola_ta_sau_app_password",
    },
  });

  const mailOptions = {
    from: email,
    to: "clientultau@gmail.com",
    subject: "Mesaj nou de pe site",
    text: `Nume: ${nume}\nEmail: ${email}\nMesaj: ${mesaj}`,
  };

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.error(error);
      res.send("Eroare la trimitere");
    } else {
      console.log("Email trimis: " + info.response);
      res.send("Trimis cu succes!");
    }
  });
});

app.listen(port, () => {
  console.log(`Server activ pe http://localhost:${port}`);
});
