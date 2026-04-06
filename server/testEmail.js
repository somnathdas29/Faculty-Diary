import dotenv from 'dotenv';
import sendEmail from './utils/sendEmail.js';

dotenv.config();

const testConnection = async () => {
    console.log(`Testing SMTP Connection for User: ${process.env.SMTP_USER}`);
    
    try {
        await sendEmail({
            email: process.env.SMTP_USER, // Sending it back to yourself
            subject: 'Faculty Diary - Automated Configuration Test',
            message: 'If you are reading this, your SMTP configuration was completely successful!',
            htmlMessage: `
              <div style="font-family: Arial, sans-serif; text-align: center; padding: 20px; background-color: #f0fdf4; border-radius: 8px; border: 1px solid #bbf7d0;">
                <h2 style="color: #16a34a;">Configuration Successful! ✅</h2>
                <p style="color: #333; font-size: 16px;">If you are reading this email, your 16-digit Google App Password is working perfectly!</p>
                <p style="color: #555;">The Faculty Diary platform is now securely connected to your Gmail account and can send registration emails natively.</p>
              </div>
            `
        });
        console.log('TEST COMPLETE: Email successfully sent to your inbox!');
    } catch (error) {
        console.error('TEST FAILED: SMTP Connection Error ->', error.message);
        console.log('Please double-check that your 16-digit password has no spaces and your email is correct.');
    }
};

testConnection();
