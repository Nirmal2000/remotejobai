-- Create admin_users table (T015)
-- Represents internal admin team members

CREATE TABLE IF NOT EXISTS admin_users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email VARCHAR(255) NOT NULL UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  -- Admin metadata
  name VARCHAR(200) NOT NULL,
  role VARCHAR(50) NOT NULL DEFAULT 'admin', -- 'admin', 'super_admin'

  -- Permissions
  can_approve_jobs BOOLEAN NOT NULL DEFAULT TRUE,
  can_manage_users BOOLEAN NOT NULL DEFAULT FALSE,
  can_view_resumes BOOLEAN NOT NULL DEFAULT TRUE,

  CONSTRAINT valid_role CHECK (role IN ('admin', 'super_admin'))
);

-- Add update trigger for updated_at
CREATE TRIGGER update_admin_users_updated_at
  BEFORE UPDATE ON admin_users
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
