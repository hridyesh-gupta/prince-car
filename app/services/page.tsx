
'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

export default function Services() {
  const [heroVisible, setHeroVisible] = useState(false);
  const [servicesVisible, setServicesVisible] = useState(false);
  const [detailsVisible, setDetailsVisible] = useState(false);
  const [featuresVisible, setFeaturesVisible] = useState(false);
  const servicesRef = useRef<HTMLDivElement>(null);
  const detailsRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);

  const vehicleCategories = [
    // Luxury Sedans
    {
      category: "Premium Luxury Sedans",
      vehicles: [
        {
          name: 'Mercedes S-Class 580 AMG',
          description: 'Vehicle available only in Gold and Platinum packages',
          price: 'From 450 CHF/day',
          image: 'https://prince-limousine.ch/data/files/s-class580_foret-1.jpg',
          features: [
            { label: 'Luxury', rating: 4, icon: 'ri-gem-line' },
            { label: 'Elegance', rating: 4, icon: 'ri-award-line' },
            { label: 'Comfort', rating: 5, icon: 'ri-star-line' }
          ]
        },
        {
          name: 'Mercedes S-Class 350 AMG',
          description: 'Vehicle available only in Gold and Platinum packages',
          price: 'From 350 CHF/day',
          image: 'https://prince-limousine.ch/data/files/mercedes-benz-s-350-d-l-5.jpg',
          features: [
            { label: 'Luxury', rating: 4, icon: 'ri-gem-line' },
            { label: 'Elegance', rating: 4, icon: 'ri-award-line' },
            { label: 'Sport', rating: 4, icon: 'ri-speed-line' }
          ]
        },
        {
          name: 'Mercedes C 43 AMG Coupé',
          description: 'Vehicle available only in Gold and Platinum packages',
          price: 'From 300 CHF/day',
          image: 'https://prince-limousine.ch/data/files/platinum_amgc43-11.jpg',
          features: [
            { label: 'Sport', rating: 4, icon: 'ri-speed-line' },
            { label: 'Elegance', rating: 4, icon: 'ri-award-line' },
            { label: 'Comfort', rating: 4, icon: 'ri-star-line' }
          ]
        }
      ]
    },
    // SUVs
    {
      category: "Luxury SUVs",
      vehicles: [
        {
          name: 'Mercedes G-Class 63 AMG',
          description: 'Vehicle available only in Gold and Platinum packages',
          price: 'From 750 CHF/day',
          image: 'https://prince-limousine.ch/data/files/g63_princemeyrin_range.jpg',
          features: [
            { label: 'Luxury', rating: 5, icon: 'ri-gem-line' },
            { label: 'Elegance', rating: 5, icon: 'ri-award-line' },
            { label: 'Sport', rating: 5, icon: 'ri-speed-line' }
          ]
        },
        {
          name: 'Range Rover Vogue',
          description: 'Vehicle available only in Gold and Platinum packages',
          price: 'From 600 CHF/day',
          image: 'https://prince-limousine.ch/data/files/rangevoguenoirparking-2.jpg',
          features: [
            { label: 'Luxury', rating: 4, icon: 'ri-gem-line' },
            { label: 'Elegance', rating: 5, icon: 'ri-award-line' },
            { label: 'Comfort', rating: 5, icon: 'ri-star-line' }
          ]
        },
        {
          name: 'Range Rover Sport',
          description: 'Vehicle available only in Gold and Platinum packages',
          price: 'From 450 CHF/day',
          image: 'https://prince-limousine.ch/data/files/rangeroversportverdures.jpg',
          features: [
            { label: 'Sport', rating: 5, icon: 'ri-speed-line' },
            { label: 'Elegance', rating: 5, icon: 'ri-award-line' },
            { label: 'Comfort', rating: 5, icon: 'ri-star-line' }
          ]
        }
      ]
    },
    // Vans & Multi-passenger
    {
      category: "Premium Vans & Multi-passenger",
      vehicles: [
        {
          name: 'Mercedes V-Class Extra Long',
          description: 'Vehicle available with all packages',
          price: 'From 300 CHF/day',
          image: 'https://prince-limousine.ch/data/files/v-class_verdures-2.jpg',
          features: [
            { label: 'Comfort', rating: 4, icon: 'ri-star-line' },
            { label: 'Elegance', rating: 3, icon: 'ri-award-line' },
            { label: 'Luxury', rating: 3, icon: 'ri-gem-line' }
          ]
        },
        {
          name: 'Mercedes Benz Vito',
          description: 'Vehicle available with all packages',
          price: 'From 250 CHF/day',
          image: 'https://prince-limousine.ch/data/files/mercedesvitogarage-3.jpg',
          features: [
            { label: 'Comfort', rating: 4, icon: 'ri-star-line' },
            { label: 'Luxury', rating: 3, icon: 'ri-gem-line' },
            { label: 'Eco', rating: 3, icon: 'ri-leaf-line' }
          ]
        },
        {
          name: 'Volkswagen Multivan',
          description: 'Vehicle available with all packages',
          price: 'From 220 CHF/day',
          image: 'https://prince-limousine.ch/data/files/multivannoireverdures-2.jpg',
          features: [
            { label: 'Comfort', rating: 3, icon: 'ri-star-line' },
            { label: 'Elegance', rating: 3, icon: 'ri-award-line' },
            { label: 'Hybrid', rating: 3, icon: 'ri-battery-charge-line' }
          ]
        }
      ]
    },
    // Compact Sports
    {
      category: "Compact Sports Cars",
      vehicles: [
        {
          name: 'VW Golf 7 GTI Performance',
          description: 'Vehicle available only in Gold and Platinum packages',
          price: 'From 100 CHF/day',
          image: 'https://prince-limousine.ch/data/files/golf7gti_blanchefacenaturelac..jpg',
          features: [
            { label: 'Sport', rating: 3, icon: 'ri-speed-line' },
            { label: 'Elegance', rating: 3, icon: 'ri-award-line' },
            { label: 'Eco', rating: 3, icon: 'ri-leaf-line' }
          ]
        },
        {
          name: 'Mercedes A-Class 35 AMG',
          description: 'Vehicle available only in Gold and Platinum packages',
          price: 'From 200 CHF/day',
          image: 'https://prince-limousine.ch/data/files/mercedesclassa45p_1734453025-2.jpg',
          features: [
            { label: 'Sport', rating: 4, icon: 'ri-speed-line' },
            { label: 'Elegance', rating: 3, icon: 'ri-award-line' },
            { label: 'Comfort', rating: 4, icon: 'ri-star-line' }
          ]
        },
        {
          name: 'VW Golf 8 GTI Performance',
          description: 'Vehicle available only in Gold and Platinum packages',
          price: 'From 150 CHF/day',
          image: 'https://prince-limousine.ch/data/files/vwgolfparking_1734453025-2.jpg',
          features: [
            { label: 'Sport', rating: 3, icon: 'ri-speed-line' },
            { label: 'Elegance', rating: 3, icon: 'ri-award-line' },
            { label: 'Comfort', rating: 3, icon: 'ri-star-line' }
          ]
        }
      ]
    }
  ];

  useEffect(() => {
    setHeroVisible(true);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setServicesVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (servicesRef.current) {
      observer.observe(servicesRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDetailsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (detailsRef.current) {
      observer.observe(detailsRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setFeaturesVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (featuresRef.current) {
      observer.observe(featuresRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const renderStars = (rating: number) => {
    return '⭐'.repeat(rating);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <header className="bg-gray-800 py-4 px-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 flex items-center justify-center">
              <i className="ri-car-line text-yellow-400 text-2xl"></i>
            </div>
            <span className="text-xl font-bold" style={{fontFamily: 'Pacifico, serif'}}>Prince Limousine</span>
          </div>
          <nav className="hidden md:flex space-x-8">
            <Link href="/" className="hover:text-yellow-400 transition-colors cursor-pointer">Home</Link>
            <Link href="/services" className="text-yellow-400 cursor-pointer">Our Offers</Link>
            <Link href="/about" className="hover:text-yellow-400 transition-colors cursor-pointer">About Us</Link>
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
            backgroundImage: 'url(https://prince-limousine.ch/data/files/mercedesduprince.jpg)'
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/40"></div>
        <div className="relative z-10 max-w-6xl mx-auto px-6 w-full">
          <div className="text-center">
            <div className={`space-y-6 transform transition-all duration-1000 ${heroVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
              <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                PERFORMANCE, REVOLUTION,<br />
                INNOVATION, NOVELTY,<br />
                COMFORT, ELEGANCE<br />
                & <span className="text-yellow-400">LUXURY</span><br />
                ACCESSIBLE TO ALL AT<br />
                <span className="text-yellow-400">PRINCE LIMOUSINE</span>
              </h1>
              <div className="w-24 h-1 bg-yellow-400 mx-auto rounded-full"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Vehicle Categories */}
      {vehicleCategories.map((category, categoryIndex) => (
        <section key={categoryIndex} ref={categoryIndex === 0 ? servicesRef : undefined} className="py-20 bg-gray-800">
          <div className="max-w-6xl mx-auto px-6">
            <div className={`text-center mb-16 transform transition-all duration-1000 ${servicesVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <h2 className="text-4xl font-bold mb-4">
                {category.category}
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {category.vehicles.map((vehicle, index) => (
                <div 
                  key={index} 
                  className={`bg-white text-gray-900 rounded-xl overflow-hidden shadow-xl hover:shadow-yellow-400/20 transition-all duration-500 transform hover:-translate-y-2 ${servicesVisible ? `translate-y-0 opacity-100 scale-100 transition-all duration-700 delay-${index * 100}` : 'translate-y-20 opacity-0 scale-95'}`}
                >
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={vehicle.image}
                      alt={vehicle.name}
                      className="w-full h-full object-cover object-center hover:scale-110 transition-transform duration-500"
                    />
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-3 border-b border-gray-200 pb-3">{vehicle.name}</h3>
                    <p className="text-gray-600 mb-4 leading-relaxed">{vehicle.description}</p>

                    <div className="grid grid-cols-3 gap-4 mb-6">
                      {vehicle.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="text-center">
                          <h4 className="font-semibold text-sm mb-1">{feature.label}</h4>
                          <div className="flex justify-center items-center mb-1">
                            <i className={`${feature.icon} text-yellow-600 text-lg mr-1`}></i>
                          </div>
                          <div className="text-xs">{renderStars(feature.rating)}</div>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between bg-gray-100 p-3 rounded">
                      <div className="text-lg font-bold text-gray-900">{vehicle.price}</div>
                      <button className="bg-yellow-400 text-gray-900 px-4 py-2 rounded font-semibold hover:bg-yellow-300 transition-colors">
                        Reserve
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Service Details */}
      <section ref={detailsRef} className="py-20 bg-gray-900">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              <span className="text-yellow-400">P</span>erformance - <span className="text-yellow-400">R</span>evolution<br />
              <span className="text-yellow-400">I</span>nnovation - <span className="text-yellow-400">N</span>ovelty<br />
              <span className="text-yellow-400">C</span>omfort - <span className="text-yellow-400">E</span>legance & <span className="text-yellow-400">L</span>uxury<br />
              <span className="mt-4 block">That&apos;s <span className="text-yellow-400">PRINCE</span> LIMOUSINE</span>
            </h2>
            
            <div className="w-24 h-1 bg-yellow-400 mx-auto rounded-full mb-8"></div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/about" className="bg-yellow-400 text-gray-900 px-8 py-4 font-semibold hover:bg-yellow-300 transition-colors whitespace-nowrap cursor-pointer">
                ABOUT US
              </Link>
              <Link href="/contact" className="bg-transparent border-2 border-yellow-400 text-yellow-400 px-8 py-4 font-semibold hover:bg-yellow-400 hover:text-gray-900 transition-colors whitespace-nowrap cursor-pointer">
                CONTACT US
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 py-12 px-6">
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
                AMAN & NIRVANA Sàrl<br />
                Route de Meyrin 375<br />
                CH-1217 Meyrin (GE)
              </p>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Main Menu</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/">Home</Link></li>
                <li><Link href="/about">About Us</Link></li>
                <li><Link href="/services">Our Offers</Link></li>
                <li><Link href="/contact">Contact</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Route de Meyrin 375</li>
                <li>CH-1217 Meyrin (GE)</li>
                <li>+41 76 443 99 49</li>
                <li>info@prince-limousine.ch</li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Luxury Car Rental</li>
                <li>Chauffeur Service</li>
                <li>Europe Coverage</li>
                <li>Insurance Packages</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-700 mt-8 pt-8 flex justify-between items-center">
            <p className="text-gray-400">&copy; 2024 Prince Limousine. All rights reserved.</p>
            <br />
          <div className="flex flex-col md:flex-row justify-between items-center">
             <span className="text-white-400 text-sm">
                Developed and maintained with ❤️ by <strong><a href="https://ai.hridx.tech/" className="text-amber-400 underline underline-offset-4">HridxAI</a></strong>...
            </span>
          </div>
          </div>
        </div>
      </footer>
    </div>
  );
}