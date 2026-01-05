const properties = [
  {
    id: 1,
    title: "Luxury Bungalow",
    location: "Pune",
    price: "₹2.5 Crore",
    images: [
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
      "https://images.unsplash.com/photo-1598928506311-c55ded91a20c"
    ]
  },
  {
    id: 2,
    title: "Modern Villa",
    location: "Mumbai",
    price: "₹3.8 Crore",
    images: [
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be",
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c"
    ]
  },
  {
    id: 3,
    title: "3 BHK Apartment",
    location: "Bangalore",
    price: "₹1.2 Crore",
    images: [
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688"
    ]
  },
  {
    id: 4,
    title: "Premium Duplex House",
    location: "Hyderabad",
    price: "₹1.9 Crore",
    images: [
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde",
      "https://images.unsplash.com/photo-1600585152915-d208bec867a1",
      "https://images.unsplash.com/photo-1605276373954-0c4a0dac5b12"
    ]
  },
  {
    id: 5,
    title: "Independent Villa",
    location: "Nashik",
    price: "₹1.6 Crore",
    images: [
      "https://images.unsplash.com/photo-1576941089067-2de3c901e126",
      "https://images.unsplash.com/photo-1600585153490-76fb20a32601",
      "https://images.unsplash.com/photo-1592595896616-c37162298647"
    ]
  },
  {
    id: 6,
    title: "Beachside Bungalow",
    location: "Goa",
    price: "₹4.5 Crore",
    images: [
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea"
    ]
  },
  {
    id: 7,
    title: "Urban Smart Home",
    location: "Delhi",
    price: "₹2.1 Crore",
    images: [
      "https://images.unsplash.com/photo-1600585154084-4e5fe7c39198",
      "https://images.unsplash.com/photo-1600585153074-8f0a1a20b4a7",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea"
    ]
  },
  {
    id: 8,
    title: "Green Valley Villa",
    location: "Lonavala",
    price: "₹3.2 Crore",
    images: [
      "https://images.unsplash.com/photo-1600047509358-9dc75507daeb",
      "https://images.unsplash.com/photo-1600585153945-6a9c1e2e2b76",
      "https://images.unsplash.com/photo-1600566752229-250ed79470a9"
    ]
  },
  {
    id: 9,
    title: "Luxury Penthouse",
    location: "Mumbai",
    price: "₹5.8 Crore",
    images: [
      "https://images.unsplash.com/photo-1549187774-b4e9b0445b41",
      "https://images.unsplash.com/photo-1507089947368-19c1da9775ae",
      "https://images.unsplash.com/photo-1523217582562-09d0def993a6"
    ]
  },
  {
    id: 10,
    title: "Hill View Cottage",
    location: "Mahabaleshwar",
    price: "₹1.4 Crore",
    images: [
      "https://images.unsplash.com/photo-1505691723518-36a5ac3b2e15",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea",
      "https://images.unsplash.com/photo-1592595896551-12b371d546d5"
    ]
  },
  {
    id: 11,
    title: "Lake Facing Villa",
    location: "Udaipur",
    price: "₹3.6 Crore",
    images: [
      "https://images.unsplash.com/photo-1502673530728-f79b4cab31b1",
      "https://images.unsplash.com/photo-1600585154207-9a50f0e2c1a3",
      "https://images.unsplash.com/photo-1600566752734-2bdf1c1f3b76"
    ]
  },
  {
    id: 12,
    title: "Minimalist City Flat",
    location: "Chennai",
    price: "₹95 Lakhs",
    images: [
      "https://images.unsplash.com/photo-1527030280862-64139fba04ca",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
      "https://images.unsplash.com/photo-1560448204-603b3fc33ddc"
    ]
  },
  {
    id: 13,
    title: "Royal Heritage Haveli",
    location: "Jaipur",
    price: "₹6.5 Crore",
    images: [
      "https://images.unsplash.com/photo-1544986581-efac024faf62",
      "https://images.unsplash.com/photo-1600585152978-9c1c7b1a32d4",
      "https://images.unsplash.com/photo-1600566752546-88e1c0b4b2aa"
    ]
  },
  {
    id: 14,
    title: "Farmhouse Retreat",
    location: "Satara",
    price: "₹1.8 Crore",
    images: [
      "https://images.unsplash.com/photo-1505692794403-35e7c6f38b52",
      "https://images.unsplash.com/photo-1600585153793-7f77d87e0c24",
      "https://images.unsplash.com/photo-1600566752425-87c1a0bcb59d"
    ]
  },
  {
    id: 15,
    title: "Skyline Luxury Home",
    location: "Bangalore",
    price: "₹4.1 Crore",
    images: [
      "https://images.unsplash.com/photo-1494526585095-c41746248156",
      "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6",
      "https://images.unsplash.com/photo-1600566752324-4f1f1e2c0e9d"
    ]
  }
];

export default properties;
