import { FaApple } from "react-icons/fa";
import { IoLogoGooglePlaystore } from "react-icons/io5";

import {
  FaInstagram,
  FaYoutube,
  FaFacebookF,
  FaTelegramPlane,
} from "react-icons/fa";
function Footer() {
  return (
    <footer className="w-full bg-white mt-12">

      {/* Top Part */}
      <div className="container mx-auto py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* About */}
          <div>
            <h3 className="font-semibold text-[18px] mb-4">
              Biz haqimizda
            </h3>

            <ul className="space-y-3 text-[14px] text-gray-500">
              <li className="cursor-pointer hover:text-black transition">
                Topshirish punktlari
              </li>
              <li className="cursor-pointer hover:text-black transition">
                Vakansiyalar
              </li>
            </ul>
          </div>

          {/* Users */}
          <div>
            <h3 className="font-semibold text-[18px] mb-4">
              Foydalanuvchilarga
            </h3>

            <ul className="space-y-3 text-[14px] text-gray-500">
              <li className="cursor-pointer hover:text-black transition">
                Biz bilan bog'lanish
              </li>
              <li className="cursor-pointer hover:text-black transition">
                Savol-Javob
              </li>
            </ul>
          </div>

          {/* Business */}
          <div>
            <h3 className="font-semibold text-[18px] mb-4">
              Tadbirkorlarga
            </h3>

            <ul className="space-y-3 text-[14px] text-gray-500">
              <li className="cursor-pointer hover:text-black transition">
                Uzumda soting
              </li>
              <li className="cursor-pointer hover:text-black transition">
                Sotuvchi kabinetiga kirish
              </li>
              <li className="cursor-pointer hover:text-black transition">
                Topshirish punktini ochish
              </li>
            </ul>
          </div>

          {/* Apps & Social */}
          <div>
            <h3 className="font-semibold text-[18px] mb-4">
              Ilovani yuklab olish
            </h3>

       <div className="flex gap-8 items-center mb-8">

  <div className="flex items-center gap-2 cursor-pointer">
    <FaApple className="text-[26px]" />
    <span className="text-[14px] font-medium">
      App Store
    </span>
  </div>

  <div className="flex items-center gap-2 cursor-pointer">
    <IoLogoGooglePlaystore className="text-[24px]" />
    <span className="text-[14px] font-medium">
      Google Play
    </span>
  </div>

</div>

<h3 className="font-semibold text-[18px] mb-4">
  Uzum ijtimoiy tarmoqlarda
</h3>

<div className="flex gap-5 text-[24px]">

  <FaInstagram className="cursor-pointer hover:text-pink-500 transition" />

  <FaTelegramPlane className="cursor-pointer hover:text-blue-500 transition" />

  <FaFacebookF className="cursor-pointer hover:text-blue-700 transition" />

  <FaYoutube className="cursor-pointer hover:text-red-500 transition" />

</div>
          </div>

        </div>
      </div>

      {/* Full Width Line */}
      <div className="w-full border-t">
        <div className="container mx-auto py-5">

          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">

            <div className="flex flex-wrap gap-6 font-medium text-[14px]">
              <span className="cursor-pointer hover:text-[#7000FF]">
                Maxfiylik kelishuvi
              </span>

              <span className="cursor-pointer hover:text-[#7000FF]">
                Foydalanuvchi kelishuvi
              </span>

              <span className="cursor-pointer hover:text-[#7000FF]">
                SHAXSIY MA'LUMOTLARNI QAYTA ISHLASH NIZOMI
              </span>
            </div>

            <p className="text-gray-500 text-[13px] max-w-[520px]">
              ©2026 XK MCHJ «UZUM MARKET». STIR 309376127.
              Barcha huquqlar himoyalangan.
            </p>

          </div>

        </div>
      </div>

    </footer>
  );
}

export default Footer;