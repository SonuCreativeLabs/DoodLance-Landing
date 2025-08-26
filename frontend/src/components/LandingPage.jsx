import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { 
  Search, 
  Shield, 
  Coins, 
  Users, 
  MapPin, 
  Star, 
  ArrowRight, 
  Smartphone, 
  CheckCircle,
  Zap,
  Award,
  Globe,
  Menu,
  X
} from 'lucide-react';
import { WaitlistForm, SuccessState } from './WaitlistForm';
import { trackEvent } from '../utils/mock';

export const LandingPage = () => {
  const [showForm, setShowForm] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [successData, setSuccessData] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    trackEvent('view_page');
  }, []);

  const handleFormSuccess = (data) => {
    setSuccessData(data);
    setShowSuccess(true);
    setShowForm(false);
  };

  const scrollToForm = () => {
    trackEvent('click_cta_hero');
    setShowForm(true);
    setTimeout(() => {
      document.getElementById('signup-form')?.scrollIntoView({ 
        behavior: 'smooth',
        block: 'center'
      });
    }, 100);
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  if (showSuccess) {
    return (
      <div className="min-h-screen pt-20" style={{background: '#111111'}}>
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 right-20 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 left-20 w-80 h-80 bg-purple-500/8 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
        </div>
        <div className="container mx-auto px-6 py-12 relative z-10">
          <SuccessState userData={successData} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen text-white" style={{background: '#111111'}}>
      {/* Sticky Navigation */}
      <nav className="fixed top-0 w-full backdrop-blur-sm border-b border-gray-800 z-50" style={{background: 'rgba(17, 17, 17, 0.9)'}}>
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-purple-700 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">D</span>
              </div>
              <span className="text-xl font-bold text-white">DoodLance</span>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#how-it-works" className="text-gray-300 hover:text-white transition-colors">
                How it works
              </a>
              <a href="#features" className="text-gray-300 hover:text-white transition-colors">
                Features
              </a>
              <a href="#faq" className="text-gray-300 hover:text-white transition-colors">
                FAQ
              </a>
              <Button 
                onClick={scrollToForm}
                className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 rounded-xl"
              >
                Join Early Access
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-white"
              onClick={toggleMobileMenu}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 border-t border-gray-800">
              <div className="flex flex-col space-y-4 pt-4">
                <a 
                  href="#how-it-works" 
                  className="text-gray-300 hover:text-white transition-colors"
                  onClick={toggleMobileMenu}
                >
                  How it works
                </a>
                <a 
                  href="#features" 
                  className="text-gray-300 hover:text-white transition-colors"
                  onClick={toggleMobileMenu}
                >
                  Features
                </a>
                <a 
                  href="#faq" 
                  className="text-gray-300 hover:text-white transition-colors"
                  onClick={toggleMobileMenu}
                >
                  FAQ
                </a>
                <Button 
                  onClick={() => {
                    scrollToForm();
                    toggleMobileMenu();
                  }}
                  className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 rounded-xl w-full"
                >
                  Join Early Access
                </Button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section with Enhanced Background */}
      <section className="pt-32 pb-20 px-6 relative overflow-hidden" style={{background: '#111111'}}>
        {/* Complex Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Large floating orbs */}
          <div className="absolute -top-40 -right-32 w-96 h-96 bg-purple-600/15 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-40 -left-32 w-96 h-96 bg-purple-500/15 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
          
          {/* Central gradient overlay */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-gradient-to-r from-purple-600/8 to-purple-500/8 rounded-full blur-3xl"></div>
          
          {/* Geometric grid pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute inset-0" style={{
              backgroundImage: 'radial-gradient(circle at 2px 2px, #6B46C1 2px, transparent 0)',
              backgroundSize: '80px 80px'
            }}></div>
          </div>
          
          {/* Diagonal lines */}
          <div className="absolute top-0 left-1/4 w-1 h-full bg-gradient-to-b from-transparent via-purple-500/20 to-transparent transform rotate-12"></div>
          <div className="absolute top-0 right-1/3 w-1 h-full bg-gradient-to-b from-transparent via-purple-400/15 to-transparent transform -rotate-12"></div>
          
          {/* Floating particles */}
          <div className="absolute top-20 left-20 w-3 h-3 bg-purple-400/30 rounded-full animate-bounce" style={{animationDelay: '0s', animationDuration: '4s'}}></div>
          <div className="absolute top-40 right-40 w-2 h-2 bg-purple-300/40 rounded-full animate-bounce" style={{animationDelay: '1s', animationDuration: '3s'}}></div>
          <div className="absolute bottom-32 left-1/3 w-4 h-4 bg-purple-500/25 rounded-full animate-bounce" style={{animationDelay: '2s', animationDuration: '5s'}}></div>
          <div className="absolute top-60 left-2/3 w-2 h-2 bg-purple-600/35 rounded-full animate-bounce" style={{animationDelay: '1.5s', animationDuration: '3.5s'}}></div>
          
          {/* Curved lines */}
          <svg className="absolute top-0 left-0 w-full h-full opacity-10" viewBox="0 0 1200 800" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="purpleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{stopColor: '#6B46C1', stopOpacity: 0.3}} />
                <stop offset="100%" style={{stopColor: '#5E35B1', stopOpacity: 0.1}} />
              </linearGradient>
            </defs>
            <path d="M0,400 Q300,200 600,300 T1200,250" stroke="url(#purpleGrad)" strokeWidth="2" fill="none" opacity="0.6">
              <animate attributeName="d" dur="20s" repeatCount="indefinite" values="
                M0,400 Q300,200 600,300 T1200,250;
                M0,350 Q300,250 600,200 T1200,300;
                M0,400 Q300,200 600,300 T1200,250
              "/>
            </path>
            <path d="M0,600 Q400,400 800,500 T1200,450" stroke="url(#purpleGrad)" strokeWidth="1.5" fill="none" opacity="0.4">
              <animate attributeName="d" dur="25s" repeatCount="indefinite" values="
                M0,600 Q400,400 800,500 T1200,450;
                M0,550 Q400,450 800,400 T1200,500;
                M0,600 Q400,400 800,500 T1200,450
              "/>
            </path>
          </svg>
          
          {/* Corner accent elements */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-purple-600/20 to-transparent"></div>
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-gradient-to-tr from-purple-500/15 to-transparent"></div>
        </div>
        
        <div className="container mx-auto text-center relative z-10">
          <Badge className="mb-6 bg-purple-900/60 text-purple-200 border-purple-600/50 backdrop-blur-sm animate-fade-in-up">
            <MapPin className="w-4 h-4 mr-2" />
            Launching first in Chennai
          </Badge>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-purple-100 to-purple-200 bg-clip-text text-transparent animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            Your Local Expert Marketplace.
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed animate-fade-in-up" style={{animationDelay: '0.4s'}}>
            Hire trusted experts or offer your skills, powered by AI. One app. Two modes.
          </p>
          
          <div className="flex justify-center mb-12 animate-fade-in-up" style={{animationDelay: '0.6s'}}>
            <Button 
              onClick={scrollToForm}
              size="lg"
              className="group bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-500 hover:to-purple-600 text-white px-10 py-4 rounded-2xl text-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/25 relative overflow-hidden"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
              <span className="relative flex items-center">
                Join Early Access
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </span>
            </Button>
          </div>

          {/* Phone Mockup Visual - Enhanced */}
          <div className="relative max-w-md mx-auto animate-fade-in-up" style={{animationDelay: '0.8s'}}>
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-purple-500/20 rounded-3xl blur-xl transform rotate-6"></div>
            <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl p-6 border border-purple-500/30 shadow-2xl backdrop-blur-sm hover:transform hover:scale-105 transition-all duration-500 group">
              <div className="bg-gradient-to-br from-gray-700 to-gray-800 rounded-xl p-4 mb-4 border border-gray-600/50">
                <div className="flex items-center justify-center space-x-4 mb-3">
                  <Badge 
                    className="bg-gradient-to-r from-purple-600 to-purple-700 text-white cursor-pointer hover:from-purple-500 hover:to-purple-600 transition-all duration-300 transform hover:scale-110"
                    onClick={() => trackEvent('toggle_role_click', { role: 'client' })}
                  >
                    Client
                  </Badge>
                  <div className="text-purple-400 font-bold text-lg animate-pulse">↔</div>
                  <Badge 
                    variant="outline" 
                    className="border-purple-500/50 text-purple-300 cursor-pointer hover:border-purple-400 hover:text-purple-200 hover:bg-purple-500/10 transition-all duration-300 transform hover:scale-110"
                    onClick={() => trackEvent('toggle_role_click', { role: 'expert' })}
                  >
                    Expert
                  </Badge>
                </div>
                
                <div className="bg-gradient-to-r from-gray-600 to-gray-700 rounded-lg p-3 flex items-center space-x-2 border border-gray-500/30 group-hover:border-purple-500/50 transition-all duration-300">
                  <Search className="w-5 h-5 text-purple-400 animate-pulse" />
                  <span className="text-gray-200 text-sm">Find web developers near me...</span>
                </div>
              </div>
              
              <div className="text-center text-xs text-purple-300 font-medium">
                AI-powered dual interface
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="py-20 px-6 relative overflow-hidden" style={{background: '#0F0F0F'}}>
        {/* Floating Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-10 left-10 w-32 h-32 bg-purple-600/5 rounded-full blur-2xl animate-bounce" style={{animationDelay: '1s', animationDuration: '3s'}}></div>
          <div className="absolute bottom-20 right-20 w-48 h-48 bg-purple-500/5 rounded-full blur-2xl animate-bounce" style={{animationDelay: '2s', animationDuration: '4s'}}></div>
        </div>
        
        <div className="container mx-auto relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
            Why DoodLance?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center group hover:transform hover:-translate-y-2 transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-purple-700 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:shadow-lg group-hover:shadow-purple-500/30 transition-all duration-300 group-hover:scale-110">
                <MapPin className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-white group-hover:text-purple-200 transition-colors">Local-first</h3>
              <p className="text-gray-400 group-hover:text-gray-300 transition-colors">Find nearby experts fast</p>
            </div>
            
            <div className="text-center group hover:transform hover:-translate-y-2 transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-purple-700 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:shadow-lg group-hover:shadow-purple-500/30 transition-all duration-300 group-hover:scale-110">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-white group-hover:text-purple-200 transition-colors">AI-powered search & matching</h3>
              <p className="text-gray-400 group-hover:text-gray-300 transition-colors">Smart recommendations</p>
            </div>
            
            <div className="text-center group hover:transform hover:-translate-y-2 transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-purple-700 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:shadow-lg group-hover:shadow-purple-500/30 transition-all duration-300 group-hover:scale-110">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-white group-hover:text-purple-200 transition-colors">Escrow payments</h3>
              <p className="text-gray-400 group-hover:text-gray-300 transition-colors">Your money is protected</p>
            </div>
            
            <div className="text-center group hover:transform hover:-translate-y-2 transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-purple-700 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:shadow-lg group-hover:shadow-purple-500/30 transition-all duration-300 group-hover:scale-110">
                <Coins className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-white group-hover:text-purple-200 transition-colors">Earn Dood Coins</h3>
              <p className="text-gray-400 group-hover:text-gray-300 transition-colors">Rewards for clients & experts</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 px-6 relative" style={{background: '#101010'}}>
        {/* Geometric Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 left-1/4 w-1 h-full bg-gradient-to-b from-transparent via-purple-500/20 to-transparent"></div>
          <div className="absolute top-0 right-1/4 w-1 h-full bg-gradient-to-b from-transparent via-purple-500/20 to-transparent"></div>
        </div>
        <div className="container mx-auto relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
            How It Works
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* For Clients */}
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-purple-600/10 to-purple-500/10 rounded-2xl blur-xl opacity-50"></div>
              <div className="relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl p-8 border border-purple-500/20 hover:border-purple-500/40 transition-all duration-300">
                <h3 className="text-2xl font-bold mb-8 text-purple-300 flex items-center">
                  <Users className="w-8 h-8 mr-3 text-purple-400" />
                  For Clients
                </h3>
                
                <div className="space-y-6">
                  <div className="flex items-start space-x-4 group hover:transform hover:translate-x-2 transition-all duration-300">
                    <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-purple-700 rounded-full flex items-center justify-center text-sm font-bold group-hover:scale-110 transition-transform duration-300 shadow-lg">
                      1
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2 text-white group-hover:text-purple-200 transition-colors">Search & Hire Directly</h4>
                      <p className="text-gray-400 group-hover:text-gray-300 transition-colors">Use the AI search bar to find the right local expert instantly.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4 group hover:transform hover:translate-x-2 transition-all duration-300">
                    <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-purple-700 rounded-full flex items-center justify-center text-sm font-bold group-hover:scale-110 transition-transform duration-300 shadow-lg">
                      2
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2 text-white group-hover:text-purple-200 transition-colors">Post a Smarter Job</h4>
                      <p className="text-gray-400 group-hover:text-gray-300 transition-colors">Describe your need; AI creates a clear job post for you.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4 group hover:transform hover:translate-x-2 transition-all duration-300">
                    <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-purple-700 rounded-full flex items-center justify-center text-sm font-bold group-hover:scale-110 transition-transform duration-300 shadow-lg">
                      3
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2 text-white group-hover:text-purple-200 transition-colors">Get Matched & Hire</h4>
                      <p className="text-gray-400 group-hover:text-gray-300 transition-colors">Verified experts apply; review, chat, hire with escrow.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* For Experts */}
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-purple-500/10 to-purple-700/10 rounded-2xl blur-xl opacity-50"></div>
              <div className="relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl p-8 border border-purple-500/20 hover:border-purple-500/40 transition-all duration-300">
                <h3 className="text-2xl font-bold mb-8 text-purple-300 flex items-center">
                  <Award className="w-8 h-8 mr-3 text-purple-400" />
                  For Experts
                </h3>
                
                <div className="space-y-6">
                  <div className="flex items-start space-x-4 group hover:transform hover:translate-x-2 transition-all duration-300">
                    <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-purple-700 rounded-full flex items-center justify-center text-sm font-bold group-hover:scale-110 transition-transform duration-300 shadow-lg">
                      1
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2 text-white group-hover:text-purple-200 transition-colors">Create Profile</h4>
                      <p className="text-gray-400 group-hover:text-gray-300 transition-colors">Showcase skills, location, and availability.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4 group hover:transform hover:translate-x-2 transition-all duration-300">
                    <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-purple-700 rounded-full flex items-center justify-center text-sm font-bold group-hover:scale-110 transition-transform duration-300 shadow-lg">
                      2
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2 text-white group-hover:text-purple-200 transition-colors">Get AI-Matched Work</h4>
                      <p className="text-gray-400 group-hover:text-gray-300 transition-colors">Receive relevant local opportunities.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4 group hover:transform hover:translate-x-2 transition-all duration-300">
                    <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-purple-700 rounded-full flex items-center justify-center text-sm font-bold group-hover:scale-110 transition-transform duration-300 shadow-lg">
                      3
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2 text-white group-hover:text-purple-200 transition-colors">Earn Securely</h4>
                      <p className="text-gray-400 group-hover:text-gray-300 transition-colors">Escrow protection + bonus Dood Coins for successful jobs.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Cards */}
      <section id="features" className="py-20 px-6 relative overflow-hidden" style={{background: '#0E0E0E'}}>
        {/* Animated Grid Background */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, purple 1px, transparent 0)',
            backgroundSize: '50px 50px'
          }}></div>
        </div>
        <div className="container mx-auto relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
            Features That Matter
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="group relative overflow-hidden bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-sm border-purple-500/20 hover:border-purple-400/50 transition-all duration-500 hover:transform hover:-translate-y-3 hover:shadow-2xl hover:shadow-purple-500/20">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <CardContent className="p-6 relative z-10">
                <div className="mb-4 p-3 bg-gradient-to-r from-purple-600/20 to-purple-700/20 rounded-2xl w-fit group-hover:scale-110 transition-transform duration-300">
                  <Search className="w-8 h-8 text-purple-400" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-white group-hover:text-purple-200 transition-colors">AI Search & Match</h3>
                <p className="text-gray-400 group-hover:text-gray-300 transition-colors">
                  Smart AI understands your needs and connects you with the perfect local expert instantly.
                </p>
              </CardContent>
            </Card>
            
            <Card className="group relative overflow-hidden bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-sm border-purple-500/20 hover:border-purple-400/50 transition-all duration-500 hover:transform hover:-translate-y-3 hover:shadow-2xl hover:shadow-purple-500/20">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <CardContent className="p-6 relative z-10">
                <div className="mb-4 p-3 bg-gradient-to-r from-purple-600/20 to-purple-700/20 rounded-2xl w-fit group-hover:scale-110 transition-transform duration-300">
                  <Shield className="w-8 h-8 text-purple-400" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-white group-hover:text-purple-200 transition-colors">Escrow Payments</h3>
                <p className="text-gray-400 group-hover:text-gray-300 transition-colors">
                  Client money is protected until work is done. Safe for everyone.
                </p>
              </CardContent>
            </Card>
            
            <Card className="group relative overflow-hidden bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-sm border-purple-500/20 hover:border-purple-400/50 transition-all duration-500 hover:transform hover:-translate-y-3 hover:shadow-2xl hover:shadow-purple-500/20">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <CardContent className="p-6 relative z-10">
                <div className="mb-4 p-3 bg-gradient-to-r from-purple-600/20 to-purple-700/20 rounded-2xl w-fit group-hover:scale-110 transition-transform duration-300">
                  <Coins className="w-8 h-8 text-purple-400" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-white group-hover:text-purple-200 transition-colors">Dood Coins Rewards</h3>
                <p className="text-gray-400 group-hover:text-gray-300 transition-colors">
                  Earn rewards for referrals, timely delivery, and verified profiles.
                </p>
              </CardContent>
            </Card>
            
            <Card className="group relative overflow-hidden bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-sm border-purple-500/20 hover:border-purple-400/50 transition-all duration-500 hover:transform hover:-translate-y-3 hover:shadow-2xl hover:shadow-purple-500/20">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <CardContent className="p-6 relative z-10">
                <div className="mb-4 p-3 bg-gradient-to-r from-purple-600/20 to-purple-700/20 rounded-2xl w-fit group-hover:scale-110 transition-transform duration-300">
                  <Smartphone className="w-8 h-8 text-purple-400" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-white group-hover:text-purple-200 transition-colors">Dual Interface</h3>
                <p className="text-gray-400 group-hover:text-gray-300 transition-colors">
                  Switch between Client and Expert modes instantly. One account for everything.
                </p>
              </CardContent>
            </Card>
            
            <Card className="group relative overflow-hidden bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-sm border-purple-500/20 hover:border-purple-400/50 transition-all duration-500 hover:transform hover:-translate-y-3 hover:shadow-2xl hover:shadow-purple-500/20">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <CardContent className="p-6 relative z-10">
                <div className="mb-4 p-3 bg-gradient-to-r from-purple-600/20 to-purple-700/20 rounded-2xl w-fit group-hover:scale-110 transition-transform duration-300">
                  <MapPin className="w-8 h-8 text-purple-400" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-white group-hover:text-purple-200 transition-colors">Local Discovery</h3>
                <p className="text-gray-400 group-hover:text-gray-300 transition-colors">
                  Map and listings tuned for nearby results. Find experts in your neighborhood.
                </p>
              </CardContent>
            </Card>
            
            <Card className="group relative overflow-hidden bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-sm border-purple-500/20 hover:border-purple-400/50 transition-all duration-500 hover:transform hover:-translate-y-3 hover:shadow-2xl hover:shadow-purple-500/20">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <CardContent className="p-6 relative z-10">
                <div className="mb-4 p-3 bg-gradient-to-r from-purple-600/20 to-purple-700/20 rounded-2xl w-fit group-hover:scale-110 transition-transform duration-300">
                  <Star className="w-8 h-8 text-purple-400" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-white group-hover:text-purple-200 transition-colors">Reputation & Reviews</h3>
                <p className="text-gray-400 group-hover:text-gray-300 transition-colors">
                  Verified jobs build trust. Transparent ratings for quality assurance.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-12 px-6 relative" style={{background: '#0D0D0D'}}>
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/5 via-transparent to-purple-600/5"></div>
        <div className="container mx-auto text-center relative z-10">
          <div className="flex flex-wrap justify-center items-center gap-6 animate-fade-in-up">
            <Badge className="bg-gradient-to-r from-purple-900/60 to-purple-800/60 text-purple-200 border-purple-600/50 px-6 py-3 backdrop-blur-sm hover:transform hover:scale-105 transition-all duration-300">
              <Award className="w-5 h-5 mr-2" />
              Tamilpreneur Grand Sangamam 2025
            </Badge>
            <Badge className="bg-gradient-to-r from-purple-900/60 to-purple-800/60 text-purple-200 border-purple-600/50 px-6 py-3 backdrop-blur-sm hover:transform hover:scale-105 transition-all duration-300">
              <Users className="w-5 h-5 mr-2" />
              Validated by founders & VCs
            </Badge>
          </div>
          <p className="text-gray-300 mt-4 text-lg font-medium">Built for the local community</p>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-12 px-6 relative" style={{background: '#121212'}}>
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-purple-500/30 to-transparent"></div>
        </div>
        <div className="container mx-auto">
          <Accordion type="single" collapsible className="max-w-2xl mx-auto">
            <AccordionItem value="areas" className="border-gray-700">
              <AccordionTrigger className="text-white hover:text-purple-400">
                <div className="flex items-center">
                  <MapPin className="w-5 h-5 mr-2" />
                  Service Areas - Starting in Chennai
                </div>
              </AccordionTrigger>
              <AccordionContent className="text-gray-400">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-4">
                  {[
                    'Velachery', 'OMR', 'Adyar', 'Tambaram', 'Guindy', 'Madipakkam',
                    'Pallikaranai', 'Perungudi', 'Tharamani', 'Saidapet', 'Nanganallur',
                    'Alandur', 'Kottivakkam', 'Ekkatuthangal', 'Medavakkam', 'Sholinganallur',
                    'Pallavaram', 'Chromepet', 'Thiruvanmiyur', 'Anna Nagar', 'Mylapore',
                    'T. Nagar', 'Mount Road', 'Ramapuram', 'Manapakkam', 'Porur',
                    'Kodambakkam', 'Vadapalani'
                  ].map((area) => (
                    <Badge key={area} variant="outline" className="border-gray-600 text-gray-400 text-xs">
                      {area}
                    </Badge>
                  ))}
                  <Badge className="bg-purple-600 text-white text-xs">+ More areas</Badge>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 px-6 relative" style={{background: '#0C0C0C'}}>
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-64 h-64 bg-purple-600/5 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
        </div>
        
        <div className="container mx-auto relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
            Frequently Asked Questions
          </h2>
          
          <Accordion type="single" collapsible className="max-w-3xl mx-auto">
            <AccordionItem value="early-access" className="border-purple-500/20 mb-4 rounded-2xl overflow-hidden bg-gradient-to-r from-gray-800/30 to-gray-900/30 backdrop-blur-sm">
              <AccordionTrigger className="text-white hover:text-purple-300 px-6 py-4 text-left transition-all duration-300 hover:bg-purple-500/10">
                When is early access?
              </AccordionTrigger>
              <AccordionContent className="text-gray-300 px-6 pb-4 text-base">
                Soon. Join to get notified first and receive bonus Dood Coins at launch.
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="free" className="border-purple-500/20 mb-4 rounded-2xl overflow-hidden bg-gradient-to-r from-gray-800/30 to-gray-900/30 backdrop-blur-sm">
              <AccordionTrigger className="text-white hover:text-purple-300 px-6 py-4 text-left transition-all duration-300 hover:bg-purple-500/10">
                Is the waitlist free?
              </AccordionTrigger>
              <AccordionContent className="text-gray-300 px-6 pb-4 text-base">
                Yes, and you'll get bonus Dood Coins at launch for being an early supporter.
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="both-roles" className="border-purple-500/20 mb-4 rounded-2xl overflow-hidden bg-gradient-to-r from-gray-800/30 to-gray-900/30 backdrop-blur-sm">
              <AccordionTrigger className="text-white hover:text-purple-300 px-6 py-4 text-left transition-all duration-300 hover:bg-purple-500/10">
                Can I both hire and work?
              </AccordionTrigger>
              <AccordionContent className="text-gray-300 px-6 pb-4 text-base">
                Yes. Switch roles in the same app. One account for everything.
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="payments" className="border-purple-500/20 mb-4 rounded-2xl overflow-hidden bg-gradient-to-r from-gray-800/30 to-gray-900/30 backdrop-blur-sm">
              <AccordionTrigger className="text-white hover:text-purple-300 px-6 py-4 text-left transition-all duration-300 hover:bg-purple-500/10">
                How are payments handled?
              </AccordionTrigger>
              <AccordionContent className="text-gray-300 px-6 pb-4 text-base">
                Escrow protects both sides. Client money is held safely until work is completed to satisfaction.
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="services" className="border-purple-500/20 mb-4 rounded-2xl overflow-hidden bg-gradient-to-r from-gray-800/30 to-gray-900/30 backdrop-blur-sm">
              <AccordionTrigger className="text-white hover:text-purple-300 px-6 py-4 text-left transition-all duration-300 hover:bg-purple-500/10">
                What kinds of services?
              </AccordionTrigger>
              <AccordionContent className="text-gray-300 px-6 pb-4 text-base">
                From developers and designers to appliance repair, photographers, and event hosts. If it's a skill someone needs, it's on DoodLance.
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="dood-coins" className="border-purple-500/20 mb-4 rounded-2xl overflow-hidden bg-gradient-to-r from-gray-800/30 to-gray-900/30 backdrop-blur-sm">
              <AccordionTrigger className="text-white hover:text-purple-300 px-6 py-4 text-left transition-all duration-300 hover:bg-purple-500/10">
                How do Dood Coins work?
              </AccordionTrigger>
              <AccordionContent className="text-gray-300 px-6 pb-4 text-base">
                Earn for signups, referrals, and completed jobs. Redeem on-platform for discounts, premium features, or cash out.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-6 relative overflow-hidden" style={{background: 'linear-gradient(135deg, #6B46C1, #5E35B1)'}}>
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-32 -right-32 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/5 rounded-full blur-3xl"></div>
        </div>
        
        <div className="container mx-auto text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white animate-fade-in-up">
            Be first when DoodLance launches in your area.
          </h2>
          <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            Join thousands of early users getting ready to transform how local work gets done.
          </p>
          <Button 
            onClick={scrollToForm}
            size="lg"
            className="group bg-white text-purple-800 hover:bg-purple-50 px-10 py-4 rounded-2xl text-lg font-semibold transition-all duration-300 transform hover:scale-110 hover:shadow-2xl animate-fade-in-up relative overflow-hidden"
            style={{animationDelay: '0.4s'}}
          >
            <span className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
            <span className="relative flex items-center">
              Join Early Access
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
            </span>
          </Button>
        </div>
      </section>

      {/* Signup Form */}
      {showForm && (
        <section id="signup-form" className="py-20 px-6 relative" style={{background: '#0A0A0A'}}>
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-10 left-1/4 w-96 h-96 bg-purple-600/8 rounded-full blur-3xl"></div>
            <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-purple-500/8 rounded-full blur-3xl"></div>
            {/* Add subtle grid pattern */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute inset-0" style={{
                backgroundImage: 'linear-gradient(rgba(107, 70, 193, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(107, 70, 193, 0.1) 1px, transparent 1px)',
                backgroundSize: '50px 50px'
              }}></div>
            </div>
          </div>
          <div className="container mx-auto relative z-10">
            <WaitlistForm onSuccess={handleFormSuccess} />
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="relative overflow-hidden" style={{background: '#080808', borderTop: '1px solid rgba(107, 70, 193, 0.2)'}}>
        {/* Footer Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-purple-500/50 to-transparent"></div>
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-purple-600/5 rounded-full blur-3xl"></div>
        </div>
        
        <div className="py-16 px-6 relative z-10">
          <div className="container mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {/* Brand */}
              <div className="md:col-span-2">
                <div className="flex items-center space-x-3 mb-6 group">
                  <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-purple-700 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <span className="text-white font-bold text-lg">D</span>
                  </div>
                  <span className="text-2xl font-bold text-white group-hover:text-purple-200 transition-colors">DoodLance</span>
                </div>
                <p className="text-gray-300 mb-4 max-w-md text-lg leading-relaxed">
                  Your local expert marketplace. Hire anyone. For anything. From anywhere.
                </p>
                <p className="text-sm text-purple-300 font-medium">
                  Built for the local community with AI-powered matching and secure payments.
                </p>
              </div>
              
              {/* Quick Links */}
              <div>
                <h4 className="font-semibold text-white mb-6 text-lg">Quick Links</h4>
                <ul className="space-y-3">
                  <li><a href="#how-it-works" className="text-gray-400 hover:text-purple-300 transition-colors duration-300 hover:translate-x-1 inline-block">How it works</a></li>
                  <li><a href="#features" className="text-gray-400 hover:text-purple-300 transition-colors duration-300 hover:translate-x-1 inline-block">Features</a></li>
                  <li><a href="#faq" className="text-gray-400 hover:text-purple-300 transition-colors duration-300 hover:translate-x-1 inline-block">FAQ</a></li>
                  <li><button onClick={scrollToForm} className="text-gray-400 hover:text-purple-300 transition-colors duration-300 hover:translate-x-1 inline-block">Join Waitlist</button></li>
                </ul>
              </div>
              
              {/* Contact */}
              <div>
                <h4 className="font-semibold text-white mb-6 text-lg">Connect</h4>
                <ul className="space-y-3">
                  <li className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4 text-purple-400" />
                    <span className="text-gray-300">Chennai, India</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Globe className="w-4 h-4 text-purple-400" />
                    <span className="text-gray-300">hello@doodlance.com</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Star className="w-4 h-4 text-purple-400" />
                    <span className="text-gray-300">Early Access Only</span>
                  </li>
                </ul>
              </div>
            </div>
            
            <div className="border-t border-purple-500/20 mt-12 pt-8 text-center">
              <p className="text-gray-400 text-sm">
                &copy; 2025 DoodLance. All rights reserved. • 
                <span className="text-purple-300 font-medium"> Launching first in Chennai</span>
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};