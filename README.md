# 🌍 Wanderlust - Travel & Property Booking Platform

Wanderlust is a full-stack web application inspired by Airbnb. It allows users to explore, create, manage, review, like, and search travel property listings.

## ✨ Features

- 🔐 User Authentication (Signup & Login)
- 🏠 Create New Listings
- ✏️ Edit Listings
- 🗑️ Delete Listings
- 🖼️ Image Upload with Cloudinary
- 🔍 Search Listings by Title, Location, and Country
- ⭐ Add Ratings and Reviews
- 💬 Comment on Listings
- ❤️ Like and Unlike Listings
- 🗺️ Map Integration
- 📱 Responsive User Interface


- 🛠️ Technologies Used

### Frontend
- HTML
- CSS
- JavaScript
- Bootstrap
- EJS

### Backend
- Node.js
- Express.js

### Database
- MongoDB
- Mongoose

### Authentication
- Passport.js
- Passport Local Mongoose

### Other Tools
- Cloudinary
- Multer
- Google Maps


 
 📂 Project Structure
  
Wanderlust/
│
├── controller/
├── models/
├── routes/
├── views/
│   ├── layouts/
│   ├── listings/
│   └── users/
│
├── public/
├── utils/
├── middleware.js
├── schema.js
├── cloudConfig.js
├── app.js
└── package.json


## 🚀 Installation

### 1. Clone the Repository

bash
git clone YOUR_GITHUB_REPOSITORY_LINK

cd Wanderlust
npm install

** Create .env File
Add your environment variables:
CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret
SECRET=your_session_secret

**Start MongoDB
Make sure MongoDB is running.

**Run the Project
node app.js

**Open in Browser
http://localhost:8080/listings



## 📸 Key Features

### 🏠 Explore Listings
Users can browse different travel destinations and property listings.

### 🔍 Search
Search listings using Title, Location, or Country.

### ❤️ Like System
Logged-in users can Like and Unlike their favorite listings.

### ⭐ Reviews & Ratings
Users can add ratings and comments to listings.

### 🗺️ Maps
Google Maps integration helps users view property locations.

### 🖼️ Image Upload
Users can upload listing images using Cloudinary.
