-- Rename the group from "King County Music Collective" to
-- "King County Youth Music Collective" in any stored content
-- (performer and team bios, performance text).

UPDATE performers    SET bio = REPLACE(bio, 'King County Music Collective', 'King County Youth Music Collective') WHERE bio LIKE '%King County Music Collective%';
UPDATE team_members  SET bio = REPLACE(bio, 'King County Music Collective', 'King County Youth Music Collective') WHERE bio LIKE '%King County Music Collective%';
UPDATE performances  SET summary     = REPLACE(summary,     'King County Music Collective', 'King County Youth Music Collective') WHERE summary     LIKE '%King County Music Collective%';
UPDATE performances  SET description = REPLACE(description, 'King County Music Collective', 'King County Youth Music Collective') WHERE description LIKE '%King County Music Collective%';
