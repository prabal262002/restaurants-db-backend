const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);
const {initializeDB} = require("./db/db.connect");
const Restaurant = require("./models/restaurants.model");
const express = require('express')
const app = express();
require("dotenv").config();
app.use(express.json())


initializeDB();

// const newRestaurant = {
//   name: "Cha Cha",
//   cuisine: ["Spanish"],
//   location: "123 Main Street, Anytown",
//   rating: 4.0,
//   reviews: [],
//   website: "https://example.com",
//   phoneNumber: "+1234567890",
//   openHours: "Mon-Sun: 11:00 AM - 10:00 PM",
//   priceRange: "$$ (11-30)",
//   reservationsNeeded: true,
//   isDeliveryAvailable: true,
//   menuUrl: "https://example.com/menu",
//   photos: ["https://example.com/photo1.jpg", "https://example.com/photo2.jpg"],
// };
// const newRestaurant = {
//   name: "Somi",
//   cuisine: ["Greek"],
//   location: "11 Main Road, Gem",
//   rating: 4.3,
//   reviews: [],
//   website: "https://somi-example.com",
//   phoneNumber: "+1234997390",
//   openHours: "Tue-Sun: 11:00 AM - 10:00 PM",
//   priceRange: "$$ (11-30)",
//   reservationsNeeded: false,
//   isDeliveryAvailable: true,
//   menuUrl: "https://somi-example.com/menu",
//   photos: ["https://example.com/somi-photo1.jpg", "https://example.com/somi-photo2.jpg"],
// };
// const newRestaurant = {
//   name: "Yo China",
//   cuisine: ["Chinese", "Italian"],
//   location: "MG Road, Bangalore",
//   rating: 3.9,
//   reviews: [],
//   website: "https://yo-example.com",
//   phoneNumber: "+1288997392",
//   openHours: "Tue-Sun: 10:00 AM - 11:00 PM",
//   priceRange: "$$$ (31-60)",
//   reservationsNeeded: true,
//   isDeliveryAvailable: false,
//   menuUrl: "https://yo-example.com/menu",
//   photos: ["https://example.com/yo-photo1.jpg", "https://example.com/yo-photo2.jpg", "https://example.com/yo-photo3.jpg"]
// };


async function createRestaurantData( newRestaurant ){
    try{
        const restaurant = new Restaurant(newRestaurant);
        const savedRestaurant = await restaurant.save();
        // console.log(savedRestaurant.name);
        return savedRestaurant;

    }catch(err){
        throw err;
    }
}

// createMovieData(newRestaurant);

async function readAllRestaurants(){
    try{
        const restData = await Restaurant.find();
        // console.log(restData);
        return restData;
    }catch(err){
        console.log(err);
    }
}

// readAllRestaurants();


const readbyName = async( nameofRestaurant )=>{
    try{
        const data = await Restaurant.findOne({name:nameofRestaurant});
        // console.log(data);
        return data;
    }catch(err){
        console.log(err);
    }
}

const readbyLocation = async( location )=>{
    try{
        const data = await Restaurant.find({location});
        console.log(data);
        return data;
    }catch(err){
        console.log(err);
    }
}

// readbyName("New Restaurant");

const readWithReservations = async()=>{
    try{
        const data = await Restaurant.find({reservationsNeeded: true});
        console.log(data);
        
    }catch(err){
        console.log(err);
    }
}

// readWithReservations();

const readWithDelivery = async()=>{
    try{
        const data = await Restaurant.find({isDeliveryAvailable: true});
        console.log(data);
        
    }catch(err){
        console.log(err);
    }
}

// readWithDelivery();

const readByPhone = async(phoneNumber)=>{
    try{
        const data = await Restaurant.findOne({phoneNumber});
        // console.log(data);
        return data;
        
    }catch(err){
        console.log(err);
    }
}

// readByPhone();

const readByCuisine = async(cuisine)=>{
    try{
        const data = await Restaurant.find({cuisine});
        // console.log(data);
        return data;
    }catch(err){
        console.log(err);
    }
}

// readByCuisine();

const updateUsingId = async(id,dataToUpdate)=>{
    try{
        const data = await Restaurant.findByIdAndUpdate(id,dataToUpdate);
        console.log(data);
    }catch(err){
        console.log(err);
    }
}

// updateUsingId('6a63bca30e5228aac2c4144e',{rating: 4.1});

const updateUsingName = async(name,dataToUpdate)=>{
    try{
        const data = await Restaurant.findOneAndUpdate({name},dataToUpdate,{new:true});
        console.log(data);
    }catch(err){
        console.log(err);
    }
}

// updateUsingName("Somi",{name:"Som Sarovar"})

const updateUsingNumber = async(number,dataToUpdate)=>{
    try{
        const data = await Restaurant.findOneAndUpdate({phoneNumber:number},dataToUpdate,{new:true});
        console.log(data);
    }catch(err){
        console.log(err);
    }
}

// updateUsingNumber("+1288997392",{isDeliveryAvailable:true})

const deleteRestaurantById = async(id)=>{
    try{
        const data = await Restaurant.findByIdAndDelete(id);
        console.log("Deleted data: ", data);
        
    }catch(err){
        console.log(err);
    }
}

// deleteRestaurantById('6a61282430a9a978d4aeb80c');


const deleteRestaurantByName = async(name)=>{
    try{
        const data = await Restaurant.findOneAndDelete({name});
        console.log("Deleted data: ", data);
        
    }catch(err){
        console.log(err);
    }
}

// deleteRestaurantByName('Yo China');


const PORT= process.env.PORT || 3000;

app.listen(PORT, ()=>{
    console.log(`Server is running on port-${PORT}...`);
})

app.get("/restaurants", async (req,res)=>{
    try{
        const data = await readAllRestaurants();
        if(data){
            res.json(data);
        }else{
            res.status(400).json({error:`Error reading the restaurants`})
        }
    }catch(error){
        res.status(400).json({error:`Failed!! - ${error}`})
    }
})

app.get("/restaurants/:name", async (req,res)=>{
    try{
        const data = await readbyName(req.params.name);
        if(data){
            res.json(data);
        }else{
            res.status(400).json({error:`Error reading the restaurant`})
        }
    }catch(error){
        res.status(400).json({error:`Failed!! - ${error}`})
    }
})

app.get("/restaurants/directory/:phoneNumber", async (req,res)=>{
    try{
        const data = await readByPhone(req.params.phoneNumber);
        if(data){
            res.json(data);
        }else{
            res.status(400).json({error:`Error reading the restaurant`})
        }
    }catch(error){
        res.status(400).json({error:`Failed!! - ${error}`})
    }
})

app.get("/restaurants/cuisine/:cuisineName", async (req,res)=>{
    try{
        const data = await readByCuisine(req.params.cuisineName);
        if(data.length !=0){
            res.json(data);
        }else{
            res.status(400).json({error:`Error reading the restaurant`})
        }
    }catch(error){
        res.status(400).json({error:`Failed!! - ${error}`})
    }
})

app.get("/restaurants/location/:restaurantLocation", async (req,res)=>{
    try{
        const data = await readbyLocation(req.params.restaurantLocation);
        if(data.length !=0){
            res.json(data);
        }else{
            res.status(400).json({error:`Error reading the restaurant`})
        }
    }catch(error){
        res.status(400).json({error:`Failed!! - ${error}`})
    }
})

app.post("/restaurants", async (req, res) => {
  try {
    const savedRestaurant = await createRestaurantData(req.body)
    res.status(201).json({ message: "Restaurant added successfully.", restaurant: savedRestaurant })
  } catch (error) {
    res.status(500).json({ error: `Failed to add restaurant - ${error}` })
  }
})

async function deleteRestaurant(restaurantId) {
    try {
        const deletedRestaurant = await Restaurant.findByIdAndDelete(restaurantId);
        return deletedRestaurant;
    } catch (error) {
        console.log(error);
        throw error;
    }
}

app.delete("/restaurants/:restaurantId", async (req, res) => {
    try {
        const deletedRestaurant = await deleteRestaurant(req.params.restaurantId);
        
        if (deletedRestaurant) {
            res.status(200).json({ message: "Restaurant deleted successfully.", restaurant: deletedRestaurant });
        } else {
            res.status(404).json({ error: "Restaurant not found." });
        }
    } catch (error) {
        res.status(500).json({ error: "Failed to delete restaurant." });
    }
});

async function updateRestaurant(restaurantId, dataToUpdate) {
  try {
    const updatedRestaurant = await Restaurant.findByIdAndUpdate(
      restaurantId, 
      dataToUpdate, 
      { new: true }
    );
    return updatedRestaurant;
  } catch (error) {
    console.log("Error in updating Restaurant data", error);
    throw error;
  }
}

app.post("/restaurants/:restaurantId", async (req, res) => {
  try {
    const updatedRestaurant = await updateRestaurant(req.params.restaurantId, req.body);
    
    if (updatedRestaurant) {
      res.status(200).json({ message: "Restaurant updated successfully.", restaurant: updatedRestaurant });
    } else {
      res.status(404).json({ error: "Restaurant not found." });
    }
  } catch (error) {
    res.status(500).json({ error: "Failed to update restaurant." });
  }
});