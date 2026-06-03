CREATE TABLE expense_lines (
    id UUID PRIMARY KEY,
    report_id UUID NOT NULL REFERENCES expense_reports(id),
    description VARCHAR(255) NOT NULL,
    amount NUMERIC(12, 2) NOT NULL,
    category VARCHAR(30) NOT NULL,
    date DATE NOT NULL
);
