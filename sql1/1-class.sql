CREATE TABLE students (
    student_id SERIAL PRIMARY KEY, -- Auto-incrementing ID, acts as Primary Key
    
    first_name VARCHAR(50) NOT NULL, -- Cannot be empty
    last_name VARCHAR(50), -- Can be null (some people only have one name!)
    
    email VARCHAR(100) UNIQUE NOT NULL, -- Must be unique across verify usually, and present
    phone_number CHAR(10) UNIQUE, -- Fixed length string for phone numbers
    
    -- CHECK CONSTRAINT: Ensure age is reasonable for a web dev course
    age INT CHECK (age > 12),
    
    -- DEFAULT and CHECK: Track status
    current_status VARCHAR(20) DEFAULT 'active' CHECK (current_status IN ('active', 'graduated', 'dropped_out', 'on_leave')),
    
    -- RELATABLE DATA: Masterji Handle (crucial for our community!)
    masterji_handle VARCHAR(50) UNIQUE,
    
    -- BOOLEAN: Has the student completed the initial setup?
    has_joined_masterji BOOLEAN DEFAULT FALSE,
    
    -- NUMERIC/DECIMAL: Maybe their aggregate assignment score percentage?
    current_score NUMERIC(5, 2) CHECK (current_score >= 0 AND current_score <= 100),
    
    enrollment_date DATE DEFAULT CURRENT_DATE
);