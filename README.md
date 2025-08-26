# DoodLance - Local Expert Marketplace Landing Page

A conversion-optimized, mobile-friendly waitlist landing page for DoodLance - the AI-powered local marketplace launching in Chennai.

## 🚀 Features

- **Modern Dark UI** with purple gradient theme (#6B46C1 to #5E35B1)
- **Dual Interface Concept** - Client ↔ Expert mode visualization
- **Complete Waitlist Form** with role selection and skills matching
- **Local Focus** - Chennai area selection with 25+ neighborhoods
- **Analytics Tracking** - Event logging for user interactions
- **Referral System** - Built-in sharing and referral code generation
- **Mobile Responsive** - Optimized for all device sizes
- **SEO Ready** - Meta tags and semantic HTML structure

## 📱 Page Structure

1. **Sticky Navigation** - Logo, anchor links, CTA button
2. **Hero Section** - Main value prop with dual interface mockup
3. **Value Proposition** - 4 key benefits with icons
4. **How It Works** - Separate flows for Clients and Experts
5. **Feature Cards** - 6 detailed feature explanations
6. **Social Proof** - Validation badges and community focus
7. **Service Areas** - Expandable Chennai neighborhoods list
8. **FAQ Section** - 6 common questions with answers
9. **Final CTA** - Strong call-to-action before form
10. **Waitlist Form** - Complete signup with success state
11. **Footer** - Brand info, links, and contact details

## 🛠 Setup Instructions

### 1. Local Development
```bash
# Frontend is already running on http://localhost:3000
# No additional setup needed for development
```

### 2. Google Sheets Integration

#### Step A: Create Google Apps Script
1. Create a new Google Sheets document
2. Name it "DoodLance Waitlist"
3. Go to `Extensions > Apps Script`
4. Replace `Code.gs` content with code from `/app/google-apps-script.gs`
5. Save the project (name it "DoodLance Waitlist API")

#### Step B: Deploy Web App
1. Click `Deploy > New Deployment`
2. Choose type: `Web app`
3. Execute as: `Me`
4. Who has access: `Anyone with the link`
5. Click `Deploy`
6. Copy the Web App URL

#### Step C: Configure Frontend
1. Create or update `/app/frontend/.env`:
```env
REACT_APP_BACKEND_URL=your-existing-backend-url
NEXT_PUBLIC_FORM_ENDPOINT=your-google-apps-script-web-app-url
```

2. Update the form submission in `WaitlistForm.jsx`:
```javascript
// Replace mock submission with real API call
const response = await fetch(process.env.NEXT_PUBLIC_FORM_ENDPOINT, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    ...formData,
    timestamp: new Date().toISOString()
  })
});
```

## 🎯 Key Features Implemented

✅ **Complete Landing Page** with all specified sections  
✅ **Waitlist Form** with validation and success state  
✅ **Analytics Tracking** for user interactions  
✅ **Referral System** with sharing capabilities  
✅ **Mobile Responsive** design  
✅ **Google Sheets Integration** ready  
✅ **Chennai Local Focus** with area selection  
✅ **Purple Gradient Theme** (#6B46C1 to #5E35B1)

## 📊 Analytics Events Tracked

- `view_page`: Page load
- `click_cta_hero`: CTA button clicks  
- `submit_waitlist_success`: Successful form submission
- `submit_waitlist_error`: Form errors
- `referral_share_click`: Referral sharing
- `toggle_role_click`: Client/Expert toggle

## 🚦 Current Status

**FRONTEND ONLY IMPLEMENTATION** - The landing page is fully functional with mock data. All interactive elements work including:

- Form submission (mock with localStorage)
- Success state with referral sharing
- Analytics event logging
- Role selection and skills matching
- Responsive design and animations

**READY FOR PRODUCTION** - Follow the Google Sheets setup above to connect real form submissions.

The application is running at `http://localhost:3000`
