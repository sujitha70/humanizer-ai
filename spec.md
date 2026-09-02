# Build a Completely Free AI Text Humanizer Website

You are an expert full-stack developer and UI/UX designer.

Build a complete, modern, responsive **AI Text Humanizer website** called **HumanlyAI**.

The website must be completely FREE.

Do NOT include:

* Paid plans
* Premium plans
* Subscription system
* Payment gateway
* Upgrade buttons
* Credit card requirements
* Fake pricing
* Pro/Premium restrictions

The goal is to create a genuinely functional AI text humanization website suitable for a student portfolio/project.

---

# 1. PRODUCT

Name:

**HumanlyAI**

Tagline:

**"Make AI text sound naturally yours."**

Purpose:

Users can paste AI-generated text and rewrite it into more natural, readable, and personalized language while preserving the original meaning.

---

# 2. CORE USER FLOW

The main flow must be:

Landing Page
↓
Click "Humanize Text"
↓
Humanizer Page
↓
Paste AI text
↓
Select tone
↓
Select humanization level
↓
Click "Humanize"
↓
AI processes the text
↓
Display humanized result
↓
Copy / Download / Regenerate

Keep this flow extremely simple.

---

# 3. MAIN FEATURES

Implement:

* AI text humanization
* Multiple tones
* Humanization levels
* Word counter
* Character counter
* Copy result
* Download result
* Regenerate result
* Clear text
* Before/after comparison
* Responsive design
* Dark/light mode
* Generation history
* Search history
* Delete history
* User authentication
* Error handling

All core features must be free.

---

# 4. TONES

Provide these options:

### Natural

Normal conversational human writing.

### Casual

Relaxed and friendly language.

### Professional

Clear and polished workplace-style writing.

### Academic

Formal but natural academic writing.

### Friendly

Warm and approachable writing.

### Simple

Easy-to-understand language.

### Persuasive

More engaging and convincing writing.

### Storytelling

Natural narrative style.

Default:

**Natural**

---

# 5. HUMANIZATION LEVEL

Provide three options:

### Light

Small changes to wording and sentence structure.

### Medium

Moderate rewriting with improved flow and natural phrasing.

### Strong

More substantial rewriting while preserving the original meaning.

Default:

**Medium**

---

# 6. HUMANIZER PAGE

Create `/humanize`.

The main interface should contain two panels.

Desktop:

┌──────────────────────────┬──────────────────────────┐
│ Original Text            │ Humanized Text           │
│                          │                          │
│ Paste your text here...  │ Result appears here...   │
│                          │                          │
│ Words: 120               │ Words: 118               │
└──────────────────────────┴──────────────────────────┘

Mobile:

Stack the two panels vertically.

---

# 7. INPUT AREA

Title:

**Original Text**

Placeholder:

"Paste your AI-generated text here..."

Display:

* Word count
* Character count

Buttons:

**Clear**

Validate empty input.

If empty:

"Please enter some text first."

Set a reasonable maximum input length.

Show the user when they approach the limit.

---

# 8. SETTINGS

Create a clean settings section.

### Writing Tone

Dropdown or cards containing:

Natural
Casual
Professional
Academic
Friendly
Simple
Persuasive
Storytelling

### Humanization Level

Light
Medium
Strong

Make the selected option visually obvious.

---

# 9. MAIN BUTTON

Create a large attractive button:

**✨ Humanize Text**

When clicked:

1. Validate input.
2. Disable button.
3. Show loading state.
4. Send request to backend.
5. Process using Gemini API.
6. Receive rewritten text.
7. Display result.
8. Enable buttons again.

Loading message:

**"Humanizing your text..."**

Use a nice loading animation.

---

# 10. OUTPUT AREA

Title:

**Humanized Text**

Show generated text inside an editable textarea.

Buttons:

**Copy**

**Download**

**Regenerate**

**Clear**

When Copy is clicked:

Show:

**✓ Copied!**

Download format:

`.txt`

---

# 11. AI HUMANIZATION

Use Gemini API through the backend.

IMPORTANT:

Never expose the Gemini API key in frontend code.

Use environment variables:

`GEMINI_API_KEY=your_api_key_here`

Create:

`.env.example`

The backend should read the API key securely.

---

# 12. AI SYSTEM PROMPT

Create a dedicated humanization service.

Use a prompt similar to:

"You are an expert human editor.

Rewrite the provided text so that it sounds natural, clear, readable, and personal.

Rules:

1. Preserve the original meaning.
2. Do not invent facts.
3. Do not remove important information.
4. Use natural vocabulary.
5. Vary sentence length naturally.
6. Vary sentence structures.
7. Avoid repetitive phrases.
8. Avoid unnecessary sophisticated vocabulary.
9. Avoid generic AI-style wording.
10. Avoid unnecessary introductions.
11. Avoid repetitive conclusions.
12. Maintain the requested tone.
13. Preserve technical terms when necessary.
14. Do not intentionally introduce spelling or grammar mistakes.
15. Do not add information that isn't present in the original.
16. Return only the rewritten text.

Tone:
{SELECTED_TONE}

Humanization level:
{SELECTED_LEVEL}

Text:
{USER_TEXT}"

Dynamically insert the user's selected tone and level.

---

# 13. IMPORTANT PRODUCT POSITIONING

Do NOT claim:

"100% AI undetectable"

"Guaranteed to bypass AI detectors"

"Undetectable by every AI detector"

Do not build a feature specifically claiming guaranteed AI detector bypass.

Instead describe the product as:

**"An AI writing tool that makes generated text more natural, readable, and personalized."**

---

# 14. LANDING PAGE

Create a premium-looking landing page.

## Navbar

Logo:

**HumanlyAI**

Navigation:

* Home
* Features
* How It Works
* About

Right side:

**Login**

**Get Started**

No pricing or upgrade button.

---

# 15. HERO SECTION

Headline:

**Make AI Text Sound Naturally Yours.**

Subtitle:

"Turn robotic AI-generated writing into clear, natural, and personalized text in seconds."

Buttons:

**✨ Humanize Text**

**How It Works**

Add an attractive writing/AI visual.

Use subtle animations.

---

# 16. FEATURES SECTION

Create feature cards:

### Natural Rewriting

Make AI-generated text sound more natural.

### Tone Control

Choose the writing style you need.

### Meaning Preservation

Keep the original idea and important information.

### Smart Rewriting

Improve sentence flow and vocabulary.

### One-Click Copy

Copy your result instantly.

### Free to Use

All core features are available without payment.

---

# 17. HOW IT WORKS

Three steps:

### 01 — Paste

Paste your AI-generated text.

### 02 — Customize

Choose your tone and humanization level.

### 03 — Humanize

Click the button and receive your rewritten text.

---

# 18. FREE FOREVER SECTION

Create a section saying:

**Powerful AI Writing Tools. Completely Free.**

Include:

✓ No subscriptions

✓ No payment required

✓ No premium plans

✓ Multiple writing tones

✓ Copy and download

✓ Generation history

Do not make misleading claims about API provider limits. If a backend/API has usage limits, clearly handle those limits in the application.

---

# 19. AUTHENTICATION

Use Supabase Authentication.

Create:

`/login`

`/signup`

`/forgot-password`

Support:

* Email/password signup
* Login
* Logout
* Password reset

After login:

Redirect to `/dashboard`.

Authentication should be optional for basic humanization if practical.

If authentication is required for history, clearly explain that.

---

# 20. DASHBOARD

Create:

`/dashboard`

Show:

**Welcome back!**

Main button:

**✨ Humanize New Text**

Statistics:

* Total generations
* Total words processed
* Recent activity

Recent history:

* Text preview
* Tone
* Level
* Date
* Open
* Delete

---

# 21. HISTORY

Create:

`/history`

Users can:

* View previous results
* Search previous results
* Open a result
* Delete a result

Store:

* Original text
* Humanized text
* Tone
* Level
* Word counts
* Date

Users must only access their own records.

Use Supabase Row Level Security.

---

# 22. DATABASE

Create a `generations` table:

* id
* user_id
* original_text
* humanized_text
* tone
* level
* original_word_count
* output_word_count
* created_at

Use UUIDs.

Configure Row Level Security.

---

# 23. OPTIONAL GUEST MODE

Allow users to try the humanizer without creating an account.

Guest users can:

* Enter text
* Humanize text
* Copy result
* Download result

Logged-in users additionally get:

* History
* Saved generations
* Dashboard

Do NOT force users to sign up just to test the basic feature.

---

# 24. DESIGN

Use a modern SaaS-style UI.

Color palette:

Primary:

#6366F1

Secondary:

#8B5CF6

Background:

#F8FAFC

Text:

#0F172A

Muted:

#64748B

Success:

#10B981

Error:

#EF4444

Font:

**Inter**

Use:

* Rounded cards
* Clean spacing
* Soft shadows
* Subtle gradients
* Modern icons
* Smooth transitions
* Attractive buttons

Do not make it look like a generic AI-generated template.

---

# 25. DARK MODE

Add:

☀ Light

🌙 Dark

Persist the user's choice.

Make sure both themes have good contrast.

---

# 26. RESPONSIVE DESIGN

The website must work properly on:

* Desktop
* Laptop
* Tablet
* Mobile

On mobile:

* Stack editor panels
* Collapse navbar
* Make buttons full width where appropriate
* Maintain readable text
* Prevent horizontal scrolling

---

# 27. BEFORE/AFTER STATISTICS

After generation show:

Original:

* Word count
* Character count

Humanized:

* Word count
* Character count

Show:

**Words changed**

only if calculated reliably.

Do not claim that these statistics prove the text is human-written.

---

# 28. ERROR HANDLING

Handle:

* Empty text
* Text too long
* API errors
* Invalid API key
* Network errors
* Rate limits
* Authentication errors
* Database errors

Use friendly messages.

Example:

"Something went wrong while processing your text. Please try again."

Never expose technical stack traces or API keys.

---

# 29. SECURITY

Implement:

* Backend API calls
* Environment variables
* Input validation
* Rate limiting where practical
* Authentication
* Supabase Row Level Security
* Secure database access

Never put:

`GEMINI_API_KEY`

inside frontend code.

---

# 30. API

Create:

POST `/api/humanize`

Request:

```json
{
  "text": "Example text",
  "tone": "natural",
  "level": "medium"
}
```

Response:

```json
{
  "success": true,
  "humanized_text": "Rewritten text",
  "original_word_count": 2,
  "output_word_count": 3
}
```

Also create:

GET `/api/history`

GET `/api/history/:id`

DELETE `/api/history/:id`

Protect history endpoints.

---

# 31. DEMO / API CONFIGURATION

If the Gemini API key is missing:

Show a clear message:

**"AI service is not configured. Add your Gemini API key to the backend environment variables."**

Do not pretend that the AI generated a result.

For development, you may include a clearly labeled demo mode, but never confuse demo output with real AI output.

---

# 32. ABOUT PAGE

Create an About page explaining:

HumanlyAI helps people improve AI-assisted writing by making it clearer, more natural, and easier to personalize.

Main message:

**"AI can help you write. HumanlyAI helps make the result sound like you."**

---

# 33. CONTACT PAGE

Create:

* Name
* Email
* Message
* Submit

Show success/error notifications.

---

# 34. PRIVACY PAGE

Explain clearly:

* What user data is stored
* How generation history works
* How authentication works
* How users can delete their data
* That submitted text may be processed by the configured AI provider

Do not make unsupported legal claims.

---

# 35. FOOTER

Include:

HumanlyAI

"Make AI text sound naturally yours."

Links:

* Home
* Humanizer
* Features
* About
* Contact
* Privacy
* Terms

Footer:

© 2026 HumanlyAI. All rights reserved.

---

# 36. PROJECT STRUCTURE

Use a clean structure.

Example:

frontend/

src/

components/

pages/

services/

hooks/

utils/

types/

assets/

backend/

routes/

services/

middleware/

config/

database/

tests/

Also include:

`.env.example`

`README.md`

---

# 37. README

Create a complete README containing:

* Project description
* Features
* Tech stack
* Installation
* Frontend setup
* Backend setup
* Gemini API setup
* Supabase setup
* Environment variables
* Database setup
* Running locally
* Deployment
* Troubleshooting

Provide exact commands.

---

# 38. CODE QUALITY

Use:

* Clean architecture
* Reusable components
* TypeScript where applicable
* Meaningful names
* Proper error handling
* No duplicate code
* No hardcoded secrets
* No unnecessary dependencies

Do NOT put the entire project into one file.

---

# 39. FINAL TESTING

Before finishing:

1. Check frontend compilation.
2. Check backend startup.
3. Check API integration.
4. Check authentication.
5. Check Supabase database operations.
6. Check history.
7. Check copy functionality.
8. Check download functionality.
9. Check regenerate functionality.
10. Check dark mode.
11. Check mobile responsiveness.
12. Check empty-input validation.
13. Check API error handling.
14. Check that API keys are never exposed.
15. Fix all obvious errors.

---

# 40. FINAL REQUIREMENT

The final result should look and feel like a real AI SaaS application.

Prioritize:

**Excellent UI + Simple UX + Real AI functionality + Free access + Security + Mobile responsiveness.**

There must be NO:

* Pricing page
* Subscription
* Premium account
* Upgrade button
* Payment system

Everything required for the core humanization experience should be free.

Start building the complete application now.

Do not stop at the UI.

Implement the actual frontend, backend architecture, Gemini integration, authentication, database/history, responsive design, and all required pages.

If an external API key or Supabase credentials are required, create the correct environment-variable setup and clearly show where they need to be added.
