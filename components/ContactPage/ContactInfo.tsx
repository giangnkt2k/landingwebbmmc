import React from "react";

const ContactInfo: React.FC = () => {
  const contactDetails = [
    {
      title: "Văn phòng Hà Nội",
      address: "123 Đường ABC, Quận Hà Đông, Hà Nội",
      phone: "033 216 0900",
      email: "hanoi@myagency.vn",
      gradient: "from-blue-500 to-indigo-600",
      icon: "🏢",
    },
    {
      title: "Văn phòng TP.HCM",
      address: "456 Đường XYZ, Quận 1, TP. Hồ Chí Minh",
      phone: "028 1234 5678",
      email: "hcm@myagency.vn",
      gradient: "from-purple-500 to-pink-600",
      icon: "🏙️",
    },
  ];

  const socialLinks = [
    {
      name: "Facebook",
      url: "#",
      gradient: "from-blue-600 to-blue-700",
      icon: "📘",
    },
    {
      name: "LinkedIn",
      url: "#",
      gradient: "from-blue-500 to-blue-600",
      icon: "💼",
    },
    {
      name: "Instagram",
      url: "#",
      gradient: "from-pink-500 to-purple-600",
      icon: "📷",
    },
    {
      name: "YouTube",
      url: "#",
      gradient: "from-red-500 to-red-600",
      icon: "📺",
    },
  ];

  const workingHours = [
    { day: "Thứ 2 - Thứ 6", time: "8:00 - 18:00" },
    { day: "Thứ 7", time: "8:00 - 17:00" },
    { day: "Chủ nhật", time: "Nghỉ" },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center lg:text-left">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Thông tin liên hệ
        </h2>
        <p className="text-gray-600 text-lg leading-relaxed">
          Chúng tôi luôn sẵn sàng lắng nghe và hỗ trợ bạn. Hãy liên hệ với chúng
          tôi qua bất kỳ kênh nào thuận tiện nhất.
        </p>
      </div>

      {/* Office Locations */}
      <div className="space-y-6">
        <h3 className="text-xl font-bold text-gray-900">Văn phòng</h3>
        {contactDetails.map((office, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-lg p-6 border border-gray-100"
          >
            <div className="flex items-start space-x-4">
              <div
                className={`w-12 h-12 bg-gradient-to-r ${office.gradient} rounded-lg flex items-center justify-center flex-shrink-0`}
              >
                <span className="text-white text-xl">{office.icon}</span>
              </div>
              <div className="flex-1">
                <h4 className="text-lg font-bold text-gray-900 mb-2">
                  {office.title}
                </h4>
                <div className="space-y-2 text-gray-600">
                  <p className="flex items-start">
                    <span className="text-gray-400 mr-2">📍</span>
                    {office.address}
                  </p>
                  <p className="flex items-center">
                    <span className="text-gray-400 mr-2">📞</span>
                    <a
                      href={`tel:${office.phone}`}
                      className="hover:text-blue-600 transition-colors"
                    >
                      {office.phone}
                    </a>
                  </p>
                  <p className="flex items-center">
                    <span className="text-gray-400 mr-2">✉️</span>
                    <a
                      href={`mailto:${office.email}`}
                      className="hover:text-blue-600 transition-colors"
                    >
                      {office.email}
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Working Hours */}
      <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Giờ làm việc</h3>
        <div className="space-y-3">
          {workingHours.map((schedule, index) => (
            <div
              key={index}
              className="flex justify-between items-center py-2 border-b border-gray-200 last:border-0"
            >
              <span className="text-gray-700 font-medium">{schedule.day}</span>
              <span
                className={`font-semibold ${schedule.time === "Nghỉ" ? "text-red-500" : "text-blue-600"}`}
              >
                {schedule.time}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Social Media */}
      <div>
        <h3 className="text-xl font-bold text-gray-900 mb-4">
          Kết nối với chúng tôi
        </h3>
        <div className="grid grid-cols-2 gap-4">
          {socialLinks.map((social, index) => (
            <a
              key={index}
              href={social.url}
              className={`bg-gradient-to-r ${social.gradient} text-white p-4 rounded-lg flex items-center justify-between hover:scale-105 transition-transform duration-200 shadow-lg`}
            >
              <div className="flex items-center">
                <span className="text-2xl mr-3">{social.icon}</span>
                <span className="font-medium">{social.name}</span>
              </div>
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                ></path>
              </svg>
            </a>
          ))}
        </div>
      </div>

      {/* Call to Action */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-6 text-white text-center">
        <h3 className="text-xl font-bold mb-2">Cần hỗ trợ khẩn cấp?</h3>
        <p className="mb-4 opacity-90">
          Gọi ngay hotline để được tư vấn miễn phí 24/7
        </p>
        <a
          href="tel:0332160900"
          className="inline-flex items-center px-6 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors"
        >
          <span className="mr-2">📞</span>
          033 216 0900
        </a>
      </div>
    </div>
  );
};

export default ContactInfo;
