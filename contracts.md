# DoodLance Landing Page - Integration Contracts

## Frontend Mock Data Implementation

### Current Mock Implementation
- **File**: `/frontend/src/utils/mock.js`
- **Form submission**: Simulates API delay, stores data in localStorage
- **Analytics**: Console logging + localStorage storage
- **Referral codes**: Auto-generated random codes
- **Success state**: Shows referral sharing options

### Data Structure (JSON Payload)
```json
{
  "fullName": "string (required)",
  "email": "string (required, email format)",
  "phone": "string (optional, India format)",
  "cityArea": "string (required, from Chennai areas dropdown)",
  "role": "Client|Expert|Both (required)",
  "skillsOrNeeds": ["array of selected skills"],
  "source": "Referral|LinkedIn|Event|Instagram|Other",
  "refCode": "string (optional)",
  "timestamp": "ISO timestamp (client-side)"
}
```

## Backend Integration Requirements

### Google Apps Script Web App
- **Method**: POST
- **Content-Type**: application/json
- **Response**: `{ "ok": true }` on success
- **CORS**: Must allow POST from frontend domain

### Spreadsheet Columns
1. Timestamp (server-side)
2. Full Name
3. Email  
4. Phone
5. City/Area
6. Role
7. Skills/Needs (comma-separated)
8. Source
9. Referral Code
10. Client Timestamp
11. User Agent

### Environment Variables Needed
- `NEXT_PUBLIC_FORM_ENDPOINT`: Google Apps Script Web App URL
- Add to `/frontend/.env` file

### Error Handling
- Network errors: Show toast, keep data in localStorage for retry
- Validation errors: Inline form validation
- Server errors: Non-blocking user experience

## Analytics Events Implemented
- `view_page`: Page load
- `click_cta_hero`: CTA button clicks  
- `submit_waitlist_success`: Successful form submission
- `submit_waitlist_error`: Form submission errors
- `referral_share_click`: Referral sharing actions
- `toggle_role_click`: Client/Expert toggle interactions

## Integration Steps
1. Create Google Apps Script with spreadsheet integration
2. Deploy as Web App with public access
3. Add endpoint URL to environment variables
4. Replace mock submission with real API call
5. Test error handling and success flows

## Features Ready for Production
- ✅ Complete responsive landing page
- ✅ Form validation and UX
- ✅ Success state with referral sharing
- ✅ Analytics event tracking
- ✅ Mobile-friendly design
- ✅ Accessibility features
- ✅ SEO optimization ready