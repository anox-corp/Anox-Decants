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
        id: "hawas-black",
        name: "Hawas Black",
        brand: "Lattafa",
        image: "hawas-black-img.jpg", // No img/ folder
        sizes: [
            { size: "3 ml", price: 325 } 
            // Change to "5 ml" if it's 5ml
        ]
    },
    {
        id: "one-man-show",
        name: "One Man Show",
        brand: "Jacques Bogart",
        image: "one-man-show-img.jpg", // No img/ folder
        sizes: [
            { size: "10 ml", price: 700 }, 
            { size: "5 ml", price: 400 },
            { size: "3 ml", price: 250 }
        ]
    }
];
