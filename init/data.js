const sampleListings = [
  {
    title: "Cozy Beachfront Cottage",
    description: "Escape to this charming beachfront cottage.",
    image:{
      filename : "listingimage",
          url : "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b",
    
    } ,
    price: 1500,
    location: "Malibu",
    country: "United States",
  },
  {
    title: "Modern Loft in Downtown",
    description: "Stay in the heart of the city.",
    image:
    {
            filename : "listingimage",

      url :      "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
 
        },
            price: 1200,
    location: "New York City",
    country: "United States",
  },
  {
    title: "Mountain Retreat",
    description: "Peaceful mountain cabin.",
    image: {

            filename : "listingimage",
    url:"https://images.unsplash.com/photo-1571896349842-33c89424de2d",
          },
    
    price: 1000,
    location: "Aspen",
    country: "United States",
  },
  {
    title: "Historic Villa in Tuscany",
    description: "Beautiful villa in Tuscany.",
    image: {
 
 filename :"listingimage",

 url :"https://images.unsplash.com/photo-1566073771259-6a8506099945",
   },
      
    price: 2500,
    location: "Florence",
    country: "Italy",
  },
  {
    title: "Secluded Treehouse",
    description: "Treehouse retreat.",
    image:  {
      filename :"listingimage",
      url :     "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4",


    },
    price: 800,
    location: "Portland",
    country: "United States",
  },
  {
    title: "Beachfront Paradise",
    description: "Relax on the beach.",
    image: {
 
 filename :"listingimage",
 url :      "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9",

   },
    price: 2000,
    location: "Cancun",
    country: "Mexico",
  },
  {
    title: "Rustic Cabin",
    description: "Cabin by the lake.",
    image: {
 
 filename :"listingimage",
 url :      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b",

   },
    price: 900,
    location: "Lake Tahoe",
    country: "United States",
  },
  {
    title: "Luxury Penthouse",
    description: "City view penthouse.",
    image: {
 
 filename :"listingimage",
 url :"https://images.unsplash.com/photo-1622396481328-9b1b78cdd9fd",
   },
      
    price: 3500,
    location: "Los Angeles",
    country: "United States",
  },


  {
    title: "Safari Lodge",
    description: "Wildlife experience.",
    image:  {
      filename :"listingimage",
      url:"https://images.unsplash.com/photo-1493246507139-91e8fad9978e",

    },
    
    price: 4000,
    location: "Serengeti",
    country: "Tanzania",
  },


  {
    title: "Private Island",
    description: "Exclusive island stay.",
    image:  {
      filename :"listingimage",
      url :    "https://images.unsplash.com/photo-1618140052121-39fc6db33972",


    },
    price: 10000,
    location: "Fiji",
    country: "Fiji",
  },


  {
    title: "Lake View Villa",
    description: "Beautiful villa with lake view.",
    image:  {
      filename :"listingimage",
    url :    "https://images.unsplash.com/photo-1505691938895-1758d7feb511",
    },

    price: 2200,
    location: "Zurich",
    country: "Switzerland",
  },


  {
    title: "City Studio Apartment",
    description: "Compact studio in city center.",
    image: {
 
 filename :"listingimage",
 url: "https://images.unsplash.com/photo-1494526585095-c41746248156",
   },
     
    price: 900,
    location: "London",
    country: "United Kingdom",
  },



  {
    title: "Beach House in Goa",
    description: "Relaxing beach house in Goa.",
    image:  {
      filename :"listingimage",
      url:"https://images.unsplash.com/photo-1507525428034-b723cf961d3e",

    },
    
    price: 1300,
    location: "Goa",
    country: "India",
  },



  {
    title: "Desert Camp",
    description: "Experience desert life.",
    image: {
 
 filename :"listingimage",
 url:  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
   },
    
    price: 700,
    location: "Jaisalmer",
    country: "India",
  },



  {
    title: "Hill Station Cottage",
    description: "Peaceful stay in hills.",
    image: {
 
 filename :"listingimage",
 url:  "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
   
},
     
    price: 1100,
    location: "Manali",
    country: "India",
  },



  {
    title: "Luxury Apartment in Dubai",
    description: "Modern apartment with skyline view.",
    image:  {
      filename :"listingimage",
      url:    "https://images.unsplash.com/photo-1512917774080-9991f1c4c750",


    },
    price: 3500,
    location: "Dubai",
    country: "UAE",
  },




  {
    title: "Forest Cabin",
    description: "Stay in the middle of forest.",
    image:  {
      filename :"listingimage",
      url:   "https://images.unsplash.com/photo-1441974231531-c6227db76b6e",

    },
 
    price: 800,
    location: "Oregon",
    country: "United States",
  },




  {
    title: "Snow Cabin",
    description: "Winter wonderland stay.",
    image:  {
      filename :"listingimage",
      url:    "https://images.unsplash.com/photo-1519681393784-d120267933ba",

    },

    price: 1400,
    location: "Alaska",
    country: "United States",
  },



  {
    title: "Island Hut",
    description: "Simple hut near beach.",
    image:  {
      filename :"listingimage",
      url:    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",

    },

    price: 600,
    location: "Andaman",
    country: "India",
  },




  {
    title: "Skyline View Apartment",
    description: "Apartment with amazing city skyline.",
    image: {
 
 filename :"listingimage",
 url:      "https://images.unsplash.com/photo-1493809842364-78817add7ffb",
   },

    price: 2100,
    location: "Singapore",
    country: "Singapore",
  }

];

module.exports = { data: sampleListings };