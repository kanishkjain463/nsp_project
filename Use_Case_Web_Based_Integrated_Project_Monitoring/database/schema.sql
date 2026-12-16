CREATE TABLE IF NOT EXISTS projects (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(180) NOT NULL,
    sector VARCHAR(100) NOT NULL DEFAULT 'Infrastructure',
    budget_crore NUMERIC(14,2) NOT NULL CHECK (budget_crore >= 0),
    planned_progress NUMERIC(5,2) NOT NULL CHECK (planned_progress BETWEEN 0 AND 100),
    actual_progress NUMERIC(5,2) NOT NULL CHECK (actual_progress BETWEEN 0 AND 100),
    days_delayed INTEGER NOT NULL DEFAULT 0 CHECK (days_delayed >= 0),
    cost_overrun_pct NUMERIC(6,2) NOT NULL DEFAULT 0 CHECK (cost_overrun_pct >= 0),
    latitude NUMERIC(9,6),
    longitude NUMERIC(9,6),
    state VARCHAR(100),
    expected_completion DATE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS monitoring_records (
    id BIGSERIAL PRIMARY KEY,
    project_id BIGINT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    report_date DATE NOT NULL DEFAULT CURRENT_DATE,
    physical_progress NUMERIC(5,2) NOT NULL CHECK (physical_progress BETWEEN 0 AND 100),
    financial_progress NUMERIC(5,2) CHECK (financial_progress BETWEEN 0 AND 100),
    issues TEXT,
    remarks TEXT
);

CREATE TABLE IF NOT EXISTS risk_scores (
    id BIGSERIAL PRIMARY KEY,
    project_id BIGINT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    score NUMERIC(5,2) NOT NULL CHECK (score BETWEEN 0 AND 100),
    risk_level VARCHAR(20) NOT NULL,
    explanation JSONB NOT NULL DEFAULT '{}'::jsonb,
    model_version VARCHAR(80) NOT NULL DEFAULT 'baseline-heuristic-v1',
    scored_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO projects
(name, sector, budget_crore, planned_progress, actual_progress, days_delayed, cost_overrun_pct, latitude, longitude, state, expected_completion)
VALUES
('National Highway Upgrade', 'Roads', 850, 72, 54, 90, 12.5, 26.9124, 75.7873, 'Rajasthan', '2027-06-30'),
('Regional Hospital Expansion', 'Healthcare', 220, 60, 57, 15, 2.0, 28.6139, 77.2090, 'Delhi', '2027-03-31'),
('Solar Park Development', 'Energy', 640, 48, 31, 65, 8.0, 23.0225, 72.5714, 'Gujarat', '2027-12-31')
ON CONFLICT DO NOTHING;
