import React from "react";
import { ContactForm, ContactInfo } from "@/components/ContactPage";

export const metadata = {
  title: "Liên hệ - MyAgency | Digital Marketing Solutions",
  description:
    "Liên hệ với MyAgency để được tư vấn miễn phí về các giải pháp marketing số. Hotline: 033 216 0900",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-blue-600 to-purple-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-8">
            <div className="inline-block w-16 h-16 bg-white/20 rounded-lg mb-4"></div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Liên hệ với chúng tôi
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Sẵn sàng bắt đầu hành trình phát triển doanh nghiệp? Hãy để chúng
            tôi đồng hành cùng bạn!
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Info - Left Side */}
            <div className="lg:col-span-1">
              <ContactInfo />
            </div>

            {/* Contact Form - Right Side */}
            <div className="lg:col-span-2">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Vị trí văn phòng
            </h2>
            <p className="text-gray-600">
              Ghé thăm văn phòng của chúng tôi để trao đổi trực tiếp
            </p>
          </div>

          {/* Placeholder for Map */}
          <div className="w-full h-96 bg-gradient-to-br from-gray-200 to-gray-300 rounded-2xl flex items-center justify-center">
            <div className="text-center text-gray-500">
              <div className="text-6xl mb-4">🗺️</div>
              <h3 className="text-xl font-semibold mb-2">Google Maps</h3>
              <p>Bản đồ văn phòng sẽ được hiển thị tại đây</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Câu hỏi thường gặp
            </h2>
            <p className="text-gray-600">
              Một số thắc mắc phổ biến về dịch vụ của chúng tôi
            </p>
          </div>

          <div className="space-y-6">
            {[
              {
                question: "Thời gian thực hiện dự án thường là bao lâu?",
                answer:
                  "Thời gian phụ thuộc vào quy mô dự án. Website thường mất 2-4 tuần, chiến dịch SEO 3-6 tháng để có kết quả rõ rệt.",
              },
              {
                question: "Chi phí dịch vụ được tính như thế nào?",
                answer:
                  "Chúng tôi báo giá dựa trên yêu cầu cụ thể của từng dự án. Liên hệ để được tư vấn và báo giá miễn phí.",
              },
              {
                question: "Có hỗ trợ sau khi hoàn thành dự án không?",
                answer:
                  "Có, chúng tôi cung cấp hỗ trợ kỹ thuật và bảo hành theo từng gói dịch vụ trong thời gian nhất định.",
              },
              {
                question: "Có thể làm việc với khách hàng ở tỉnh khác không?",
                answer:
                  "Hoàn toàn có thể. Chúng tôi làm việc online hiệu quả và có kinh nghiệm với khách hàng trên toàn quốc.",
              },
            ].map((faq, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  {faq.question}
                </h3>
                <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
