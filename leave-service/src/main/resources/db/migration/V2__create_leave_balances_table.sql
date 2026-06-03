CREATE TABLE leave_balances (
    id                  UUID    PRIMARY KEY,
    employee_id         UUID    NOT NULL UNIQUE,
    annual_days_total   INT     NOT NULL DEFAULT 25,
    annual_days_used    INT     NOT NULL DEFAULT 0,
    sick_days_total     INT     NOT NULL DEFAULT 15,
    sick_days_used      INT     NOT NULL DEFAULT 0,
    year                INT     NOT NULL
);
