const mongoose = require('mongoose');

const restaurantSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    cuisine: {
        required:true,
        type: [String],
        enum: ['American','Italian','Chinese','Indian','Japanese','Mexican','Thai','French','Mediterranean', 'Greek', 'Spanish','Other'],
    },
    location : {
        type: String,
        required: true,
    },
    rating: {
        type: Number,
        default: 0,
        min: 0,
        max: 5,
    },
    reviews:{
        type: [String]
    },
    website: String,
    phoneNumber: {
        type: String,
        required: true,
    },
    openHours: String,
    priceRange: {
        type:String,
        enum : ['$ (0-10)', '$$ (11-30)', '$$$ (31-60)', '$$$$ (61+)', 'Other'],
    },
    reservationsNeeded: {
        type: Boolean,
        default: false,
    },
    isDeliveryAvailable: {
        type: Boolean,
        default: false,
    },
    menuUrl: {
        required: true,
        type: String,
    },
    photos: {
        type: [String],
    }
},{timeStamps: true});

const Restaurant = mongoose.model("Restaurant",restaurantSchema);
module.exports = Restaurant;