
'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

export default function About() {
  const [heroVisible, setHeroVisible] = useState(false);
  const [storyVisible, setStoryVisible] = useState(false);
  const [teamVisible, setTeamVisible] = useState(false);
  const [valuesVisible, setValuesVisible] = useState(false);
  const [statsVisible, setStatsVisible] = useState(false);
  const storyRef = useRef<HTMLDivElement>(null);
  const teamRef = useRef<HTMLDivElement>(null);
  const valuesRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  // Show hero section after mount
  useEffect(() => {
    setHeroVisible(true);
  }, []);

  // Observe story section
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStoryVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (storyRef.current) {
      observer.observe(storyRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Observe team section
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTeamVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (teamRef.current) {
      observer.observe(teamRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Observe values section
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setValuesVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (valuesRef.current) {
      observer.observe(valuesRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Observe stats section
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

  const values = [
    {
      icon: 'ri-shield-heart-line',
      title: 'Quality Service Daily',
      subtitle: 'Our "Passion"',
      description:
        'Offering the best service is accessible for any company, continuing to do it daily for you is our "Passion".',
    },
    {
      icon: 'ri-gem-line',
      title: 'Diverse Fleet',
      subtitle: 'The "Intelligent" Choice',
      description:
        'We offer quality service and a wide choice of luxury rental cars in Switzerland, the "Intelligent" choice.',
    },
    {
      icon: 'ri-toolbox-line',
      title: 'Car Rental "Revolution"',
      subtitle: 'In Switzerland',
      description:
        'Making your life simpler and procedures easier in car rental in Switzerland is our main objective. For you, we have "Revolutionized" everything.',
    },
    {
      icon: 'ri-money-dollar-circle-line',
      title: 'Innovation, Comfort & Elegance',
      subtitle: 'At the Best Price',
      description:
        'In the automotive world, Innovation, Comfort, Elegance rhyme with big budgets, at Prince Limousine, we think about small budgets.',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <header className="bg-gray-800 py-4 px-6">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 flex items-center justify-center">
              <i className="ri-car-line text-yellow-400 text-2xl"></i>
            </div>
            <span className="text-xl font-bold" style={{ fontFamily: 'Pacifico, serif' }}>
              Prince Limousine
            </span>
          </Link>
          <nav className="hidden md:flex space-x-8">
            <Link href="/" className="hover:text-yellow-400 transition-colors cursor-pointer">
              Home
            </Link>
            <Link href="/services" className="hover:text-yellow-400 transition-colors cursor-pointer">
              Our Offers
            </Link>
            <Link href="/about" className="text-yellow-400 cursor-pointer">
              About Us
            </Link>
            <Link href="/contact" className="hover:text-yellow-400 transition-colors cursor-pointer">
              Contact
            </Link>
          </nav>
          <div className="w-6 h-6 flex items-center justify-center md:hidden">
            <i className="ri-menu-line text-xl cursor-pointer"></i>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section
        className="relative h-screen flex items-center justify-center"
        style={{
          backgroundImage: 'url(https://prince-limousine.ch/data/files/princecar.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/40"></div>
        <div className="relative z-10 max-w-6xl mx-auto px-6 w-full">
          <div className="text-center">
            <div
              className={`space-y-6 transform transition-all duration-1000 ${
                heroVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
              }`}
            >
              <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                YOU WILL FEEL LIKE A
                <br />
                <span className="text-yellow-400">PRINCE</span> WITH OUR COMPANY
              </h1>
              <div className="w-24 h-1 bg-yellow-400 mx-auto rounded-full"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section ref={storyRef} className="py-20 bg-gray-800">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div
              className={`space-y-6 transform transition-all duration-1000 ${
                storyVisible ? 'translate-x-0 opacity-100' : '-translate-x-20 opacity-0'
              }`}
            >
              {/* Fixed mismatched tags: changed <div> to <p> and closed correctly */}
              <p className="text-lg text-yellow-400 mb-4">
                <span className="text-yellow-400">P</span>erformance,{' '}
                <span className="text-yellow-400">R</span>evolution,{' '}
                <span className="text-yellow-400">I</span>NTELLIGENCE,{' '}
                <span className="text-yellow-400">n</span>ovelty,{' '}
                <span className="text-yellow-400">c</span>omfort AND{' '}
                <span className="text-yellow-400">e</span>legance tailored for ALL your road trips in
                SWITZERLAND or to Europe. Book your rental car with or without chauffeur.
              </p>
              <h2 className="text-4xl font-bold">
                Everything About <span className="text-yellow-400">PRINCE</span> LIMOUSINE
              </h2>
              <div className="w-24 h-1 bg-yellow-400 rounded-full"></div>
              <p className="text-gray-300 text-lg leading-relaxed">
                &quot;Passionate&quot; about cars, we had the vision to &quot;Reinvent&quot; for you in Switzerland, the
                &quot;Intelligent&quot; choice to discover &quot;Innovation&quot;, &quot;Comfort&quot;, &quot;Elegance&quot; and Luxury in
                the automotive world, to enjoy it like a &quot;PRINCE&quot;, at the best price.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                Our goal is to offer you a unique car rental service for all your travel needs within
                Switzerland or to Europe.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                Take the wheel of one of our luxurious cars exceptionally chosen for your driving
                pleasure and spend unforgettable moments alone, as a couple or simply with family.
              </p>
            </div>
            <div
              className={`relative transform transition-all duration-1000 delay-300 ${
                storyVisible ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'
              }`}
            >
              <img
                src="https://prince-limousine.ch/data/files/lambo_montagnes-2.png"
                alt="Luxury Car in Mountains"
                className="w-full h-auto object-cover rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section ref={valuesRef} className="py-20 bg-gray-900">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="grid md:grid-cols-2 gap-8">
              {values.map((value, index) => (
                <div
                  key={index}
                  className={`
                    transform transition-all duration-700 delay-${index * 150}
                    ${valuesVisible ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-20 opacity-0 scale-95'}
                  `}
                >
                  <div className="w-16 h-16 flex items-center justify-center mb-4 bg-yellow-400/10 rounded-lg">
                    <i className={`${value.icon} text-yellow-400 text-2xl`}></i>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                  <h4 className="text-yellow-400 font-medium mb-3">{value.subtitle}</h4>
                  <p className="text-gray-300 text-sm leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>

            <div
              className={`space-y-6 transform transition-all duration-1000 delay-300 ${
                valuesVisible ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'
              }`}
            >
              <h2 className="text-4xl font-bold">
                Live Your Dream <span className="text-yellow-400">Car Sensations</span>
                <br />
                with <span className="text-yellow-400">PRINCE LIMOUSINE</span>
              </h2>
              <div className="w-24 h-1 bg-yellow-400 rounded-full"></div>
              <p className="text-gray-300 text-lg leading-relaxed">
                <strong>
                  Rent your touring car, with or without chauffeur, city car, coupé, estate, SUV, 4x4,
                  minibus or limousine, for your journeys in Switzerland and to Europe, whether it
                  be:
                </strong>
              </p>
              <div className="space-y-4">
                <p className="text-gray-300">
                  <strong>- a romantic getaway or an event,</strong>
                </p>
                <p className="text-gray-300">
                  <strong>- a business trip or a seminar,</strong>
                </p>
                <p className="text-gray-300">
                  <strong>- a medical appointment or transportation,</strong>
                </p>
              </div>
              <p className="text-gray-300 text-lg leading-relaxed">
                <strong>You are in the ideal place and you have made the &quot;Intelligent&quot; choice, PRINCE LIMOUSINE.</strong>
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                <strong>Our teams of professionals remain at your disposal daily, for all your transportation needs.</strong>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section ref={statsRef} className="py-20 bg-gray-800">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              <span className="text-yellow-400">P</span>erformance -{' '}
              <span className="text-yellow-400">R</span>evolution<br />
              <span className="text-yellow-400">I</span>ntelligence -{' '}
              <span className="text-yellow-400">N</span>novelty<br />
              <span className="text-yellow-400">C</span>omfort -{' '}
              <span className="text-yellow-400">E</span>legance -{' '}
              <span className="text-yellow-400">L</span>uxury<br />
              <span className="mt-4 block">
                That&apos;s <span className="text-yellow-400">PRINCE</span> LIMOUSINE
              </span>
            </h2>
            <div className="w-24 h-1 bg-yellow-400 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: '1000+', label: 'Happy Customers', icon: 'ri-user-heart-line' },
              { number: '5+', label: 'Years in Business', icon: 'ri-time-line' },
              { number: '20+', label: 'Premium Vehicles', icon: 'ri-car-line' },
              { number: '100%', label: 'Customer Satisfaction', icon: 'ri-star-line' },
            ].map((stat, index) => (
              <div
                key={index}
                className={`
                  transform transition-all duration-700 delay-${index * 200}
                  ${statsVisible ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-20 opacity-0 scale-75'}
                `}
              >
                <div className="bg-gray-900 rounded-2xl p-8 hover:bg-gray-700 transition-colors">
                  <div className="w-12 h-12 flex items-center justify-center mx-auto mb-4 bg-yellow-400/10 rounded-full">
                    <i className={`${stat.icon} text-yellow-400 text-2xl`}></i>
                  </div>
                  <div className="text-3xl font-bold text-yellow-400 mb-2">{stat.number}</div>
                  <div className="text-gray-300">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">
            <span className="text-yellow-400">P</span>erformance -{' '}
            <span className="text-yellow-400">R</span>evolution<br />
            <span className="text-yellow-400">I</span>nnovation -{' '}
            <span className="text-yellow-400">N</span>ovelty<br />
            <span className="text-yellow-400">C</span>omfort -{' '}
            <span className="text-yellow-400">E</span>legance &{' '}
            <span className="text-yellow-400">L</span>uxury<br />
            <span className="mt-4 block">
              That&apos;s <span className="text-yellow-400">PRINCE</span> LIMOUSINE
            </span>
          </h2>

          <div className="w-24 h-1 bg-yellow-400 mx-auto rounded-full mb-8"></div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/services"
              className="bg-yellow-400 text-gray-900 px-8 py-4 font-semibold hover:bg-yellow-300 transition-colors whitespace-nowrap cursor-pointer"
            >
              ALL OUR OFFERS
            </Link>
            <Link
              href="/contact"
              className="bg-transparent border-2 border-yellow-400 text-yellow-400 px-8 py-4 font-semibold hover:bg-yellow-400 hover:text-gray-900 transition-colors whitespace-nowrap cursor-pointer"
            >
              CONTACT US
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <Link href="/" className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 flex items-center justify-center">
                  <i className="ri-car-line text-yellow-400 text-2xl"></i>
                </div>
                <span className="text-xl font-bold" style={{ fontFamily: 'Pacifico, serif' }}>
                  Prince Limousine
                </span>
              </Link>
              <p className="text-gray-400 mb-4">
                AMAN &amp; NIRVANA Sàrl<br />
                Route de Meyrin 375<br />
                CH-1217 Meyrin (GE)
              </p>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Main Menu</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link href="/">Home</Link>
                </li>
                <li>
                  <Link href="/about">About Us</Link>
                </li>
                <li>
                  <Link href="/services">Our Offers</Link>
                </li>
                <li>
                  <Link href="/contact">Contact</Link>
                </li>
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
            {/* <Link
              href="https://ai.hridx.tech/"
              className="text-gray-400 hover:text-yellow-400 transition-colors"
            >
              Developed and maintained with ❤️ by <strong><a href="https://ai.hridx.tech/" className="text-amber-400 underline underline-offset-4">HridxAI</a></strong>...
            </Link> */}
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
