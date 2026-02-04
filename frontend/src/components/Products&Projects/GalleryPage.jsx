import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const GalleryPage = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  // Gallery images - replace with your actual image URLs
  const galleryImages = [
    {
      id: 1,
      url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
      title: 'Mountain Landscape',
      category: 'Nature'
    },
    {
      id: 2,
      url: 'https://images.unsplash.com/photo-1511884642898-4c92249e20b6?w=800&h=600&fit=crop',
      title: 'Ocean View',
      category: 'Nature'
    },
    {
      id: 3,
      url: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&h=600&fit=crop',
      title: 'Forest Path',
      category: 'Nature'
    },
    {
      id: 4,
      url: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&h=600&fit=crop',
      title: 'Desert Sunset',
      category: 'Landscape'
    },
    {
      id: 5,
      url: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=800&h=600&fit=crop',
      title: 'Tropical Beach',
      category: 'Nature'
    },
    {
      id: 6,
      url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=600&fit=crop',
      title: 'Misty Forest',
      category: 'Nature'
    },
    {
      id: 7,
      url: 'https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=800&h=600&fit=crop',
      title: 'Mountain Peak',
      category: 'Adventure'
    },
    {
      id: 8,
      url: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&h=600&fit=crop',
      title: 'Northern Lights',
      category: 'Sky'
    },
    {
      id: 9,
      url: 'https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?w=800&h=600&fit=crop',
      title: 'Snow Mountains',
      category: 'Winter'
    },
    {
      id: 10,
      url: 'https://images.unsplash.com/photo-1475924156734-496f6cac6ec1?w=800&h=600&fit=crop',
      title: 'Sunset Valley',
      category: 'Landscape'
    },
    {
      id: 11,
      url: 'https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?w=800&h=600&fit=crop',
      title: 'Coastal Rocks',
      category: 'Nature'
    },
    {
      id: 12,
      url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&h=600&fit=crop',
      title: 'Paradise Beach',
      category: 'Travel'
    }
  ];

  const navigate = useNavigate();
  const location = useLocation();

  const handleBackClick = () => {
    const returnTo = (location && location.state && location.state.returnTo) || null;
    const delay = (location && location.state && location.state.scrollDelay) || 80;
    if (returnTo) {
      navigate(returnTo, { state: { scrollDelay: delay } });
    } else {
      navigate(-1);
    }
  };

  const openLightbox = (image) => {
    setSelectedImage(image);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  useEffect(() => {
    // If navigated with a request to scroll to the gallery section, do it after a small delay
    const shouldScroll = (location && (location.hash === '#gallery' || (location.state && location.state.scrollDelay)));
    if (shouldScroll) {
      const delay = (location && location.state && location.state.scrollDelay) || 0;
      const el = document.getElementById('gallery');
      if (el) {
        const doScroll = () => {
          const header = document.querySelector('nav') || document.querySelector('header');
          const offset = header ? header.offsetHeight + 12 : 80;
          const top = el.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior: 'smooth' });
        };
        const id = setTimeout(doScroll, delay);
        return () => clearTimeout(id);
      }
    }
  }, [location.hash, location.state]);

  return (
    <div id="gallery" className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-gray-100">
      {/* Header Section */}
      <div className="bg-white shadow-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <button
              onClick={handleBackClick}
              className="flex items-center gap-2 text-gray-700 hover:text-blue-600 transition-colors duration-300 group"
            >
              <svg
                className="w-6 h-6 transform group-hover:-translate-x-1 transition-transform duration-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              <span className="font-semibold">Back</span>
            </button>
            
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
              Gallery
            </h1>
            
            <div className="w-20"></div>
          </div>
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <p className="text-lg text-gray-600">
            Explore our collection of {galleryImages.length} stunning photographs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image) => (
            <div
              key={image.id}
              className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer bg-white"
              onClick={() => openLightbox(image)}
            >
              {/* Image Container */}
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={image.url}
                  alt={image.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                />
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-xl font-bold mb-2">{image.title}</h3>
                  <span className="inline-block bg-white bg-opacity-20 backdrop-blur-sm px-3 py-1 rounded-full text-sm">
                    {image.category}
                  </span>
                </div>
              </div>

              {/* Zoom Icon */}
              <div className="absolute top-4 right-4 bg-white bg-opacity-90 backdrop-blur-sm p-2 rounded-full opacity-0 group-hover:opacity-100 transform scale-50 group-hover:scale-100 transition-all duration-300">
                <svg
                  className="w-5 h-5 text-gray-800"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7"
                  />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-95 p-4 animate-fadeIn"
          onClick={closeLightbox}
        >
          <button
            className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors"
            onClick={closeLightbox}
          >
            <svg
              className="w-10 h-10"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>

          <div className="max-w-5xl w-full" onClick={(e) => e.stopPropagation()}>
            <img
              src={selectedImage.url}
              alt={selectedImage.title}
              className="w-full h-auto rounded-lg shadow-2xl"
            />
            <div className="text-center mt-6 text-white">
              <h2 className="text-3xl font-bold mb-2">{selectedImage.title}</h2>
              <p className="text-gray-300">{selectedImage.category}</p>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default GalleryPage;