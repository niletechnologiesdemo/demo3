/* Sample content. In the real app all of this is managed from the admin panel.
   Prices, license terms, dates and member posts are placeholders for the client to confirm. */
const PHOTOS = [
  // id, title, collection, alt, personal-license price (USD), full-size width, full-size height
  ['lilac-gown', 'Lilac gown', 'Evening', 'Woman in a full lilac gown leaning on a white panelled wall', 38, 3131, 4696],
  ['desert-noon', 'Desert noon', 'Studio', 'Woman in dark glasses and a black jacket against an orange wall', 32, 6010, 4252],
  ['spotlight', 'Spotlight', 'Black and white', 'Woman in a black suit seated on a stool in a circle of light', 38, 2060, 2575],
  ['emerald', 'Emerald', 'Studio', 'Woman with long dark hair in an emerald top', 28, 4000, 6000],
  ['garden-steps', 'Garden steps', 'Evening', 'Woman in a flowing black gown on steps below pink flowers', 38, 3276, 4096],
  ['white-suit', 'White suit', 'Black and white', 'Profile of a woman in a white satin suit', 32, 3666, 4527],
  ['sea-air', 'Sea air', 'On location', 'Woman in a pale jacket by a calm sea at dusk', 28, 5000, 3402],
  ['rose-satin', 'Rose satin', 'Evening', 'Woman in a rose satin gown on old stone steps', 38, 4000, 6016],
  ['old-master', 'Old master', 'Studio', 'Woman in a dark green blazer with braided hair', 32, 4000, 6000],
  ['red-velvet', 'Red velvet', 'Evening', 'Woman in a deep red gown before a dark doorway', 38, 4576, 5720],
  ['city-gold', 'City gold', 'On location', 'Woman in profile between tall buildings in low sun', 24, 3819, 2551],
  ['long-shadow', 'Long shadow', 'Black and white', 'Woman in a black dress beside a bust and a long shadow', 32, 2592, 3888],
  ['tall-grass', 'Tall grass', 'On location', 'Woman in a taupe blazer in front of tall dry grass', 28, 5853, 7316],
  ['camel-coat', 'Camel coat', 'Studio', 'Woman in an off-shoulder camel coat', 32, 3648, 5472],
  ['veil', 'Behind the veil', 'Black and white', 'Woman with strands of dark hair across her face', 28, 4000, 6000],
  ['red-coat', 'Red coat', 'On location', 'Woman with long blonde hair in a red coat at sunset', 28, 8023, 5349],
  ['tweed', 'Tweed', 'Studio', 'Woman in a tweed dress with a jacket over her shoulder', 28, 4666, 5831],
  ['moonlight', 'Moonlight', 'Evening', 'Woman in a pale blue gown against a dark background', 32, 2000, 2500],
  ['black-tie', 'Black tie', 'Black and white', 'Woman in sunglasses, a black blazer and leather gloves', 32, 3883, 6181],
  ['concrete', 'Concrete', 'On location', 'Woman in a black coat beside a concrete wall', 24, 2800, 1867],
  ['window-light', 'Window light', 'Studio', 'Woman in black with window light across the wall behind her', 28, 2500, 3778],
  ['sequins', 'Sequins', 'Evening', 'Woman in a long sequinned gown between two trees', 32, 3168, 4752],
  ['noir-suit', 'Noir suit', 'Studio', 'Woman seated in a black trouser suit holding a small bag', 28, 2000, 2500],
  ['stillness', 'Stillness', 'Black and white', 'Profile of a seated woman in a dark dress', 24, 2592, 3888],
  ['soft-knit', 'Soft knit', 'Studio', 'Close portrait of a woman in a grey roll-neck sweater', 24, 5304, 7952],
  ['curls', 'Curls', 'Studio', 'Woman with curly hair looking back over her shoulder', 24, 3648, 5472]
].map(([id, title, set, alt, price, w, h]) => ({ id, title, set, alt, price, w, h, shape: w > h ? 'Landscape' : 'Portrait' }));
const SETS = ['Studio', 'Evening', 'Black and white', 'On location'];

const COMMERCIAL_EXTRA = 40; // sample uplift for a commercial license

// need: the lowest plan that opens the post (1 Free, 2 Basic, 3 Premium)
const POSTS = [
  { img: 'midday-suit', pos: '40% 40%', date: 'Dec 18, 2026', title: 'Behind the lens: midday suit', text: 'A short film from the set, from first light to the last frame.', kind: 'video', len: '3:42', need: 3 },
  { img: 'emerald', pos: '50% 22%', date: 'Dec 11, 2026', title: 'Emerald, the full set', text: 'Every frame from the studio session, ready to license.', kind: 'photo', count: 18, need: 2 },
  { img: 'camel-coat', pos: '50% 12%', date: 'Dec 4, 2026', title: 'Choosing the wardrobe', text: 'What made the rail, what did not, and why.', kind: 'photo', count: 9, need: 2 },
  { img: 'harbor-dusk', pos: '50% 40%', date: 'Nov 27, 2026', title: 'Harbor walk', text: 'A single take at dusk, straight from the camera.', kind: 'video', len: '1:18', need: 3 },
  { img: 'tall-grass', pos: '50% 25%', date: 'Nov 20, 2026', title: 'A hello from the field', text: 'A public update for everyone with an account.', kind: 'photo', count: 4, need: 1 },
  { img: 'over-shoulder', pos: '50% 35%', date: 'Nov 13, 2026', title: 'In black and white', text: 'Twelve frames, no color, one roll of light.', kind: 'photo', count: 12, need: 3 }
];

// Names and prices are from the client's concept images. License wording is our proposal.
const PLANS = [
  { id: 'free', name: 'Free', price: '$0', line: 'Get to know my world.', cta: 'Join for free',
    has: ['Public portfolio', 'Preview gallery', 'Watermarked previews, for viewing only'] },
  { id: 'basic', name: 'Basic', price: '$8.99', line: 'Something a little more personal.', cta: 'Choose Basic', cls: 'mid',
    has: ['Everything in Free', 'Selected member photo sets', 'License to use gallery photos on personal projects and social posts'] },
  { id: 'premium', name: 'Premium', price: '$12.99', line: 'The full member experience.', cta: 'Choose Premium', cls: 'top-plan',
    has: ['Everything in Basic', 'All member photos and videos', 'License extended to business and commercial use'] }
];
