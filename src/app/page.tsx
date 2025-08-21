'use client';

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Phone, Globe, X, Info, CheckCircle, Star, Award, Menu } from "lucide-react";
import { useState, useEffect } from "react";

// Countdown Timer Component
function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({
    days: 70,
    hours: 12,
    minutes: 7,
    seconds: 6
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prevTime => {
        let { days, hours, minutes, seconds } = prevTime;

        if (seconds > 0) {
          seconds--;
        } else if (minutes > 0) {
          seconds = 59;
          minutes--;
        } else if (hours > 0) {
          seconds = 59;
          minutes = 59;
          hours--;
        } else if (days > 0) {
          seconds = 59;
          minutes = 59;
          hours = 23;
          days--;
        } else {
          // Timer finished
          clearInterval(timer);
          return { days: 0, hours: 0, minutes: 0, seconds: 0 };
        }

        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex items-center gap-2">
      <div className="bg-slate-600 px-2 py-1 rounded">
        <span className="text-lg font-bold">{timeLeft.days.toString().padStart(2, '0')}</span>
        <div className="text-xs">DAY</div>
      </div>
      <span>:</span>
      <div className="bg-slate-600 px-2 py-1 rounded">
        <span className="text-lg font-bold">{timeLeft.hours.toString().padStart(2, '0')}</span>
        <div className="text-xs">HRS</div>
      </div>
      <span>:</span>
      <div className="bg-slate-600 px-2 py-1 rounded">
        <span className="text-lg font-bold">{timeLeft.minutes.toString().padStart(2, '0')}</span>
        <div className="text-xs">MIN</div>
      </div>
      <span>:</span>
      <div className="bg-slate-600 px-2 py-1 rounded">
        <span className="text-lg font-bold">{timeLeft.seconds.toString().padStart(2, '0')}</span>
        <div className="text-xs">SEC</div>
      </div>
    </div>
  );
}

// Mobile Menu Component
function MobileMenu({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  return (
    <div className={`fixed inset-0 z-50 bg-[#c83233] text-white transform transition-transform duration-300 md:hidden ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
      <div className="flex items-center justify-between p-4 border-b border-red-400">
        <div className="text-white font-bold text-xl">
          <span>Kenya Airways</span>
          <div className="text-sm font-normal">The Pride of Africa</div>
        </div>
        <button onClick={onClose} className="p-2">
          <X className="w-6 h-6" />
        </button>
      </div>

      <nav className="flex flex-col p-4 space-y-4">
        <a href="#" className="py-3 px-4 hover:bg-red-600 rounded transition-colors duration-300" onClick={onClose}>
          Explore
        </a>
        <a href="#" className="py-3 px-4 hover:bg-red-600 rounded transition-colors duration-300" onClick={onClose}>
          Plan
        </a>
        <a href="#" className="py-3 px-4 hover:bg-red-600 rounded transition-colors duration-300" onClick={onClose}>
          Book & Manage
        </a>
        <a href="#" className="py-3 px-4 hover:bg-red-600 rounded transition-colors duration-300" onClick={onClose}>
          Experience
        </a>
        <a href="#" className="py-3 px-4 hover:bg-red-600 rounded transition-colors duration-300" onClick={onClose}>
          Loyalty Program
        </a>
        <a href="#" className="py-3 px-4 hover:bg-red-600 rounded transition-colors duration-300" onClick={onClose}>
          Help
        </a>
      </nav>

      <div className="absolute bottom-4 left-4 right-4 border-t border-red-400 pt-4">
        <div className="flex items-center gap-2 text-sm">
          <Phone className="w-4 h-4" />
          <span>+254 711 024 747</span>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />

      {/* Alert Banners */}
      <div className="bg-slate-800 text-white px-4 py-2 text-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Info className="w-4 h-4 text-blue-400" />
            <span>ETA no Longer Required for African and Most Caribbean Citizens</span>
            <a href="#" className="underline hover:no-underline">Learn More</a>
          </div>
        </div>
      </div>

      <div className="bg-green-600 text-white px-4 py-2 text-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4" />
            <span>UK Electronic Travel Authorisation Requirement</span>
            <a href="#" className="underline hover:no-underline">Read More</a>
          </div>
          <Button variant="ghost" size="sm" className="text-white hover:bg-green-700">
            <X className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Header */}
      <header className="bg-[#c83233] text-white">
        <div className="max-w-7xl mx-auto px-4">
          {/* Top bar */}
          <div className="flex items-center justify-between py-2 text-sm border-b border-red-400">
            <div className="flex items-center gap-6">
              <a href="#" className="hover:underline transition-all duration-300">ABOUT US</a>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>+254 711 024 747</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4" />
              <span>UNITED STATES - ENGLISH (UN)</span>
            </div>
          </div>

          {/* Main navigation */}
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center">
              <div className="text-white font-bold text-2xl hover:scale-105 transition-transform duration-300 cursor-pointer">
                <span className="text-white">Kenya Airways</span>
                <div className="text-sm font-normal">The Pride of Africa</div>
              </div>
            </div>

            <nav className="hidden md:flex items-center gap-8">
              <a href="#" className="hover:text-red-200 font-medium transition-colors duration-300 hover:scale-110 transform">Explore</a>
              <a href="#" className="hover:text-red-200 font-medium transition-colors duration-300 hover:scale-110 transform">Plan</a>
              <a href="#" className="hover:text-red-200 font-medium transition-colors duration-300 hover:scale-110 transform">Book & Manage</a>
              <a href="#" className="hover:text-red-200 font-medium transition-colors duration-300 hover:scale-110 transform">Experience</a>
              <a href="#" className="hover:text-red-200 font-medium transition-colors duration-300 hover:scale-110 transform">Loyalty Program</a>
              <a href="#" className="hover:text-red-200 font-medium transition-colors duration-300 hover:scale-110 transform">Help</a>
            </nav>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 hover:bg-red-600 rounded transition-colors duration-300"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Countdown Banner */}
      <div className="bg-slate-700 text-white py-3">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-4 text-sm flex-wrap">
            <span>Standard Chartered Marathon Sale Ends in:</span>
            <CountdownTimer />
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div
        className="relative min-h-[600px] bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('https://ext.same-assets.com/1673382831/1414868509.jpeg')`
        }}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white max-w-4xl mx-auto px-4">
            {/* Promotional Content */}
            <div className="mb-8">
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4">
                Use Code SCM25 to Enjoy up to:
              </h1>
              <div className="flex flex-col md:flex-row items-center justify-center gap-6 text-lg md:text-xl lg:text-2xl font-semibold">
                <div className="bg-[#c83233] px-6 py-3 rounded-lg">
                  5% OFF Domestic Flights
                </div>
                <div className="bg-[#c83233] px-6 py-3 rounded-lg">
                  15% OFF International Flights
                </div>
              </div>
              <p className="mt-4 text-lg">Together, we run further!</p>
            </div>

            {/* Flight Search Widget */}
            <div className="bg-white/95 backdrop-blur-sm rounded-lg p-6 max-w-4xl mx-auto">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-shrink-0">
                  <Select defaultValue="return">
                    <SelectTrigger className="w-full md:w-32">
                      <SelectValue placeholder="Trip type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="return">Return</SelectItem>
                      <SelectItem value="oneway">One Way</SelectItem>
                      <SelectItem value="multicity">Multi City</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex-1">
                  <div className="relative">
                    <Input
                      placeholder="Where from?"
                      className="pl-10"
                    />
                    <div className="absolute left-3 top-1/2 -translate-y-1/2">
                      <svg className="w-4 h-4 text-gray-400" viewBox="0 0 24 24" fill="none">
                        <path d="M12 2L13.09 8.26L22 9L13.09 9.74L12 22L10.91 9.74L2 9L10.91 8.26L12 2Z" fill="currentColor"/>
                      </svg>
                    </div>
                  </div>
                </div>

                <div className="flex-1">
                  <div className="relative">
                    <Input
                      placeholder="Where to?"
                      className="pl-10"
                    />
                    <div className="absolute left-3 top-1/2 -translate-y-1/2">
                      <svg className="w-4 h-4 text-gray-400" viewBox="0 0 24 24" fill="none">
                        <path d="M21 16V14C21 13.45 20.55 13 20 13H16L14.5 11.5C14.1 11.1 13.6 10.9 13.09 10.9H7V9C7 8.45 6.55 8 6 8S5 8.45 5 9V19C5 19.55 5.45 20 6 20S7 19.55 7 19V18H13.09C13.6 18 14.1 17.8 14.5 17.4L16 15.9H20C20.55 15.9 21 15.45 21 14.9Z" fill="currentColor"/>
                      </svg>
                    </div>
                  </div>
                </div>

                <Button
                  className="bg-[#c83233] hover:bg-red-700 text-white px-8 py-6 text-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg transform"
                  size="lg"
                >
                  <Search className="w-5 h-5 mr-2" />
                  Search
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Asante Rewards Promotion */}
      <div className="bg-blue-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-6 md:mb-0">
              <h2 className="text-2xl md:text-3xl font-bold mb-2">
                Asante Rewards Members: Get up to 10% OFF
              </h2>
              <p className="text-lg">Use code ASANTE10 at checkout</p>
            </div>
            <Button className="bg-white text-blue-900 hover:bg-gray-100 px-8 py-3 text-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg transform">
              Learn More
            </Button>
          </div>
        </div>
      </div>

      {/* Plan Your Trip Section */}
      <div className="bg-gray-50 py-16 animate-fade-in">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12 animate-slide-up">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Plan Your Trip
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:scale-105 hover:-translate-y-2">
              <img
                src="https://ext.same-assets.com/1673382831/4031548529.jpeg"
                alt="Discover Where We Fly"
                className="w-full h-48 object-cover transition-transform duration-300 hover:scale-110"
              />
              <div className="p-4">
                <h3 className="font-semibold text-lg">Discover Where We Fly</h3>
              </div>
            </div>

            <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:scale-105 hover:-translate-y-2">
              <img
                src="https://ext.same-assets.com/1673382831/1347093621.jpeg"
                alt="Special Care"
                className="w-full h-48 object-cover transition-transform duration-300 hover:scale-110"
              />
              <div className="p-4">
                <h3 className="font-semibold text-lg">Special Care</h3>
              </div>
            </div>

            <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:scale-105 hover:-translate-y-2">
              <img
                src="https://ext.same-assets.com/1673382831/1181894954.jpeg"
                alt="Baggage Information"
                className="w-full h-48 object-cover transition-transform duration-300 hover:scale-110"
              />
              <div className="p-4">
                <h3 className="font-semibold text-lg">Baggage Information</h3>
              </div>
            </div>

            <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:scale-105 hover:-translate-y-2">
              <img
                src="https://ext.same-assets.com/1673382831/2302872095.jpeg"
                alt="Travel Requirements"
                className="w-full h-48 object-cover transition-transform duration-300 hover:scale-110"
              />
              <div className="p-4">
                <h3 className="font-semibold text-lg">Travel Requirements</h3>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Awards Section */}
      <div className="bg-white py-16 animate-fade-in">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 animate-slide-up">Africa's Leading Airline</h2>
          <div className="flex flex-col md:flex-row items-center justify-center gap-8">
            <div className="flex items-center gap-4">
              <Award className="w-12 h-12 text-yellow-500" />
              <div className="text-left">
                <h3 className="font-semibold text-lg">World Travel Awards 2024</h3>
                <p className="text-gray-600">Africa's Leading Airline</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Star className="w-12 h-12 text-yellow-500" />
              <div className="text-left">
                <h3 className="font-semibold text-lg">SkyTeam Alliance</h3>
                <p className="text-gray-600">Member since 2007</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-slate-800 text-white py-12 animate-fade-in">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-red-300 transition-colors duration-300">Book a Flight</a></li>
                <li><a href="#" className="hover:text-red-300 transition-colors duration-300">Check In</a></li>
                <li><a href="#" className="hover:text-red-300 transition-colors duration-300">Flight Status</a></li>
                <li><a href="#" className="hover:text-red-300 transition-colors duration-300">Manage Booking</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-4">Popular Destinations</h3>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-red-300 transition-colors duration-300">Nairobi</a></li>
                <li><a href="#" className="hover:text-red-300 transition-colors duration-300">London</a></li>
                <li><a href="#" className="hover:text-red-300 transition-colors duration-300">Dubai</a></li>
                <li><a href="#" className="hover:text-red-300 transition-colors duration-300">New York</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-4">Customer Support</h3>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <span>+254 734 104 747</span>
                </li>
                <li><a href="#" className="hover:text-red-300 transition-colors duration-300">Contact Us</a></li>
                <li><a href="#" className="hover:text-red-300 transition-colors duration-300">FAQs</a></li>
                <li><a href="#" className="hover:text-red-300 transition-colors duration-300">Travel Alerts</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-4">Asante Rewards</h3>
              <p className="text-gray-300 mb-4">Join our loyalty program and earn miles on every flight.</p>
              <Button className="bg-[#c83233] hover:bg-red-700 transition-all duration-300 hover:scale-105 hover:shadow-lg transform">Join Now</Button>
            </div>
          </div>

          <div className="border-t border-gray-600 mt-8 pt-8 text-center">
            <p className="text-gray-400">© 2025 Kenya Airways. All rights reserved. The Pride of Africa.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
