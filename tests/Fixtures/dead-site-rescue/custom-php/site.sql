CREATE TABLE giveaway_entries (
  id int,
  name varchar(255),
  email varchar(255),
  created_at datetime
);

CREATE TABLE giveaway_pages (
  id int,
  slug varchar(255),
  body text
);

INSERT INTO giveaway_pages VALUES (1, 'home', 'Win a prize');
