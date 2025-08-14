import React from "react";
import {
  MapPin,
  Phone,
  Mail,
  Heart,
  Star,
  Users,
  HandHeart,
  Sun,
  BookOpen,
  Globe2,
  Leaf,
  Handshake,
  UsersRound,
  Home,
} from "lucide-react";

const AboutPage: React.FC = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 animate-fade-in-up">
            About Jungle Evangelical Mission
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto animate-fade-in-up stagger-2">
            தி ஜஙகிள் இவான்ஜிலிக்கல் மிஷன் (Smyrna Church) - A beacon of hope
            and love in Tamil Nadu, dedicated to following Christ and serving
            our Tamil community.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="animate-slide-in-left">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                To love God, love people, and make disciples who transform
                communities. We are committed to creating a welcoming
                environment where everyone can encounter God's love and discover
                their purpose.
              </p>
              <div className="space-y-4">
                {/* Love God */}
                <div className="flex items-start space-x-3 animate-fade-in-up stagger-1">
                  <Heart className="h-6 w-6 text-blue-600 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Love God</h3>
                    <p className="text-gray-600">
                      We worship with passion and reverence
                    </p>
                  </div>
                </div>

                {/* Love People */}
                <div className="flex items-start space-x-3 animate-fade-in-up stagger-2">
                  <Users className="h-6 w-6 text-blue-600 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Love People</h3>
                    <p className="text-gray-600">
                      We build authentic relationships and community
                    </p>
                  </div>
                </div>

                {/* Make Disciples */}
                <div className="flex items-start space-x-3 animate-fade-in-up stagger-3">
                  <Star className="h-6 w-6 text-blue-600 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      Make Disciples
                    </h3>
                    <p className="text-gray-600">
                      We equip believers to impact their world
                    </p>
                  </div>
                </div>

                {/* Serve with Compassion */}
                <div className="flex items-start space-x-3 animate-fade-in-up stagger-4">
                  <HandHeart className="h-6 w-6 text-blue-600 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      Serve with Compassion
                    </h3>
                    <p className="text-gray-600">
                      We reach out to those in need with love and care
                    </p>
                  </div>
                </div>

                {/* Inspire Hope */}
                <div className="flex items-start space-x-3 animate-fade-in-up stagger-5">
                  <Sun className="h-6 w-6 text-blue-600 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      Inspire Hope
                    </h3>
                    <p className="text-gray-600">
                      We share the message of Christ’s hope in all circumstances
                    </p>
                  </div>
                </div>

                {/* Grow Spiritually */}
                <div className="flex items-start space-x-3 animate-fade-in-up stagger-6">
                  <BookOpen className="h-6 w-6 text-blue-600 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      Grow Spiritually
                    </h3>
                    <p className="text-gray-600">
                      We nurture personal and collective growth through God’s
                      Word
                    </p>
                  </div>
                </div>

                {/* Spread the Gospel */}
                <div className="flex items-start space-x-3 animate-fade-in-up stagger-11">
                  <Globe2 className="h-6 w-6 text-blue-600 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      Spread the Gospel
                    </h3>
                    <p className="text-gray-600">
                      We take the good news of Jesus Christ to every corner of
                      the world
                    </p>
                  </div>
                </div>

                {/* Care for Creation */}
                <div className="flex items-start space-x-3 animate-fade-in-up stagger-10">
                  <Leaf className="h-6 w-6 text-blue-600 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      Care for Creation
                    </h3>
                    <p className="text-gray-600">
                      We steward the environment as God’s creation
                    </p>
                  </div>
                </div>
                {/* Promote Unity */}
                <div className="flex items-start space-x-3 animate-fade-in-up stagger-9">
                  <Handshake className="h-6 w-6 text-blue-600 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      Promote Unity
                    </h3>
                    <p className="text-gray-600">
                      We embrace diversity and work together in harmony
                    </p>
                  </div>
                </div>

                {/* Empower Youth */}
                <div className="flex items-start space-x-3 animate-fade-in-up stagger-8">
                  <UsersRound className="h-6 w-6 text-blue-600 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      Empower Youth
                    </h3>
                    <p className="text-gray-600">
                      We mentor and encourage the next generation to lead with
                      purpose
                    </p>
                  </div>
                </div>
                {/* Strengthen Families */}
                <div className="flex items-start space-x-3 animate-fade-in-up stagger-7">
                  <Home className="h-6 w-6 text-blue-600 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      Strengthen Families
                    </h3>
                    <p className="text-gray-600">
                      We support and guide families to grow in faith together
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="animate-slide-in-right">
              <img
                src="https://images.pexels.com/photos/8468470/pexels-photo-8468470.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Church community"
                className="rounded-lg shadow-lg w-full hover-scale transition-transform duration-300"
              />
            </div>
          </div>
        </div>
      </section>

      {/* History */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Our History
            </h2>
            <p className="text-xl text-gray-600">
              Three decades of faithful service
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-lg shadow-lg p-8 hover-lift animate-fade-in-up stagger-2">
              <div className="space-y-6">
                {/* 1993 */}
                <div className="border-l-4 border-blue-600 pl-6 animate-fade-in-up stagger-1">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    1993 - Humble Beginnings
                  </h3>
                  <p className="text-gray-600">
                    Grace Community Church was founded by a small group of
                    families who felt called to plant a church that would serve
                    the local community with love and compassion.
                  </p>
                </div>

                {/* 1995 */}
                <div className="border-l-4 border-blue-600 pl-6 animate-fade-in-up stagger-2">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    1995 - First Outreach Program
                  </h3>
                  <p className="text-gray-600">
                    We organized our first major outreach event, bringing
                    together the neighborhood for worship, fellowship, and
                    service.
                  </p>
                </div>

                {/* 2000 */}
                <div className="border-l-4 border-blue-600 pl-6 animate-fade-in-up stagger-3">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    2000 - New Worship Space
                  </h3>
                  <p className="text-gray-600">
                    Our growing congregation moved into a larger worship
                    facility, allowing us to welcome more families and expand
                    our ministries.
                  </p>
                </div>

                {/* 2005 */}
                <div className="border-l-4 border-blue-600 pl-6 animate-fade-in-up stagger-4">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    2005 - Growth & Expansion
                  </h3>
                  <p className="text-gray-600">
                    As our congregation grew, we expanded our facilities and
                    launched new ministries including youth programs, community
                    outreach, and missions work.
                  </p>
                </div>

                {/* 2013 */}
                <div className="border-l-4 border-blue-600 pl-6 animate-fade-in-up stagger-5">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    2013 - Technology & Media Ministry
                  </h3>
                  <p className="text-gray-600">
                    We embraced technology, launching our online services, live
                    streaming, and social media presence to reach people beyond
                    our physical walls.
                  </p>
                </div>

                {/* 2015 */}
                <div className="border-l-4 border-blue-600 pl-6 animate-fade-in-up stagger-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    2015 - Global Missions
                  </h3>
                  <p className="text-gray-600">
                    Our church began sending mission teams overseas, partnering
                    with communities to build schools, churches, and provide
                    medical care.
                  </p>
                </div>

                {/* 2018 */}
                <div className="border-l-4 border-blue-600 pl-6 animate-fade-in-up stagger-7">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    2018 - Community Impact
                  </h3>
                  <p className="text-gray-600">
                    We expanded our outreach with a community food bank and
                    homeless shelter ministry, now serving over 800 families
                    each month and offering vocational training to those in
                    need.
                  </p>
                </div>

                {/* 2022 */}
                <div className="border-l-4 border-blue-600 pl-6 animate-fade-in-up stagger-8">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    2022 - Post-Pandemic Revival
                  </h3>
                  <p className="text-gray-600">
                    After the challenges of COVID-19, we relaunched in-person
                    gatherings, strengthened online worship, and expanded care
                    ministries to meet the needs of a recovering community.
                  </p>
                </div>

                {/* 2025 */}
                <div className="border-l-4 border-blue-600 pl-6 animate-fade-in-up stagger-9">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    2025 - A New Chapter
                  </h3>
                  <p className="text-gray-600">
                    This year marks a renewed vision with new facilities,
                    expanded ministries, and a commitment to impacting our city
                    and the world for Christ.
                  </p>
                </div>

                {/* Today */}
                <div className="border-l-4 border-blue-600 pl-6 animate-fade-in-up stagger-10">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Today - Looking Forward
                  </h3>
                  <p className="text-gray-600">
                    With over 1,000 members, we continue to grow in faith and
                    service, preparing for the next decades of ministry and
                    community transformation.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Location & Contact */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Visit Us</h2>
            <p className="text-xl text-gray-600">
              We'd love to meet you in person
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <div className="bg-white rounded-lg shadow-lg p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Contact Information
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <MapPin className="h-6 w-6 text-blue-600" />
                    <div>
                      <p className="font-semibold text-gray-900">Address</p>
                      <p className="text-gray-600">
                        அருள்நகர் கார்டன், கண்ணப்ப நகர், ரத்தினபுரி,
                        கோயம்புத்தூர் - 641027
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Phone className="h-6 w-6 text-blue-600" />
                    <div>
                      <p className="font-semibold text-gray-900">Phone</p>
                      <p className="text-gray-600">(+91) 7200204977</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Mail className="h-6 w-6 text-blue-600" />
                    <div>
                      <p className="font-semibold text-gray-900">Email</p>
                      <p className="text-gray-600">
                        livingdaniel.stonely@gmail.com
                      </p>
                    </div>
                  </div>
                </div>
                <div className="mt-8">
                  <a
                    href="https://www.google.com/maps/place/Jungle+Evangelical+Mission+(Smyrna+Church)/@11.0325606,76.9565515,17z/data=!3m1!4b1!4m6!3m5!1s0x3ba8590058e8264b:0x6f868149d0e17557!8m2!3d11.0325606!4d76.9565515!16s%2Fg%2F11vyzg6q84!11m1!4b1?entry=ttu&g_ep=EgoyMDI1MDgwMy4wIKXMDSoASAFQAw%3D%3D"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-200 inline-flex items-center"
                  >
                    <MapPin className="mr-2 h-5 w-5" />
                    Get Directions
                  </a>
                </div>
              </div>
            </div>
            <div>
              <div className="bg-gray-300 rounded-lg h-96 flex items-center justify-center overflow-hidden">
                <img
                  src="/assets/logo.png"
                  alt="Our Church"
                  className="h-full w-full object-cover rounded-lg shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
