-- Seed data for testing (T029)
-- Creates admin user, test jobs, and test job seeker

-- Insert test admin user
INSERT INTO admin_users (id, email, name, role)
VALUES (
  '00000000-0000-0000-0000-000000000001'::uuid,
  'admin@remotejobai.com',
  'Admin User',
  'super_admin'
)
ON CONFLICT (email) DO NOTHING;

-- Insert test job seeker
INSERT INTO job_seekers (
  id,
  email,
  first_name,
  last_name,
  country,
  years_experience,
  primary_skills,
  terms_accepted,
  terms_accepted_at,
  role_title,
  experience_level
)
VALUES (
  '00000000-0000-0000-0000-000000000002'::uuid,
  'test@example.com',
  'Test',
  'User',
  'US',
  '3-5',
  ARRAY['Python', 'Machine Learning', 'TensorFlow'],
  true,
  NOW(),
  'AI Engineer',
  'mid'
)
ON CONFLICT (email) DO NOTHING;

-- Insert test employer
INSERT INTO employers (
  id,
  company_name,
  company_website,
  contact_email,
  terms_accepted,
  terms_accepted_at
)
VALUES (
  '00000000-0000-0000-0000-000000000003'::uuid,
  'AI Startup Inc',
  'https://aistartup.com',
  'hr@aistartup.com',
  true,
  NOW()
)
ON CONFLICT (contact_email) DO NOTHING;

-- Insert second test employer
INSERT INTO employers (
  id,
  company_name,
  company_website,
  contact_email,
  terms_accepted,
  terms_accepted_at
)
VALUES (
  '00000000-0000-0000-0000-000000000004'::uuid,
  'Data Corp',
  'https://datacorp.com',
  'jobs@datacorp.com',
  true,
  NOW()
)
ON CONFLICT (contact_email) DO NOTHING;

-- Insert test approved jobs (AI roles)
INSERT INTO jobs (
  id,
  employer_id,
  title,
  category,
  city,
  country,
  remote,
  salary_min,
  salary_max,
  salary_currency,
  employment_type,
  description,
  requirements,
  benefits,
  application_method,
  external_url,
  status,
  featured,
  posted_date
)
VALUES
  -- Featured AI Engineer role
  (
    '00000000-0000-0000-0000-000000000010'::uuid,
    '00000000-0000-0000-0000-000000000003'::uuid,
    'Senior AI Engineer',
    'ai-role',
    'San Francisco',
    'US',
    true,
    150000,
    200000,
    'USD',
    'full-time',
    '<p>Join our team to build cutting-edge AI products that impact millions of users. We''re looking for an experienced AI engineer to lead our machine learning initiatives.</p>',
    '<ul><li>5+ years of experience with ML frameworks (TensorFlow, PyTorch)</li><li>Strong Python programming skills</li><li>Experience with NLP and computer vision</li><li>Track record of deploying ML models to production</li></ul>',
    '<ul><li>Competitive salary and equity</li><li>Remote work flexibility</li><li>Health insurance</li><li>Professional development budget</li></ul>',
    'external',
    'https://aistartup.com/careers/senior-ai-engineer',
    'approved',
    true,
    NOW()
  ),
  -- Standard ML Engineer role
  (
    '00000000-0000-0000-0000-000000000011'::uuid,
    '00000000-0000-0000-0000-000000000004'::uuid,
    'Machine Learning Engineer',
    'ai-role',
    'New York',
    'US',
    false,
    120000,
    150000,
    'USD',
    'full-time',
    '<p>We''re seeking a talented ML Engineer to join our data science team. You''ll work on recommendation systems, fraud detection, and predictive analytics.</p>',
    '<ul><li>3+ years of ML experience</li><li>Proficiency in Python and SQL</li><li>Experience with cloud platforms (AWS, GCP, or Azure)</li><li>Understanding of MLOps best practices</li></ul>',
    '<ul><li>Comprehensive health coverage</li><li>401(k) matching</li><li>Flexible PTO</li><li>Learning stipend</li></ul>',
    'external',
    'https://datacorp.com/careers/ml-engineer',
    'approved',
    false,
    NOW()
  ),
  -- Remote Prompt Engineer role
  (
    '00000000-0000-0000-0000-000000000012'::uuid,
    '00000000-0000-0000-0000-000000000003'::uuid,
    'Prompt Engineer',
    'ai-role',
    NULL,
    'US',
    true,
    100000,
    130000,
    'USD',
    'full-time',
    '<p>Help us optimize and scale our LLM applications. You''ll design prompts, evaluate model outputs, and improve AI product experiences.</p>',
    '<ul><li>2+ years working with LLMs (GPT-4, Claude, etc.)</li><li>Strong understanding of prompt engineering techniques</li><li>Excellent written communication skills</li><li>Experience with AI safety and alignment</li></ul>',
    '<ul><li>Fully remote position</li><li>Competitive salary</li><li>Stock options</li><li>Home office setup budget</li></ul>',
    'external',
    'https://aistartup.com/careers/prompt-engineer',
    'approved',
    false,
    NOW() - INTERVAL '2 days'
  )
ON CONFLICT (id) DO NOTHING;

-- Insert test approved jobs (AI Training roles)
INSERT INTO jobs (
  id,
  employer_id,
  title,
  category,
  city,
  country,
  remote,
  salary_min,
  salary_max,
  salary_currency,
  employment_type,
  description,
  requirements,
  application_method,
  external_url,
  status,
  posted_date
)
VALUES
  -- AI Training Data Labeler
  (
    '00000000-0000-0000-0000-000000000020'::uuid,
    '00000000-0000-0000-0000-000000000004'::uuid,
    'AI Training Data Annotator',
    'ai-training',
    NULL,
    'US',
    true,
    25,
    35,
    'USD',
    'contract',
    '<p>Help train AI models by labeling and annotating data. Flexible hours, work from anywhere. Perfect for those interested in AI but without technical background.</p>',
    '<ul><li>Strong attention to detail</li><li>Good English comprehension</li><li>Ability to follow guidelines</li><li>Reliable internet connection</li></ul>',
    'external',
    'https://datacorp.com/careers/data-annotator',
    'approved',
    NOW() - INTERVAL '1 day'
  ),
  -- AI Training RLHF Specialist
  (
    '00000000-0000-0000-0000-000000000021'::uuid,
    '00000000-0000-0000-0000-000000000003'::uuid,
    'RLHF AI Trainer',
    'ai-training',
    NULL,
    'US',
    true,
    30,
    45,
    'USD',
    'part-time',
    '<p>Provide feedback to improve AI model responses. Rate outputs, write better alternatives, and help make AI more helpful and harmless.</p>',
    '<ul><li>Strong writing skills</li><li>Critical thinking abilities</li><li>Interest in AI safety</li><li>10-20 hours per week availability</li></ul>',
    'external',
    'https://aistartup.com/careers/rlhf-trainer',
    'approved',
    NOW()
  )
ON CONFLICT (id) DO NOTHING;

-- Insert pending job (for testing admin approval workflow)
INSERT INTO jobs (
  id,
  employer_id,
  title,
  category,
  city,
  country,
  remote,
  employment_type,
  description,
  requirements,
  application_method,
  external_url,
  status,
  posted_date
)
VALUES
  (
    '00000000-0000-0000-0000-000000000030'::uuid,
    '00000000-0000-0000-0000-000000000004'::uuid,
    'Junior AI Researcher',
    'ai-role',
    'Boston',
    'US',
    false,
    'full-time',
    '<p>Entry-level position for new AI researchers. Work on research projects under senior mentorship.</p>',
    '<ul><li>MS or PhD in Computer Science, AI, or related field</li><li>Strong math background</li><li>Research experience in ML/AI</li></ul>',
    'external',
    'https://datacorp.com/careers/junior-researcher',
    'pending_review',
    NOW()
  )
ON CONFLICT (id) DO NOTHING;
