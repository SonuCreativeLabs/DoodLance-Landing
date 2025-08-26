/**
 * DoodLance Waitlist - Google Apps Script Web App
 * 
 * Setup Instructions:
 * 1. Create a new Google Sheets document
 * 2. Go to Extensions > Apps Script
 * 3. Replace Code.gs content with this code
 * 4. Save and deploy as Web App
 * 5. Set permissions to "Anyone with the link"
 * 6. Copy the Web App URL to your frontend .env file
 */

// Configuration
const SHEET_NAME = 'DoodLance Waitlist';
const HONEYPOT_FIELD = 'website'; // Hidden field to catch bots

function doPost(e) {
  try {
    // Set CORS headers
    const response = {
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Content-Type': 'application/json'
      }
    };
    
    // Handle preflight OPTIONS request
    if (e.parameter && e.parameter.method === 'OPTIONS') {
      return ContentService
        .createTextOutput(JSON.stringify({ ok: true }))
        .setMimeType(ContentService.MimeType.JSON)
        .setHeaders(response.headers);
    }
    
    // Parse the request body
    let requestData;
    try {
      requestData = JSON.parse(e.postData.contents);
    } catch (parseError) {
      console.error('JSON Parse Error:', parseError);
      return createErrorResponse('Invalid JSON format', response.headers);
    }
    
    // Honeypot check (basic spam prevention)
    if (requestData[HONEYPOT_FIELD] && requestData[HONEYPOT_FIELD].trim() !== '') {
      console.log('Honeypot triggered - potential spam');
      return createErrorResponse('Invalid request', response.headers);
    }
    
    // Validate required fields
    const requiredFields = ['fullName', 'email', 'cityArea', 'role'];
    for (const field of requiredFields) {
      if (!requestData[field] || requestData[field].trim() === '') {
        return createErrorResponse(`Missing required field: ${field}`, response.headers);
      }
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(requestData.email)) {
      return createErrorResponse('Invalid email format', response.headers);
    }
    
    // Get or create spreadsheet
    const sheet = getOrCreateSheet();
    
    // Prepare data row
    const timestamp = new Date().toISOString();
    const skillsString = Array.isArray(requestData.skillsOrNeeds) 
      ? requestData.skillsOrNeeds.join(', ') 
      : '';
    
    const rowData = [
      timestamp,                           // Server timestamp
      requestData.fullName,                // Full Name
      requestData.email,                   // Email
      requestData.phone || '',             // Phone (optional)
      requestData.cityArea,                // City/Area
      requestData.role,                    // Role
      skillsString,                        // Skills/Needs
      requestData.source || '',            // Source
      requestData.refCode || '',           // Referral Code
      requestData.timestamp || '',         // Client timestamp
      e.parameter ? e.parameter['User-Agent'] || '' : '' // User Agent
    ];
    
    // Add data to sheet
    sheet.appendRow(rowData);
    
    // Log successful submission
    console.log('Successful submission:', {
      email: requestData.email,
      role: requestData.role,
      timestamp: timestamp
    });
    
    // Return success response
    return ContentService
      .createTextOutput(JSON.stringify({ 
        ok: true, 
        message: 'Successfully added to waitlist',
        timestamp: timestamp
      }))
      .setMimeType(ContentService.MimeType.JSON)
      .setHeaders(response.headers);
      
  } catch (error) {
    console.error('Server Error:', error);
    return createErrorResponse('Server error occurred', {
      'Access-Control-Allow-Origin': '*',
      'Content-Type': 'application/json'
    });
  }
}

function getOrCreateSheet() {
  let spreadsheet;
  
  try {
    // Try to get existing spreadsheet by name (you might want to use ID instead)
    spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  } catch (e) {
    // Create new spreadsheet if none exists
    spreadsheet = SpreadsheetApp.create('DoodLance Waitlist');
  }
  
  let sheet = spreadsheet.getSheetByName(SHEET_NAME);
  
  if (!sheet) {
    // Create new sheet with headers
    sheet = spreadsheet.insertSheet(SHEET_NAME);
    
    // Set up headers
    const headers = [
      'Timestamp',
      'Full Name', 
      'Email',
      'Phone',
      'City/Area',
      'Role',
      'Skills/Needs',
      'Source',
      'Referral Code',
      'Client Timestamp',
      'User Agent'
    ];
    
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    
    // Format header row
    const headerRange = sheet.getRange(1, 1, 1, headers.length);
    headerRange.setFontWeight('bold');
    headerRange.setBackground('#6B46C1');
    headerRange.setFontColor('white');
    
    // Auto-resize columns
    sheet.autoResizeColumns(1, headers.length);
  }
  
  return sheet;
}

function createErrorResponse(message, headers) {
  return ContentService
    .createTextOutput(JSON.stringify({ 
      ok: false, 
      error: message 
    }))
    .setMimeType(ContentService.MimeType.JSON)
    .setHeaders(headers);
}

// Test function for development
function testDoPost() {
  const testData = {
    postData: {
      contents: JSON.stringify({
        fullName: 'Test User',
        email: 'test@example.com',
        phone: '+91 9876543210',
        cityArea: 'Velachery',
        role: 'Client',
        skillsOrNeeds: ['Web Development', 'Design'],
        source: 'LinkedIn',
        refCode: 'TEST123',
        timestamp: new Date().toISOString()
      })
    }
  };
  
  const result = doPost(testData);
  console.log(result.getContent());
}