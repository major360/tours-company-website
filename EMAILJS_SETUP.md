# EmailJS Configuration for SafariVista Adventures

This project uses EmailJS to send contact form submissions. To enable email functionality, you need to:

## Setup Instructions

1. **Create EmailJS Account**
   - Go to [EmailJS.com](https://www.emailjs.com/)
   - Sign up for a free account

2. **Create Email Service**
   - Add a new email service (Gmail, Outlook, etc.)
   - Note the Service ID

3. **Create Email Template**
   - Create a new email template with these variables:
     - `{{from_name}}` - Sender's name
     - `{{from_email}}` - Sender's email
     - `{{phone}}` - Sender's phone (optional)
     - `{{message}}` - Message content
     - `{{to_name}}` - Your business name
     - `{{subject}}` - Email subject
   - Note the Template ID

4. **Get Public Key**
   - Go to Account Settings
   - Copy your Public Key

5. **Update ContactForm.jsx**
   Replace these placeholders in `src/components/ContactForm.jsx`:
   ```javascript
   'YOUR_SERVICE_ID'  // Replace with your Service ID
   'YOUR_TEMPLATE_ID' // Replace with your Template ID  
   'YOUR_PUBLIC_KEY'  // Replace with your Public Key
   ```

## Example Configuration

```javascript
await emailjs.send(
  'service_abc123',    // Your Service ID
  'template_xyz789',   // Your Template ID
  templateParams,
  'user_abcdef123'     // Your Public Key
);
```

## Fallback Options

If EmailJS is not configured, the form will:
- Show an error message
- Direct users to call +255716297736
- Suggest WhatsApp contact option

## Testing

1. Configure EmailJS credentials
2. Fill out the contact form
3. Check your email for the message
4. Verify the form shows success state

## Support

For EmailJS setup help, visit: https://www.emailjs.com/docs/