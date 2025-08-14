import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';
import Lottie from 'lottie-react';

const NotFoundPage: React.FC = () => {
  // Lottie animation data for 404
  const lottieAnimation = {
    v: "5.7.4",
    fr: 30,
    ip: 0,
    op: 120,
    w: 800,
    h: 600,
    nm: "404 Animation",
    ddd: 0,
    assets: [],
    layers: [
      {
        ddd: 0,
        ind: 1,
        ty: 4,
        nm: "404 Text",
        sr: 1,
        ks: {
          o: { a: 0, k: 100 },
          r: { a: 0, k: 0 },
          p: { a: 0, k: [400, 200, 0] },
          a: { a: 0, k: [0, 0, 0] },
          s: { a: 1, k: [
            { i: { x: [0.833], y: [0.833] }, o: { x: [0.167], y: [0.167] }, t: 0, s: [0] },
            { t: 30, s: [120] }
          ] }
        },
        ao: 0,
        shapes: [
          {
            ty: "gr",
            it: [
              {
                ty: "tx",
                p: { a: 0, k: [0, 0] },
                a: { a: 0, k: [0, 0] },
                s: { a: 0, k: [100, 100] },
                r: { a: 0, k: 0 },
                o: { a: 0, k: 100 },
                sk: { a: 0, k: 0 },
                sa: { a: 0, k: 0 },
                d: {
                  k: [
                    {
                      s: {
                        s: 120,
                        f: "Arial-Bold",
                        t: "404",
                        j: 2,
                        tr: 0,
                        lh: 144,
                        ls: 0,
                        fc: [0.2, 0.4, 0.8]
                      },
                      t: 0
                    }
                  ]
                }
              }
            ]
          }
        ],
        ip: 0,
        op: 120,
        st: 0,
        bm: 0
      }
    ]
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-indigo-100 flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl w-full text-center">
        {/* Lottie Animation */}
        <div className="mb-8 animate-fade-in-up">
          <div className="w-full max-w-md mx-auto">
            <Lottie 
              animationData={lottieAnimation}
              loop={true}
              autoplay={true}
              style={{ width: '100%', height: 'auto',marginTop:'-450px' }}
            />
          </div>
        </div>

        {/* Fallback for when Lottie doesn't load */}
        <div className="mb-8 animate-fade-in-up stagger-1">
          <h1 className="text-9xl font-bold text-blue-600 mb-4 animate-bounce">404</h1>
        </div>

        {/* Error Message */}
        <div className="mb-12 animate-fade-in-up stagger-2">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Page Not Found
          </h2>
          <p className="text-xl md:text-2xl text-gray-600 mb-4">
            Oops! The page you're looking for doesn't exist.
          </p>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            It might have been moved, deleted, or you entered the wrong URL. 
            Don't worry, let's get you back on track!
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-fade-in-up stagger-3">
          <Link
            to="/"
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center hover-lift"
          >
            <Home className="mr-2 h-5 w-5" />
            Go Home
          </Link>
          <button
            onClick={() => window.history.back()}
            className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center hover-lift"
          >
            <ArrowLeft className="mr-2 h-5 w-5" />
            Go Back
          </button>
        </div>       
      </div>
    </div>
  );
};

export default NotFoundPage;