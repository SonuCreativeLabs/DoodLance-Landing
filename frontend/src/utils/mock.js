// Mock utilities for DoodLance landing page

// Generate a random referral code
export const generateReferralCode = () => {
  return Math.random().toString(36).substring(2, 8).toUpperCase();
};

// Mock form submission
export const mockFormSubmission = async (formData) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  // Simulate occasional error for testing
  if (Math.random() < 0.05) {
    throw new Error('Network error. Please try again.');
  }
  
  // Mock successful response
  const response = {
    ok: true,
    message: 'Successfully joined waitlist!',
    referralCode: generateReferralCode(),
    userData: {
      ...formData,
      timestamp: new Date().toISOString(),
      id: Math.random().toString(36).substring(2, 15)
    }
  };
  
  // Store in localStorage for persistence
  const existingData = JSON.parse(localStorage.getItem('doodlance_waitlist') || '[]');
  existingData.push(response.userData);
  localStorage.setItem('doodlance_waitlist', JSON.stringify(existingData));
  
  console.log('Form submitted successfully:', response);
  return response;
};

// Analytics event tracking (mock)
export const trackEvent = (eventName, properties = {}) => {
  const eventData = {
    event: eventName,
    properties: {
      ...properties,
      timestamp: new Date().toISOString(),
      page: window.location.pathname,
      userAgent: navigator.userAgent
    }
  };
  
  // Log to console (replace with actual analytics in production)
  console.log('Analytics Event:', eventData);
  
  // Store analytics events in localStorage for debugging
  const existingEvents = JSON.parse(localStorage.getItem('doodlance_analytics') || '[]');
  existingEvents.push(eventData);
  localStorage.setItem('doodlance_analytics', JSON.stringify(existingEvents));
};

// Get stored form submissions (for debugging)
export const getStoredSubmissions = () => {
  return JSON.parse(localStorage.getItem('doodlance_waitlist') || '[]');
};

// Get stored analytics events (for debugging)
export const getStoredEvents = () => {
  return JSON.parse(localStorage.getItem('doodlance_analytics') || '[]');
};