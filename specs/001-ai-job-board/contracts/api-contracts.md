# API Contracts: AI Job Board Platform

**Feature**: 001-ai-job-board
**Date**: 2025-01-21
**Base URL**: `https://remotejobai.com/api`

## Authentication

All authenticated endpoints use Supabase Auth with JWT tokens in cookies or Authorization header.

```
Authorization: Bearer <supabase_jwt_token>
```

## Response Format

All responses follow this structure:

**Success Response**:
```json
{
  "success": true,
  "data": { ... },
  "meta": {
    "timestamp": "2025-01-21T10:00:00Z",
    "request_id": "uuid"
  }
}
```

**Error Response**:
```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable error message",
    "details": { ... }
  },
  "meta": {
    "timestamp": "2025-01-21T10:00:00Z",
    "request_id": "uuid"
  }
}
```

---

## Jobs API

### GET /api/jobs

Get list of approved jobs with filtering and pagination.

**Query Parameters**:
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| category | string | No | Filter by 'ai-role' or 'ai-training' |
| remote | boolean | No | Filter remote jobs only |
| employment_type | string | No | Filter by 'full-time', 'part-time', 'contract', 'internship' |
| search | string | No | Full-text search query |
| page | number | No | Page number (default: 1) |
| limit | number | No | Items per page (default: 20, max: 100) |
| featured | boolean | No | Filter featured jobs only |

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "jobs": [
      {
        "id": "uuid",
        "title": "AI Engineer",
        "company": "TechCorp",
        "company_logo_url": "https://...",
        "slug": "ai-engineer",
        "category": "ai-role",
        "location": {
          "city": "San Francisco",
          "country": "US",
          "remote": true
        },
        "salary": {
          "min": 120000,
          "max": 180000,
          "currency": "USD"
        },
        "employment_type": "full-time",
        "posted_date": "2025-01-20T10:00:00Z",
        "featured": false
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 300,
      "total_pages": 15,
      "has_next": true,
      "has_prev": false
    }
  }
}
```

---

### GET /api/jobs/:id

Get detailed job information by ID.

**Path Parameters**:
| Parameter | Type | Description |
|-----------|------|-------------|
| id | string | Job UUID |

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "job": {
      "id": "uuid",
      "title": "AI Engineer",
      "company": "TechCorp",
      "company_logo_url": "https://...",
      "slug": "ai-engineer",
      "category": "ai-role",
      "location": {
        "city": "San Francisco",
        "country": "US",
        "remote": true
      },
      "salary": {
        "min": 120000,
        "max": 180000,
        "currency": "USD"
      },
      "employment_type": "full-time",
      "description": "<p>Rich text HTML content...</p>",
      "requirements": "<p>Rich text HTML content...</p>",
      "benefits": "<p>Rich text HTML content...</p>",
      "application_method": "external",
      "external_url": "https://techcorp.com/careers/ai-engineer",
      "posted_date": "2025-01-20T10:00:00Z",
      "valid_through": "2025-03-21T10:00:00Z",
      "featured": false
    }
  }
}
```

**Errors**:
- 404: Job not found or not approved

---

### POST /api/jobs

Create new job posting (employer portal).

**Authentication**: Optional (creates guest employer if not authenticated)

**Request Body**:
```json
{
  "company": {
    "name": "TechCorp",
    "website": "https://techcorp.com",
    "email": "hr@techcorp.com"
  },
  "job": {
    "title": "AI Engineer",
    "category": "ai-role",
    "location": {
      "city": "San Francisco",
      "country": "US",
      "remote": true
    },
    "salary": {
      "min": 120000,
      "max": 180000,
      "currency": "USD"
    },
    "employment_type": "full-time",
    "description": "<p>Rich text HTML...</p>",
    "requirements": "<p>Rich text HTML...</p>",
    "benefits": "<p>Rich text HTML...</p>",
    "application_method": "external",
    "external_url": "https://techcorp.com/careers/ai-engineer"
  },
  "posting_type": "standard",
  "terms_accepted": true,
  "job_legitimacy_confirmed": true
}
```

**Response** (201 Created):
```json
{
  "success": true,
  "data": {
    "job_id": "uuid",
    "status": "pending_review",
    "payment_required": false
  }
}
```

**Response for Featured Job** (201 Created):
```json
{
  "success": true,
  "data": {
    "job_id": "uuid",
    "status": "pending_review",
    "payment_required": true,
    "checkout_url": "https://dodopayments.com/checkout/session_id"
  }
}
```

**Errors**:
- 400: Invalid data (missing fields, invalid format)
- 400: Terms not accepted
- 429: Rate limit exceeded (max 5 job posts per hour per email)

---

### PATCH /api/admin/jobs/:id/status

Update job status (admin only).

**Authentication**: Required (admin role)

**Path Parameters**:
| Parameter | Type | Description |
|-----------|------|-------------|
| id | string | Job UUID |

**Request Body**:
```json
{
  "status": "approved",
  "admin_notes": "Looks good"
}
```

**Status Values**: 'approved', 'rejected', 'archived'

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "job_id": "uuid",
    "status": "approved",
    "updated_at": "2025-01-21T10:00:00Z"
  }
}
```

**Errors**:
- 401: Unauthorized (not admin)
- 404: Job not found
- 400: Invalid status transition

---

## Auth API

### POST /api/auth/register

Register new job seeker account.

**Request Body**:
```json
{
  "email": "john@example.com",
  "password": "SecurePass123!",
  "first_name": "John",
  "last_name": "Doe",
  "country": "US",
  "years_experience": "3-5",
  "primary_skills": ["Python", "Machine Learning"],
  "terms_accepted": true,
  "email_opt_in": false
}
```

**Response** (201 Created):
```json
{
  "success": true,
  "data": {
    "user_id": "uuid",
    "email": "john@example.com",
    "session": {
      "access_token": "jwt_token",
      "refresh_token": "refresh_token",
      "expires_at": 1234567890
    }
  }
}
```

**Errors**:
- 400: Invalid email format
- 400: Password too weak
- 409: Email already registered
- 400: Terms not accepted

---

### POST /api/auth/login

Login existing user.

**Request Body**:
```json
{
  "email": "john@example.com",
  "password": "SecurePass123!"
}
```

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "user_id": "uuid",
    "email": "john@example.com",
    "role": "job_seeker",
    "session": {
      "access_token": "jwt_token",
      "refresh_token": "refresh_token",
      "expires_at": 1234567890
    }
  }
}
```

**Errors**:
- 401: Invalid credentials
- 429: Too many failed attempts (rate limit)

---

### POST /api/auth/password-reset

Request password reset email.

**Request Body**:
```json
{
  "email": "john@example.com"
}
```

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "message": "Password reset email sent if account exists"
  }
}
```

Note: Always returns success to prevent email enumeration.

---

## Applications API

### POST /api/applications

Submit job application (authenticated job seeker only).

**Authentication**: Required

**Request Body**:
```json
{
  "job_id": "uuid"
}
```

**Response** (201 Created):
```json
{
  "success": true,
  "data": {
    "application_id": "uuid",
    "job_id": "uuid",
    "job_title": "AI Engineer",
    "company": "TechCorp",
    "applied_at": "2025-01-21T10:00:00Z",
    "status": "submitted"
  }
}
```

**Errors**:
- 401: Not authenticated
- 400: No resume uploaded (prompt to upload first)
- 409: Already applied to this job
- 404: Job not found or not approved

---

### GET /api/applications

Get user's application history (authenticated job seeker only).

**Authentication**: Required

**Query Parameters**:
| Parameter | Type | Description |
|-----------|------|-------------|
| page | number | Page number (default: 1) |
| limit | number | Items per page (default: 20) |

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "applications": [
      {
        "application_id": "uuid",
        "job": {
          "id": "uuid",
          "title": "AI Engineer",
          "company": "TechCorp",
          "company_logo_url": "https://..."
        },
        "applied_at": "2025-01-20T10:00:00Z",
        "status": "submitted"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 5
    }
  }
}
```

---

## Resume API

### POST /api/resumes/upload

Upload resume PDF (authenticated job seeker only).

**Authentication**: Required

**Request**: multipart/form-data
```
file: <PDF file>
```

**Response** (201 Created):
```json
{
  "success": true,
  "data": {
    "resume_id": "uuid",
    "file_name": "john_doe_resume.pdf",
    "file_size_bytes": 1024000,
    "uploaded_at": "2025-01-21T10:00:00Z",
    "download_url": "https://supabase.co/storage/v1/object/resumes/..."
  }
}
```

**Errors**:
- 401: Not authenticated
- 400: File is not PDF
- 413: File exceeds 5MB limit
- 400: Invalid file format

---

### GET /api/resumes/download

Download user's resume (authenticated job seeker or admin).

**Authentication**: Required

**Response** (200 OK):
- Content-Type: application/pdf
- PDF file download

**Errors**:
- 401: Not authenticated
- 404: No resume uploaded

---

## Job Alerts API

### POST /api/alerts

Create job alert subscription (authenticated job seeker only).

**Authentication**: Required

**Request Body**:
```json
{
  "filters": {
    "role_keyword": "AI Engineer",
    "remote": true,
    "location": "US",
    "job_type": "full-time"
  }
}
```

**Response** (201 Created):
```json
{
  "success": true,
  "data": {
    "alert_id": "uuid",
    "filters": {
      "role_keyword": "AI Engineer",
      "remote": true,
      "location": "US",
      "job_type": "full-time"
    },
    "status": "active",
    "created_at": "2025-01-21T10:00:00Z"
  }
}
```

**Errors**:
- 401: Not authenticated
- 400: Invalid filters
- 409: Max 10 active alerts per user

---

### GET /api/alerts

Get user's job alerts (authenticated job seeker only).

**Authentication**: Required

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "alerts": [
      {
        "alert_id": "uuid",
        "filters": {
          "role_keyword": "AI Engineer",
          "remote": true
        },
        "status": "active",
        "created_at": "2025-01-20T10:00:00Z",
        "last_sent_at": "2025-01-21T09:00:00Z"
      }
    ]
  }
}
```

---

### DELETE /api/alerts/:id

Delete job alert (authenticated job seeker only).

**Authentication**: Required

**Path Parameters**:
| Parameter | Type | Description |
|-----------|------|-------------|
| id | string | Alert UUID |

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "message": "Alert deleted"
  }
}
```

**Errors**:
- 401: Not authenticated
- 404: Alert not found
- 403: Not your alert

---

### GET /api/alerts/unsubscribe/:token

Unsubscribe from job alert via email link (no auth required).

**Path Parameters**:
| Parameter | Type | Description |
|-----------|------|-------------|
| token | string | Unsubscribe token (signed JWT) |

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "message": "Successfully unsubscribed from job alerts"
  }
}
```

**Errors**:
- 400: Invalid or expired token

---

## Saved Jobs API

### POST /api/saved-jobs

Save a job for later (authenticated job seeker only).

**Authentication**: Required

**Request Body**:
```json
{
  "job_id": "uuid"
}
```

**Response** (201 Created):
```json
{
  "success": true,
  "data": {
    "saved_job_id": "uuid",
    "job_id": "uuid",
    "saved_at": "2025-01-21T10:00:00Z"
  }
}
```

**Errors**:
- 401: Not authenticated
- 409: Job already saved
- 404: Job not found

---

### GET /api/saved-jobs

Get user's saved jobs (authenticated job seeker only).

**Authentication**: Required

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "saved_jobs": [
      {
        "saved_job_id": "uuid",
        "job": {
          "id": "uuid",
          "title": "AI Engineer",
          "company": "TechCorp",
          "company_logo_url": "https://...",
          "location": {
            "city": "San Francisco",
            "remote": true
          }
        },
        "saved_at": "2025-01-20T10:00:00Z"
      }
    ]
  }
}
```

---

### DELETE /api/saved-jobs/:id

Remove saved job (authenticated job seeker only).

**Authentication**: Required

**Path Parameters**:
| Parameter | Type | Description |
|-----------|------|-------------|
| id | string | Saved job UUID |

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "message": "Saved job removed"
  }
}
```

---

## Payments API

### POST /api/payments/webhook

Handle Dodo Payments webhook (server-to-server).

**Authentication**: Webhook signature verification

**Request Headers**:
```
dodo-signature: <webhook_signature>
```

**Request Body**:
```json
{
  "type": "checkout.completed",
  "data": {
    "transaction_id": "dodo_txn_123",
    "amount": 9900,
    "currency": "USD",
    "status": "completed",
    "metadata": {
      "job_id": "uuid"
    }
  }
}
```

**Response** (200 OK):
```json
{
  "success": true
}
```

**Processing**:
1. Verify webhook signature
2. Find job by metadata.job_id
3. Mark job as featured
4. Create payment_transaction record
5. Send confirmation email to employer

**Errors**:
- 401: Invalid signature
- 400: Invalid payload

---

## SEO API

### GET /api/sitemap.xml

Generate dynamic sitemap XML.

**Response** (200 OK):
- Content-Type: application/xml

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://remotejobai.com/</loc>
    <lastmod>2025-01-21</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://remotejobai.com/jobs/uuid-ai-engineer</loc>
    <lastmod>2025-01-20</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>
</urlset>
```

---

### POST /api/seo/notify-google

Notify Google Indexing API (cron job, admin only).

**Authentication**: Required (cron secret or admin)

**Request Body**:
```json
{
  "job_id": "uuid",
  "action": "URL_UPDATED"
}
```

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "url": "https://remotejobai.com/jobs/uuid-ai-engineer",
    "action": "URL_UPDATED",
    "response": {
      "urlNotificationMetadata": {
        "url": "https://remotejobai.com/jobs/uuid-ai-engineer",
        "latestUpdate": {
          "type": "URL_UPDATED",
          "notifyTime": "2025-01-21T10:00:00Z"
        }
      }
    }
  }
}
```

---

## Admin API

### GET /api/admin/jobs

Get all jobs with admin filters (admin only).

**Authentication**: Required (admin role)

**Query Parameters**:
| Parameter | Type | Description |
|-----------|------|----------|
| status | string | Filter by status ('pending_review', 'approved', 'rejected', 'archived') |
| page | number | Page number |
| limit | number | Items per page |

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "jobs": [
      {
        "id": "uuid",
        "title": "AI Engineer",
        "company": "TechCorp",
        "status": "pending_review",
        "created_at": "2025-01-20T10:00:00Z",
        "featured": false,
        "payment_completed": false
      }
    ],
    "pagination": { ... }
  }
}
```

---

### GET /api/admin/job-seekers

Get job seekers with resume filter (admin only).

**Authentication**: Required (admin role)

**Query Parameters**:
| Parameter | Type | Description |
|-----------|------|----------|
| skills | string | Filter by skills (comma-separated) |
| country | string | Filter by country code |
| years_experience | string | Filter by experience range |
| has_resume | boolean | Filter only users with resume |
| page | number | Page number |
| limit | number | Items per page |

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "job_seekers": [
      {
        "id": "uuid",
        "email": "john@example.com",
        "name": "John Doe",
        "country": "US",
        "years_experience": "3-5",
        "skills": ["Python", "ML"],
        "resume_uploaded": true,
        "created_at": "2025-01-15T10:00:00Z"
      }
    ],
    "pagination": { ... }
  }
}
```

---

### GET /api/admin/logs

Get API logs (admin only).

**Authentication**: Required (admin role)

**Query Parameters**:
| Parameter | Type | Description |
|-----------|------|----------|
| api_name | string | Filter by API name |
| status_code | number | Filter by HTTP status code |
| page | number | Page number |
| limit | number | Items per page (max 100) |

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "logs": [
      {
        "id": "uuid",
        "api_name": "google_indexing_api",
        "endpoint": "https://indexing.googleapis.com/v3/urlNotifications:publish",
        "method": "POST",
        "response_status": 200,
        "duration_ms": 250,
        "created_at": "2025-01-21T10:00:00Z"
      }
    ],
    "pagination": { ... }
  }
}
```

---

## Rate Limits

| Endpoint | Limit | Window |
|----------|-------|--------|
| POST /api/jobs | 5 requests | 1 hour per email |
| POST /api/auth/register | 3 requests | 1 hour per IP |
| POST /api/auth/login | 10 requests | 15 minutes per IP |
| POST /api/applications | 20 requests | 1 hour per user |
| POST /api/alerts | 10 requests | 1 day per user |
| GET /api/jobs | 100 requests | 1 minute per IP |

## Error Codes

| Code | Description |
|------|-------------|
| VALIDATION_ERROR | Request body validation failed |
| UNAUTHORIZED | Missing or invalid authentication |
| FORBIDDEN | Authenticated but insufficient permissions |
| NOT_FOUND | Resource does not exist |
| CONFLICT | Resource already exists (e.g., duplicate application) |
| RATE_LIMIT_EXCEEDED | Too many requests |
| SERVER_ERROR | Internal server error |
| PAYMENT_FAILED | Payment processing error |
| EXTERNAL_API_ERROR | Third-party API error (Dodo Payments, Google) |
