const express = require('express');
const router = express.Router();

const rke143Data = require('../data/nodejs.json');

router.get('/', (req, res) => {
    res.status(200).json({ message: 'Node.js API is ready!' });
});

router.post('/', (req, res) => {
    // name - rke
    // code - 143
    // invalid credentials

    if (req.body.name !== 'rke' || req.body.code !== '143') {
        res.status(200).json({ message: 'invalid credentials' });
    } else {
        res.status(200).json({ rke143Data });
    }
});
;

module.exports = router;
