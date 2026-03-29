# The Garraway Training Hub: Technical Blueprint

## 1. Brand Style Guide
**Aesthetic**: Professional, Calming, Clinical, Trustworthy.

### Color Palette
- **Primary (Sky 100)**: `#E0F2FE` - Used for backgrounds and soft accents.
- **Accent (Sky 700)**: `#0369A1` - Used for primary CTAs and brand identity.
- **Text (Slate 800)**: `#1E293B` - High readability for instructional content.
- **Success (Emerald 600)**: `#059669` - Used for certificates and progress indicators.
- **Neutral (Slate 50)**: `#F8FAFC` - Secondary backgrounds.

### Typography
- **Headings**: `Inter` (Sans-serif) - Semi-bold/Bold, tight tracking.
- **Body**: `Inter` (Sans-serif) - Regular, relaxed leading for readability.
- **Accents**: `Georgia` (Serif) - Italicized for emphasis on clinical terms.

---

## 2. Site Map
1. **Home**: Hero, Value Proposition, Featured Courses.
2. **Catalog**: Searchable/Filterable grid of all training modules.
3. **Course Detail**: Syllabus, Instructor bio, and Buy Now trigger.
4. **User Dashboard**:
   - **My Courses**: Progress tracking and video access.
   - **Certificates**: Downloadable PDF rewards for completion.
5. **Checkout**: Secure payment processing.

---

## 3. E-commerce Integration Roadmap (Stripe)

### Step 1: Stripe Account Setup
1. Create a Stripe account at [stripe.com](https://stripe.com).
2. Obtain your **Publishable Key** and **Secret Key** from the Developers Dashboard.
3. Add these to your environment variables (`.env`).

### Step 2: Backend Implementation (Express)
1. Install Stripe SDK: `npm install stripe`.
2. Create a `/api/create-checkout-session` endpoint.
3. This endpoint should:
   - Validate the course ID and price.
   - Create a Stripe Checkout Session.
   - Return the session URL to the frontend.

### Step 3: Frontend Implementation (React)
1. Install Stripe React library: `npm install @stripe/stripe-js @stripe/react-stripe-js`.
2. On "Buy Now" click:
   - Call your backend API.
   - Redirect the user to the Stripe Checkout URL.

### Step 4: Webhook Handling
1. Create a `/api/webhook` endpoint to listen for `checkout.session.completed`.
2. On success, update the user's Firestore document to include the new course ID.

---

## 4. Tech Stack Recommendation
- **Frontend**: React (Vite) for a fast, responsive SPA.
- **Backend**: Firebase (Firestore + Auth) for real-time data and secure user management.
- **Video Hosting**: Mux or Vimeo OTT (recommended for secure, high-quality professional video delivery).
- **Payments**: Stripe Checkout for PCI-compliant transactions.
