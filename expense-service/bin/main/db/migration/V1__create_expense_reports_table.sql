CREATE TABLE expense_reports (
    id UUID PRIMARY KEY,
    employee_id UUID NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    total_amount NUMERIC(12, 2),
    status VARCHAR(20) NOT NULL,
    month INT NOT NULL,
    year INT NOT NULL,
    submitted_at TIMESTAMP,
    reviewed_at TIMESTAMP,
    created_at TIMESTAMP NOT NULL
);
