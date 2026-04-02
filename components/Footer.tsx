"use client";

import React from "react";
import Image from "next/image";
import { MapPin, Phone, Mail } from "lucide-react";
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center mb-4">
              <div className="relative w-10 h-10 mr-3">
                <Image
                  src="/bm-logo.svg"
                  alt="BM Agency Logo"
                  width={40}
                  height={40}
                  className="object-contain"
                  priority
                />
              </div>
              <h3 className="text-2xl font-bold">BM Agency</h3>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Đối tác tin cậy trong hành trình phát triển doanh nghiệp với các
              giải pháp marketing số hiện đại và hiệu quả.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors duration-300"
              >
                <FaFacebookF size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-blue-400 rounded-full flex items-center justify-center hover:bg-blue-500 transition-colors duration-300"
              >
                <FaTwitter size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-pink-600 rounded-full flex items-center justify-center hover:bg-pink-700 transition-colors duration-300"
              >
                <FaInstagram size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center hover:bg-red-700 transition-colors duration-300"
              >
                <FaYoutube size={18} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-white">
              Dịch vụ cung cấp
            </h4>
            <ul className="space-y-3">
              {[
                "Dịch vụ xây dựng Website",
                "Dịch vụ SEO Website",
                "Dịch vụ quảng cáo",
                "Dịch vụ sàn TMĐT",
                "Dịch vụ xây kênh",
                "Dịch vụ thiết kế Marketing",
              ].map((service, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className="text-gray-300 hover:text-white transition-colors duration-300 flex items-center group"
                  >
                    <div className="w-2 h-2 bg-blue-400 rounded-full mr-3 group-hover:bg-blue-300 transition-colors"></div>
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-white">
              Thông tin liên hệ
            </h4>
            <div className="space-y-4">
              <div className="flex items-start">
                <MapPin
                  className="w-5 h-5 text-blue-400 mr-3 mt-1 flex-shrink-0"
                  size={20}
                />
                <div>
                  <p className="text-gray-300 font-semibold">
                    Văn phòng Hà Nội
                  </p>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Số 7, ngách 20/2 Đại Lộ Thăng Long, Từ Liêm, Hà Nội
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <MapPin
                  className="w-5 h-5 text-blue-400 mr-3 mt-1 flex-shrink-0"
                  size={20}
                />
                <div>
                  <p className="text-gray-300 font-semibold">
                    Văn phòng Hồ Chí Minh
                  </p>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Số 17, Đường 41, Khu phố 3, Thủ Đức, Tp. Hồ Chí Minh
                  </p>
                </div>
              </div>
              <div className="flex items-center">
                <Phone
                  className="w-5 h-5 text-green-400 mr-3 flex-shrink-0"
                  size={20}
                />
                <div>
                  <p className="text-gray-300">033 216 0900</p>
                </div>
              </div>
              <div className="flex items-center">
                <Mail
                  className="w-5 h-5 text-purple-400 mr-3 flex-shrink-0"
                  size={20}
                />
                <div>
                  <p className="text-gray-300">info@bmmc.vn</p>
                </div>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-white">
              Đăng ký nhận tin
            </h4>
            <p className="text-gray-300 mb-4 text-sm">
              Nhận thông tin mới nhất về marketing và các xu hướng số.
            </p>
            <form className="space-y-3">
              <input
                type="email"
                placeholder="Email của bạn"
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors duration-300"
              />
              <button
                type="submit"
                className="w-full px-4 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105"
              >
                Đăng ký ngay
              </button>
            </form>
          </div>
        </div>

        {/* Bottom section */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-6 text-sm text-gray-400">
              <p>© 2026 BM Agency. All rights reserved.</p>
              <div className="flex space-x-4">
                <a
                  href="#"
                  className="hover:text-white transition-colors duration-300"
                >
                  Chính sách bảo mật
                </a>
                <a
                  href="#"
                  className="hover:text-white transition-colors duration-300"
                >
                  Điều khoản sử dụng
                </a>
              </div>
            </div>
            <div className="flex items-center space-x-2 text-sm text-gray-400">
              <span>Thiết kế bởi</span>
              <span className="text-blue-400 font-semibold">
                BM Agency Team
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
