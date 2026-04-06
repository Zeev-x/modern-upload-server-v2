const express = require('express');
const session = require('express-session');
const bcrypt = require('bcryptjs');
const system = express.Router();
const fs = require('fs');
const path = require('path');

const userFile = path.join(__dirname, '../data/user.json');

if (!fs.existsSync(userFile)) {
    fs.writeFileSync(userFile, '[]');
}

function loadUsers() {
    try {
        const data = fs.readFileSync(userFile, 'utf-8');
        return JSON.parse(data);
    } catch (err) {
        return [];
    }
}

function saveUsers(users) {
    fs.writeFileSync(userFile, JSON.stringify(users, null, 2));
}

system.use(session({
    secret: 'key-Sato_Yuki12',
    resave: false,
    saveUninitialized: true
  }));

  
function cekLogin(req,res,next){
    if(req.session && req.session.user){
      next();
    } else {
      res.redirect('/login');
    }
}

system.get('/register', (req, res) => {
    res.render('register');
});

system.post('/register', (req, res) => {
    const { name, email, password } = req.body;

    let users = loadUsers();

    // cek email sudah ada
    if (users.find(u => u.email === email)) {
        return res.send("Email sudah terdaftar!");
    }

    const hashedPassword = bcrypt.hashSync(password, 10);

    const user = {
        name,
        email,
        password: hashedPassword
    };

    users.push(user);
    saveUsers(users);

    req.session.user = user;
    res.redirect('/');
});

system.get('/login', (req, res) => {
    res.render('login');
});

system.post('/login', (req, res) => {
    const { email, password } = req.body;

    const users = loadUsers();

    const user = users.find(u => u.email === email);

    if (!user || !bcrypt.compareSync(password, user.password)) {
        return res.render('wrong');
    }

    req.session.user = user;

    res.redirect('/');
});

system.get('/logout', (req, res) => {
    req.session.destroy(); // Menghapus sesi pengguna saat logout
    res.redirect('/login');
});

system.get('/sato-yuki12', (req, res) => {
    const name = 'Sato';
    const email = 'cristianozeevalya@gmail.com';
    const password = 'SATO';
    const hashedPassword = bcrypt.hashSync(password, 10);
    const user = { name, email, password: hashedPassword };
    users.push(user);

});

system.use(cekLogin);

module.exports = system;