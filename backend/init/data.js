const sampleProducts = [
    {
        name: "Ergonomic Office Chair",
        description: "Height: 120 cm, Width: 60 cm, Weight capacity: 150 kg. Adjustable armrest and lumbar support for comfort.",
        image:{
            url: "https://plus.unsplash.com/premium_photo-1731966821478-fef27450b053?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170",
        },
        price: 2000,
    },
    {
        name: "Stainless Steel Water Bottle",
        description: "Height: 25 cm, Diameter: 7 cm, Capacity: 750 ml, Weight: 300 g. Leak-proof and insulated to keep drinks hot or cold.",
        image: {
            //filename: "water-bottle",
            url: "https://images.unsplash.com/photo-1544003484-3cd181d17917?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=764",
        },
        price: 550,
    },
    {
        name: "Compact Bluetooth Speaker",
        description: "Dimensions: 10x8x5 cm, Weight: 400 g, Battery Life: 10 hours. Portable and waterproof design.",
        image: {
            //filename: "bluetooth-speaker",
            url: "https://plus.unsplash.com/premium_photo-1677159499898-b061fb5bd2d7?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=764",
        },
        price: 1000,
    },
    {
        name: "Adjustable Standing Desk",
        description: "Height Range: 70-120 cm, Width: 140 cm, Depth: 70 cm, Weight Capacity: 75 kg. Electric motor for height adjustment.",
        image: {
            //filename: "standing-desk",
            url: "https://plus.unsplash.com/premium_photo-1731966821503-43056ab37189?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170",
        },
        price: 5000,
    },
    {
        name: "Fitness Tracker Watch",
        description: "Screen Size: 1.3 inches, Weight: 40 g, Battery Life: 7 days. Heart rate monitor and GPS enabled.",
        image: {
            //filename: "fitness-tracker",
            url: "https://images.unsplash.com/photo-1722153768985-9286321b8769?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1332",
        },
        price: 1500,
    },
    {
    name: "Classic Hardcover Notebook",
    description: "A5 size, 192 ruled pages, hardcover, elastic closure, inner pocket, acid-free paper.",
    image: {
        url: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=800&q=80"
    },
    price: 350,
    },
    {
    name: "Portable Power Bank",
    description: "10,000mAh capacity, 2 USB ports, LED power indicator, fast charging.",
    image: {
        url: "https://media.istockphoto.com/id/1198444825/photo/charging-of-smart-phone-from-power-bank.jpg?s=1024x1024&w=is&k=20&c=9xtoLARf2LUEyPCVlPiZc5r6A23D5SjUZXNZrQO8Idg="
    },
    price: 899,
    },
    {
    name: "Ergonomic Mouse",
    description: "Wireless, vertical shape, DPI adjustment, rechargeable, reduces wrist strain.",
    image: {
        url: "https://plus.unsplash.com/premium_photo-1671611822374-4719df5c89bb?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1887"
    },
    price: 740,
    },
    {
    name: "Ceramic Coffee Mug",
    description: "350 ml, matt white finish, dishwasher safe, anti-slip bottom.",
    image: {
        url: "https://images.unsplash.com/photo-1666713716266-dcc759bdcc3a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687"
    },
    price: 250,
    },
    {
    name: "Desk Plant (Succulent)",
    description: "Mini succulent in a ceramic pot, low maintenance, adds greenery.",
    image: {
        url: "https://images.unsplash.com/photo-1648851315366-13792f5a7003?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687"
    },
    price: 180,
    },
    {
    name: "USB LED Desk Lamp",
    description: "Adjustable gooseneck, 3 brightness levels, USB powered, touch switch.",
    image: {
        url: "https://images.unsplash.com/photo-1571406487954-dc11b0c0767d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687"
    },
    price: 460,
    },
    {
    name: "Laptop Stand (Aluminum)",
    description: "Adjustable height, non-slip pads, supports up to 15.6'' laptops, portable.",
    image: {
        url: "https://images.unsplash.com/photo-1629317480826-910f729d1709?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1974"
    },
    price: 1270,
    },
    {
    name: "Noise-Cancelling Earbuds",
    description: "In-ear, active noise cancellation, Bluetooth 5.2, 6h playtime, with charging case.",
    image: {
        url: "https://images.unsplash.com/photo-1733641839465-f9de0c9b9bde?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170"
    },
    price: 1850,
    },
    {
    name: "Multicolored Gel Pen Set",
    description: "Pack of 10, smooth ink flow, assorted colors, soft grip, ideal for journaling.",
    image: {
        url: "https://images.unsplash.com/photo-1725953236941-ec8efc71b0fc?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1073"
    },
    price: 220,
    },
    {
    name: "Cordless Electric Kettle",
    description: "1.7L, stainless steel, auto shut-off, 1500W fast boil, 360° swivel base.",
    image: {
        url: "https://images.unsplash.com/photo-1603437077199-463272de17c6?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170"
    },
    price: 1590,
    },
    {
    name: "Wireless Charging Pad",
    description: "Fast charge, Qi certified, USB-C input, anti-slip surface, LED indicator.",
    image: {
        url: "https://images.unsplash.com/photo-1633381638729-27f730955c23?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170"
    },
    price: 670,
    },
];

module.exports = { data: sampleProducts };
