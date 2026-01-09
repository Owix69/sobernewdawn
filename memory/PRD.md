# New Dawn Pathways - Sober Living Website
**Product Requirements Document**

## Original Problem Statement
Build a website for New Dawn Pathways sober living facility with mission statement, vision statement, policy statement, and highlighting healthcare team with 35+ years combined nursing experience in addiction recovery. Emphasize support for veterans.

## Actual Business Details
- **Name**: New Dawn Pathways (Founded 2025)
- **Address**: 5635 E. Nebraska Way, Denver, CO 80224
- **Phone**: 720-978-8077
- **Email**: info@newdawnpathways.com
- **Special Focus**: Veterans support and healthcare-managed recovery

## User Personas
1. **Potential Residents**: Individuals seeking structured sober living environment
2. **Veterans**: Military service members transitioning to civilian life and seeking recovery support
3. **Family Members**: Concerned relatives researching quality care options
4. **Referral Sources**: Healthcare providers, treatment centers seeking placement options
5. **Community Partners**: Organizations interested in collaboration

## Core Requirements (Static)
- Professional, warm, and trustworthy design
- Clear communication of mission, vision, and policies
- Healthcare expertise prominently featured
- Veterans support highlighted throughout
- Easy-to-use contact system
- Mobile responsive design
- Accessibility compliant

## What's Been Implemented (December 9, 2025)

### Frontend (Complete with Mock Data)
- ✅ Header with correct business name "New Dawn Pathways" and smooth navigation
- ✅ Hero section with:
  - Warm gradient background
  - Trust indicators (35+ years, 24/7 care, 100% commitment)
  - **Veterans support banner with shield icon**
- ✅ About section with Mission & Vision statements in accent cards
- ✅ Services section with 6 offerings including **Veterans Support as featured service**
- ✅ Team section highlighting professional nursing staff
- ✅ Policies section with 6 key policies
- ✅ FAQ section with 6 questions including **veterans-specific FAQ**
- ✅ Contact section with **updated real address (5635 E. Nebraska Way) and phone (720-978-8077)**
- ✅ Footer with quick links and contact details
- ✅ Warm-AI design system (cream backgrounds, pill buttons, SF Mono accents)
- ✅ Fully responsive (desktop, tablet, mobile)
- ✅ Interactive contact form with mock submission
- ✅ Smooth scroll navigation
- ✅ Toast notifications using Sonner

### Veterans Integration Features
- Prominent "Proudly Supporting Our Veterans" banner in hero section
- Veterans Support service card with Shield icon
- Dedicated FAQ question about veteran support
- Messaging throughout emphasizing understanding of military transition

### Design System Applied
- Color palette: Warm cream (#FFF9F2), white cards, accent colors (blue, green, orange, grey)
- Typography: Inter for body, SF Mono for buttons/accents
- Buttons: Pill-shaped (2rem border-radius) primary CTAs in black
- Icons: Lucide-react Shield icon for veterans, no emoji icons
- Spacing: AI-optimized spacing system
- Animations: Hover effects, smooth scrolling, accordion transitions

## Backend Integration Plan (Not Yet Started)
### API Endpoints Needed
- `POST /api/contact` - Handle contact form submissions
- `GET /api/faqs` - Fetch FAQ data (optional, currently static)

### Database Models Needed
- ContactSubmission (name, email, phone, message, timestamp, status)

## Prioritized Backlog

### P0 - Critical for Launch
- Backend contact form API
- Email notification system for contact submissions
- Contact form data persistence

### P1 - Important
- Admin dashboard to view contact submissions
- Testimonials section with real resident stories
- Photo gallery of facility
- Resources/Downloads section (policies, forms)

### P2 - Nice to Have
- Live chat integration
- Online appointment booking
- Newsletter signup
- Blog/Resources section
- Virtual tour

## Next Tasks
1. Backend Development:
   - Create contact submission endpoint
   - Set up email notifications
   - Integrate with frontend form
2. Testing full-stack flow
3. Content refinement with actual facility details
4. Add professional images of facility

## Update: December 9, 2025 - Enhanced with Professional Images

### Visual Enhancements Added
- ✅ Hero background: Subtle support/unity hands image overlay
- ✅ About section: 3-image gallery showing nurses, healthcare, and group support
- ✅ Team section: 3 large healthcare images with overlays:
  - Nurse providing compassionate care
  - Medical professional in clean facility
  - Individual attention and support
- ✅ New Community section with:
  - Large hero image of group therapy session
  - "You Don't Have to Walk This Path Alone" messaging
  - 3 value cards (Compassionate Care, Peer Connection, Safe Environment)

### Images Integrated
**From Unsplash:**
- Hands together (unity/support) - Hero background
- Nurse assisting patient in bed - About gallery
- Healthcare consultation - Team section
- Group support setting - About gallery

**From Pexels:**
- Healthcare professional with child - About gallery
- Professional in clean facility - Team section
- Medical support hands - Team section
- Group therapy session - Community hero

### Design Impact
- More emotional connection through human imagery
- Professional healthcare atmosphere reinforced
- Community and support themes visually emphasized
- Mobile-responsive image layouts
- Gradient overlays on images for text readability
- Consistent warm, healing visual language throughout


## Final Update: Sober Living Imagery & Payment/Insurance Section

### Images Updated to Sober Living Focus
**Replaced medical/hospital images with residential recovery images:**
- ✅ Hero background: Beautiful residential home exterior (subtle overlay)
- ✅ About gallery: Bedroom, living room, and home exterior
- ✅ Team section: Comfortable bedroom, welcoming living space, family support
- ✅ Community section: Clean living room space

**All images now show:**
- Clean, comfortable residential environments
- Home-like atmosphere (not clinical/medical)
- Family and community support in residential settings
- Peaceful recovery homes and spaces

### New Payment & Insurance Section Added
**Comprehensive financial information including:**
- ✅ Insurance Accepted card with verification offer
- ✅ Private Pay Options card with flexible payment plans
- ✅ VA Benefits Welcome card emphasizing veteran support
- ✅ Full list of accepted insurance providers:
  - Blue Cross Blue Shield
  - Aetna
  - Cigna
  - UnitedHealthcare
  - Humana
  - Medicare
  - Medicaid
  - VA Benefits
- ✅ Call-to-action for unlisted insurance providers
- ✅ Links to contact section for benefit verification

### User Experience Improvements
- Clear financial transparency
- Multiple payment pathways emphasized
- Veterans given special attention in payment options
- Professional presentation of insurance partnerships
- Easy access to contact team for verification


## Migration to TypeScript & Supabase - December 9, 2025

### Technology Stack Upgrade
**Converted from JavaScript to TypeScript:**
- ✅ All components now use `.tsx` extensions
- ✅ Type-safe interfaces and types defined in `/src/types/index.ts`
- ✅ Proper TypeScript configuration with `tsconfig.json`
- ✅ Type safety for props, state, and API responses

**Migrated to Supabase Backend:**
- ✅ Supabase client configuration in `/src/lib/supabase.ts`
- ✅ Database schema defined for `contact_submissions` table
- ✅ Graceful fallback when Supabase not configured (development mode)
- ✅ Contact form integrated with Supabase
- ✅ Row Level Security (RLS) ready

### TypeScript Types Created
```typescript
- SiteInfo: Site configuration and contact details
- Statement: Mission and vision statements
- PolicyStatement: House policies with key policy items
- Service: Service offerings with icons
- TeamMember: Staff information
- FAQ: Question and answer pairs
- ContactFormData: Contact form submission data
- ContactSubmission: Database row type with status
- Database: Supabase database schema types
```

### Supabase Integration
**Database Structure:**
```sql
contact_submissions (
  id: UUID (primary key)
  created_at: TIMESTAMP
  name: TEXT
  email: TEXT
  phone: TEXT (optional)
  message: TEXT
  status: ENUM ('new', 'contacted', 'resolved')
)
```

**Features:**
- Anonymous inserts allowed for contact form
- Authenticated reads for admin access
- Indexed for performance (created_at, status)
- Ready for email notification triggers

### Configuration Required
**Environment Variables (.env):**
```
REACT_APP_SUPABASE_URL=https://your-project.supabase.co
REACT_APP_SUPABASE_ANON_KEY=your-anon-key
```

### Documentation Added
- ✅ Complete Supabase setup guide: `/app/SUPABASE_SETUP.md`
- ✅ Database schema SQL included
- ✅ Email notification setup instructions
- ✅ RLS policies documented
- ✅ Troubleshooting guide

### Development Mode
- Works without Supabase configuration
- Shows development mode toast notifications
- Logs submissions to console
- Easy testing before Supabase setup

