CREATE TABLE leave_requests (
    id                  UUID            PRIMARY KEY,
    employee_id         UUID            NOT NULL,
    type                VARCHAR(20)     NOT NULL,
    start_date          DATE            NOT NULL,
    end_date            DATE            NOT NULL,
    days_requested      INT             NOT NULL,
    reason              TEXT,
    status              VARCHAR(40)     NOT NULL,
    process_instance_id VARCHAR(255),
    rejection_reason    TEXT,
    created_at          TIMESTAMP       NOT NULL,
    updated_at          TIMESTAMP       NOT NULL
);
