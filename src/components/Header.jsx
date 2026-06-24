

function Header() {
  return (
    <div className="bg-gray-500/10 w-full">
      <div className="container mx-auto py-1 flex items-center justify-between">
        <div className="flex items-center justify-center gap-5">
           <select className="w-[140px] font-medium cursor-pointer">
  <option>Andijon</option>
  <option>Buxoro</option>
  <option>Farg'ona</option>
  <option>Jizzax</option>
  <option>Namangan</option>
  <option>Navoiy</option>
  <option>Qashqadaryo</option>
  <option>Samarqand</option>
  <option>Sirdaryo</option>
  <option>Surxandaryo</option>
  <option>Toshkent</option>
  <option>Xorazm</option>
</select>
        <h1 className="font-medium cursor-pointer hover:text-[purple]">Topshirish punktlari</h1>
        </div>
       
        <div className="flex items-center justify-center gap-5">
          <div className="flex items-center justify-center gap-3 cursor-pointer">
          <h1 className="text-[#8B5CF6] hover:text-[purple]">Sotuvchi bo`lish</h1>
          <span className="text-[gray]/30">|</span>
          <h1 className="text-[#8B5CF6] hover:text-[purple]">Topshirish punktlarini ochish</h1>
        </div>
        <div className="flex justify-center font-medium cursor-pointer items-center gap-3">
          <h1 className="hover:text-[purple]">Savol-javob</h1>
          <h1 className="hover:text-[purple]">Buyurtmalarim</h1>
          <select name="" id="">
            <option value="">UZB</option>
            <option value="">RU</option>
          </select>
        </div>
        </div>
        
      </div>
    </div>
  );
}

export default Header;