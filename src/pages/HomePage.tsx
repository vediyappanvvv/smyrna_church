import React from "react";
import {
  Gem,
  BookOpenCheck,
  ScanHeart,
  PartyPopper,
  Sunrise,
  HeartHandshake,
  PersonStanding,
  Baby,
  Users,
  Heart,
  Clock,
  MapPin,
  Phone,
  Youtube,
  Instagram,
} from "lucide-react";

const HomePage: React.FC = () => {
  const carouselImages = [
    "/images/zero2.jpg",
    "/images/zero3.jpg",
    "/images/zero4.jpg",
    "/images/zero5.jpg",
    "/images/zero6.jpg",
    "/images/zero7.jpg",
    "/images/Zero1.jpg",
    "/images/zero8.jpg",
  ];

  const [currentSlide, setCurrentSlide] = React.useState(0);

  const leadership = [
    {
      title: "Church Pastor",
      name: "Rev. D. டேனியல்",
      icon: "https://cdn.lordicon.com/ohccrqpg.json",
      color: "text-orange-600",
      delay: "1.5s",
    },
    {
      title: "Church Pastor",
      name: "Rev. D. Livingstone",
      sub: "B.sc. Msc, Ph.D,",
      icon: "https://cdn.lordicon.com/iamvsnir.json",
      color: "text-orange-600",
      delay: "1.5s",
    },
    {
      title: "Assistant Church Pastor",
      name: "L. Rithuma",
      sub: "MA, B.Ed,",
      icon: "https://cdn.lordicon.com/edplgash.json",
      color: "text-orange-600",
      delay: "1.5s",
    },
  ];

  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const worshipSchedule = [
    {
      title: "தெய்வீக ஆராதனை",
      titleTwo: "Divine Worship",
      time: "ஞாயிறு காலை 7.00–9.00 மணி வரை",
      icon: Heart,
      color: "bg-blue-50 border-blue-200",
    },
    {
      title: "திருவிருந்து ஆராதனை",
      titleTwo: "Holy Communion",
      time: "பிரதிமாதம் முதல் ஞாயிறு 9.00-9.30 வரை",
      icon: Users,
      color: "bg-purple-50 border-purple-200",
    },
    {
      title: "வாலிபர் கூடுகை",
      titleTwo: "Youth Fellowship",
      time: "ஞாயிறு காலை 10.00–11.00 மணி வரை",
      icon: PartyPopper,
      color: "bg-green-50 border-green-200",
    },
    {
      title: "சிறுவர் கூடுகை",
      titleTwo: "Children's Fellowship",
      time: "ஞாயிறு காலை 11.00–12.00 மணி வரை",
      icon: Baby,
      color: "bg-yellow-50 border-yellow-200",
    },
    {
      title: "திறப்பின்வாசல் ஜெபக்கூடுகை",
      titleTwo: "Open Door Prayer Meeting",
      time: "ஞாயிறு மாலை 7.00–8.00",
      icon: PersonStanding,
      color: "bg-red-50 border-red-200",
    },
    {
      title: "உபவாச கூடுகை",
      titleTwo: "Fasting Prayer",
      time: "வெள்ளி காலை 11.00–1.00",
      icon: HeartHandshake,
      color: "bg-indigo-50 border-indigo-200",
    },
    {
      title: "ஆயத்த கூடுகை",
      titleTwo: "Preparation Meeting",
      time: "சனி மாலை 7.00–9.00",
      icon: Users,
      color: "bg-pink-50 border-pink-200",
    },
    {
      title: "எண்ணெய் பூசி ஜெபம்",
      titleTwo: "Anointing Prayer",
      time: "மாதம் 1ம் தேதி மாலை 7.00–8.00",
      icon: Gem,
      color: "bg-orange-50 border-orange-200",
    },
    {
      title: "ஜெப நடை",
      titleTwo: "Prayer Walk",
      time: "புதன் மாலை 7.00–8.00",
      icon: Clock,
      color: "bg-teal-50 border-teal-200",
    },
    {
      title: "வாக்குத்தத்த ஆராதனை",
      titleTwo: "Promise Service",
      time: "1ம் தேதி காலை 5.00 - 6.00 மணி வரை",
      icon: Sunrise,
      color: "bg-blue-50 border-cyan-200",
    },
    {
      title: "தினமும் அதிகாலை ஜெபம்",
      titleTwo: "Daily Early Morning Prayer",
      time: "காலை 5.00–6.00",
      icon: ScanHeart,
      color: "bg-emerald-50 border-emerald-200",
    },
    {
      title: "வேதபாடம்",
      titleTwo: "Bible Study",
      time: "மாதத்தில் 2 மற்றும் 4ம் வார வியாழன் மாலை 7.30-8.30 மணி வரை",
      icon: BookOpenCheck,
      color: "bg-violet-50 border-violet-200",
    },
  ];

  return (
    <div>
      {/* Hero Section with Carousel */}
      <section className="relative min-h-screen overflow-hidden">
        {/* Social Media Icons */}

        {/* Carousel */}
        <div className="relative h-screen">
          {carouselImages.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentSlide ? "opacity-100" : "opacity-0"
              }`}
            >
              <div
                className="w-full h-full bg-cover bg-center"
                style={{ backgroundImage: `url(${image})` }}
              >
                <div className="absolute inset-0 bg-black opacity-50"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Overlay Content */}
        <div className="absolute inset-0 flex items-center justify-center z-10">
          <div className="text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight text-white animate-fade-in-up">
              Jungle Evangelical Mission
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up stagger-4">
              <a
                href="https://www.google.com/maps/place/Jungle+Evangelical+Mission+(Smyrna+Church)/@11.0325606,76.9565515,17z/data=!3m1!4b1!4m6!3m5!1s0x3ba8590058e8264b:0x6f868149d0e17557!8m2!3d11.0325606!4d76.9565515!16s%2Fg%2F11vyzg6q84!11m1!4b1?entry=ttu&g_ep=EgoyMDI1MDgwMy4wIKXMDSoASAFQAw%3D%3D"
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-900 transition-colors duration-200 flex items-center justify-center"
              >
                <MapPin className="mr-2 h-5 w-5" />
                Find Us on Map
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
        </div>

        {/* Carousel Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2 z-10">
          {carouselImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide ? "bg-white" : "bg-white/50"
              }`}
            />
          ))}
        </div>
      </section>

      {/* Worship Schedule Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              தெய்வீக ஆராதனை நேரங்கள் மற்றும் ஜெப கூடுகைகள்
            </h2>
            <p className="text-xl text-gray-600">
              Join us for worship and fellowship throughout the week
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {worshipSchedule.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className={`p-6 rounded-lg border-2 ${service.color} hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 animate-fade-in-up`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-center mb-4">
                    <div className="bg-blue-600 w-12 h-12 rounded-full flex items-center justify-center shadow-md">
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {service.title}
                  </h3>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {service.titleTwo}
                  </h3>
                  <p className="text-gray-600 text-sm">{service.time}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Title */}
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Church Leadership
            </h2>
            <p className="text-lg text-gray-600">
              Our dedicated spiritual leaders
            </p>
          </div>

          {/* Leadership Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {leadership.map((leader, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 animate-fade-in-up"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                {/* Icon */}
                <div className="flex justify-center mb-6">
                  <div className="w-20 h-20 flex items-center justify-center  animate-float">
                    <lord-icon
                      src={leader.icon}
                      trigger="loop"
                      style={{ width: "64px", height: "64px" }}
                    ></lord-icon>
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 text-center mb-2">
                  {leader.title}
                </h3>

                {/* Name */}
                <p
                  className={`${leader.color} text-lg font-semibold text-center mb-1`}
                >
                  {leader.name}
                </p>

                {/* Sub info */}
                {leader.sub && (
                  <p className="text-sm text-gray-600 text-center italic">
                    {leader.sub}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section
        className="py-16 text-white relative overflow-hidden"
        style={{
          background: "linear-gradient(90deg, #3f6debff 0%, #7ef3edff 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-6">
              Contact & Prayer Support
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center animate-fade-in-up stagger-1">
                <MapPin className="h-12 w-12 mx-auto mb-4 text-red-300" />
                <h3 className="text-xl font-semibold mb-2">Location</h3>
                <p className="text-blue-100">
                  அருள்நகர் கார்டன், கண்ணப்ப நகர், ரத்தினபுரி,கோயம்புத்தூர் -
                  641027
                </p>
              </div>
              <div className="text-center animate-fade-in-up stagger-2">
                <Phone className="h-12 w-12 mx-auto mb-4 text-yellow-300" />
                <h3 className="text-xl font-semibold mb-2">Prayer Support</h3>
                <div className="space-y-1 text-blue-100">
                  <p>99652 96436</p>
                  <p>72002 04977</p>
                </div>
              </div>
              <div className="text-center animate-fade-in-up stagger-3">
                <div className="flex justify-center space-x-4 mb-4">
                  <a
                    href="https://www.youtube.com/@JEM_SmyrnaChurch"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="YouTube"
                  >
                    <Youtube className="h-12 w-12 text-red-400 hover:text-red-600 transition-colors duration-200" />
                  </a>
                  <a
                    href="https://www.instagram.com/jem_smyrnachurch/?igsh=eWlvNzFwdXozb"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                  >
                    <Instagram className="h-12 w-12 text-pink-400 hover:text-pink-600 transition-colors duration-200" />
                  </a>
                </div>
                <h3 className="text-xl font-semibold mb-2">Follow Us</h3>
                <p className="text-blue-100">Stay connected on social media</p>
              </div>
            </div>
          </div>
          <div className="text-center">
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://www.google.com/maps/place/Jungle+Evangelical+Mission+(Smyrna+Church)/@11.0325606,76.9565515,17z/data=!3m1!4b1!4m6!3m5!1s0x3ba8590058e8264b:0x6f868149d0e17557!8m2!3d11.0325606!4d76.9565515!16s%2Fg%2F11vyzg6q84!11m1!4b1?entry=ttu&g_ep=EgoyMDI1MDgwMy4wIKXMDSoASAFQAw%3D%3D"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-blue-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200 flex items-center justify-center"
              >
                <MapPin className="mr-2 h-5 w-5" />
                Visit Us
              </a>
              <a
                href="tel:+919965296436"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-900 transition-colors duration-200 flex items-center justify-center"
              >
                <Phone className="mr-2 h-5 w-5" />
                Call for Prayer
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
