# Supabase Setup Guide for New Dawn Pathways

## 1. Create Supabase Project

1. Go to [https://app.supabase.com](https://app.supabase.com)
2. Sign in or create an account
3. Click "New Project"
4. Choose organization and enter project details
5. Wait for project to be created

## 2. Get API Credentials

1. In your Supabase project, go to Settings > API
2. Copy your **Project URL** (REACT_APP_SUPABASE_URL)
3. Copy your **anon/public** key (REACT_APP_SUPABASE_ANON_KEY)
4. Add these to `/app/frontend/.env`:

```env
REACT_APP_SUPABASE_URL=https://your-project-id.supabase.co
REACT_APP_SUPABASE_ANON_KEY=your-anon-key-here
```

## 3. Create Database Table

Go to SQL Editor in your Supabase dashboard and run this SQL:

```sql
-- Create contact_submissions table
CREATE TABLE contact_submissions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  message TEXT NOT NULL,
  status TEXT DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'resolved'))
);

-- Enable Row Level Security
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

-- Create policy to allow anonymous inserts (for contact form)
CREATE POLICY "Allow anonymous inserts" ON contact_submissions
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Create policy to allow authenticated users to read all submissions
CREATE POLICY "Allow authenticated reads" ON contact_submissions
  FOR SELECT
  TO authenticated
  USING (true);

-- Create index for faster queries
CREATE INDEX idx_contact_submissions_created_at ON contact_submissions(created_at DESC);
CREATE INDEX idx_contact_submissions_status ON contact_submissions(status);

-- Add comment
COMMENT ON TABLE contact_submissions IS 'Stores contact form submissions from the website';
```

## 4. Set Up Email Notifications (Optional)

To get email notifications when someone submits the contact form:

### Option A: Using Supabase Edge Functions

1. Create an Edge Function:
```bash
supabase functions new notify-contact
```

2. Add this code to the function:
```typescript
import { serve } from "https://deno.land/std@0.168.0/http/server.ts"

serve(async (req) => {
  const { name, email, message } = await req.json()
  
  // Send email using Resend, SendGrid, or similar
  // Example with Resend:
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${Deno.env.get('RESEND_API_KEY')}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      from: 'noreply@newdawnpathways.com',
      to: 'info@newdawnpathways.com',
      subject: `New Contact Form Submission from ${name}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `
    })
  })

  return new Response(JSON.stringify({ success: true }), {
    headers: { 'Content-Type': 'application/json' }
  })
})
```

3. Create a database trigger:
```sql
-- Create function to call edge function
CREATE OR REPLACE FUNCTION notify_new_contact()
RETURNS TRIGGER AS $$
BEGIN
  PERFORM
    net.http_post(
      url := 'https://your-project-ref.supabase.co/functions/v1/notify-contact',
      headers := '{"Content-Type": "application/json"}'::jsonb,
      body := jsonb_build_object(
        'name', NEW.name,
        'email', NEW.email,
        'message', NEW.message
      )
    );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create trigger
CREATE TRIGGER on_contact_submission
  AFTER INSERT ON contact_submissions
  FOR EACH ROW
  EXECUTE FUNCTION notify_new_contact();
```

### Option B: Using Zapier/Make.com

1. In Supabase, go to Database > Webhooks
2. Create a new webhook for `contact_submissions` table on INSERT
3. Point it to your Zapier/Make.com webhook URL
4. Set up email notification in Zapier/Make.com

## 5. Test the Integration

1. Restart your frontend server:
```bash
sudo supervisorctl restart frontend
```

2. Visit http://localhost:3000
3. Fill out and submit the contact form
4. Check your Supabase dashboard > Table Editor > contact_submissions
5. You should see the new submission

## 6. View Submissions Dashboard (Optional)

Create a simple admin dashboard to view submissions:

```sql
-- Create a view for easy querying
CREATE VIEW recent_contacts AS
SELECT 
  id,
  name,
  email,
  phone,
  LEFT(message, 100) as message_preview,
  status,
  created_at
FROM contact_submissions
ORDER BY created_at DESC
LIMIT 50;
```

## 7. Production Checklist

- [ ] Update `.env` with production Supabase credentials
- [ ] Enable RLS (Row Level Security) on all tables
- [ ] Set up email notifications
- [ ] Configure CORS settings in Supabase
- [ ] Set up database backups
- [ ] Monitor API usage and quotas
- [ ] Add authentication for admin dashboard (if building one)

## Troubleshooting

**Contact form not submitting:**
- Check browser console for errors
- Verify Supabase credentials in `.env`
- Check that RLS policies allow anonymous inserts
- Verify table name matches (`contact_submissions`)

**Not receiving email notifications:**
- Verify webhook/edge function is configured
- Check Supabase logs for errors
- Test webhook URL directly

**TypeScript errors:**
- Run `yarn` to install dependencies
- Check that TypeScript is properly configured
- Verify type definitions match database schema

## Resources

- [Supabase Documentation](https://supabase.com/docs)
- [Supabase JavaScript Client](https://supabase.com/docs/reference/javascript/introduction)
- [Row Level Security Guide](https://supabase.com/docs/guides/auth/row-level-security)
