const express = require('express');
const path = require('path');
require('dotenv').config();
const bmiCalculator = require('./bmiApi/bmiCalculator');

const app = express();
const PORT = process.env.PORT || 7000;

// set view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'public/views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.render('bmi', { title: 'BMI Calculator', error: null, imgUrl: '/utils/images/bmiLogo.png' });
});

app.get('/about', (req, res) => {
    res.render('about', { title: 'About Us', imgUrl: '/utils/images/bmiLogo.png' });
});

app.get('/contact', (req, res) => {
    res.render('contact', { title: 'Contact Us', imgUrl: '/utils/images/bmiLogo.png' });
});

app.post('/calculate', (req, res) => {
    const heightCm = parseFloat(req.body.height);
    const weightKg = parseFloat(req.body.weight);
    const height = heightCm / 100;

    if (!Number.isFinite(heightCm) || !Number.isFinite(weightKg)) {
        return res.status(400).render('bmi', {
            title: 'BMI Calculator',
            error: 'Please enter valid numbers in cm and kg.',
            imgUrl: '/utils/images/bmiLogo.png'
        });
    }

    if (heightCm <= 0 || weightKg <= 0 || heightCm < 50 || heightCm > 300 || weightKg < 10 || weightKg > 500) {
        return res.status(400).render('bmi', {
            title: 'BMI Calculator',
            error: 'Use only cm and kg. Height: 50-300 cm, Weight: 10-500 kg.',
            imgUrl: '/utils/images/bmiLogo.png'
        });
    }

    bmiCalculator.calculateBMI(height, weightKg, (err, data) => {
        if (err) {
            console.error('BMI calculation error:', err.message);
            return res.status(500).render('bmi', {
                title: 'BMI Calculator',
                error: 'Something went wrong. Please try again.',
                imgUrl: '/utils/images/bmiLogo.png'
            });
        }

        return res.render('result', {
            bmi: data.bmi,
            result: data.category,
            title: 'BMI Result',
            imgUrl: '/utils/images/bmiLogo.png'
        });
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).render('bmi', {
        title: 'Page Not Found',
        error: 'Page not found.',
        imgUrl: '/utils/images/bmiLogo.png'
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
