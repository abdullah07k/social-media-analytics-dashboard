-- Create daily_metrics table
CREATE TABLE daily_metrics (
    id SERIAL PRIMARY KEY,
    date DATE NOT NULL,
    platform VARCHAR(50) NOT NULL,
    followers INTEGER NOT NULL,
    likes INTEGER NOT NULL,
    comments INTEGER NOT NULL
);

-- Insert 7 days of dummy data for Instagram
INSERT INTO daily_metrics (date, platform, followers, likes, comments) VALUES
('2024-01-15', 'Instagram', 28900, 4500, 320),
('2024-01-16', 'Instagram', 29250, 4800, 350),
('2024-01-17', 'Instagram', 29400, 4200, 280),
('2024-01-18', 'Instagram', 29800, 5100, 410),
('2024-01-19', 'Instagram', 30100, 4900, 380),
('2024-01-20', 'Instagram', 30500, 5600, 450),
('2024-01-21', 'Instagram', 31000, 5300, 420);

-- Insert 7 days of dummy data for Twitter
INSERT INTO daily_metrics (date, platform, followers, likes, comments) VALUES
('2024-01-15', 'Twitter', 32400, 2100, 180),
('2024-01-16', 'Twitter', 32600, 2300, 200),
('2024-01-17', 'Twitter', 32800, 1900, 150),
('2024-01-18', 'Twitter', 33100, 2500, 220),
('2024-01-19', 'Twitter', 33300, 2200, 190),
('2024-01-20', 'Twitter', 33600, 2800, 260),
('2024-01-21', 'Twitter', 34000, 2600, 240);
