
'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

export default function Contact() {
  const [isVisible, setIsVisible] = useState(false);
  const [contactInfoVisible, setContactInfoVisible] = useState(false);
  const [mapVisible, setMapVisible] = useState(false);
  const [formVisible, setFormVisible] = useState(false);
  const contactInfoRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setContactInfoVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (contactInfoRef.current) {
      observer.observe(contactInfoRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setMapVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (mapRef.current) {
      observer.observe(mapRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setFormVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (formRef.current) {
      observer.observe(formRef.current);
    }

    return () => observer.disconnect();
  }, []);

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
            <Link href="/services" className="hover:text-yellow-400 transition-colors cursor-pointer">Our Offers</Link>
            <Link href="/about" className="hover:text-yellow-400 transition-colors cursor-pointer">About Us</Link>
            <Link href="/contact" className="text-yellow-400 cursor-pointer">Contact</Link>
          </nav>
          <div className="w-6 h-6 flex items-center justify-center md:hidden">
            <i className="ri-menu-line text-xl cursor-pointer"></i>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center">
        <div 
          className="absolute inset-0 w-full h-full bg-cover bg-center"
          style={{
            backgroundImage: "url('https://prince-limousine.ch/data/files/imagecontact.jpg')"
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/50"></div>
        
        <div className="relative z-10 max-w-6xl mx-auto px-6 w-full">
          <div className="flex items-center justify-center text-center">
            <div className={`space-y-6 transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
              <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                DON&apos;T HESITATE TO<br />
                <span className="text-yellow-400">CONTACT US</span><br />
                FOR MORE INFORMATION!
              </h1>
              <div className="w-24 h-1 bg-yellow-400 mx-auto rounded-full"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form & Info Section */}
      <section ref={formRef} className="py-20 bg-gray-800">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            <div className={`transform transition-all duration-1000 ${formVisible ? 'translate-x-0 opacity-100' : '-translate-x-20 opacity-0'}`}>
              <div className="bg-white rounded-lg shadow-2xl p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Contact Us</h3>
                <form className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Name *</label>
                    <input 
                      type="text" 
                      id="name" 
                      name="name" 
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent text-gray-900"
                      placeholder="Your name"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                    <input 
                      type="email" 
                      id="email" 
                      name="email" 
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent text-gray-900"
                      placeholder="Your email"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                    <textarea 
                      id="message" 
                      name="message" 
                      rows={5}
                      maxLength={500}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent text-gray-900 resize-none"
                      placeholder="Your message (max 500 characters)"
                    ></textarea>
                  </div>
                  
                  <button 
                    type="submit"
                    className="w-full bg-yellow-400 text-gray-900 py-3 px-6 rounded-lg font-semibold hover:bg-yellow-300 transition-colors"
                  >
                    SUBMIT
                  </button>
                  
                  <p className="text-sm text-gray-600 border-t pt-3">(*) Required fields</p>
                </form>
              </div>
            </div>
            
            <div className={`transform transition-all duration-1000 delay-300 ${formVisible ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'}`}>
              <h2 className="text-4xl font-bold mb-6">PRINCE LIMOUSINE</h2>
              <div className="space-y-4 text-lg text-gray-300">
                <p>Route de Meyrin 375, CH-1217 Meyrin (GE)</p>
                <p>info@prince-limousine.ch</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section ref={mapRef} className="py-0 bg-gray-800">
        <div className="w-full">
          <div className={`transform transition-all duration-1000 ${mapVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
            <div className="relative h-96">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2760.8234567890!2d6.0859!3d46.2319!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x478c7c9d1234567%3A0x1234567890123456!2sRoute%20de%20Meyrin%20375%2C%201217%20Meyrin%2C%20Switzerland!5e0!3m2!1sen!2sus!4v1234567890"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-96"
              ></iframe>
              
              <div className="absolute top-4 left-4 bg-yellow-400 text-gray-900 px-4 py-2 rounded-full font-semibold shadow-lg flex items-center">
                <i className="ri-map-pin-fill text-lg mr-2"></i>
                Our Location
              </div>
            </div>
            
            <div className="bg-white text-gray-900 p-6">
              <p className="text-center text-sm">
                The location map will be loaded from an external source, Google Maps. 
                By loading Google Maps, you authorize the configuration of analytics cookies and the storage of your IP address on Google&apos;s servers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section ref={contactInfoRef} className="py-20 bg-gray-900">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: 'ri-map-pin-line',
                title: 'Visit Our Office',
                info: 'Route de Meyrin 375',
                detail: 'CH-1217 Meyrin (GE)',
                description: 'Come see our premium fleet'
              },
              {
                icon: 'ri-phone-line',
                title: 'Call Us Now',
                info: '+41 76 443 99 49',
                detail: 'Available 24/7',
                description: 'Speak directly with our team'
              },
              {
                icon: 'ri-mail-line',
                title: 'Email Support',
                info: 'info@prince-limousine.ch',
                detail: 'Quick response time',
                description: 'Get detailed information'
              },
              {
                icon: 'ri-time-line',
                title: 'Service Hours',
                info: 'Mon-Sun: 24/7',
                detail: 'Always available',
                description: 'Flexible booking times'
              }
            ].map((contact, index) => (
              <div 
                key={index}
                className={`bg-gray-800 p-6 rounded-lg hover:bg-gray-700 transition-all duration-300 transform hover:-translate-y-2 ${contactInfoVisible ? `translate-y-0 opacity-100 scale-100 transition-all duration-700 delay-${index * 150}` : 'translate-y-20 opacity-0 scale-75'}`}
              >
                <div className="w-12 h-12 flex items-center justify-center mx-auto mb-4 bg-yellow-400/10 rounded-full">
                  <i className={`${contact.icon} text-yellow-400 text-2xl`}></i>
                </div>
                <h3 className="text-xl font-semibold mb-3 text-center">{contact.title}</h3>
                <div className="text-center">
                  <div className="text-lg font-medium text-yellow-400 mb-1">{contact.info}</div>
                  <div className="text-gray-300 mb-3">{contact.detail}</div>
                  <div className="text-sm text-gray-400">{contact.description}</div>
                </div>
              </div>
            ))}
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
              <h4 className="text-white font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400">
                <li>General Conditions</li>
                <li>Terms of Use</li>
                <li>Privacy Policy</li>
                <li>Legal Mentions</li>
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
              
              <div className="flex space-x-4 mt-4">
                <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-yellow-400">
                  <i className="ri-facebook-fill text-2xl"></i>
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-yellow-400">
                  <i className="ri-twitter-x-fill text-2xl"></i>
                </a>
                <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-yellow-400">
                  <i className="ri-youtube-fill text-2xl"></i>
                </a>
                <a href="tel:+41764439949" className="text-gray-400 hover:text-yellow-400">
                  <i className="ri-phone-fill text-2xl"></i>
                </a>
                <a href="mailto:info@prince-limousine.ch" className="text-gray-400 hover:text-yellow-400">
                  <i className="ri-mail-fill text-2xl"></i>
                </a>
              </div>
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