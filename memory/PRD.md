# New Dawn Pathway - Sober Living Website
**Product Requirements Document**

## Original Problem Statement
Build a website for New Dawn Pathway sober living facility with mission statement, vision statement, policy statement, and highlighting healthcare team with 35+ years combined nursing experience in addiction recovery.

## User Personas
1. **Potential Residents**: Individuals seeking structured sober living environment
2. **Family Members**: Concerned relatives researching quality care options
3. **Referral Sources**: Healthcare providers, treatment centers seeking placement options
4. **Community Partners**: Organizations interested in collaboration

## Core Requirements (Static)
- Professional, warm, and trustworthy design
- Clear communication of mission, vision, and policies
- Healthcare expertise prominently featured
- Easy-to-use contact system
- Mobile responsive design
- Accessibility compliant

## What's Been Implemented (December 9, 2025)

### Frontend (Complete with Mock Data)
- ✅ Header with smooth navigation and mobile menu
- ✅ Hero section with warm gradient, trust indicators (35+ years, 24/7 care, 100% commitment)
- ✅ About section with Mission & Vision statements in accent cards
- ✅ Services section with 6 comprehensive offerings (Healthcare, Housing, Programs, Life Skills, Peer Support, Case Management)
- ✅ Team section highlighting professional nursing staff
- ✅ Policies section with 6 key policies clearly displayed
- ✅ FAQ section with 5 accordion-style questions
- ✅ Contact section with form and contact information cards
- ✅ Footer with quick links and contact details
- ✅ Warm-AI design system implementation (cream backgrounds, pill buttons, SF Mono accents)
- ✅ Fully responsive (desktop, tablet, mobile)
- ✅ Interactive contact form with mock submission
- ✅ Smooth scroll navigation
- ✅ Toast notifications using Sonner

### Design System Applied
- Color palette: Warm cream (#FFF9F2), white cards, accent colors for sections
- Typography: Inter for body, SF Mono for buttons/accents
- Buttons: Pill-shaped (2rem border-radius) primary CTAs in black
- Icons: Lucide-react (no emoji icons)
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
