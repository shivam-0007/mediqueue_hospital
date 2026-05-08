// backend/utils/smsService.js
// SMS Service Utility using Twilio or console logging for development
require('dotenv').config();

const twilioClient = process.env.TWILIO_ACCOUNT_SID ? require('twilio')(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
) : null;

const TWILIO_PHONE = process.env.TWILIO_PHONE || "+1234567890";
const USE_TWILIO = !!process.env.TWILIO_ACCOUNT_SID;

const smsAlert = async (phone, message) => {
  try {
    if (!phone || !message) {
      return { success: false, message: "Phone and message are required" };
    }

    // Development mode: log SMS instead of sending
    if (!USE_TWILIO) {
      console.log(`[SMS LOG] To: ${phone}, Message: ${message}`);
      return { 
        success: true, 
        message: "SMS logged (development mode)", 
        logged_to: phone,
        logged_message: message 
      };
    }

    // Production mode: Send via Twilio
    const result = await twilioClient.messages.create({
      body: message,
      from: TWILIO_PHONE,
      to: phone
    });

    console.log(`✓ SMS Sent to ${phone} (SID: ${result.sid})`);
    return { 
      success: true, 
      message: "SMS sent successfully",
      sid: result.sid 
    };
  } catch (error) {
    console.error("SMS Error:", error.message);
    return { 
      success: false, 
      message: `Failed to send SMS: ${error.message}` 
    };
  }
};

module.exports = { smsAlert };
