const mongoose = require('mongoose');

const hobbySchema = new mongoose.Schema({
    name: String,
    isFun: Boolean,
    isDangerous: Boolean,
})

const Hobby = mongoose.model('Hobby', hobbySchema);


module.exports = Hobby;
