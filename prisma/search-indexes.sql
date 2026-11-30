CREATE EXTENSION IF NOT EXISTS pg_trgm;

CREATE INDEX IF NOT EXISTS idx_book_title_trgm ON "Book" USING GIN (title gin_trgm_ops);
CREATE INDEX IF NOT EXISTS idx_author_name_trgm ON "Author" USING GIN (name gin_trgm_ops);
CREATE INDEX IF NOT EXISTS idx_subject_name_trgm ON "Subject" USING GIN (name gin_trgm_ops);
CREATE INDEX IF NOT EXISTS idx_gdz_task_number_trgm ON "GdzTask" USING GIN (number gin_trgm_ops);
