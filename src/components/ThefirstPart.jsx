

function ThefirstPart() {
  return (
    <div className="w-full bg-white py-2 ">
      <div className="container mx-auto  flex items-center justify-between gap-6">
        
   
        <div className="flex-shrink-0 flex items-center h-[36px]">
          <img 
            className="h-full object-contain" 
            src="/1514.webp" 
            alt="Uzum Market" 
          />
        </div>

       
        <div className="flex items-center flex-grow max-w-[720px] gap-3">
          
          <button className="flex items-center text-[#7000FF] font-medium text-[16px] py-2 px-5 gap-2 bg-[#EAE6FF] hover:bg-[#DFD9FF] transition rounded-[8px]">
            <img
              className="w-5 h-5"
              src="/—Pngtree—menu icon_4490397.png"
              alt="Catalog"
              style={{
                filter: "invert(13%) sepia(93%) saturate(5748%) hue-rotate(268deg) brightness(97%) contrast(106%)",
              }}
            />
            <span>Katalog</span>
          </button>

        
          <div className="flex items-center flex-grow relative h-[44px] border border-gray-200 rounded-[8px] overflow-hidden focus-within:border-gray-400">
            <input 
              className="w-full h-full pl-4 pr-14 text-[15px] text-gray-800 outline-none placeholder-gray-400" 
              type="text" 
              placeholder="Mahsulotlar va turkumlar izlash" 
            />
       
            <button className="absolute right-0 top-0 bottom-0 bg-[#F2F4F7] hover:bg-[#E4E7EB] px-5 flex items-center justify-center border-l border-gray-200 transition">
              <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.75">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0x" />
              </svg>
            </button>
          </div>
        </div>

       
        <div className="flex items-center gap-6 text-[15px] font-medium text-gray-900">
         
          <button className="flex items-center gap-2 hover:text-[#7000FF] transition group">
            <svg className="w-6 h-6 text-gray-800 group-hover:text-[#7000FF] transition" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
            </svg>
            <span>Kirish</span>
          </button>

        
          <button className="flex items-center gap-2 hover:text-[#7000FF] transition group">
            <svg className="w-6 h-6 text-gray-800 group-hover:text-[#7000FF] transition" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
            </svg>
            <span>Saralangan</span>
          </button>

     
          <button className="flex items-center gap-2 hover:text-[#7000FF] transition group">
            <svg className="w-6 h-6 text-gray-800 group-hover:text-[#7000FF] transition" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
            </svg>
            <span>Savat</span>
          </button>
        </div>

      </div>
    </div>
  );
}

export default ThefirstPart;