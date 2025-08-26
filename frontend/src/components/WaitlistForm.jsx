import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Checkbox } from './ui/checkbox';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';
import { Share2, Copy, MessageCircle, Twitter, Instagram } from 'lucide-react';
import { mockFormSubmission, trackEvent } from '../utils/mock';

const CHENNAI_AREAS = [
  'Velachery', 'OMR', 'Adyar', 'Tambaram', 'Guindy', 'Madipakkam', 
  'Pallikaranai', 'Perungudi', 'Tharamani', 'Saidapet', 'Nanganallur', 
  'Alandur', 'Kottivakkam', 'Ekkatuthangal', 'Medavakkam', 'Sholinganallur',
  'Pallavaram', 'Chromepet', 'Thiruvanmiyur', 'Anna Nagar', 'Mylapore', 
  'T. Nagar', 'Mount Road', 'Ramapuram', 'Manapakkam', 'Porur', 'Kodambakkam',
  'Vadapalani', 'Other'
];

const SKILLS_OPTIONS = [
  'Web Development', 'Design', 'Content Writing', 'Marketing', 
  'Photography/Videography', 'Event Host/MC', 'Appliance Repair/AC Service',
  'Plumbing', 'Electrical', 'Painting', 'Home Cleaning', 'Other'
];

const SOURCE_OPTIONS = [
  'Friend/Referral', 'LinkedIn', 'Event', 'Instagram', 'Other'
];

export const WaitlistForm = ({ onSuccess }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    cityArea: '',
    role: '',
    skillsOrNeeds: [],
    source: '',
    refCode: '',
    consent: false
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    
    if (!formData.cityArea) {
      newErrors.cityArea = 'Please select your city/area';
    }
    
    if (!formData.role) {
      newErrors.role = 'Please select your primary role';
    }
    
    if (!formData.consent) {
      newErrors.consent = 'Please agree to receive updates';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSkillToggle = (skill) => {
    setFormData(prev => ({
      ...prev,
      skillsOrNeeds: prev.skillsOrNeeds.includes(skill)
        ? prev.skillsOrNeeds.filter(s => s !== skill)
        : [...prev.skillsOrNeeds, skill]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      trackEvent('submit_waitlist_error', { errors: Object.keys(errors) });
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      const result = await mockFormSubmission(formData);
      trackEvent('submit_waitlist_success', { role: formData.role });
      onSuccess(result);
    } catch (error) {
      console.error('Form submission error:', error);
      trackEvent('submit_waitlist_error', { error: error.message });
      setErrors({ submit: 'Something went wrong. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto bg-gray-900 border-gray-700 shadow-2xl">
      <CardContent className="p-8">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold text-white mb-2">Join Early Access</h3>
          <p className="text-gray-300">Be the first to experience DoodLance in Chennai</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="fullName" className="text-white">Full Name *</Label>
              <Input
                id="fullName"
                value={formData.fullName}
                onChange={(e) => setFormData(prev => ({ ...prev, fullName: e.target.value }))}
                className="bg-gray-800 border-gray-600 text-white focus:border-purple-500"
                placeholder="Enter your full name"
              />
              {errors.fullName && <p className="text-red-400 text-sm">{errors.fullName}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-white">Email *</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                className="bg-gray-800 border-gray-600 text-white focus:border-purple-500"
                placeholder="your@email.com"
              />
              {errors.email && <p className="text-red-400 text-sm">{errors.email}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="phone" className="text-white">Phone (Optional)</Label>
              <Input
                id="phone"
                value={formData.phone}
                onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                className="bg-gray-800 border-gray-600 text-white focus:border-purple-500"
                placeholder="+91 9876543210"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-white">City/Area *</Label>
              <Select onValueChange={(value) => setFormData(prev => ({ ...prev, cityArea: value }))}>
                <SelectTrigger className="bg-gray-800 border-gray-600 text-white">
                  <SelectValue placeholder="Select your area" />
                </SelectTrigger>
                <SelectContent className="bg-gray-800 border-gray-600">
                  {CHENNAI_AREAS.map(area => (
                    <SelectItem key={area} value={area} className="text-white hover:bg-gray-700">
                      {area}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.cityArea && <p className="text-red-400 text-sm">{errors.cityArea}</p>}
            </div>
          </div>

          <div className="space-y-4">
            <Label className="text-white">Primary Role *</Label>
            <RadioGroup
              onValueChange={(value) => setFormData(prev => ({ ...prev, role: value }))}
              className="flex flex-row gap-6"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="Client" id="client" className="border-gray-600 text-purple-500" />
                <Label htmlFor="client" className="text-white cursor-pointer">Client</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="Expert" id="expert" className="border-gray-600 text-purple-500" />
                <Label htmlFor="expert" className="text-white cursor-pointer">Expert</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="Both" id="both" className="border-gray-600 text-purple-500" />
                <Label htmlFor="both" className="text-white cursor-pointer">Both</Label>
              </div>
            </RadioGroup>
            {errors.role && <p className="text-red-400 text-sm">{errors.role}</p>}
          </div>

          <div className="space-y-4">
            <Label className="text-white">Top Skills or Needs</Label>
            <div className="flex flex-wrap gap-2">
              {SKILLS_OPTIONS.map(skill => (
                <Badge
                  key={skill}
                  variant={formData.skillsOrNeeds.includes(skill) ? "default" : "outline"}
                  className={`cursor-pointer transition-all ${
                    formData.skillsOrNeeds.includes(skill)
                      ? 'bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800'
                      : 'border-gray-600 text-gray-300 hover:border-purple-500 hover:text-white'
                  }`}
                  onClick={() => handleSkillToggle(skill)}
                >
                  {skill}
                </Badge>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label className="text-white">How did you hear about us?</Label>
              <Select onValueChange={(value) => setFormData(prev => ({ ...prev, source: value }))}>
                <SelectTrigger className="bg-gray-800 border-gray-600 text-white">
                  <SelectValue placeholder="Select source" />
                </SelectTrigger>
                <SelectContent className="bg-gray-800 border-gray-600">
                  {SOURCE_OPTIONS.map(source => (
                    <SelectItem key={source} value={source} className="text-white hover:bg-gray-700">
                      {source}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="refCode" className="text-white">Referral Code (Optional)</Label>
              <Input
                id="refCode"
                value={formData.refCode}
                onChange={(e) => setFormData(prev => ({ ...prev, refCode: e.target.value }))}
                className="bg-gray-800 border-gray-600 text-white focus:border-purple-500"
                placeholder="Enter referral code"
              />
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="consent"
              checked={formData.consent}
              onCheckedChange={(checked) => setFormData(prev => ({ ...prev, consent: checked }))}
              className="border-gray-600"
            />
            <Label htmlFor="consent" className="text-white text-sm cursor-pointer">
              I agree to receive early access updates *
            </Label>
          </div>
          {errors.consent && <p className="text-red-400 text-sm">{errors.consent}</p>}

          {errors.submit && (
            <div className="p-4 bg-red-900/50 border border-red-700 rounded-lg">
              <p className="text-red-300 text-sm">{errors.submit}</p>
            </div>
          )}

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white font-semibold py-3 rounded-xl transition-all duration-200 disabled:opacity-50"
          >
            {isSubmitting ? 'Joining...' : 'Join Early Access'}
          </Button>

          <p className="text-center text-gray-400 text-sm">
            We'll never sell your data.
          </p>
        </form>
      </CardContent>
    </Card>
  );
};

export const SuccessState = ({ userData, onShareClick }) => {
  const [copied, setCopied] = useState(false);
  
  const referralLink = `https://doodlance.com/signup?ref=${userData.referralCode}`;
  
  const handleCopy = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    trackEvent('referral_share_click', { method: 'copy' });
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = (platform) => {
    trackEvent('referral_share_click', { method: platform });
    
    const shareText = "Join me on DoodLance - the AI-powered local marketplace launching in Chennai! 🚀";
    const urls = {
      whatsapp: `https://wa.me/?text=${encodeURIComponent(`${shareText} ${referralLink}`)}`,
      twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(`${shareText} ${referralLink}`)}`,
      instagram: `https://www.instagram.com/`
    };
    
    if (urls[platform]) {
      window.open(urls[platform], '_blank');
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto bg-gray-900 border-gray-700 text-center shadow-2xl">
      <CardContent className="p-8">
        <div className="mb-6">
          <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-purple-700 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-white mb-2">You're on the list!</h3>
          <p className="text-gray-300">Check your email soon for early access updates.</p>
        </div>

        <div className="bg-gray-800 rounded-xl p-6 mb-6">
          <h4 className="text-lg font-semibold text-white mb-3">
            Invite 3 friends to unlock bonus Dood Coins
          </h4>
          <p className="text-gray-400 text-sm mb-4">
            Your referral code: <span className="font-mono text-purple-400">{userData.referralCode}</span>
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              onClick={() => handleShare('whatsapp')}
              variant="outline"
              className="border-gray-600 text-gray-300 hover:border-green-500 hover:text-green-400"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              WhatsApp
            </Button>
            
            <Button
              onClick={() => handleShare('twitter')}
              variant="outline"
              className="border-gray-600 text-gray-300 hover:border-blue-500 hover:text-blue-400"
            >
              <Twitter className="w-4 h-4 mr-2" />
              Twitter
            </Button>
            
            <Button
              onClick={() => handleShare('instagram')}
              variant="outline"
              className="border-gray-600 text-gray-300 hover:border-pink-500 hover:text-pink-400"
            >
              <Instagram className="w-4 h-4 mr-2" />
              Instagram
            </Button>
            
            <Button
              onClick={handleCopy}
              variant="outline"
              className="border-gray-600 text-gray-300 hover:border-purple-500 hover:text-purple-400"
            >
              <Copy className="w-4 h-4 mr-2" />
              {copied ? 'Copied!' : 'Copy Link'}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};