const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);
const {initializeDB} = require("./db/db.connect");
const Restaurant = require("./models/restaurants.model");

initializeDB();

const newRestaurant = {
  name: "Cha Cha",
  cuisine: ["Spanish"],
  location: "123 Main Street, Anytown",
  rating: 4.0,
  reviews: [],
  website: "https://example.com",
  phoneNumber: "+1234567890",
  openHours: "Mon-Sun: 11:00 AM - 10:00 PM",
  priceRange: "$$ (11-30)",
  reservationsNeeded: true,
  isDeliveryAvailable: true,
  menuUrl: "https://example.com/menu",
  photos: ["https://example.com/photo1.jpg", "https://example.com/photo2.jpg"],
};

async function createMovieData( newRestaurant ){
    try{
        const restaurant = new Restaurant(newRestaurant);
        const savedRestaurant = await restaurant.save();
        console.log(savedRestaurant.name);

    }catch(err){
        throw err;
    }
}

createMovieData(newRestaurant);