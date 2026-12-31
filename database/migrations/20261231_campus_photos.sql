-- Non-destructive, repeatable campus photo migration. Run on the existing database.
INSERT INTO gallery (title, category, image) SELECT 'Institute office', 'Administration', '/campus/office.jpg' WHERE NOT EXISTS (SELECT 1 FROM gallery WHERE image = '/campus/office.jpg');
INSERT INTO gallery (title, category, image) SELECT 'Learning area', 'Classrooms', '/campus/learning-area.jpg' WHERE NOT EXISTS (SELECT 1 FROM gallery WHERE image = '/campus/learning-area.jpg');
INSERT INTO gallery (title, category, image) SELECT 'Beauty training lab', 'Labs', '/campus/beauty-lab.jpg' WHERE NOT EXISTS (SELECT 1 FROM gallery WHERE image = '/campus/beauty-lab.jpg');
INSERT INTO gallery (title, category, image) SELECT 'Practical training room', 'Classrooms', '/campus/training-room.jpg' WHERE NOT EXISTS (SELECT 1 FROM gallery WHERE image = '/campus/training-room.jpg');
INSERT INTO gallery (title, category, image) SELECT 'Classroom', 'Classrooms', '/campus/classroom.jpg' WHERE NOT EXISTS (SELECT 1 FROM gallery WHERE image = '/campus/classroom.jpg');
INSERT INTO gallery (title, category, image) SELECT 'Campus corridor', 'Campus', '/campus/corridor.jpg' WHERE NOT EXISTS (SELECT 1 FROM gallery WHERE image = '/campus/corridor.jpg');
INSERT INTO gallery (title, category, image) SELECT 'Institute information hall', 'Campus', '/campus/information-hall.jpg' WHERE NOT EXISTS (SELECT 1 FROM gallery WHERE image = '/campus/information-hall.jpg');
INSERT INTO gallery (title, category, image) SELECT 'Main campus entrance', 'Campus', '/campus/entrance.jpg' WHERE NOT EXISTS (SELECT 1 FROM gallery WHERE image = '/campus/entrance.jpg');
