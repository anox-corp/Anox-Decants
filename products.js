const storeConfig = {
    storeName: "Decant Store",
    // Replace this with your actual Messenger username or page ID
    messengerLink: "https://m.me/YOUR_PAGE_USERNAME", 
    // Replace with your WhatsApp number (country code + number, no plus sign)
    whatsappNumber: "8801XXXXXXXXX", 
    currency: "tk"
};

const perfumes = [
    {
        id: "armaf-club-blue",
        name: "Armaf CLUB DE NUIT Iconic (Blue)",
        brand: "Armaf",
        image: "https://m.media-amazon.com/images/I/61k4N2T4w+L._AC_SL1500_.jpg", // Example image
        sizes: [
            { size: "10 ml", price: 675 },
            { size: "5 ml", price: 400 },
            { size: "2 ml", price: 200 }
        ]
    },
    {
        id: "dior-sauvage",
        name: "Sauvage Eau de Parfum",
        brand: "Dior",
        image: "https://m.media-amazon.com/images/I/51vH4t2Yw2L._AC_SL1000_.jpg",
        sizes: [
            { size: "10 ml", price: 1200 },
            { size: "5 ml", price: 700 }
        ]
    },
    {
        id: "chanel-no5",
        name: "No. 5 Eau de Parfum",
        brand: "Chanel",
        image: "https://m.media-amazon.com/images/I/51g0K4Xz+OL._AC_SL1000_.jpg",
        sizes: [
            { size: "10 ml", price: 1500 },
            { size: "5 ml", price: 850 }
        ]
    }
];