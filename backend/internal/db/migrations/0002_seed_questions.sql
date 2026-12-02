-- +goose Up
INSERT INTO questions (position, prompt) VALUES
(1,  'How do you love to spend a lazy Sunday?'),
(2,  'Describe your personal style in three words.'),
(3,  'Favourite snacks, sweets or drinks?'),
(4,  'Something you''ve been wanting to buy but haven''t yet?'),
(5,  'A hobby or interest you''re deep into right now?'),
(6,  'Your favourite colours?'),
(7,  'Books, shows, films or music you''re obsessed with lately?'),
(8,  'Anything you would never want to receive? (dislikes, allergies, etc.)'),
(9,  'How would your closest friends describe you?'),
(10, 'Your dream weekend trip?'),
(11, 'What instantly makes your day better?'),
(12, 'A scent or flavour you absolutely love?'),
(13, 'Something sentimental or handmade you would treasure?'),
(14, 'Useful gifts or fun gifts, and why?');

-- +goose Down
DELETE FROM questions;