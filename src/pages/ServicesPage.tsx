import React from 'react';
// import { , Users, Heart,  Baby,  } from 'lucide-react';
import { Calendar,Gem,BookOpenCheck ,ScanHeart, PartyPopper ,Sunrise ,HeartHandshake ,PersonStanding , Baby ,Users,Heart, Clock, Instagram, Facebook, Twitter } from 'lucide-react';


const ServicesPage: React.FC = () => {
  const worshipSchedule = [
    {
      title: 'தெய்வீக ஆராதனை',
      time: 'ஞாயிறு காலை 7.00–9.00 மணி வரை',
      icon: Heart,
      color: 'bg-blue-50 border-blue-200'
    },
    {
      title: 'திருவிருந்து ஆராதனை',
      time: 'பிரதிமாதம் முதல் ஞாயிறு 9.00-9.30 வரை',
      icon: Users,
      color: 'bg-purple-50 border-purple-200'
    },
    {
      title: 'வாலிபர் கூடுகை',
      time: 'ஞாயிறு காலை 10.00–11.00 மணி வரை',
      icon: PartyPopper ,
      color: 'bg-green-50 border-green-200'
    },
    {
      title: 'சிறுவர் கூடுகை',
      time: 'ஞாயிறு காலை 11.00–12.00 மணி வரை',
      icon: Baby ,
      color: 'bg-yellow-50 border-yellow-200'
    },
    {
      title: 'திறப்பின்வாசல் ஜெபக்கூடுகை',
      time: 'ஞாயிறு மாலை 7.00–8.00',
      icon: PersonStanding ,
      color: 'bg-red-50 border-red-200'
    },
    {
      title: 'உபவாச கூடுகை',
      time: 'வெள்ளி காலை 11.00–1.00',
      icon: HeartHandshake ,
      color: 'bg-indigo-50 border-indigo-200'
    },
    {
      title: 'ஆயத்த கூடுகை',
      time: 'சனி மாலை 7.00–9.00',
      icon: Users,
      color: 'bg-pink-50 border-pink-200'
    },
    {
      title: 'எண்ணெய் பூசி ஜெபம்',
      time: 'மாதம் 1ம் தேதி மாலை 7.00–8.00',
      icon: Gem,
      color: 'bg-orange-50 border-orange-200'
    },
    {
      title: 'ஜெப நடை',
      time: 'புதன் மாலை 7.00–8.00',
      icon: Clock,
      color: 'bg-teal-50 border-teal-200'
    },
    {
      title: 'வாக்குத்தத்த ஆராதனை',
      time: '1ம் தேதி காலை 5.00 - 6.00 மணி வரை',
      icon: Sunrise ,
      color: 'bg-blue-50 border-cyan-200'
    },
    {
      title: 'தினமும் அதிகாலை ஜெபம்',
      time: 'காலை 5.00–6.00',
      icon: ScanHeart ,
      color: 'bg-emerald-50 border-emerald-200'
    },
    {
      title: 'வேதபாடம்',
      time: 'மாதத்தில் 2 மற்றும் 4ம் வார வியாழன் மாலை 7.30-8.30 மணி வரை',
      icon: BookOpenCheck ,
      color: 'bg-violet-50 border-violet-200'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 animate-fade-in-up">Services & Sermons</h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto animate-fade-in-up stagger-2">
            Join us for worship, fellowship, and spiritual growth throughout the week
          </p>
        </div>
      </section>

      {/* Service Times */}
       {/* Worship Schedule Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">தெய்வீக ஆராதனை நேரங்கள் மற்றும் ஜெப கூடுகைகள்</h2>
            <p className="text-xl text-gray-600">Join us for worship and fellowship throughout the week</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {worshipSchedule.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className={`p-6 rounded-lg border-2 ${service.color} hover:shadow-lg transition-all duration-300 hover-lift animate-fade-in-up`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-center mb-4">
                    <div className="bg-blue-600 w-12 h-12 rounded-full flex items-center justify-center mr-4 animate-float">
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{service.title}</h3>
                  <p className="text-gray-600 text-sm">{service.time}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    

      {/* Special Services */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Special Services</h2>
            <p className="text-xl text-gray-600">Additional opportunities for worship and fellowship</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg p-6 text-center shadow-lg">
              <Baby className="h-12 w-12 text-purple-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Baby Dedication</h3>
              <p className="text-gray-600 mb-4">First Sunday of each month during 11 AM service</p>
              <p className="text-sm text-gray-500">Parents dedicate their children to God with church support</p>
            </div>
            <div className="bg-white rounded-lg p-6 text-center shadow-lg">
              <Users className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Baptism Service</h3>
              <p className="text-gray-600 mb-4">Third Sunday of each month</p>
              <p className="text-sm text-gray-500">Public declaration of faith through water baptism</p>
            </div>
            <div className="bg-white rounded-lg p-6 text-center shadow-lg">
              <Calendar className="h-12 w-12 text-red-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Holiday Services</h3>
              <p className="text-gray-600 mb-4">Easter, Christmas, and special occasions</p>
              <p className="text-sm text-gray-500">Special celebrations throughout the church year</p>
            </div>
          </div>
        </div>
      </section>

      
    </div>
  );
};

export default ServicesPage;