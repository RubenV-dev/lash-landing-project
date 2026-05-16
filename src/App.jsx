import { useState } from "react";
import BookingCard from "./components/bookingCard";
import ServiceCard from "./components/serviceCard";
import NavBar from "./components/navBar";
import "./App.css";
import BackgroundBlogCard from "./components/backgroundBlogCard";
import AboutMeCard from "./components/aboutMe";
import FaqItem from "./components/faqItem";

function App() {
  const [count, setCount] = useState(0);
  const bgImgUrl =
    "data:image/jpeg;base64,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";
  const mountainImgUrl =
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bmFpbCUyMGltYWdlfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60";
  const title = "JennBtheGem Lash & Brow Studio";
  const description =
    "Welcome to our lash and brow studio! We offer a range of services to enhance your natural beauty. Whether you're looking for a subtle lift or a dramatic transformation, our skilled technicians are here to help you achieve the look you desire. Book an appointment today and let us pamper you!";
  const faqData = [
    {
      id: 1,
      question: "What is your return policy?",
      answer:
        "We offer a 30-day return policy for all unused items in their original packaging. Simply contact our support team to initiate the process, and we'll provide a return shipping label.",
    },
    {
      id: 2,
      question: "How do I track my order?",
      answer:
        "Once your order ships, you will receive a tracking number via email. You can enter that number on our tracking page to see real-time updates on your shipment's progress.",
    },
    {
      id: 3,
      question: "Do you ship internationally?",
      answer:
        "Yes, we ship to over 100 countries worldwide. Shipping costs and delivery times vary depending on the destination. You can calculate your exact shipping rate at checkout.",
    },
  ];

  const serviceData = [
    {
      id: 1,
      title: "Eyelash Extensions",
      description:
        "Professional eyelash extension services focused on beauty, confidence, and self-care. Customized lashes for every style and occasion",
      type: "service",
    },
    {
      id: 2,
      title: "EyeLash Lamination",
      description:
        "Enhance your natural lashes with our eyelash lamination service, designed to lift, curl, and define your lashes for a fuller, longer-looking appearance without extensions. Enjoy low-maintenance beauty with results that last for weeks.",
      type: "service",
    },
    {
      id: 3,
      title: "EyeBrow Tinting",
      description:
        "Our eyebrow tinting service adds depth, definition, and color to your brows, creating a fuller and more polished look tailored to your features. Perfect for enhancing natural brows and simplifying your daily beauty routine",
      type: "service",
    },
    {
      id: 4,
      title: "EyeBrow Threading",
      description:
        "Experience precise and gentle eyebrow threading for beautifully shaped brows with clean, defined lines. This traditional hair removal technique provides accurate shaping while being suitable for sensitive skin.",
      type: "service",
    },
    {
      id: 5,
      title: "EyeBrow Lifting",
      description:
        "Achieve fuller, lifted, and perfectly styled brows with our eyebrow lifting service. Designed to smooth and shape brow hairs into place, this treatment creates a naturally fuller and more defined appearance that lasts for weeks.",
      type: "service",
    },
    {
      id: 6,
      title: "French Tip Press-on Nails",
      description:
        "Designed for a clean, classy, and timeless look. Each set is handcrafted for a salon-quality finish that’s reusable, durable, and easy to apply. Jewel add-ons and custom embellishments are available for an additional charge.",
      type: "service",
    },
    {
      id: 7,
      title: "Lymphatic Drainage Massage",
      description:
        "Enjoy a complimentary 10-minute lymphatic drainage session designed to promote relaxation, reduce puffiness, and support healthy circulation. This gentle add-on treatment leaves you feeling refreshed, lighter, and rejuvenated.",
      type: "service",
    },
  ];

  return (
    <div id="main-container" className="w-full flex items-center flex-col">
      <NavBar />
      <BackgroundBlogCard
        imgUrl={bgImgUrl}
        title={title}
        description={description}
      />
      <div
        id="service-section"
        className="services-section justify-center gap-4 w-screen flex flex-col items-center"
      >
        <h2 className="text-3xl font-bold text-gray-900 mb-4 text-center">
          All Services
        </h2>
        <div className="horizontal-scroll-container">
          {serviceData.map((service) => (
            <ServiceCard
              key={service.id}
              title={service.title}
              description={service.description}
              type={service.type}
            />
          ))}
        </div>
      </div>

      <h2 className="text-3xl font-bold text-gray-900 mb-4">About Me</h2>
      <AboutMeCard />

      <div
        id="faq-section"
        className="bg-gray-50 py-16 px-4 font-sans antialiased"
      >
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">
            Frequently Asked Questions
          </h2>

          <div className="space-y-4">
            {faqData.map((item) => (
              <FaqItem
                key={item.id}
                question={item.question}
                answer={item.answer}
              />
            ))}
          </div>
        </div>
      </div>

      <footer>
        <p>&copy; 2026 JennBdaGem. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;
