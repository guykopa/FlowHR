INSERT INTO departments (id, name, description) VALUES
  ('a1000000-0000-0000-0000-000000000001', 'Engineering',      'Équipe développement logiciel'),
  ('a1000000-0000-0000-0000-000000000002', 'Human Resources',  'Ressources humaines et administration'),
  ('a1000000-0000-0000-0000-000000000003', 'Finance',          'Finance et comptabilité')
ON CONFLICT DO NOTHING;

INSERT INTO employees (id, first_name, last_name, email, phone_number, hire_date, active, department_id, created_at, updated_at) VALUES
  ('b1000000-0000-0000-0000-000000000001', 'Alice',  'Martin',  'alice.martin@flowhrs.com',  '+33600000001', '2022-01-15', true,  'a1000000-0000-0000-0000-000000000001', now(), now()),
  ('b1000000-0000-0000-0000-000000000002', 'Bob',    'Dupont',  'bob.dupont@flowhrs.com',    '+33600000002', '2021-06-01', true,  'a1000000-0000-0000-0000-000000000001', now(), now()),
  ('b1000000-0000-0000-0000-000000000003', 'Claire', 'Leroy',   'claire.leroy@flowhrs.com',  '+33600000003', '2023-03-20', true,  'a1000000-0000-0000-0000-000000000002', now(), now()),
  ('b1000000-0000-0000-0000-000000000004', 'David',  'Bernard', 'david.bernard@flowhrs.com', '+33600000004', '2020-09-01', true,  'a1000000-0000-0000-0000-000000000003', now(), now()),
  ('b1000000-0000-0000-0000-000000000005', 'Emma',   'Petit',   'emma.petit@flowhrs.com',    '+33600000005', '2024-01-10', false, 'a1000000-0000-0000-0000-000000000002', now(), now())
ON CONFLICT DO NOTHING;
