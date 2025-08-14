// ContactPage.tsx
import React, { useState, useEffect } from "react";
import emailjs from "@emailjs/browser";
import {
  MapPin,
  Phone,
  Clock,
  Send,
  CheckCircle,
  Instagram,
  Youtube,
} from "lucide-react";

const SERVICE_ID = "service_r1u7ovg";
const TEMPLATE_ID = "template_3hssqoa";
const PUBLIC_KEY =
  import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "hG82ZRXkv6DBkAvSx";

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    try {
      emailjs.init(PUBLIC_KEY);
    } catch (err) {
      // init may throw in rare cases; safe to ignore if send() uses key parameter
      console.warn("EmailJS init warning:", err);
    }
  }, []);

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSending) return;
    setIsSending(true);

    // Make sure these keys match the variables used in template_3hssqoa
    const templateParams = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      subject: formData.subject,
      message: formData.message,
      // you can add other custom fields required by your template
    };

    try {
      // Send the welcome email to the user (uses your template_3hssqoa which should target {{email}})
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams);
      console.log("Welcome email sent");

    

      setIsSubmitted(true);
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });

      // hide success after a few seconds
      setTimeout(() => setIsSubmitted(false), 3500);
    } catch (error) {
      console.error("Email sending failed:", error);
      // show an error UI or toast if you like
      alert(
        "Failed to send message. Please try again or contact us directly at jemsmyrnachurch@gmail.com"
      );
    } finally {
      setIsSending(false);
    }
  };

  // --- Your existing JSX (kept as-is; only the form's onSubmit is wired) ---
  return (
    <div>
      {/* Hero, Contact Info, etc. ... keep existing markup above unchanged */}
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 animate-fade-in-up">
            Contact Us
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto animate-fade-in-up stagger-2">
            We're here to help and would love to hear from you. Reach out with
            questions, prayer requests, or just to say hello.
          </p>
        </div>
      </section>
      {/* Contact Form */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Send Us a Message
            </h2>
            <p className="text-xl text-gray-600">
              Fill out the form below and we'll get back to you soon
            </p>
          </div>

          {isSubmitted && (
            <div className="mb-8 bg-green-50 border border-green-200 rounded-lg p-4 flex items-center">
              <CheckCircle className="h-6 w-6 text-green-600 mr-3" />
              <div>
                <h3 className="text-green-800 font-semibold">Message Sent!</h3>
                <p className="text-green-700">
                  Thank you for contacting us. We'll respond within 24 hours.
                </p>
              </div>
            </div>
          )}

          <div className="bg-white rounded-lg shadow-lg p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label
                    htmlFor="subject"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Subject *
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select a subject...</option>
                    <option>General Inquiry</option>
                    <option>Prayer Request</option>
                    <option>Volunteer Opportunities</option>
                    <option>Event Information</option>
                    <option>Pastoral Care</option>
                    <option>Youth Ministry</option>
                    <option>Children's Ministry</option>
                    <option>Wedding/Baptism</option>
                    <option>Website Issue</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Your Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Please tell us how we can help you..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSending}
                className={`w-full ${
                  isSending ? "opacity-70 cursor-not-allowed" : ""
                } bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg font-semibold transition-colors duration-200 flex items-center justify-center`}
              >
                <Send className="mr-2 h-5 w-5" />
                {isSending ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* The rest of your page (Map, Emergency Contact, etc.) stays unchanged */}
      {/* Map Section */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Heading */}
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Visit Us</h2>
            <p className="text-lg text-gray-600">
              We're located in the heart of our community
            </p>
          </div>

          {/* Card Layout */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-2">
            {/* Info Section */}
            <div className="p-8 lg:p-12 flex flex-col justify-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Location & Directions
              </h3>

              <div className="space-y-6">
                {/* Address */}
                <div className="flex items-start space-x-3">
                  <MapPin className="h-6 w-6 text-blue-600 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-900">
                      Grace Community Church
                    </p>
                    <p className="text-gray-600">
                      அருள்நகர் கார்டன், கண்ணப்ப நகர், ரத்தினபுரி,
                    </p>
                    <p className="text-gray-600">
                      கோயம்புத்தூர் - 641027, Tamil Nadu, India.
                    </p>
                  </div>
                </div>

                {/* Service Times */}
                <div className="flex items-start space-x-3">
                  <Clock className="h-6 w-6 text-blue-600 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-900">Service Times</p>
                    <p className="text-gray-600">
                      தெய்வீக ஆராதனை: ஞாயிறு காலை 7.00–9.00
                    </p>
                    <p className="text-gray-600">
                      தினமும் அதிகாலை ஜெபம்: காலை 5.00–6.00
                    </p>
                  </div>
                </div>
              </div>

              {/* Button */}
              <div className="mt-8">
                <a
                  href="https://www.google.com/maps/place/Jungle+Evangelical+Mission+(Smyrna+Church)/@11.0325606,76.9565515,17z/data=!3m1!4b1!4m6!3m5!1s0x3ba8590058e8264b:0x6f868149d0e17557!8m2!3d11.0325606!4d76.9565515!16s%2Fg%2F11vyzg6q84?entry=ttu&g_ep=EgoyMDI1MDgwNi4wIKXMDSoASAFQAw%3D%3D"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-200 inline-flex items-center"
                >
                  <MapPin className="mr-2 h-5 w-5" />
                  Get Directions
                </a>
              </div>
            </div>

            {/* Map Section */}
            <div className="h-96 lg:h-auto w-full">
              <iframe
                title="Grace Community Church Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3912.812622581855!2d76.95436247519657!3d11.032560655282058!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba8590058e8264b%3A0x6f868149d0e17557!2sJungle%20Evangelical%20Mission%20(Smyrna%20Church)!5e0!3m2!1sen!2sin!4v1691480234577!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Contact */}
      <section
        style={{
          background: "linear-gradient(90deg, #ee30b5ff 0%, #17a7c0ff 100%)",
        }}
        className="py-16 bg-blue-900 text-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Need Immediate Support?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            For urgent prayer needs or pastoral care, don't hesitate to reach
            out to us directly.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+919965296436"
              className="bg-white text-blue-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200 flex items-center justify-center"
            >
              <Phone className="mr-2 h-5 w-5" />
              Call 99652 96436
            </a>
            <a
              href="https://www.instagram.com/jem_smyrnachurch/?igsh=eWlvNzFwdXozb"
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-900 transition-colors duration-200 flex items-center justify-center"
            >
              <Instagram className="mr-2 h-5 w-5" />
              Follow Us
            </a>
            <a
              href="https://www.youtube.com/@JEM_SmyrnaChurch"
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-900 transition-colors duration-200 flex items-center justify-center"
            >
              <Youtube className="mr-2 h-5 w-5" />
              Visit YouTube
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
