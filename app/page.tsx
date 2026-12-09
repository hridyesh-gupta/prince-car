
'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [statsVisible, setStatsVisible] = useState(false);
  const [servicesVisible, setServicesVisible] = useState(false);
  const [galleryVisible, setGalleryVisible] = useState(false);
  const statsRef = useRef(null);
  const servicesRef = useRef(null);
  const galleryRef = useRef(null);

  const rentalPackages = [
    {
      title: 'Basic Package',
      subtitle: 'VW Golf 7 GTI Performance',
      price: '100 CHF/day',
      image: 'https://prince-limousine.ch/data/files/theme/golf7gti_blanchefacenaturelac..jpg',
      features: [
        { icon: 'ri-car-line', label: 'Insurance', value: 'Basic' },
        { icon: 'ri-phone-line', label: 'Assistance', value: 'Not included' },
        { icon: 'ri-earth-line', label: 'Europe', value: 'Not included' }
      ]
    },
    {
      title: 'Gold Package', 
      subtitle: 'VW Multivan',
      price: '250 CHF/day',
      image: 'https://prince-limousine.ch/data/files/gold_vwmultivan.jpg',
      features: [
        { icon: 'ri-car-line', label: 'Insurance', value: 'Gold' },
        { icon: 'ri-phone-line', label: 'Assistance', value: 'Switzerland' },
        { icon: 'ri-earth-line', label: 'Europe', value: 'Not included' }
      ]
    },
    {
      title: 'Platinum Package',
      subtitle: 'Mercedes C 43 AMG Coupé',
      price: '400 CHF/day', 
      image: 'https://prince-limousine.ch/data/files/platinum_amgc43-3.jpg',
      features: [
        { icon: 'ri-car-line', label: 'Insurance', value: 'Platinum' },
        { icon: 'ri-phone-line', label: 'Assistance', value: 'Switzerland/Europe' },
        { icon: 'ri-earth-line', label: 'Europe', value: 'Included' }
      ]
    }
  ];

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % rentalPackages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [rentalPackages.length]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <header className="bg-gray-800 py-4 px-6">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 flex items-center justify-center">
              <i className="ri-car-line text-yellow-400 text-2xl"></i>
            </div>
            <span className="text-xl font-bold" style={{fontFamily: 'Pacifico, serif'}}>Prince Limousine</span>
          </Link>
          <nav className="hidden md:flex space-x-8">
            <Link href="/" className="text-yellow-400 cursor-pointer">Home</Link>
            <Link href="/about" className="hover:text-yellow-400 transition-colors cursor-pointer">About Us</Link>
            <Link href="/services" className="hover:text-yellow-400 transition-colors cursor-pointer">Our Offers</Link>
            <Link href="/contact" className="hover:text-yellow-400 transition-colors cursor-pointer">Contact</Link>
          </nav>
          <div className="w-6 h-6 flex items-center justify-center md:hidden">
            <i className="ri-menu-line text-xl cursor-pointer"></i>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 w-full h-full bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://prince-limousine.ch/data/files/maybach_prince.jpg)'
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/40"></div>
        <div className="relative z-10 max-w-6xl mx-auto px-6 w-full">
          <div className="flex items-center justify-center">
            <div className={`space-y-6 transform transition-all duration-1000 text-center ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0'}`}>
              <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                CAR RENTAL<br />
                <span className="text-yellow-400">REINVENTED</span> FOR YOU<br />
                IN SWITZERLAND <span className="text-yellow-400">🇨🇭</span>
              </h1>
              <p className="text-lg text-gray-300 max-w-3xl mx-auto">
                <strong>Visit Switzerland or Europe behind the wheel of a convertible, city car, 4X4 or get driven in a van by a professional chauffeur.<br />
                The ideal solution and the &quot;Intelligent&quot; choice is Prince Limousine.</strong>
              </p>
              <div className="flex justify-center space-x-4">
                <Link href="/about">
                  <button className="bg-transparent border-2 border-yellow-400 text-yellow-400 px-8 py-3 font-semibold hover:bg-yellow-400 hover:text-gray-900 transition-colors whitespace-nowrap cursor-pointer">
                    MORE INFORMATION
                  </button>
                </Link>
                <Link href="/services">
                  <button className="bg-yellow-400 text-gray-900 px-8 py-3 font-semibold hover:bg-yellow-300 transition-colors whitespace-nowrap cursor-pointer">
                    BOOK NOW
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Daily Availability and Packages Section */}
      <section ref={statsRef} className="py-16 bg-gray-700">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">
              <span className="text-white">Daily Availability and Packages</span>
            </h2>
            <div className="w-24 h-1 bg-yellow-400 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {rentalPackages.map((pkg, index) => (
              <div key={index} className={`transform transition-all duration-700 delay-${index * 200} ${statsVisible ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-20 opacity-0 scale-75'}`}>
                <div className="bg-white text-gray-900 rounded-lg shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300">
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={pkg.image}
                      alt={pkg.subtitle}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2 border-b border-gray-200 pb-2">{pkg.title}</h3>
                    <h4 className="text-lg font-semibold text-gray-700 mb-4">{pkg.subtitle}</h4>
                    
                    <div className="space-y-4 mb-6">
                      {pkg.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center justify-center text-sm">
                          <div className="flex items-center space-x-2">
                            <div className="w-6 h-6 flex items-center justify-center">
                              <i className={`${feature.icon} text-gray-600 text-lg`}></i>
                            </div>
                            <span className="font-medium">{feature.label}:</span>
                            <span className="text-gray-600">{feature.value}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    <div className="flex items-center justify-between bg-gray-100 p-3 rounded mt-4">
                      <div className="text-xl font-bold text-gray-900">{pkg.price}</div>
                      <button className="bg-yellow-400 text-gray-900 px-4 py-2 rounded font-semibold hover:bg-yellow-300 transition-colors">
                        Reserve
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* More Offers Section */}
      <section className="py-20 bg-gray-700">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">
            More <span className="text-yellow-400">Offers</span>
          </h2>
          
          <div className="w-24 h-1 bg-yellow-400 mx-auto rounded-full mb-8"></div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/services">
              <button className="bg-yellow-400 text-gray-900 px-8 py-4 font-semibold hover:bg-yellow-300 transition-colors whitespace-nowrap cursor-pointer">
                ALL OUR OFFERS
              </button>
            </Link>
            <Link href="/contact">
              <button className="bg-transparent border-2 border-yellow-400 text-yellow-400 px-8 py-4 font-semibold hover:bg-yellow-400 hover:text-gray-900 transition-colors whitespace-nowrap cursor-pointer">
                CONTACT US
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 py-12 px-6 border-t border-gray-700">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 flex items-center justify-center">
                  <i className="ri-car-line text-yellow-400 text-2xl"></i>
                </div>
                <span className="text-xl font-bold" style={{fontFamily: 'Pacifico, serif'}}>Prince Limousine</span>
              </div>
              <p className="text-gray-400 mb-4">
                Prince Car SA<br />
                Rue des Moissons 66<br />
                CH-2800 Delémont (JU)
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Main Menu</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/" className="hover:text-yellow-400 transition-colors">Home</Link></li>
                <li><Link href="/about" className="hover:text-yellow-400 transition-colors">About Us</Link></li>
                <li><Link href="/services" className="hover:text-yellow-400 transition-colors">Our Offers</Link></li>
                <li><Link href="/contact" className="hover:text-yellow-400 transition-colors">Contact</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-yellow-400 transition-colors">General Conditions</a></li>
                <li><a href="#" className="hover:text-yellow-400 transition-colors">Terms of Use</a></li>
                <li><a href="#" className="hover:text-yellow-400 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-yellow-400 transition-colors">Legal Mentions</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-400 mb-4">
                <li>Rue des Moissons 66</li>
                <li>CH-2800 Delémont (JU)</li>
                <li>+41 76 443 99 49</li>
                <li>info@prince-limousine.ch</li>
              </ul>
              
              <div className="flex space-x-4">
                <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-yellow-400 transition-colors">
                  <i className="ri-facebook-fill text-2xl"></i>
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-yellow-400 transition-colors">
                  <i className="ri-twitter-x-fill text-2xl"></i>
                </a>
                <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-yellow-400 transition-colors">
                  <i className="ri-youtube-fill text-2xl"></i>
                </a>
                <a href="tel:+41764439949" className="text-gray-400 hover:text-yellow-400 transition-colors">
                  <i className="ri-phone-fill text-2xl"></i>
                </a>
                <a href="mailto:info@prince-limousine.ch" className="text-gray-400 hover:text-yellow-400 transition-colors">
                  <i className="ri-mail-fill text-2xl"></i>
                </a>
              </div>
            </div>
          </div>
          <br />
          <div className="flex flex-col md:flex-row justify-between items-center">
             <span className="text-white-400 text-sm">
                Developed and maintained with ❤️ by <strong><a href="https://ai.hridx.tech/" className="text-amber-400 underline underline-offset-4">HridxAI</a></strong>...
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
