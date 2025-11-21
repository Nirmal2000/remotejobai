# Feature Specification: AI Job Board Platform

**Feature Branch**: `001-ai-job-board`
**Created**: 2025-01-21
**Status**: Draft
**Input**: User description: "Build a simple but solid AI job board focused on public main page with curated AI jobs, employer job posting with manual review, job seeker accounts, resumes and application flow, SEO foundation, resume database collection and email job alerts, mobile first web app across three subdomains"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Browse and View AI Jobs (Priority: P1)

Job seekers can discover and browse AI job opportunities without registration, seeing curated listings with clear job details and the ability to filter by basic criteria.

**Why this priority**: Core value proposition - users must be able to see jobs immediately. This is the primary traffic driver and SEO target. Without viewable jobs, the platform has no purpose.

**Independent Test**: Can be fully tested by visiting the homepage, viewing the job list sections (AI jobs and AI Training jobs), filtering jobs by remote/type, clicking on a job to see full details, and verifying all job information displays correctly with proper structured data for search engines.

**Acceptance Scenarios**:

1. **Given** a visitor lands on the homepage, **When** they view the page, **Then** they see a hero section with CTAs, up to 300 AI jobs sorted by newest first, up to 100 AI training jobs in a separate section, and 3-5 featured jobs prominently displayed
2. **Given** a visitor views the job list, **When** they toggle the "Remote only" filter, **Then** only remote jobs are displayed
3. **Given** a visitor views the job list, **When** they select a job type filter (Full-time/Part-time/Contract/Internship), **Then** only jobs matching that type are displayed
4. **Given** a visitor clicks on a job listing, **When** the job detail page loads, **Then** they see complete job information including title, company, logo, location, salary range, employment type, description, requirements, benefits, posted date, and an "Apply" button at a SEO-friendly URL pattern /jobs/{job-id}-{slug}
5. **Given** a job detail page is viewed, **When** search engines crawl the page, **Then** proper JSON-LD JobPosting schema is present with all required Google Jobs fields

---

### User Story 2 - Job Seeker Registration and Profile (Priority: P1)

Job seekers can create an account, build a profile with their skills and experience, upload a resume, and manage their job search activities.

**Why this priority**: Required foundation for all job seeker interactions (applying, saving jobs, alerts). Must exist before advanced features. Enables resume database collection which is a core business requirement.

**Independent Test**: Can be fully tested by completing the registration form with all required fields, logging in, editing profile information including skills and links, uploading a PDF resume, and verifying profile completeness indicator updates correctly.

**Acceptance Scenarios**:

1. **Given** a visitor wants to apply for a job, **When** they click register, **Then** they see a form requesting first name, last name, email, password, country (dropdown), years of experience (dropdown), primary skill set (multi-select or free text), T&C acceptance checkbox (required), and email opt-in checkbox (optional)
2. **Given** a user completes registration with valid data and accepts T&C, **When** they submit, **Then** their account is created, T&C acceptance timestamp and IP are stored, and they are logged in
3. **Given** a logged-in job seeker, **When** they access their dashboard, **Then** they see profile completeness bar, saved jobs list, applied jobs list, job alerts management, and resume upload/download options
4. **Given** a logged-in job seeker, **When** they edit their profile, **Then** they can add/update name, location, role title, experience level, skills list, and links to LinkedIn/GitHub/Portfolio/Personal website
5. **Given** a logged-in job seeker, **When** they upload a PDF resume, **Then** the file is stored with metadata (job seeker ID, S3 path, file name, upload timestamp), old resume is replaced, and profile completeness updates
6. **Given** a user's email is already registered, **When** they try to register again, **Then** they see an error message indicating email is already in use
7. **Given** a registered user forgot their password, **When** they request password reset, **Then** they receive a reset link via email

---

### User Story 3 - Apply to Jobs (Priority: P2)

Job seekers can apply to jobs either by redirecting to external application URLs or by submitting their uploaded resume directly through the platform, with all applications tracked.

**Why this priority**: Primary conversion action for job seekers. Depends on registration and profile (P1). Enables tracking and employer notifications. Lower than browsing/registration because users must have an account and resume first.

**Independent Test**: Can be fully tested by logging in with a complete profile and resume, applying to a job with external URL (verifying redirect and click tracking), applying to a job with internal application (verifying application record creation and employer email notification), and attempting to apply without a resume (verifying the upload prompt).

**Acceptance Scenarios**:

1. **Given** a logged-in user with uploaded resume views a job with external application link, **When** they click "Apply", **Then** their click is tracked and they are redirected to the external URL
2. **Given** a logged-in user with uploaded resume views a job with internal application, **When** they click "Apply", **Then** they see a confirmation "Apply using your resume", an Application record is created, and the employer receives an email notification
3. **Given** a logged-in user without a resume views any job, **When** they click "Apply", **Then** they are prompted to upload a resume first
4. **Given** a non-logged-in user views any job, **When** they click "Apply", **Then** they see a login or sign-up popup
5. **Given** a visitor views multiple job details without logging in, **When** they have viewed 3 jobs, **Then** they see a signup prompt (optional Phase 1 experiment)

---

### User Story 4 - Save Jobs and Create Job Alerts (Priority: P3)

Job seekers can save interesting jobs for later review and create customized job alerts with filters to receive daily email summaries of matching new jobs.

**Why this priority**: Enhancement to job seeker experience. Depends on user accounts and job listings. Important for engagement but not required for basic job search and application flow. Helps with retention and repeat visits.

**Independent Test**: Can be fully tested by logging in, saving multiple jobs and verifying they appear in the saved jobs list, creating a job alert with filters (role keyword, remote toggle, location, job type), verifying the alert appears in the dashboard, and confirming unsubscribe functionality works.

**Acceptance Scenarios**:

1. **Given** a logged-in job seeker views a job, **When** they click "Save job", **Then** the job is added to their saved jobs list
2. **Given** a non-logged-in user tries to save a job, **When** they click "Save job", **Then** they see a login prompt
3. **Given** a logged-in job seeker, **When** they create a job alert with filters (role keyword, remote only, location, job type), **Then** the alert is stored with user ID, filters JSON, created timestamp, and active status
4. **Given** an active job alert exists, **When** new jobs matching the filters are posted in the last 24 hours, **Then** the user receives one daily email summary with matching jobs
5. **Given** a user receives a job alert email, **When** they click the unsubscribe link, **Then** the alert status is set to "unsubscribed" and no further emails are sent for that alert
6. **Given** a logged-in job seeker, **When** they access job alerts management, **Then** they can view all their alerts and delete any alert

---

## Clarifications

### Session 2025-11-21

- Q: The current schema allows multiple employer accounts with the same email, and there's no employer login flow defined. This affects how employers track their job postings and whether they can edit/manage jobs after submission. → A: Email MUST be unique - employers register/login and can view/edit their submitted jobs via authenticated dashboard
- Q: The spec mentions employers can "edit pending/rejected jobs" (FR-042), but doesn't specify what happens to approved jobs. Once a job is live and approved, employers may want to update details like salary, description, or close the position early. → A: Employers can request edits to approved jobs, which reverts job to "Pending review" for re-approval
- Q: The spec states job seekers will receive "application notification emails" when someone applies (FR-022), but this should be employer notification emails. Additionally, the notification delivery mechanism isn't specified - should employers receive individual emails per application, or batched daily digests? → A: Individual real-time email per application sent immediately when job seeker applies
- Q: The spec mentions "validThrough date" for jobs is "30 or 60 days ahead" (FR-069, Assumption 4), but doesn't specify which duration to use or whether it varies by posting type (standard vs featured). → A: Standard jobs expire in 30 days, Featured jobs expire in 60 days
- Q: The Edge Cases section mentions "What happens when a job seeker deletes their account? (Applications, saved jobs, and alerts must be handled - either deleted or anonymized per data retention policy)" but no specific approach is defined. This affects GDPR compliance and data integrity. → A: Soft delete - Mark account as deleted but retain all data for audit trail

---

### User Story 5 - Employer Job Posting (Priority: P2)

Employers can register an account, log in, post job openings by filling out a comprehensive form with company and job details, choosing between standard (free) or featured (paid) listings, with all jobs requiring admin approval before going live. Employers can manage and edit their submitted jobs through an authenticated dashboard.

**Why this priority**: Essential for supply side of marketplace. Can be developed alongside job seeker features. More complex than browsing (requires payment integration and admin review) but critical for platform sustainability. Lower than P1 because you can seed initial jobs manually.

**Independent Test**: Can be fully tested by clicking "Post a job" button, completing the employer form with company info (name, website, email) and job details (title, category, location, salary, type, description, requirements, application method), selecting standard posting, accepting legal checkboxes, submitting the form, and verifying job status is "Pending review" and visible in admin dashboard.

**Acceptance Scenarios**:

1. **Given** any visitor, **When** they see the header on any page, **Then** they see a "Post a job" button that opens the employer registration or login flow
2. **Given** a new employer, **When** they register, **Then** they provide company name, website, email, password, accept T&C, and their employer account is created with email uniqueness enforced
3. **Given** a registered employer, **When** they log in, **Then** they access their employer dashboard showing their posted jobs
4. **Given** a logged-in employer fills out the job posting form, **When** they provide job details (title, category [AI role or AI training], location [city, country, remote toggle], optional salary [currency dropdown, min/max], employment type, rich text description and requirements, application method [external URL or internal]), and select standard posting, **Then** they can submit the form
5. **Given** an employer submits the form, **When** they check both required legal checkboxes (T&C acceptance and job legitimacy confirmation), **Then** the job is created with status "Pending review" and T&C acceptance (boolean, timestamp, IP) is stored
6. **Given** an employer tries to submit without checking required legal checkboxes, **When** they click submit, **Then** submission is blocked with an error message
7. **Given** an employer selects "Featured job" posting, **When** they submit the form, **Then** they are redirected to payment selection (DodoPayments or Polar)
8. **Given** an employer completes payment successfully, **When** payment confirms, **Then** the job is marked as "Featured" and status remains "Pending review"
9. **Given** payment fails or is cancelled, **When** the employer returns, **Then** they see "Payment failed" message with options to retry or downgrade to standard posting
10. **Given** a logged-in employer, **When** they access their dashboard, **Then** they can view all their submitted jobs with statuses, edit pending/rejected jobs, and view application notifications
11. **Given** a logged-in employer with an approved job, **When** they edit that job, **Then** the job status reverts to "Pending review" and is removed from public listings until admin re-approves it
12. **Given** all form fields, **When** data is entered, **Then** emails, URLs, countries (dropdown), and currency (dropdown) are validated and normalized, whitespace is trimmed, and HTML injection is prevented in free text fields

---

### User Story 6 - Admin Job Review and Management (Priority: P2)

Internal admin team can review pending job submissions, approve or reject them, manage job status (archive/feature), view employer and job seeker data, monitor job alerts, and track system logs.

**Why this priority**: Required for quality control and platform operations. Depends on employer posting and job seeker features. Critical for launch but can be simple initially. Same priority as employer posting since they work together.

**Independent Test**: Can be fully tested by logging into admin panel with internal credentials, viewing the pending jobs list, approving a job (verifying it goes live), rejecting a job (verifying it never appears publicly), marking/unmarking jobs as featured, viewing employer accounts and job seeker profiles with resumes, checking job alert counts, and reviewing API call and payment transaction logs.

**Acceptance Scenarios**:

1. **Given** an admin logs into the admin panel, **When** they access jobs management, **Then** they see a list of all jobs with filters and can view jobs in "Pending review" status
2. **Given** an admin views a pending job, **When** they click "Approve", **Then** the job status changes to "Approved" and the job appears on the public site
3. **Given** an admin views a pending job, **When** they click "Reject", **Then** the job status changes to "Rejected" and the job never appears publicly
4. **Given** an admin views any approved job, **When** they modify the featured status, **Then** the job's "Featured" flag is toggled and visibility updates accordingly
5. **Given** an admin views any job, **When** they click "Archive", **Then** the job status changes to "Archived" and it is removed from public listings
6. **Given** an admin accesses employer management, **When** they view the list, **Then** they see all employer accounts with contact emails
7. **Given** an admin accesses job seeker management, **When** they view the list, **Then** they can filter by skills, location, years of experience, and can view or download any resume
8. **Given** an admin accesses job alerts section, **When** they view the dashboard, **Then** they see count of active alerts and can disable specific user alerts
9. **Given** an admin accesses logs section, **When** they view the dashboard, **Then** they see last N Google Indexing API calls with statuses and last N payment transactions from DodoPayments and Polar

---

### User Story 7 - SEO and Search Engine Discovery (Priority: P1)

Job listings are optimized for search engine discovery with proper meta tags, structured data, sitemaps, automatic indexing API calls, and performance optimization to achieve high search rankings and Google Jobs integration.

**Why this priority**: Critical for organic traffic acquisition. Must be built in from the start - retrofitting SEO is much harder. Core business requirement for discoverability. Jobs without SEO reach no audience.

**Independent Test**: Can be fully tested by verifying job detail pages have complete meta tags (title, description, canonical, Open Graph, Twitter cards), JSON-LD JobPosting schema with all required fields, checking sitemap.xml generates correctly with all approved jobs, confirming Google Indexing API calls occur when jobs are approved/updated/expired, measuring Lighthouse performance scores (target 90+), and testing SEO redirects for changed company names and removed jobs.

**Acceptance Scenarios**:

1. **Given** an approved job is published, **When** search engines crawl the job detail page, **Then** the page includes complete meta tags (title, description, canonical URL), Open Graph tags (og:title, og:description, og:url, og:image), and Twitter card meta tags (twitter:card, twitter:title, twitter:description)
2. **Given** an approved job exists, **When** the job detail page is rendered, **Then** JSON-LD JobPosting schema is present with all required fields: title, description (HTML sanitized), datePosted, validThrough (30 days for standard jobs, 60 days for featured jobs), employmentType, hiringOrganization (name, sameAs), and jobLocation or jobLocationType for remote roles
3. **Given** jobs are approved or updated, **When** the sitemap generation runs, **Then** /sitemap.xml index exists with child sitemaps (/sitemap-jobs.xml and optionally /sitemap-companies.xml), updated daily or on new approvals, with each URL including lastmod tag
4. **Given** a job is approved, **When** the status changes to approved, **Then** a backend job calls the Google Indexing API to notify Google of the new URL, and logs success or failure
5. **Given** a job is updated or expired, **When** the job status changes, **Then** a backend job calls the Google Indexing API to notify Google of the URL update
6. **Given** main pages are accessed, **When** performance is measured, **Then** Lighthouse performance score is 90+ on both desktop and mobile for homepage and job listing pages
7. **Given** pages are rendered, **When** users access them, **Then** server-side rendering or static pre-rendering is used, images are optimized and lazy-loaded, HTTP caching headers are set for static assets, and CSS/JS are minified
8. **Given** a company name or slug changes, **When** users access the old company URL, **Then** they are 301 redirected to the new company URL
9. **Given** a job is removed, **When** users access the old job URL, **Then** they are 301 redirected to the company page or main jobs page
10. **Given** admin sets global SEO defaults, **When** pages render, **Then** home page, AI jobs listing page, and AI training jobs page use configured default meta title and description

---

### Edge Cases

- What happens when a job seeker uploads a file that is not a PDF? (System must reject with clear error message)
- What happens when a job seeker tries to apply to the same job multiple times? (System should prevent duplicate applications or show "Already applied" status)
- What happens when an employer's payment is successful but the webhook fails? (System must handle async payment confirmation and update job status when webhook eventually processes)
- What happens when the daily job alert cron finds 0 new matching jobs? (No email is sent to that alert subscriber)
- What happens when a job's validThrough date passes? (Job should be automatically archived or marked expired)
- What happens when resume storage reaches capacity? (System must have storage limits per user and provide clear error messages)
- What happens when a job seeker deletes their account? (Account is soft deleted: marked as deleted with timestamp, login disabled, but all data retained for audit trail and employer historical records)
- What happens when Google Indexing API calls fail repeatedly? (System must log failures and have retry logic with exponential backoff)
- What happens when a job listing has missing optional fields like salary or company logo? (System must handle gracefully with placeholders or "Not specified" messaging)
- What happens when concurrent admin users approve/reject the same pending job? (System must prevent race conditions with optimistic locking or similar concurrency control)

## Requirements *(mandatory)*

### Functional Requirements

**Public Job Listings:**
- **FR-001**: System MUST display up to 300 AI jobs in the main job list section, sorted by newest first by default
- **FR-002**: System MUST display up to 100 AI training jobs in a separate section with distinct heading
- **FR-003**: System MUST display 3-5 featured jobs in a prominent strip (horizontal or pinned at top)
- **FR-004**: System MUST provide filters for remote-only toggle and job type selection (Full-time, Part-time, Contract, Internship)
- **FR-005**: Job cards MUST display job title, company name, location or "Remote", optional salary range, tags (Remote, Full-time, Part-time, Internship, etc.), and "Featured" badge if applicable
- **FR-006**: System MUST use SEO-friendly URL pattern /jobs/{job-id}-{slug} for job detail pages
- **FR-007**: Job detail pages MUST display all job information: title, company name, optional company logo with placeholder, location, remote/onsite indicator, optional salary range, employment type, rich text description with headings and bullets, requirements, benefits, posted date, and Apply button

**Job Seeker Registration and Authentication:**
- **FR-008**: Registration form MUST collect first name, last name, email, password, country (dropdown), years of experience (dropdown), primary skill set (free text or multi-select), required T&C acceptance checkbox, and optional email opt-in checkbox
- **FR-009**: System MUST validate email and password on registration
- **FR-010**: System MUST store T&C acceptance boolean, timestamp, and IP address on registration
- **FR-011**: System MUST provide email + password login functionality
- **FR-012**: System MUST provide password reset flow via email
- **FR-013**: System MUST prevent duplicate email registrations
- **FR-013a**: When job seeker requests account deletion, system MUST soft delete the account (set deleted_at timestamp, disable login) while retaining all associated data (applications, saved jobs, alerts, resume) for audit trail and employer records

**Job Seeker Profile:**
- **FR-014**: Profile MUST support fields for name, location, role title, experience level, skills list, and links to LinkedIn, GitHub, Portfolio, and Personal website
- **FR-015**: System MUST allow PDF-only resume uploads in Phase 1
- **FR-016**: System MUST store only the single latest resume per job seeker
- **FR-017**: System MUST store resume metadata: job seeker ID, file location (S3 path), file name, and upload timestamp
- **FR-018**: System MUST replace old resume when new resume is uploaded
- **FR-019**: Dashboard MUST display profile completeness bar, saved jobs list, applied jobs list, job alerts management, and resume download/replace options

**Job Application Flow:**
- **FR-020**: System MUST support two application methods: external URL redirect and internal resume submission
- **FR-021**: For external applications with logged-in users, system MUST track clicks and redirect to external URL
- **FR-022**: For internal applications with logged-in users who have uploaded resume, system MUST create Application record and send individual real-time email notification to employer immediately (target within 5 minutes)
- **FR-023**: System MUST prompt resume upload for logged-in users without resume attempting to apply
- **FR-024**: System MUST show login/sign-up popup for non-logged-in users attempting to apply, save jobs, or create alerts
- **FR-025**: System MAY optionally prompt signup after N job views by visitors (e.g., 3 views) in Phase 1 experiment

**Saved Jobs and Job Alerts:**
- **FR-026**: Logged-in job seekers MUST be able to save jobs to a saved jobs list
- **FR-027**: Job alerts MUST support filters for role keyword, remote-only toggle, location, and job type
- **FR-028**: System MUST store minimum 10,000 job alert subscriptions
- **FR-029**: Each job alert MUST have user ID, filters JSON, created timestamp, and status (active/unsubscribed)
- **FR-030**: System MUST run daily batch cron to process active job alerts
- **FR-031**: For each active alert, system MUST find new jobs matching filters from last 24 hours and send one email summary if any jobs exist
- **FR-032**: Job alert emails MUST include unsubscribe link that sets alert status to "unsubscribed"
- **FR-033**: Job seekers MUST be able to view all alerts and delete any alert from dashboard

**Employer Registration and Authentication:**
- **FR-034**: Header on all pages MUST display "Post a job" button that opens employer registration or login flow
- **FR-035**: Employer registration form MUST collect company name, website URL, email, password, and required T&C acceptance checkbox
- **FR-036**: System MUST enforce unique email constraint for employer accounts
- **FR-037**: System MUST validate email and password on employer registration
- **FR-038**: System MUST store employer T&C acceptance data: boolean, timestamp, IP address
- **FR-039**: System MUST provide email + password login functionality for employers
- **FR-040**: System MUST provide password reset flow via email for employers
- **FR-041**: Employer dashboard MUST display all jobs submitted by that employer with their statuses
- **FR-042**: Employers MUST be able to edit jobs with status "Pending review" or "Rejected"
- **FR-042a**: When employers edit an "Approved" job, the job status MUST revert to "Pending review" and be removed from public listings until re-approved by admin
- **FR-043**: Employers MUST receive individual email notifications in real-time for each new application to their jobs
- **FR-043a**: Employer dashboard MUST display list of all applications received for their jobs with applicant details and resume download links

**Employer Job Posting:**
- **FR-044**: Job posting form MUST collect job info: title, category (AI role or AI training), location (city, country, remote toggle), optional salary (currency dropdown, min, max), employment type (Full-time, Part-time, Contract, Internship), rich text description, rich text requirements, and application method (external URL or internal)
- **FR-045**: Posting form MUST offer posting type selection: standard (free) or featured (paid)
- **FR-046**: Posting form MUST require two legal checkboxes: T&C acceptance and job legitimacy confirmation
- **FR-047**: System MUST NOT allow submission without required legal checkboxes checked
- **FR-048**: System MUST store job-level T&C acceptance data: boolean, timestamp, IP or user agent
- **FR-049**: On form submission, job status MUST be set to "Pending review"
- **FR-050**: For featured job postings, system MUST redirect to payment selection (DodoPayments or Polar)
- **FR-051**: System MUST call payment provider checkout session API
- **FR-052**: On successful payment, job MUST be marked as "Featured" with status remaining "Pending review"
- **FR-053**: On payment failure or cancellation, system MUST show "Payment failed" message with retry or downgrade options

**Job Status and Admin Review:**
- **FR-054**: Jobs MUST support status values: Draft, Pending review, Approved, Rejected, Archived
- **FR-055**: Admin dashboard MUST display new job submissions in "Pending review" status
- **FR-056**: Admins MUST be able to approve jobs, changing status to "Approved" and making jobs live on public site
- **FR-057**: Admins MUST be able to reject jobs, changing status to "Rejected" and preventing public visibility
- **FR-058**: Admins MUST be able to archive jobs, removing them from public listings
- **FR-059**: Admins MUST be able to mark or unmark jobs as featured

**Admin Panel:**
- **FR-060**: Admin panel MUST require login for internal team with simple auth
- **FR-061**: Admin panel MUST provide jobs management with filters, approve/reject/archive actions, and feature toggle
- **FR-062**: Admin panel MUST provide employer management showing accounts and contact emails
- **FR-063**: Admin panel MUST provide job seeker management with filters by skills, location, years of experience, and ability to view or download resumes
- **FR-064**: Admin panel MUST provide job alerts section showing count of active alerts and ability to disable specific user alerts
- **FR-065**: Admin panel MUST provide logs section showing last N Google Indexing API calls with statuses and last N payment transactions from DodoPayments and Polar

**Data Validation and Cleanliness:**
- **FR-066**: All forms MUST validate and normalize emails, URLs, countries (using dropdown), and currency (using dropdown)
- **FR-067**: System MUST trim whitespace and convert to consistent case where needed
- **FR-068**: System MUST prevent HTML injection in free text fields, allowing only basic formatting

**SEO and Performance:**
- **FR-069**: Job detail pages MUST include JSON-LD JobPosting schema with required fields: title, description (HTML sanitized), datePosted, validThrough (30 days for standard jobs, 60 days for featured jobs), employmentType, hiringOrganization (name, sameAs), and jobLocation or jobLocationType for remote roles
- **FR-070**: System MUST implement all approved active jobs with structured data for Google Jobs
- **FR-071**: System MUST generate auto-updated sitemap at /sitemap.xml with child sitemaps /sitemap-jobs.xml and optionally /sitemap-companies.xml
- **FR-072**: Sitemaps MUST update daily or when new jobs are approved
- **FR-073**: Each sitemap URL MUST include lastmod tag
- **FR-074**: System MUST call Google Indexing API when jobs are approved, updated, or expired
- **FR-075**: System MUST log Google Indexing API call failures for debugging
- **FR-076**: Page templates MUST include title tag, meta description, and canonical URL
- **FR-077**: Admin MUST be able to set global default meta title and description for home page, AI jobs listing page, and AI training jobs page
- **FR-078**: Pages MUST include Open Graph tags: og:title, og:description, og:url, og:image
- **FR-079**: Pages MUST include Twitter card meta tags: twitter:card, twitter:title, twitter:description
- **FR-080**: System MUST achieve Lighthouse performance score of 90+ on desktop and mobile for main pages
- **FR-081**: System MUST use server-side rendering or static pre-rendering where possible
- **FR-082**: System MUST implement image optimization and lazy loading
- **FR-083**: System MUST set HTTP caching headers for static assets
- **FR-084**: System MUST minify CSS and JS
- **FR-085**: When company slug or name changes, system MUST 301 redirect old company URL to new one
- **FR-086**: When job is removed, system MUST 301 redirect job URL to company page or main jobs page
- **FR-087**: System MUST handle trailing slash and lowercase URL normalization

**Multi-Subdomain Architecture:**
- **FR-088**: Platform MUST operate across three subdomains: public site, employer portal, and admin panel
- **FR-089**: Each subdomain MUST have dedicated UI, navigation, and role-based access control
- **FR-090**: All subdomains MUST function as parts of one unified platform with shared data

**Future Extensibility:**
- **FR-091**: System MUST be designed to support additional user roles (e.g., Hiring Manager, Recruiter Admin, Content Moderator) without restructuring
- **FR-092**: Permissions MUST be flexible and role-based

### Key Entities

- **Job Seeker**: Represents a person seeking employment. Attributes include name, email, password hash, country, years of experience, primary skills, role title, experience level, skills list, social/portfolio links, profile completeness percentage, T&C acceptance data (boolean, timestamp, IP), email preferences, and deleted_at timestamp (NULL for active accounts, set when soft deleted).

- **Resume**: Represents an uploaded resume file. Attributes include job seeker ID (relationship to Job Seeker), file location (storage path), file name, upload timestamp. One-to-one relationship with Job Seeker (latest resume only).

- **Employer**: Represents a company posting jobs. Attributes include company name, website URL, contact email (unique), password hash, T&C acceptance data (boolean, timestamp, IP), and created timestamp. One-to-many relationship with Job (one employer can post multiple jobs).

- **Job**: Represents a job posting. Attributes include title, category (AI role or AI training), location (city, country, remote boolean), salary (currency, min, max, optional), employment type, rich text description, rich text requirements, rich text benefits, application method (external URL or internal boolean), posting type (standard or featured), status (Draft, Pending review, Approved, Rejected, Archived), posted date, validThrough date, employer ID (relationship to Employer), and featured boolean.

- **Application**: Represents a job application submission. Attributes include job seeker ID (relationship to Job Seeker), job ID (relationship to Job), application timestamp, and resume snapshot reference. Tracks which jobs each job seeker has applied to.

- **Saved Job**: Represents a job bookmarked by a job seeker. Attributes include job seeker ID (relationship to Job Seeker), job ID (relationship to Job), and saved timestamp.

- **Job Alert**: Represents a subscription to job notifications. Attributes include job seeker ID (relationship to Job Seeker), filters (JSON object containing role keyword, remote boolean, location, job type), created timestamp, status (active or unsubscribed), and last sent timestamp.

- **Payment Transaction**: Represents a payment for featured job posting. Attributes include job ID (relationship to Job), payment provider (DodoPayments or Polar), transaction ID, amount, currency, status (pending, completed, failed, cancelled), and timestamp.

- **API Log**: Represents Google Indexing API call attempts. Attributes include job ID (relationship to Job), API endpoint, request payload, response status, error message (if any), and timestamp.

- **Admin User**: Represents an internal team member. Attributes include name, email, password hash, and role permissions.

## Success Criteria *(mandatory)*

### Measurable Outcomes

**User Engagement:**
- **SC-001**: Job seekers can discover and view any job listing in under 10 seconds from landing on homepage
- **SC-002**: Job seekers can complete registration and create a profile in under 3 minutes
- **SC-003**: Job seekers can apply to a job (with pre-uploaded resume) in under 30 seconds
- **SC-004**: 80% of job seekers complete profile including resume upload within first session
- **SC-005**: Platform supports 10,000 active job alert subscriptions with daily email delivery

**Employer Experience:**
- **SC-006**: Employers can post a complete job listing in under 10 minutes
- **SC-007**: Featured job payment flow completes in under 2 minutes after job submission
- **SC-008**: Employers receive application notification emails within 5 minutes of submission

**Admin Operations:**
- **SC-009**: Admin can review and approve or reject a job in under 2 minutes
- **SC-010**: Admin can access any job seeker resume in under 30 seconds using profile filters

**Technical Performance:**
- **SC-011**: Homepage loads in under 2 seconds on 4G mobile connection
- **SC-012**: Job detail pages achieve 90+ Lighthouse performance score on mobile and desktop
- **SC-013**: Platform handles 1,000 concurrent users viewing job listings without degradation
- **SC-014**: Job alert emails process and send to all 10,000+ subscribers within 2-hour batch window

**SEO and Discovery:**
- **SC-015**: All approved jobs appear in Google Jobs within 48 hours of approval
- **SC-016**: Sitemap updates within 1 hour of new job approval
- **SC-017**: Google Indexing API successfully notifies Google for 95% of job status changes
- **SC-018**: Job detail pages include complete structured data that passes Google Rich Results Test

**Business Outcomes:**
- **SC-019**: Platform displays minimum 300 active AI jobs and 100 AI training jobs at launch
- **SC-020**: Resume database collects minimum 100 job seeker resumes within first month
- **SC-021**: Featured job conversion rate (employers choosing paid vs free) reaches 10% within first quarter

**Data Quality:**
- **SC-022**: 100% of registrations have valid, normalized email addresses
- **SC-023**: 95% of job postings have complete required fields (no empty required data)
- **SC-024**: Zero successful HTML injection attempts in any user-submitted content

## Assumptions

1. **Transactional Email Provider**: Assuming use of a standard transactional email service (e.g., SendGrid, AWS SES, Postmark) for job alerts and notifications. Configuration details to be determined during planning.

2. **File Storage**: Assuming cloud object storage (e.g., AWS S3, Google Cloud Storage, Cloudflare R2) for resume files with appropriate access controls and backup policies.

3. **Payment Processing**: DodoPayments and Polar are assumed to provide standard checkout session APIs similar to Stripe. Integration specifics will be addressed during technical planning.

4. **Job Expiration**: Standard jobs expire in 30 days, featured jobs expire in 60 days from the approval date. System will automatically archive jobs when validThrough date passes.

5. **Admin Authentication**: "Simple auth" for Phase 1 admin panel means standard session-based authentication with secure password storage. More advanced auth (SSO, MFA) can be added in future phases.

6. **Mobile-First Design**: Responsive design principles will be applied with mobile viewport as the primary design target, scaling up for tablet and desktop.

7. **Subdomain Configuration**: The three subdomains (public, employer, admin) will share a common codebase but serve different route structures and UI themes based on subdomain detection.

8. **Data Retention**: Job seeker accounts, resumes, and applications will be retained indefinitely. When job seekers request account deletion, accounts are soft deleted (login disabled, marked with deleted_at timestamp) but all data is retained for audit trail and employer historical records. This approach balances user privacy requests with business needs for application history.

9. **Currency Support**: Initial currency dropdown will include USD, EUR, GBP, and other major currencies. Full list to be defined during planning.

10. **Geographic Scope**: Country dropdown will include all countries but initial marketing focus will be determined separately. No geographic restrictions on job postings or applications.

11. **Rich Text Editor**: Job descriptions and requirements will support basic rich text formatting (headings, bold, italic, bullets, numbered lists, links). No support for images, videos, or complex embedded content in Phase 1.

12. **Concurrent Access**: Optimistic locking or similar concurrency control will be implemented to prevent race conditions when multiple admins interact with the same job simultaneously.

13. **Resume File Size**: Maximum resume file size will be set at 5MB per file to balance quality and storage costs. This limit to be configurable.

14. **Application Deduplication**: Job seekers will be prevented from applying to the same job multiple times. UI will show "Already applied" status for jobs they've applied to.

15. **IP Logging Compliance**: IP address logging for T&C acceptance will comply with applicable privacy regulations (GDPR, CCPA) with appropriate data minimization and retention policies.
