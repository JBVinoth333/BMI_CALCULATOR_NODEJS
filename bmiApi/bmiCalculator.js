const db = require('../public/utils/db');

function getBMICategory(bmi) {
  if (bmi < 18.5) return 'Underweight';
  if (bmi < 25) return 'Normal';
  if (bmi < 30) return 'Overweight';
  return 'Obese';
}

exports.calculateBMI = (height, weight, callback) => {
  const h = parseFloat(height);
  const w = parseFloat(weight);
  if (!h || !w || h <= 0 || w <= 0) {
    return callback(new Error('Invalid input'));
  }

  const bmi = +(w / (h * h)).toFixed(2);
  const category = getBMICategory(bmi);
  const sql = 'INSERT INTO Bmi (Height, Weight, bmi, Result) VALUES (?, ?, ?, ?)';

  db.query(sql, [h, w, bmi, category], (err) => {
    if (err) {
      console.warn('Database save failed:', err.message);
    }

    callback(null, { bmi, category });
  });
};
