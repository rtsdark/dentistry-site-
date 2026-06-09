# UPSC Prep Platform - Complete Development Plan

## 1. Executive Architecture

### Tech Stack (Optimized for Free Hosting + High Traffic)
- **Frontend**: Next.js 14 (App Router) + Tailwind CSS + Framer Motion
- **Backend**: Next.js API Routes + Prisma ORM (type-safe DB queries)
- **Database**: MySQL (your existing instance) + Redis (optional, for caching)
- **Auth**: NextAuth.js (email/password + Google OAuth)
- **Content Storage**: Static JSON + Database hybrid (explained below)
- **Media**: YouTube embeds (free) + local video hosting for concept videos
- **Deployment**: Vercel (frontend) + your MySQL server (backend DB)

### Why This Stack for Free + Scale?
- **Next.js SSG/ISR**: 90% of your content (syllabus, facts, PYQs, maps) is static. We'll generate static pages at build time. This means when "lakhs of visitors" come, Vercel's CDN serves them instantly without touching your database.
- **ISR (Incremental Static Regeneration)**: Current affairs boxes update every 1-2 hours automatically without full rebuild.
- **Database only for**: User logins, strategy creator responses, test progress tracking, dynamic current affairs metadata.
- **Result**: Your MySQL only gets hit for logged-in users, not for public content browsing.

---

## 2. Database Schema (MySQL + Prisma)

### Core Tables Needed:

```
users (id, email, name, password_hash, created_at)
user_profiles (user_id, target_year, graduation_subject, daily_hours, weakness_subjects, strong_subjects)
strategies (id, user_id, strategy_json, created_at, updated_at)

papers (id, name, exam_stage, display_order)
  -> GS Paper I, GS Paper II, GS Paper III, GS Paper IV, Essay, Optional

subjects (id, paper_id, name, display_order)
  -> History, Geography, Polity, Economics, Environment, etc.

sub_subjects (id, subject_id, name, type, display_order)
  -> type: 'prelims' | 'mains' | 'both'

topics (id, sub_subject_id, name, description, content_json, video_url, display_order, slug)
  -> content_json contains: facts, pointers, connections

mcqs (id, topic_id, question, options, correct_answer, explanation, difficulty, type)
  -> type: 'practice' | 'pyq'

pyqs (id, topic_id, year, exam_stage, question, answer, marks, word_limit, explanation)
  -> exam_stage: 'prelims' | 'mains'

current_affairs (id, title, source, category, subject_tags, summary, analysis, opinion_text, mains_q1, mains_q2, mains_a1, mains_a2, image_url, published_at, is_active)

concept_videos (id, subject_id, title, description, video_url, thumbnail_url, related_topics, tags)

map_locations (id, name, type, coordinates, state, description, significance, tags, map_type)
  -> map_type: 'physical' | 'political' | 'economic' | 'cultural'

test_sessions (id, user_id, subject_id, score, total_questions, answers_json, created_at)

contact_submissions / newsletter (optional)
```

---

## 3. Seven-Stage Development Roadmap

### STAGE 1: Foundation & Scaffold (Week 1)
- Initialize Next.js 14 project with App Router
- Setup Tailwind CSS, Framer Motion, NextAuth.js
- Configure Prisma + MySQL connection
- Create base layout (Header, Footer, Navigation)
- Create global styles and color scheme (UPSC-themed: Deep Blue, Saffron, White, Gold accents)
- Setup folder structure:
  ```
  app/ (routes)
  components/ (reusable)
  lib/ (prisma, auth, utils)
  data/ (static JSON content for initial load)
  public/ (images, maps)
  types/ (TypeScript definitions)
  ```

### STAGE 2: Database & Content Architecture (Week 1-2)
- Write all Prisma schemas
- Run migrations to create tables
- Create seed scripts for:
  - UPSC Papers structure (GS-I, GS-II, GS-III, GS-IV, Essay, Optional)
  - All Subjects and Sub-subjects (empty frameworks)
  - Sample topics to test structure
- **You will provide**: Complete syllabus breakdown so I can populate these tables perfectly

### STAGE 3: Public Content System (Week 2-3)
- Build the **Topic Content Page** (most important template):
  - Left sidebar: Subject/Topic navigation tree
  - Main content area:
    - Breadcrumb (Paper > Subject > Sub-subject > Topic)
    - Facts & Concepts section (rich text, bullet pointers, connection boxes)
    - "Previous Year Pattern" box (what type of questions asked)
    - Video player (YouTube embed or uploaded video)
    - 2 Practice MCQs (interactive, instant feedback)
    - 5 Previous Year Questions with explanatory answers
    - "Quick Revision" box (key facts only)
  - This page is statically generated (`generateStaticParams`)

- Build the **Mapping Section**:
  - Interactive SVG/Canvas map of India
  - Clickable states/regions
  - Sidebar with filter: Physical / Political / Economic / Cultural
  - Fact cards for each location
  - Search and category filter

### STAGE 4: Front Page Sections (Week 3-4)
- **Section A: UPSC Understanding (Carousel/Slider)**
  - Smoothly shifting wide boxes (Framer Motion carousel)
  - Segments: Marking Scheme, Prelims Papers, Mains Papers, Optional, Syllabus Analysis, Strategy Creator
  - All visible but **Strategy Creator requires login**
  - When clicking Strategy Creator without login → Show modal/popup login
  - Strategy Creator: Multi-step questionnaire form
  - After login + submission → AI/Rule-based strategy generation (stored in DB)

- **Section B: Current Affairs (Auto-scrolling boxes)**
  - Two-column horizontal auto-scroll
  - Left: Subject-related News (Indian Express, The Hindu, PIB analysis)
  - Right: Opinion/Articles with concept analysis
  - Each box: Brief summary + "Read Full" button + 2 Mains questions + 250-word answers
  - Pause on hover, 2-second auto-advance
  - Data comes from ISR (revalidated every 1 hour)

- **Section C: Preparatory Tests (MCQ Sets)**
  - 20 questions per subject set
  - UPSC-level difficulty, current year pattern
  - Timer, score, review mode
  - Subject selector dropdown

- **Section D: Mains Questions Practice**
  - 10 questions per subject set
  - Marks displayed: 15, 12, 10
  - Word limit badges: 250, 175, 150
  - Model answers collapsible
  - User can type and save (if logged in)

- **Section E: Concept Clarity Videos**
  - Grid of video cards by subject
  - Each video tagged to specific PYQ patterns
  - "Watch to understand: [Question Type]"

### STAGE 5: Authentication & Strategy Creator (Week 4)
- NextAuth.js with credentials provider (email/password)
- Login modal (not separate page) - pops up when clicking locked features
- Strategy Creator form:
  - Q1: Which year targeting? (2025/2026/2027)
  - Q2: Academic background? (Engineering/Science/Arts/Commerce)
  - Q3: Daily study hours available?
  - Q4: Strong subjects (multi-select)
  - Q5: Weak subjects (multi-select)
  - Q6: Optional subject?
  - Q7: Coaching taken or self-study?
  - Q8: Attempts given so far?
  - Output: Personalized PDF/HTML strategy (weekly plan, monthly targets, booklist, approach)
  - Save to user profile, allow download

### STAGE 6: Admin / Content Management (Week 5)
- Protected admin routes (basic role-based access)
- Forms to add:
  - Current affairs articles
  - New topics and content
  - MCQs and PYQs
  - Map locations
  - Videos
- Rich text editor for content (TipTap or React-Quill)
- Bulk upload via CSV/JSON for mass content entry
- **This is critical**: You will need to continuously add content. I'll build you an admin panel so you (or your team) can add content without coding.

### STAGE 7: Performance, SEO & Deployment (Week 5-6)
- **SEO**: Meta tags for every topic, structured data (Schema.org), sitemap.xml
- **Performance**: Image optimization (Next.js Image), lazy loading, code splitting
- **Analytics**: Google Analytics or Plausible (free)
- **Deployment**:
  - Vercel Hobby (free): Up to 100GB bandwidth, 10,000,000 function requests/month. For static content, this is generous. For lakhs of daily visitors, you may need to upgrade to Pro ($20/month) eventually, but Hobby handles significant traffic.
  - Database: Your MySQL instance. If it's local, you need to host it somewhere accessible (Railway, AWS RDS free tier, or a cheap VPS). Alternatively, I can set it up to work with SQLite for demo and you migrate to MySQL later.
  - Domain: Custom domain on Vercel (free SSL)

---

## 4. Content Strategy (How We'll Handle the "Syllabus")

Since you will share the full UPSC syllabus with me, here's how we will structure it:

### Prelims Structure:
```
GS Paper I (Prelims)
├── History
│   ├── Ancient India
│   │   ├── Indus Valley Civilization
│   │   ├── Vedic Period
│   │   ├── Mauryan Empire
│   │   └── ... (each becomes a topic page)
│   ├── Medieval India
│   └── Modern India
├── Geography
│   ├── Physical Geography
│   ├── Indian Geography
│   └── World Geography
├── Polity
├── Economics
├── Environment & Ecology
├── Science & Technology
├── Art & Culture
└── Current Affairs

CSAT (Prelims Paper II)
├── Comprehension
├── Logical Reasoning
├── Analytical Ability
├── Decision Making
├── Basic Numeracy
└── Data Interpretation
```

### Mains Structure:
```
GS Paper I
├── Indian Heritage & Culture
├── History
├── Geography
└── Society

GS Paper II
├── Polity
├── Governance
├── Social Justice
└── International Relations

GS Paper III
├── Economy
├── Agriculture
├── Environment
├── Science & Tech
├── Disaster Management
└── Internal Security

GS Paper IV
├── Ethics
├── Integrity
└── Aptitude

Essay
├── Philosophical
├── Policy-based
├── Social Issues
└── Economic Issues

Optional Subjects (list of 26)
```

**Each Topic Page** will contain:
1. **Introduction**: 2-3 lines on what and why
2. **Core Facts**: Bullet points with fact connectors (e.g., "Article 21 → Right to Life → Puttaswamy Judgment → Aadhaar Privacy Link")
3. **PYQ Pattern Analysis**: "This topic has been asked in: 2023 (Mains Q1), 2021 (Prelims Q45)... Usually asked as: [type]"
4. **Video**: 5-10 minute concept explainer
5. **2 MCQs**: Direct from content + application-based
6. **5 PYQs**: Prelims + Mains mixed, with year and explanation

---

## 5. Free Deployment Strategy for "Lakhs of Visitors"

### Current Free Tier Limits (Realistic Assessment):

| Service | Free Tier | Limit | For Your Site |
|---------|-----------|-------|---------------|
| **Vercel Hobby** | Free | 100GB bandwidth, 10M requests | Good for start, but lakhs/day = ~3M/day = 90M/month. **You WILL need Pro ($20/month) or Enterprise** for true lakhs/day. |
| **Netlify** | Free | 100GB bandwidth | Similar to Vercel. |
| **Railway MySQL** | $5 credit/month | 500MB-1GB storage | Free for small DB, but for lakhs of users tracking progress, you need paid. |
| **AWS RDS** | 12 months free | 20GB storage | Good for 1 year, then paid. |
| **Oracle Cloud** | Always Free | 2 databases, 20GB each | **Best option for truly free MySQL hosting with decent specs.** |

### Recommended Path:
1. **Phase 1 (Launch)**: Vercel Hobby + Oracle Cloud Free Tier MySQL (always free, 2 vCPU, 1GB RAM, 20GB storage). This handles significant traffic.
2. **Phase 2 (Growth)**: When you hit 50K+ daily visitors, upgrade to Vercel Pro ($20/month). Database stays on Oracle Cloud Free until you outgrow it.
3. **Phase 3 (Scale)**: Vercel Pro + AWS RDS (or managed MySQL) + CDN. This is when you monetize (ads/subscriptions) to cover costs.

### Critical Optimization for Free Tiers:
- **Static Generation**: All topic pages, news articles, map pages are `output: 'export'` or ISR. No database hits for reading.
- **JSON Data**: Much of the content (especially the massive syllabus content) can be stored as JSON files in the repo and statically imported. Only user-specific data (logins, strategies, test answers) hits the DB.
- **Image Optimization**: All images compressed, WebP format, served via Next.js Image.
- **No Server-Side Rendering for public pages**: All static. DB only used for POST requests (login, form submissions, tests).

---

## 6. Your Next Steps (What I Need From You)

Before I write the first line of code, I need:

1. **The Full UPSC Syllabus**: Share the complete breakdown (Prelims + Mains + Optional list) as you want it structured. I will create the exact hierarchy.
2. **Sample Content**: Give me 2-3 topics WITH FULL CONTENT so I can build the "Topic Page" template exactly matching your style. Include:
   - Facts and concept pointers
   - 2 MCQs you want
   - 5 PYQs with explanations
   - A video link (or tell me to use placeholder)
3. **Current Affairs Sample**: 2-3 recent news items with your expected analysis format (summary + mains Q1 + answer + mains Q2 + answer).
4. **Strategy Creator Questions**: Confirm the 8 questions I listed above, or give me your own set.
5. **Domain Name**: Do you have one? (We can use free `.vercel.app` for now).
6. **MySQL Access**: Is your MySQL local or hosted? If local, I will build with SQLite first and give you a migration script to MySQL later.

---

## 7. How I Will Build It (Sync Method)

Instead of building everything in one go, I will build in **synchronized layers**:

**Layer 1**: Database + Static Structure (no content) → You review the hierarchy
**Layer 2**: Topic Page Template (with your sample content) → You review the look/feel
**Layer 3**: Front Page All Sections (with dummy data) → You review layout
**Layer 4**: Auth + Strategy Creator → You test the flow
**Layer 5**: Admin Panel → You can start adding content yourself
**Layer 6**: Full Content Population (you provide, I structure) → Final review
**Layer 7**: Deploy + Optimization → Live

**This ensures**: Every layer is approved before the next. No rework.

---

## 8. Summary of Key Features & Implementation Approach

| Feature | Implementation | Data Source |
|---------|----------------|-------------|
| UPSC Understanding Slider | Framer Motion carousel, 6 segments | Static JSON + DB for Strategy Creator |
| Current Affairs Scroller | Auto-scroll with `setInterval`, pause on hover | ISR from DB (hourly revalidation) |
| Topic Content (Facts + MCQ + PYQ + Video) | Static page (`generateStaticParams`) | Prisma/JSON for content, YouTube embed |
| Prelims MCQ Tests (20 Qs) | Client-side state, timer, score calculation | API route to fetch from DB |
| Mains Questions (10 Qs) | Display + optional text area for logged-in users | Static JSON for questions, DB for user answers |
| Concept Videos | Grid + modal player | Static JSON for metadata |
| Interactive Maps | SVG map + clickable coordinates | DB table for locations |
| Strategy Creator | Multi-step form → Algorithmic/PDF generation | DB for user profile + generated strategy |
| Login System | NextAuth.js modal | MySQL users table |
| Admin Panel | Protected routes + forms | Full CRUD on DB |

---

**Once you approve this plan and share the syllabus + sample content, I will start Stage 1 immediately.**

This is a **6-8 week project** if done methodically. I can compress it if you want to launch faster (e.g., 2-3 weeks with a "Minimum Viable" version and then iterate).

What do you want to proceed with? And please share the syllabus when ready.
