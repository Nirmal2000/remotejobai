-- Create triggers (T024)
-- Auto-generate slug from title and set valid_through date

-- Function to auto-generate slug from title
CREATE OR REPLACE FUNCTION generate_job_slug()
RETURNS TRIGGER AS $$
BEGIN
  -- Generate slug from title: lowercase, replace non-alphanumeric with hyphens
  NEW.slug := lower(regexp_replace(NEW.title, '[^a-zA-Z0-9]+', '-', 'g'));
  -- Remove leading/trailing hyphens
  NEW.slug := regexp_replace(NEW.slug, '^-+|-+$', '', 'g');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_generate_job_slug
  BEFORE INSERT OR UPDATE OF title ON jobs
  FOR EACH ROW
  EXECUTE FUNCTION generate_job_slug();

-- Function to set valid_through to 60 days from posted_date
CREATE OR REPLACE FUNCTION set_valid_through()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.valid_through IS NULL THEN
    NEW.valid_through := NEW.posted_date + INTERVAL '60 days';
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_set_valid_through
  BEFORE INSERT ON jobs
  FOR EACH ROW
  EXECUTE FUNCTION set_valid_through();
