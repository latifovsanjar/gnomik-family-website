const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Restaurant Info
const restaurantData = {
  name: "Gnomik Family",
  phone: "+998 77 000 75 75",
  telegram: "@gnomik_admin",
  location: "Rishton, Farg‘ona viloyati, O‘zbekiston",
  hours: {
    weekdays: "Dushanba–Shanba: 09:00–01:00",
    sunday: "Yakshanba: 10:00–22:00"
  }
};

// Menu Items (Easy for the owner to update!)
const menuItems = [
  { id: 1, category: "Pizza", name: "Pizza", desc: "Mazali va yangi tayyorlangan pizza.", price: "___ so‘m", image: "pizza.jpg" },
  { id: 2, category: "Kaboblar", name: "Kabob", desc: "Yangi tayyorlangan shirali kabob.", price: "___ so‘m", image: "kebab.jpg" },
  { id: 3, category: "Muzqaymoq", name: "Gnomik muzqaymoqlari", desc: "Mazali va salqin muzqaymoqlardan bahramand bo‘ling.", price: "___ so‘m", image: "icecream.jpg" },
  { id: 4, category: "Shirinliklar", name: "Shirinlik", desc: "Choy bilan ajoyib uyg‘unlashadigan mazali shirinlik.", price: "___ so‘m", image: "dessert.jpg" },
  { id: 5, category: "Shirinliklar", name: "Tort", desc: "Bayramlar va maxsus kunlar uchun tortlar.", price: "___ so‘m", image: "cake.jpg" }
];

// API Endpoint: Get Restaurant Data
app.get('/api/info', (req, res) => {
  res.json(restaurantData);
});

// API Endpoint: Get Menu
app.get('/api/menu', (req, res) => {
  res.json(menuItems);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});