/* Sample content. In the real app all of this is managed from the admin panel.
   Prices, license terms, dates and member posts are placeholders for the client to confirm. */

/* home page: the public, watermarked modeling photos. [id, description, width, height] */
const HOME = [
  ['lilac-gown', 'Woman in a full lilac gown leaning on a white panelled wall', 3131, 4696],
  ['desert-noon', 'Woman in dark glasses and a black jacket against an orange wall', 6010, 4252],
  ['emerald', 'Woman with long dark hair in an emerald top', 4000, 6000],
  ['garden-steps', 'Woman in a flowing black gown on steps below pink flowers', 3276, 4096],
  ['old-master', 'Woman in a dark green blazer with braided hair', 4000, 6000],
  ['spotlight', 'Woman in a black suit seated on a stool in a circle of light', 2060, 2575],
  ['rose-satin', 'Woman in a rose satin gown on old stone steps', 4000, 6016],
  ['camel-coat', 'Woman in an off-shoulder camel coat', 3648, 5472],
  ['red-coat', 'Woman with long blonde hair in a red coat at sunset', 8023, 5349],
  ['red-velvet', 'Woman in a deep red gown before a dark doorway', 4576, 5720]
].map(([id, alt, w, h]) => ({ id, alt, w, h, shape: w > h ? 'Landscape' : 'Portrait' }));

/* shop: feet photography only. [id, title, collection, description, personal price in USD, width, height, crop position] */
const PHOTOS = [
  ["ankle-strap", "Ankle strap", "Heels and sandals", "Seated woman fastening black ankle-strap heels", 38, 4000, 5000, "50% 80%"],
  ["sea-line", "Sea line", "Outdoors", "Crossed legs raised against the sea and sky", 32, 3285, 4927, "50% 30%"],
  ["velvet-chair", "Velvet chair", "Barefoot", "Bare feet over the arm of a teal velvet chair", 38, 6000, 4002, "78% 50%"],
  ["high-kick", "High kick", "Black and white", "Legs in black stockings and heels raised against a pale wall", 38, 6336, 9504, "50% 60%"],
  ["rose-polish", "Rose polish", "Barefoot", "Close view of bare feet with rose polish", 28, 3076, 4636, "50% 35%"],
  ["clear-water", "Clear water", "Outdoors", "Bare feet floating in clear blue water", 32, 4752, 3168, "42% 50%"],
  ["lace-hem", "Lace hem", "Heels and sandals", "Black pointed heel below a sheer floral hem", 38, 3176, 4234, "50% 90%"],
  ["satin-bow", "Satin bow", "Black and white", "Satin heels with a bow at the ankle", 32, 3648, 5472, "50% 80%"],
  ["brick-line", "Brick line", "Barefoot", "Bare feet with dark polish resting against a brick wall", 28, 6560, 4373, "62% 50%"],
  ["suede-wedge", "Suede wedge", "Heels and sandals", "Tan suede sandals with dark polish", 24, 3076, 4636, "50% 40%"],
  ["anklets", "Anklets", "Outdoors", "Bare feet with silver anklets on patterned tiles", 32, 4000, 3000, "50% 60%"],
  ["step-down", "Step down", "Black and white", "Strappy heels stepping down white stairs", 32, 2136, 3216, "50% 60%"],
  ["stage-lights", "Stage lights", "Heels and sandals", "Glittering platform heels on a wooden stage", 32, 5996, 3373, "62% 50%"],
  ["crossed", "Crossed", "Barefoot", "Crossed bare feet with pink polish", 24, 4636, 3076, "55% 50%"],
  ["low-light", "Low light", "Heels and sandals", "Hands resting beside black open-toe heels", 38, 3513, 4392, "40% 85%"],
  ["shoreline", "Shoreline", "Outdoors", "Bare feet on a rock above the waves", 28, 4032, 3024, "92% 50%"],
  ["black-pumps", "Black pumps", "Heels and sandals", "Black pumps beside a chair", 28, 5184, 3456, "62% 50%"],
  ["warm-tone", "Warm tone", "Barefoot", "Hands resting on bare feet in warm light", 28, 3000, 3000, "50% 80%"],
  ["blush-heels", "Blush heels", "Heels and sandals", "Open-toe heels on a wooden step", 24, 3141, 4711, "50% 60%"],
  ["window-seat", "Window seat", "Heels and sandals", "Black sandals raised in front of a bright window", 24, 4636, 3076, "62% 50%"]
].map(([id, title, set, alt, price, w, h, pos]) => ({ id, title, set, alt, price, w, h, pos, shape: w > h ? 'Landscape' : w === h ? 'Square' : 'Portrait' }));
const SETS = ['Barefoot', 'Heels and sandals', 'Black and white', 'Outdoors'];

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
  { id: 'free', name: 'Free', price: '$0', line: 'Have a look around.', cta: 'Join for free',
    has: ['Public photos, with watermark', 'Occasional free updates'] },
  { id: 'basic', name: 'Basic', price: '$8.99', line: 'See a little more.', cta: 'Choose Basic', cls: 'mid',
    has: ['Photos without the watermark', 'Selected member photo sets', 'License for personal projects and social posts'] },
  { id: 'premium', name: 'Premium', price: '$12.99', line: 'See everything.', cta: 'Choose Premium', cls: 'top-plan',
    has: ['Everything in Basic', 'All member photos and videos', 'License for business and commercial use'] }
];
