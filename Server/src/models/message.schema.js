const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
    message : String,
    username : String,
    time : Date
})

module.exports = mongoose.model('Message' , messageSchema);