let cardDetails=[
    {
        imgSrc:"https://frontends.udemycdn.com/frontends-homepage/staticx/udemy/images/cert-prep/comptia-thumbnail.png" ,
        altName:"card-1",
        title:"CompTIA",
        description:"Cloud,Networking,CyberSecurity"
    },
    {
        imgSrc:"https://frontends.udemycdn.com/frontends-homepage/staticx/udemy/images/cert-prep/comptia-thumbnail.png" ,
        altName:"card-2",
        title:"jSpiders",
        description:"Cloud,Networking,CyberSecurity"
    },
    {
        imgSrc:"https://frontends.udemycdn.com/frontends-homepage/staticx/udemy/images/cert-prep/comptia-thumbnail.png" ,
        altName:"card-2",
        title:"pSpiders",
        description:"Cloud,Networking,CyberSecurity"
    }
]

let hotelCards = [
  {
    id: 1,
    imgSrc: "https://images.unsplash.com/photo-1566073771259-6a8506099945",
    title: "Ocean View Resort",
    description: "Sea-facing luxury stay",
    location: "Goa",
    pricePerNight: 6500,
    rating: 4.6,
    amenities: ["Pool", "WiFi", "Beach View"]
  },
  {
    id: 2,
    imgSrc: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa",
    title: "Mountain Inn",
    description: "Peaceful stay in the hills",
    location: "Manali",
    pricePerNight: 4200,
    rating: 4.4,
    amenities: ["Heater", "Balcony", "WiFi"]
  },
  {
    id: 3,
    imgSrc: "https://cdn.pixabay.com/photo/2025/12/18/19/13/church-10023187_1280.jpg",
    title: "City Palace Hotel",
    description: "Premium rooms in city center",
    location: "Bangalore",
    pricePerNight: 5800,
    rating: 4.5,
    amenities: ["Gym", "Parking", "Restaurant"]
  },
  {
    id: 4,
    imgSrc: "https://sp.yimg.com/ib/th/id/OIP.9gXDTdgGx2_UO2UH5SABhQHaE8?pid=Api&w=148&h=148&c=7&dpr=2&rs=1",
    title: "Royal Heritage",
    description: "Traditional luxury experience",
    location: "Jaipur",
    pricePerNight: 7200,
    rating: 4.7,
    amenities: ["Spa", "Pool", "Heritage View"]
  }
]; 
let movieCards = [
  {
    id: 1,
    imgSrc: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba",
    title: "Inception",
    description: "Mind-bending sci-fi",
    genre: ["Sci-Fi", "Thriller"],
    releaseYear: 2010,
    rating: 8.8,
    duration: "2h 28m"
  },
  {
    id: 2,
    imgSrc: "https://images.unsplash.com/photo-1517602302552-471fe67acf66",
    title: "Avengers",
    description: "Superhero action",
    genre: ["Action", "Fantasy"],
    releaseYear: 2012,
    rating: 8.0,
    duration: "2h 23m"
  },
  {
    id: 3,
    imgSrc: "https://images.unsplash.com/photo-1505685296765-3a2736de412f",
    title: "Interstellar",
    description: "Space exploration drama",
    genre: ["Sci-Fi", "Drama"],
    releaseYear: 2014,
    rating: 8.6,
    duration: "2h 49m"
  },
  {
    id: 4,
    imgSrc: "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4",
    title: "Joker",
    description: "Psychological thriller",
    genre: ["Crime", "Drama"],
    releaseYear: 2019,
    rating: 8.5,
    duration: "2h 2m"
  }
]; 
let productCards = [
  {
    id: 1,
    imgSrc: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
    title: "Smartphone",
    description: "128GB | 5G | AMOLED",
    brand: "Samsung",
    price: 28999,
    rating: 4.6,
    inStock: true
  },
  {
    id: 2,
    imgSrc: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04",
    title: "Laptop",
    description: "16GB RAM | SSD",
    brand: "Dell",
    price: 68999,
    rating: 4.5,
    inStock: false
  },
  {
    id: 3,
    imgSrc: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
    title: "Headphones",
    description: "Noise Cancelling",
    brand: "Sony",
    price: 12999,
    rating: 4.4,
    inStock: true
  },
  {
    id: 4,
    imgSrc: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f",
    title: "Smart Watch",
    description: "Fitness & Health Tracking",
    brand: "Apple",
    price: 41999,
    rating: 4.7,
    inStock: true
  }
]; 


let foodCards = [
  {
    id: 1,
    title: "Cheese Pizza",
    image:
      "https://cdn.pixabay.com/photo/2017/12/09/08/18/pizza-3007395_960_720.jpg",
    description: "Loaded with extra cheese",
    location: "Hyderabad",
    price: 299,
    rating: 4.5
  },
  {
    id: 2,
    title: "Veg Burger",
    image:
      "https://cdn.pixabay.com/photo/2016/03/05/19/02/hamburger-1238246_960_720.jpg",
    description: "Crispy patty with veggies",
    location: "Bangalore",
    price: 179,
    rating: 4.3
  },
  {
    id: 3,
    title: "Chicken Biryani",
    image:
      "https://cdn.pixabay.com/photo/2021/07/29/16/04/biryani-6500534_960_720.jpg",
    description: "Spicy and flavorful",
    location: "Hyderabad",
    price: 349,
    rating: 4.7
  }
];

export  {cardDetails,hotelCards,movieCards,productCards,foodCards};