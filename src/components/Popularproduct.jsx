
const products = [
  {
    id: 1,
    name: "Nike Air Max 270",
    category: "clothes",
    description: "Erkaklar uchun sport krossovkalari",
    price: 899000,
    oldPrice: 1099000,
    monthlyPrice: 67200,
    rating: 4.8,
    reviews: 1245,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    stock: 18,
    brand: "Nike",
    isGuaranteed: true
  },
  {
    id: 2,
    name: "Adidas Hoodie",
    category: "clothes",
    description: "Issiq va qulay kapyushonli kofta",
    price: 399000,
    oldPrice: 499000,
    monthlyPrice: 29900,
    rating: 4.7,
    reviews: 532,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7",
    stock: 32,
    brand: "Adidas",
    isGuaranteed: true
  },
  {
    id: 3,
    name: "iPhone 15 128GB",
    category: "electronics",
    description: "Apple smartfoni, A16 Bionic chip",
    price: 10999000,
    oldPrice: 11999000,
    monthlyPrice: 824900,
    rating: 4.9,
    reviews: 2891,
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab",
    stock: 7,
    brand: "Apple",
    isGuaranteed: true
  },
  {
    id: 4,
    name: "Samsung Galaxy Buds",
    category: "electronics",
    description: "Simsiz quloqchinlar",
    price: 799000,
    oldPrice: 999000,
    monthlyPrice: 59900,
    rating: 4.6,
    reviews: 715,
    image: "https://images.unsplash.com/photo-1605464315542-bda3e2f4e605?w=600",
    stock: 21,
    brand: "Samsung",
    isGuaranteed: true
  },
  {
    id: 5,
    name: "Nutella 750g",
    category: "food",
    description: "Shokoladli pasta",
    price: 79900,
    oldPrice: 95000,
    monthlyPrice: 6000,
    rating: 4.9,
    reviews: 934,
    image: "https://images.unsplash.com/photo-1621939514649-280e2ee25f60",
    stock: 120,
    brand: "Nutella",
    isGuaranteed: false
  },
  {
    id: 6,
    name: "Lay's Classic",
    category: "food",
    description: "Qo`vurilgan kartoshka chipslari",
    price: 12000,
    oldPrice: 15000,
    monthlyPrice: 900,
    rating: 4.5,
    reviews: 401,
    image: "https://images.unsplash.com/photo-1585238342024-78d387f4a707",
    stock: 200,
    brand: "Lay's",
    isGuaranteed: false
  },
  {
    id: 7,
    name: "L'Oréal Shampoo",
    category: "cosmetics",
    description: "Sochni tiklovchi shampun",
    price: 45000,
    oldPrice: 55000,
    monthlyPrice: 3400,
    rating: 4.7,
    reviews: 822,
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9",
    stock: 63,
    brand: "L'Oréal",
    isGuaranteed: true
  },
  {
    id: 8,
    name: "Nivea Soft Cream",
    category: "cosmetics",
    description: "Namlashtiruvchi krem",
    price: 28000,
    oldPrice: 35000,
    monthlyPrice: 2100,
    rating: 4.8,
    reviews: 605,
    image: "https://images.unsplash.com/photo-1612817288484-6f916006741a",
    stock: 89,
    brand: "Nivea",
    isGuaranteed: true
  },
  {
    id: 9,
    name: "FIFA World Cup Ball",
    category: "football",
    description: "Professional futbol to'pi",
    price: 349000,
    oldPrice: 429000,
    monthlyPrice: 26200,
    rating: 4.8,
    reviews: 311,
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018",
    stock: 15,
    brand: "Adidas",
    isGuaranteed: true
  },
  {
    id: 10,
    name: "Barcelona Home Jersey",
    category: "football",
    description: "Rasmiy futbol formasi",
    price: 549000,
    oldPrice: 649000,
    monthlyPrice: 41200,
    rating: 4.9,
    reviews: 722,
    image: "https://images.unsplash.com/photo-1517466787929-bc90951d0974",
    stock: 11,
    brand: "Nike",
    isGuaranteed: true
  },
  {
    id: 11,
    name: "Office Chair",
    category: "home",
    description: "Ergonomik kompyuter kursisi",
    price: 1299000,
    oldPrice: 1499000,
    monthlyPrice: 97400,
    rating: 4.6,
    reviews: 197,
    image: "https://images.pexels.com/photos/1957477/pexels-photo-1957477.jpeg",
    stock: 6,
    brand: "Comfort",
    isGuaranteed: true
  },
  {
    id: 12,
    name: "LED Desk Lamp",
    category: "home",
    description: "Sensorli stol lampasi",
    price: 189000,
    oldPrice: 239000,
    monthlyPrice: 14200,
    rating: 4.5,
    reviews: 168,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85",
    stock: 34,
    brand: "Xiaomi",
    isGuaranteed: true
  },
  {
    id: 13,
    name: "Harry Potter Set",
    category: "books",
    description: "7 kitobdan iborat to'plam",
    price: 599000,
    oldPrice: 699000,
    monthlyPrice: 44900,
    rating: 4.9,
    reviews: 1204,
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f",
    stock: 9,
    brand: "Bloomsbury",
    isGuaranteed: false
  },
  {
    id: 14,
    name: "Atomic Habits",
    category: "books",
    description: "Mashhur self-help kitobi",
    price: 89000,
    oldPrice: 109000,
    monthlyPrice: 6700,
    rating: 4.8,
    reviews: 1402,
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794",
    stock: 52,
    brand: "Penguin",
    isGuaranteed: false
  },
  {
    id: 15,
    name: "Dumbbell 10kg",
    category: "sports",
    description: "Uy mashqlari uchun gantel",
    price: 239000,
    oldPrice: 299000,
    monthlyPrice: 17900,
    rating: 4.7,
    reviews: 284,
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438",
    stock: 28,
    brand: "PowerFit",
    isGuaranteed: true
  },
  {
    id: 16,
    name: "Yoga Mat",
    category: "sports",
    description: "Sirpanmaydigan yoga gilami",
    price: 99000,
    oldPrice: 129000,
    monthlyPrice: 7400,
    rating: 4.6,
    reviews: 214,
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a",
    stock: 43,
    brand: "SportLife",
    isGuaranteed: true
  },
  {
    id: 17,
    name: "Casio Watch",
    category: "accessories",
    description: "Klassik qo'l soati",
    price: 449000,
    oldPrice: 549000,
    monthlyPrice: 33700,
    rating: 4.8,
    reviews: 486,
    image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49",
    stock: 19,
    brand: "Casio",
    isGuaranteed: true
  },
  {
    id: 18,
    name: "Leather Wallet",
    category: "accessories",
    description: "Tabiiy charm hamyon",
    price: 149000,
    oldPrice: 189000,
    monthlyPrice: 11200,
    rating: 4.5,
    reviews: 126,
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93",
    stock: 37,
    brand: "WildBear",
    isGuaranteed: true
  },
 {
  id: 19,
  name: "Energy Bar",
  category: "food",
  description: "Energiya beruvchi batoncha",
  price: 18000,
  oldPrice: 22000,
  monthlyPrice: 1400,
  rating: 4.4,
  reviews: 93,
  image: "https://images.uzum.uz/d75stl3sv8vlb6mkljfg/t_product_540_high.jpg",
  stock: 145,
  brand: "FitnessPro",
  isGuaranteed: false
},
  {
    id: 20,
    name: "Men's T-Shirt",
    category: "clothes",
    description: "100% paxtadan tayyorlangan futbolka",
    price: 99000,
    oldPrice: 129000,
    monthlyPrice: 7400,
    rating: 4.6,
    reviews: 378,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab",
    stock: 54,
    brand: "LC Waikiki",
    isGuaranteed: true
  }
];

function Popularproduct() {
  return (
    <div className="w-full bg-white py-2 ">
      <div className="container flex flex-col mx-auto items-center justify-center gap-7">
        <div className="w-full">
            <h1 className="text-[32px] font-bold ">Mashhur ›</h1>
        </div>
        <div className="grid grid-cols-5 gap-8 w-full">
            {products.map((el) => {
                <div key={el.id}></div>
                return(
                      <div className="max-w-[230px] rounded-[14px] overflow-hidden bg-white hover:shadow-lg transition-all duration-300 cursor-pointer">


  <div className="relative">
    <img
      src={el.image}
      alt={el.name}
      className="w-full h-[280px] object-cover"
    />

    <button className="absolute top-2 right-2 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center">
      ♡
    </button>

    <div className="absolute bottom-2 left-2 bg-pink-500 text-white text-[10px] px-2 py-1 rounded-md font-semibold">
      ARZON NARX KAFOLATI
    </div>
  </div>

  
  <div className="p-2">

    
    <div className="flex items-end gap-1">
      <span className="text-[22px] font-semibold text-[#7F4DFF]">
        {el.price}
      </span>
      <span className="text-[11px] text-[#7F4DFF] mb-1">
        so'm
      </span>
    </div>

 
    <p className="text-gray-400 line-through text-[13px]">
      {el.oldPrice}
    </p>


    <span className="inline-block bg-yellow-300 rounded px-1.5 py-[2px] text-[11px] mt-1">
      {el.monthlyPrice} so'm/oyiga
    </span>

    {/* Title */}
    <h3 className="mt-2 text-[14px] leading-[18px] line-clamp-2">
      {el.name}. {el.description}
    </h3>

    {/* Rating */}
    <div className="flex items-center gap-1 mt-1 text-[12px] text-gray-500">
      <span className="text-yellow-500">★</span>
      <span>{el.rating}</span>
      <span>({el.reviews})</span>
    </div>

    {/* Button */}
    <button className="w-full mt-2 py-2 rounded-lg bg-[#7000FF] text-white text-[14px] font-medium">
      🛒 Ertaga
    </button>

  </div>
</div>
                )
            })}


 


        </div>
      </div>
    </div>
  )
}

export default Popularproduct