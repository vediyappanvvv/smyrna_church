import React, { useState } from "react";
import {
  Camera,
  Play,
  Heart,
  Users,
  Calendar,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";

const GalleryPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const categories = [
    { id: "all", name: "All Photos", count: 16 },
    { id: "youth", name: "Youth Trip", count: 6 },
    { id: "events", name: "VBS", count: 5 },
    { id: "kids", name: "Children's Ministry", count: 3 },
    { id: "outreach", name: "Outreach", count: 2 },
  ];

  const galleryItems = [
    {
      id: 1,
      title: "Youth Outdoor Prayer",
      category: "youth",
      image: "/gallery img/Youthu Trip/IMG_20180121_151403.jpg",
      date: "January 21, 2018",
      description:
        "Youth gathering outdoors for prayer, worship, and fellowship under the open sky.",
    },
    {
      id: 2,
      title: "Youth Outdoor Fellowship",
      category: "youth",
      image: "/gallery img/Youthu Trip/IMG_20161112_114726.jpg",
      date: "November 12, 2016",
      description:
        "An uplifting day of outdoor prayer and encouragement for the youth.",
    },
    {
      id: 3,
      title: "Youth Adventure Day",
      category: "youth",
      image: "/gallery img/Youthu Trip/IMG_20170616_100957.jpg",
      date: "June 6, 2017",
      description:
        "A fun-filled outdoor adventure strengthening bonds of faith and friendship.",
    },
    {
      id: 4,
      title: "Winter Youth Retreat",
      category: "youth",
      image: "/gallery img/Youthu Trip/IMG_20180121_152442.jpg",
      date: "January 15, 2024",
      description:
        "Our youth enjoyed a winter retreat focused on spiritual growth and connection.",
    },
    {
      id: 5,
      title: "Baptism Celebration",
      category: "youth",
      image: "/gallery img/2023 VBS/IMG_20170501_095624.jpg",
      date: "January 21, 2018",
      description:
        "Celebrating new believers as they publicly declared their faith.",
    },
    {
      id: 6,
      title: "We Are One",
      category: "outreach",
      image: "/gallery img/Youthu Trip/IMG-20240512-WA0074.jpg",
      date: "May 12, 2024",
      description:
        "Community members came together to donate food for local families in need.",
    },
    {
      id: 7,
      title: "Vacation Bible School (VBS) 2019",
      category: "events",
      image: "/gallery img/2023 VBS/IMG_20170501_095506.jpg",
      date: "May 9, 2019",
      description:
        "Children and youth enjoyed a week of worship, creative activities, and Bible lessons.",
    },
    {
      id: 8,
      title: "Fellowship with Pastor",
      category: "youth",
      image: "/gallery img/Youthu Trip/IMG_20180530_130521.jpg",
      date: "October 31, 2024",
      description:
        "A joyful time of sharing stories and encouragement with our pastor.",
    },
    {
      id: 9,
      title: "Vacation Bible School (VBS) 2019",
      category: "events",
      image: "/gallery img/Youthu Trip/IMG20190501093842.jpg",
      date: "May 1, 2019",
      description:
        "An exciting week of Bible lessons, worship, and fun activities for children and youth.",
    },
    {
      id: 10,
      title: "Children’s Outdoor Fun Day",
      category: "kids",
      image: "/gallery img/2023 VBS/IMG_20190330_120737.jpg",
      date: "March 30, 2019",
      description:
        "Children enjoyed games, nature, and laughter together outdoors.",
    },
    {
      id: 11,
      title: "Children’s Outdoor Gathering",
      category: "kids",
      image: "/gallery img/2023 VBS/IMG_20190330_120744.jpg",
      date: "March 30, 2019",
      description:
        "A fun-filled outdoor day with games, activities, and fellowship for the kids.",
    },
    {
      id: 12,
      title: "Vacation Bible School 2023",
      category: "events",
      image: "/gallery img/2023 VBS/1000056563.jpg",
      date: "May 5, 2023",
      description:
        "VBS filled with worship, Bible lessons, activities, and fellowship for children.",
    },
    {
      id: 13,
      title: "Vacation Bible School 2023",
      category: "events",
      image: "/gallery img/2023 VBS/1000055847.jpg",
      date: "May 5, 2023",
      description:
        "Children enjoyed worship, creative activities, and Bible learning at VBS.",
    },
    {
      id: 14,
      title: "Mother’s Day Celebration",
      category: "outreach",
      image: "gallery img/outed/IMG_20160423_130847.jpg",
      date: "May 23, 2016",
      description: "Honoring mothers with a special service.",
    },
    {
      id: 15,
      title: "Vacation Bible School 2017",
      category: "events",
      image: "gallery img/2023 VBS/IMG_20170505_125147 - Copy.jpg",
      date: "July 8, 2017",
      description:
        "A week of fun, games, and Bible lessons for the children.",
    },
    {
      id: 16,
      title: "Children’s Outdoor Fun Day",
      category: "kids",
      image: "gallery img/outed/IMG_20190330_164822.jpg",
      date: "March 30, 2016",
      description:
        "A day of outdoor games, laughter, and joyful fellowship for children.",
    },
  ];

  const filteredItems =
    selectedCategory === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.category === selectedCategory);

  const nextImage = () => {
    if (selectedImage !== null) {
      const currentIndex = filteredItems.findIndex(
        (item) => item.id === selectedImage
      );
      const nextIndex = (currentIndex + 1) % filteredItems.length;
      setSelectedImage(filteredItems[nextIndex].id);
    }
  };

  const prevImage = () => {
    if (selectedImage !== null) {
      const currentIndex = filteredItems.findIndex(
        (item) => item.id === selectedImage
      );
      const prevIndex =
        currentIndex === 0 ? filteredItems.length - 1 : currentIndex - 1;
      setSelectedImage(filteredItems[prevIndex].id);
    }
  };

  const selectedImageData = selectedImage
    ? galleryItems.find((item) => item.id === selectedImage)
    : null;

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in-up">
            <Camera className="h-16 w-16 mx-auto mb-6 text-blue-200 animate-bounce" />
            <h1 className="text-4xl md:text-5xl font-bold mb-6 animate-slide-in-left">
              Photo Gallery
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto animate-slide-in-right">
              Capturing moments of faith, fellowship, and community service
            </p>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Browse Our Memories
            </h2>
            <p className="text-xl text-gray-600">
              Explore photos from our church family activities
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category, index) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105 animate-fade-in-up ${
                  selectedCategory === category.id
                    ? "bg-blue-600 text-white shadow-lg"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {category.name} ({category.count})
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((item, index) => (
              <div
                key={item.id}
                className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 animate-fade-in-up cursor-pointer"
                style={{ animationDelay: `${index * 50}ms` }}
                onClick={() => setSelectedImage(item.id)}
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="font-semibold text-sm mb-1">{item.title}</h3>
                    <p className="text-xs text-gray-200">{item.date}</p>
                  </div>
                </div>
                <div className="absolute top-2 right-2 bg-white/20 backdrop-blur-sm rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Camera className="h-4 w-4 text-white" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal for Image Viewing */}
      {selectedImage && selectedImageData && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="relative max-w-4xl w-full">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 text-white hover:text-gray-300 z-10 bg-black/50 rounded-full p-2 transition-colors duration-200"
            >
              <X className="h-6 w-6" />
            </button>

            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 z-10 bg-black/50 rounded-full p-2 transition-colors duration-200"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 z-10 bg-black/50 rounded-full p-2 transition-colors duration-200"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            <div className="bg-white rounded-lg overflow-hidden animate-scale-in">
              <img
                src={selectedImageData.image}
                alt={selectedImageData.title}
                className="w-full h-auto max-h-[70vh] object-contain"
              />
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {selectedImageData.title}
                </h3>
                <p className="text-blue-600 font-medium mb-2">
                  {selectedImageData.date}
                </p>
                <p className="text-gray-600">{selectedImageData.description}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GalleryPage;
