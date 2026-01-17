const clothesProducts = [
  {
    id: 1,
    name: "Khadi Cotton Kurta",
    category: "Men",
    price: 899,
    rating: 4.5,
    stock: 25,
    description: "Comfortable khadi kurta for daily and festive wear.",
    longDescription: "This khadi cotton kurta is made from 100% handspun fabric, offering superior comfort, breathability, and a classic Indian look. Ideal for festivals, office wear, and casual outings.",
    image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQOAwVXnBb_rVpj4lqcqyjpEG460MJAjzIXjXTbKv_dXkbkd73TkbpKYz2shMRDQNM61DxNz8OfNixoUotdGbOrLVPNvJWKZ50_GIJBzsXOz6eYCPsHDmOV",
    gallery: [
      "images/men-kurta-1.jpg",
      "images/men-kurta-2.jpg",
      "images/men-kurta-3.jpg"
    ]
  },

  {
    id: 2,
    name: "Khadi Shirt",
    category: "Men",
    price: 1099,
    rating: 4.2,
    stock: 18,
    description: "Stylish khadi shirt with a modern fit.",
    longDescription: "A premium khadi shirt designed for men who prefer style with sustainability. Soft texture, durable fabric, and perfect for office or casual wear.",
    image: "https://m.media-amazon.com/images/I/61vcQ+30MGL._SY741_.jpg",
    gallery: [
      "images/men-shirt-1.jpg",
      "images/men-shirt-2.jpg"
    ]
  },

  {
    id: 3,
    name: "Nehru Jacket",
    category: "Men",
    price: 1499,
    rating: 4.6,
    stock: 10,
    description: "Traditional Nehru jacket for special occasions.",
    longDescription: "Handcrafted khadi Nehru jacket that adds elegance to any ethnic outfit. Best paired with kurtas for weddings and formal events.",
    image: "https://m.media-amazon.com/images/I/81+7NRAfWTL._SY741_.jpg",
    gallery: [
      "images/nehru-jacket-1.jpg",
      "images/nehru-jacket-2.jpg"
    ]
  },

  {
    id: 4,
    name: "Handloom Saree",
    category: "Women",
    price: 1999,
    rating: 4.8,
    stock: 12,
    description: "Elegant handloom saree with traditional design.",
    longDescription: "This beautiful handloom saree is crafted by skilled artisans using traditional weaving techniques. Perfect for festivals, weddings, and cultural events.",
    image: "https://m.media-amazon.com/images/I/813Bdt3lTYL._SY741_.jpg",
    gallery: [
      "images/women-saree-1.jpg",
      "images/women-saree-2.jpg",
      "images/women-saree-3.jpg"
    ]
  },

  {
    id: 5,
    name: "Cotton Kurti",
    category: "Women",
    price: 749,
    rating: 4.3,
    stock: 30,
    description: "Lightweight cotton kurti for everyday wear.",
    longDescription: "Soft and breathable cotton kurti designed for all-day comfort. Suitable for office, college, and casual use.",
    image: "https://m.media-amazon.com/images/I/71F9sYTKmHS._SX679_.jpg",
    gallery: [
      "images/women-kurti-1.jpg",
      "images/women-kurti-2.jpg"
    ]
  },

  {
    id: 6,
    name: "Ethnic Palazzo Pants",
    category: "Women",
    price: 699,
    rating: 4.1,
    stock: 22,
    description: "Comfortable ethnic palazzo pants.",
    longDescription: "Stylish and comfortable palazzo pants made from high-quality fabric. Pairs well with kurtis and tops.",
    image: "https://m.media-amazon.com/images/I/71jAtvMs1CL._SY741_.jpg",
    gallery: [
      "images/palazzo-1.jpg",
      "images/palazzo-2.jpg"
    ]
  },

  {
    id: 7,
    name: "Kids Cotton Kurta",
    category: "Kids",
    price: 599,
    rating: 4.4,
    stock: 20,
    description: "Soft cotton kurta for kids.",
    longDescription: "Made with gentle cotton fabric to ensure comfort for kids. Ideal for festivals and family functions.",
    image: "https://m.media-amazon.com/images/I/71Ph6mQtOXL._SX679_.jpg",
    gallery: [
      "images/kids-kurta-1.jpg",
      "images/kids-kurta-2.jpg"
    ]
  },

  {
    id: 8,
    name: "Kids Ethnic Dress",
    category: "Kids",
    price: 899,
    rating: 4.6,
    stock: 15,
    description: "Traditional ethnic dress for kids.",
    longDescription: "Beautifully designed ethnic dress that gives a traditional Indian look while ensuring comfort for children.",
    image: "https://m.media-amazon.com/images/I/61VR2rQ3t9L._SY741_.jpg",
    gallery: [
      "images/kids-dress-1.jpg",
      "images/kids-dress-2.jpg"
    ]
  },

  {
    id: 9,
    name: "Organic Cotton T-Shirt",
    category: "Men",
    price: 599,
    rating: 4.0,
    stock: 40,
    description: "Eco-friendly organic cotton t-shirt.",
    longDescription: "This organic cotton t-shirt is skin-friendly, durable, and perfect for casual daily wear.",
    image: "https://m.media-amazon.com/images/I/51RR-f9xFdL._SX679_.jpg",
    gallery: [
      "images/tshirt-1.jpg",
      "images/tshirt-2.jpg"
    ]
  },

  {
    id: 10,
    name: "Ethnic Skirt (Ghagra)",
    category: "Women",
    price: 1199,
    rating: 4.5,
    stock: 14,
    description: "Traditional ethnic ghagra skirt.",
    longDescription: "A vibrant ethnic skirt designed using traditional patterns. Perfect for festive and cultural occasions.",
    image: "https://m.media-amazon.com/images/I/81sbX96+I9L._SX679_.jpg",
    gallery: [
      "images/ghagra-1.jpg",
      "images/ghagra-2.jpg"
    ]
  },

  {
    id: 11,
    name: "Kids Cotton T-Shirt",
    category: "Kids",
    price: 399,
    rating: 4.2,
    stock: 35,
    description: "Soft cotton t-shirt for kids.",
    longDescription: "Comfortable and breathable cotton t-shirt specially designed for kids’ sensitive skin.",
    image: "https://m.media-amazon.com/images/I/41aTU0QtKrL._SX679_.jpg",
    gallery: [
      "images/kids-tshirt-1.jpg",
      "images/kids-tshirt-2.jpg"
    ]
  },

  {
    id: 12,
    name: "Handcrafted Woolen Shawl",
    category: "Women",
    price: 1899,
    rating: 4.7,
    stock: 8,
    description: "Warm handcrafted woolen shawl.",
    longDescription: "This premium woolen shawl is handcrafted by Indian artisans, offering warmth, elegance, and durability.",
    image: "https://m.media-amazon.com/images/I/61zXgEfbEWL._SY741_.jpg",
    gallery: [
      "images/shawl-1.jpg",
      "images/shawl-2.jpg"
    ]
  }
];
