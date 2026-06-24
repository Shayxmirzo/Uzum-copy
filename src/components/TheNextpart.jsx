import  { useState, useEffect, useRef } from 'react';


const BANNERS = [
  {
    id: 1,
    title: "Yozgi Chegirmalar!",
    subtitle: "Barcha kiyim-kechaklarga 50% gacha chegirma",
    bgClass: "from-indigo-600 to-purple-600",
    buttonText: "Batafsil",
    tag: "Aksiya"
  },
  {
    id: 2,
    title: "Smartfonlar va Gadjetlar",
    subtitle: "Muddatli to'lovga 0% oldindan to'lov bilan xarid qiling",
    bgClass: "from-pink-600 to-rose-500",
    buttonText: "Ko'rish",
    tag: "Kredit 0%"
  },
  {
    id: 3,
    title: "Maktabga Tayyorgarlik",
    subtitle: "O'quv qurollari va kantselyariya jihozlarining katta tanlovi",
    bgClass: "from-emerald-500 to-teal-600",
    buttonText: "Sotib olish",
    tag: "Yangi"
  }
];


function TheNextpart() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const autoplayRef = useRef(null);

  // Touch swipe refs
  const touchStartRef = useRef(0);
  const touchEndRef = useRef(0);
  
 const handleNext = () => {
    setCurrentSlide((prev) => (prev === BANNERS.length - 1 ? 0 : prev + 1));
  };
  // Autoplay controls
  const startAutoplay = () => {
    stopAutoplay();
    autoplayRef.current = setInterval(() => {
      handleNext();
    }, 4000);
  };

  const stopAutoplay = () => {
    if (autoplayRef.current) {
      clearInterval(autoplayRef.current);
    }
  };

  useEffect(() => {
    if (!isHovered) {
      startAutoplay();
    } else {
      stopAutoplay();
    }
    return () => stopAutoplay();
  }, [currentSlide, isHovered]);

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev === 0 ? BANNERS.length - 1 : prev - 1));
  };

 

  const handleDotClick = (index) => {
    setCurrentSlide(index);
  };

  // Touch handlers
  const handleTouchStart = (e) => {
    touchStartRef.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndRef.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartRef.current || !touchEndRef.current) return;
    const distance = touchStartRef.current - touchEndRef.current;
    const minSwipeDistance = 50;

    if (distance > minSwipeDistance) {
      handleNext();
    } else if (distance < -minSwipeDistance) {
      handlePrev();
    }
    touchStartRef.current = 0;
    touchEndRef.current = 0;
  };

  return (
    
    <div className="w-full bg-white py-2">
      <div className="flex flex-col items-center gap-5 justify-center">
        
    
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center justify-center font-bold gap-2">
            <img className="w-6 h-6" src="https://static.uzum.uz/baner/gnc1405.png" alt="" />
            Arzon narxlar kafolati
          </div>
          <div>
            <ul className="flex text-[17px] text-[gray] gap-4">
              <li className="relative cursor-pointer bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-left-bottom bg-no-repeat transition-[background-size] duration-300 hover:bg-[length:100%_2px]">Mebel</li>
              <li className="relative cursor-pointer bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-left-bottom bg-no-repeat transition-[background-size] duration-300 hover:bg-[length:100%_2px]">Turizm, baliq va ovchilik</li>
              <li className="relative cursor-pointer bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-left-bottom bg-no-repeat transition-[background-size] duration-300 hover:bg-[length:100%_2px]">Elektronika</li>
              <li className="relative cursor-pointer bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-left-bottom bg-no-repeat transition-[background-size] duration-300 hover:bg-[length:100%_2px]">Maishiy texnika</li>
              <li className="relative cursor-pointer bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-left-bottom bg-no-repeat transition-[background-size] duration-300 hover:bg-[length:100%_2px]">Kiyim </li>
              <li className="relative cursor-pointer bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-left-bottom bg-no-repeat transition-[background-size] duration-300 hover:bg-[length:100%_2px]">Poyabzallar</li>
              <li className="relative cursor-pointer bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-left-bottom bg-no-repeat transition-[background-size] duration-300 hover:bg-[length:100%_2px]">Aksessuarlar</li>
              <li className="relative cursor-pointer bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-left-bottom bg-no-repeat transition-[background-size] duration-300 hover:bg-[length:100%_2px]">Go`zallik va parvarish</li>
              <li className="relative cursor-pointer bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-left-bottom bg-no-repeat transition-[background-size] duration-300 hover:bg-[length:100%_2px]">Salomatlik</li>
              <li className="relative cursor-pointer bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-left-bottom bg-no-repeat transition-[background-size] duration-300 hover:bg-[length:100%_2px]">Yana ∨</li>
            </ul>
          </div>
        </div>
        
        <div className="container mx-auto mt-6 w-full ">
          <div 
            className="relative w-full h-[240px] md:h-[380px] rounded-[16px] overflow-hidden shadow-sm group"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            {/* Sliding Container */}
            <div 
              className="w-full h-full flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {BANNERS.map((banner) => (
                <div 
                  key={banner.id}
                  className={`w-full h-full flex-shrink-0 bg-gradient-to-r ${banner.bgClass} flex items-center justify-between px-8 md:px-16 text-white relative`}
                >
                  <div className="absolute inset-0 bg-black/5" />
                  
            
                  <div className="z-10 max-w-[70%] space-y-2">
                    <span className="inline-block bg-white/20 backdrop-blur-md text-xs font-semibold py-1 px-2.5 rounded-full">
                      {banner.tag}
                    </span>
                    <h2 className="text-xl md:text-4xl font-extrabold tracking-tight">
                      {banner.title}
                    </h2>
                    <p className="text-xs md:text-base text-white/90">
                      {banner.subtitle}
                    </p>
                    <button className="mt-2 bg-white text-gray-900 font-bold text-xs md:text-sm py-2 px-4 rounded-lg shadow-sm hover:bg-gray-100 transition">
                      {banner.buttonText}
                    </button>
                  </div>

              
                  <div className="hidden md:block z-10 w-1/4 h-[70%] opacity-20">
                    <svg viewBox="0 0 200 200" className="w-full h-full fill-current text-white">
                      <path d="M40,-50C52,-38,62,-24,65,-8C68,8,63,26,52,39C41,52,24,60,6,62C-12,64,-31,60,-44,49C-57,38,-64,20,-63,3C-62,-14,-53,-29,-41,-42C-29,-55,-14,-65,1,-66C16,-67,31,-58,40,-50Z" transform="translate(100 100)" />
                    </svg>
                  </div>
                </div>
              ))}
            </div>

         
            <button 
              onClick={handlePrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/30 hover:bg-white/50 flex items-center justify-center text-white backdrop-blur-sm opacity-0 group-hover:opacity-100 transition duration-200"
            >
              &#10094;
            </button>
            <button 
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/30 hover:bg-white/50 flex items-center justify-center text-white backdrop-blur-sm opacity-0 group-hover:opacity-100 transition duration-200"
            >
              &#10095;
            </button>

            
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
              {BANNERS.map((_, index) => (
                <button
                  key={index}
                  onClick={() => handleDotClick(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    currentSlide === index ? 'w-5 bg-white' : 'w-2 bg-white/50'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="container mx-auto flex grid grid-cols-4 items-center gap-3 justify-between">
          <button className='py-3 px-4 flex items-center justify-center rounded-[10px] gap-1 bg-[gray]/10'><img className='w-10 h-10 rounded-full' src="https://static.uzum.uz/static/promo_images/756b6f56-9d2d-414c-a9d3-37d40d1c808b" alt="" />Onalar va bolalar uchun</button>
          <button className='py-3 px-4 flex items-center justify-center rounded-[10px] flex gap-1 bg-[gray]/10'><img className='w-10 h-10 rounded-full' src="https://static.uzum.uz/static/promo_images/67a3f24c-26d4-4fbb-adcf-ef3181707132" alt="" />Futbol</button>
          <button className='py-3 px-4 flex items-center justify-center rounded-[10px] flex gap-1 bg-[gray]/10'><img className='w-10 h-10 rounded-full' src="https://static.uzum.uz/static/promo_images/4f28d325-14b1-4ad4-b839-eb4509492cdd" alt="" />Yangi bozor</button>
          <button className='py-3 px-4 flex items-center justify-center rounded-[10px] flex gap-1 bg-[gray]/10'><img className='w-10 h-10 rounded-full' src="https://static.uzum.uz/static/promo_images/569c1638-40fb-4c12-aa05-726b0cf92f2e" alt="" />Zamonaviy chegirmalar</button>
        </div>
      </div>
    </div>
  );
}

export default TheNextpart;