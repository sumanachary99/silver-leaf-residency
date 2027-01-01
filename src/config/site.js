// Everything the hotel may want to change lives in this file. Pages only
// lay this content out.
//
// The hotel has not yet supplied its address, room types or check-in times.
// Those fields are empty on purpose: nothing about the hotel has been
// guessed. Each section of the site appears once its data is here.

export const HOTEL = {
  name: 'Silver Leaf Residency',
  nameShort: 'Silver Leaf',
  nameSub: 'Residency',
  nameKannada: 'ಸಿಲ್ವರ್ ಲೀಫ್ ರೆಸಿಡೆನ್ಸಿ',
  city: 'Shivamogga',
  tagline: 'Stay in Shivamogga, where the Malnad begins.',
  lede: 'Silver Leaf Residency is a hotel in Shivamogga. Jog Falls, Agumbe and the Sakrebailu Elephant Camp can each be visited on a day trip from town.',
  phoneDisplay: '+91 88676 83939',
  phoneHref: 'tel:+918867683939',
  // The hotel's booking number. Digits only, with country code.
  whatsappNumber: '918867683939',
  email: 'silverleafshimoga@gmail.com',
  addressLines: ['Shivamogga, Karnataka'],
  locationNote: '',
  checkIn: '',
  checkOut: '',
  mapsUrl: '',
  mapsEmbed: '',
  instagram: '',
};

export function whatsappLink(message) {
  const text = message || `Hello ${HOTEL.name}, I would like to check room availability.`;
  return `https://wa.me/${HOTEL.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

// A Google Maps link that finds a place by name.
export function mapsLink(placeName) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(placeName)}`;
}

export const NAV = [
  { to: '/', label: 'Home' },
  { to: '/explore', label: 'Places nearby' },
  ...(HOTEL.phoneHref ? [{ to: '/contact', label: 'Contact' }] : []),
];

// The photographs at the top of the home page: a room on wide screens, the
// lobby on phones. The alt text has to be true of both. index.html preloads
// these two files, so change them there as well.
export const HERO = {
  wide: 'photos/hero-wide',
  tall: 'photos/hero-tall',
  alt: 'Inside Silver Leaf Residency, with warm wood panelling and pale stone floors',
};

// The moving row of photos on the home page.
export const HOME_STRIP = [
  { photo: 'photos/lobby-stairs', alt: 'Lobby with a wood and glass staircase, brown leather sofas and a chandelier' },
  { photo: 'photos/reception', alt: 'Wood-panelled reception desk with a garlanded picture of the deities on the wall behind' },
  { photo: 'photos/room', alt: 'Room with a large bed, two wooden armchairs, a glass-topped table and full-length curtains' },
  { photo: 'photos/lobby-lift', alt: 'Lift in a stone-clad wall beside the lobby seating' },
];

// The photos beside the list of amenities, both taken in the hotel.
export const COMFORT_PHOTOS = [
  { photo: 'photos/towels', alt: 'Rolled white towels on a chrome rack in a grey stone-finish bathroom' },
  { photo: 'photos/toiletries', alt: 'Dental kits, soaps and two small bottles on the bathroom ledge' },
];

// { label, value } pairs shown under the hero, e.g. check-in time.
export const STAY_FACTS = [];

// { id, name, summary } for each kind of room.
export const ROOMS = [];

export const IN_ROOM = [
  'Wall-mounted TV',
  'Electric kettle with tea and coffee',
  'Complimentary bottled water, two bottles per room',
  'Fresh towels',
  'Soap, toiletries and a dental kit',
];

export const HOTEL_NOTE = 'There is a lift in the hotel.';

// Questions guests ask before they book. Only what the owner has confirmed
// for this hotel; room types, check-in times and Wi-Fi are still to come.
export const FAQ = [
  {
    q: 'Where is the hotel located?',
    a: `In ${HOTEL.city}, Karnataka. Message us on WhatsApp or call ${HOTEL.phoneDisplay} and we will send you directions.`,
  },
  ...(ROOMS.length
    ? [{ q: 'What types of rooms are available?', a: ROOMS.map((room) => `${room.name}: ${room.summary}`).join(' ') }]
    : []),
  {
    q: 'Can an extra person stay in the room?',
    a: 'Yes. An extra person is allowed at an extra charge, along with an extra bed. Ask for it when you book.',
  },
  {
    q: 'Is outside food allowed?',
    a: 'Yes, you can bring in or order food from outside.',
  },
  {
    q: 'Are unmarried couples allowed?',
    a: 'Yes. Married and unmarried couples are both welcome, as long as each guest is 25 or older and carries a valid photo ID.',
  },
  {
    q: 'Do you take bulk bookings for a marriage or an event?',
    a: 'Yes. We take group bookings for marriages and other events, at a special price for the group. Send us your dates and the number of rooms.',
  },
  {
    q: 'How can I pay?',
    a: 'We accept cash, cards and all digital modes of payment. International cards are accepted too.',
  },
  {
    q: 'How do I book?',
    a: `Message us on WhatsApp or call ${HOTEL.phoneDisplay}. Tell us your dates and the number of guests, and we will reply with availability and the rate.`,
  },
];

// Road distances and drive times from Shivamogga town, approximate.
export const PLACES = [
  {
    id: 'sakrebailu',
    kind: 'near',
    name: 'Sakrebailu Elephant Camp',
    what: 'Forest camp where elephants bathe',
    distance: 'about 14 km',
    drive: 'about 25 min',
    body: 'A Forest Department camp on the Tunga backwaters where captive elephants are brought down from the forest each morning to be bathed and fed. Arrive early, between about 8:30 AM and 11:00 AM, because the elephants go back into the forest after that. It is open all year and is an easy half-morning trip from town.',
    photo: 'places/sakrebailu',
    alt: 'Mahouts sitting on elephants standing in the brown monsoon water of the Tunga backwaters at Sakrebailu, with bare trees and a green shoreline behind',
    map: 'Sakrebailu Elephant Camp, Shivamogga',
  },
  {
    id: 'tyavarekoppa',
    kind: 'near',
    name: 'Tyavarekoppa Lion and Tiger Safari',
    what: 'Lions and tigers by safari bus',
    distance: 'about 10 km',
    drive: 'about 20 min',
    body: 'A fenced forest reserve on the Sagara road where lions and tigers are seen from a Forest Department safari bus. There is also a small zoo with leopards, sloth bears, deer and birds. It is open most of the year but is usually closed on Tuesdays, so check before you go.',
    photo: 'places/tyavarekoppa',
    alt: 'A male lion lying among green undergrowth between tree trunks at Tyavarekoppa, looking straight at the camera',
    map: 'Tyavarekoppa Lion and Tiger Safari, Shivamogga',
  },
  {
    id: 'gajanur',
    kind: 'near',
    name: 'Gajanur Dam',
    what: 'Tunga reservoir ringed by low hills',
    distance: 'about 12 km',
    drive: 'about 20 min',
    body: 'The Tunga dam at Gajanur holds back a wide reservoir with small wooded islands and low hills behind it. The best time is July to September, when the gates are opened, or any evening for the light on the water. It is on the Thirthahalli road and combines well with Sakrebailu, which is a few minutes further on.',
    photo: 'places/gajanur',
    alt: 'The still Tunga reservoir at Gajanur at dusk, with a small wooded island and low hills reflected in orange and grey water',
    map: 'Gajanur Dam, Shivamogga',
  },
  {
    id: 'kudli',
    kind: 'near',
    name: 'Kudli',
    what: 'Where the Tunga meets the Bhadra',
    distance: 'about 16 km',
    drive: 'about 30 min',
    body: 'At Kudli the Tunga and the Bhadra join to form the Tungabhadra. Beside the confluence stands the 12th-century Rameshwara temple, a plain Hoysala-period building, along with a small Sangameshwara shrine and old mathas. The river is fullest from July to October, and mornings are quiet.',
    photo: 'places/kudli',
    alt: 'The stone Rameshwara temple at Kudli on wet paving with green lawns and large trees behind, and the river visible at the right edge',
    map: 'Kudli Rameshwara Temple, Shivamogga',
  },
  {
    id: 'shivamogga',
    kind: 'near',
    name: 'Shivappa Nayaka Palace',
    what: 'Old wooden palace beside the Tunga',
    distance: 'In town',
    drive: 'about 10 min',
    body: 'A two-storey hall of rosewood pillars on the bank of the Tunga in the old part of town, named after the 17th-century Keladi ruler Shivappa Nayaka. It is now a government museum, with stone sculptures and inscriptions from around the district set out in the garden. It can be seen in under an hour at any time of year and is usually closed on Mondays.',
    photo: 'places/shivamogga',
    alt: 'The front of Shivappa Nayaka Palace in Shivamogga, an open two-storey hall with dark wooden pillars and a tiled roof, behind a lawn and a paved path',
    map: 'Shivappa Nayaka Palace, Shivamogga',
  },
  {
    id: 'mandagadde',
    kind: 'near',
    name: 'Mandagadde Bird Sanctuary',
    what: 'Egret island in the Tunga',
    distance: 'about 30 km',
    drive: 'about 45 min',
    body: 'A small wooded island in the Tunga, right beside the Thirthahalli road, where egrets, cormorants and darters nest in large numbers. Nesting season runs roughly from June to October, with the most birds in July and August. A watchtower on the bank gives a clear view, and binoculars help.',
    photo: 'places/mandagadde',
    alt: 'A great egret in flight with wings spread over the Tunga river at Mandagadde, with green and yellow trees on the far bank',
    map: 'Mandagadde Bird Sanctuary, Karnataka',
  },
  {
    id: 'jog',
    kind: 'far',
    name: 'Jog Falls',
    what: 'Four-stream waterfall on the Sharavathi',
    distance: 'about 105 km',
    drive: 'about 2 hr 15 min',
    body: 'The Sharavathi river drops about 253 metres here in four separate streams called Raja, Rani, Roarer and Rocket. The falls are at their fullest from July to September, and thin out a lot in the dry months. Walk between the viewpoints on the rim, and take the long flight of steps to the base only when it is open and dry.',
    photo: 'places/jog',
    alt: 'Jog Falls in the monsoon, with four white streams dropping down a dark rock face surrounded by green forest under low cloud',
    map: 'Jog Falls, Karnataka',
  },
  {
    id: 'agumbe',
    kind: 'far',
    name: 'Agumbe',
    what: 'Rainforest village with a sunset point',
    distance: 'about 90 km',
    drive: 'about 2 hr 15 min',
    body: 'A small village on the crest of the Western Ghats and one of the wettest places in South India. The sunset viewpoint on the ghat road looks out towards the Arabian Sea on clear evenings, most reliably from November to February. From June to September, expect heavy rain, mist, leeches and full waterfalls.',
    photo: 'places/agumbe',
    alt: 'View from Agumbe over steep rainforest-covered slopes of the Western Ghats, with patches of white cloud drifting in the valley',
    map: 'Agumbe Sunset View Point',
  },
  {
    id: 'ikkeri',
    kind: 'far',
    name: 'Ikkeri Aghoreshwara Temple',
    what: '16th-century Keladi Nayaka temple',
    distance: 'about 76 km',
    drive: 'about 1 hr 45 min',
    body: 'Ikkeri, just outside Sagara, was a capital of the Keladi Nayaka rulers in the 16th century. Their large stone Aghoreshwara temple still stands in a quiet lawned compound, with a Nandi pavilion in front and a smaller Parvati shrine beside it. It can be visited all year and fits easily into a day trip to Jog Falls.',
    photo: 'places/ikkeri',
    alt: 'The stone Aghoreshwara temple at Ikkeri with its dark tower and the smaller shrine beside it, seen along a paved path under a clear blue sky',
    map: 'Aghoreshwara Temple, Ikkeri',
  },
  {
    id: 'kuppalli',
    kind: 'far',
    name: 'Kuppalli',
    what: "Kuvempu's ancestral home and Kavishaila",
    distance: 'about 80 km',
    drive: 'about 1 hr 45 min',
    body: 'The childhood home of the Kannada poet Kuvempu, a tiled Malnad house set among areca gardens and forest near Thirthahalli. It is now a museum of his books, awards and household things. A short walk uphill leads to Kavishaila, the rock memorial where he is laid to rest. It is open all year and is greenest from July to November.',
    photo: 'places/kuppalli',
    alt: "Kuvempu's white ancestral house with red tiled roofs at Kuppalli, set behind a green lawn with coconut palms and forest around it",
    map: 'Kavimane, Kuppalli',
  },
  {
    id: 'kodachadri',
    kind: 'far',
    name: 'Kodachadri',
    what: 'Grassy peak above shola forest',
    distance: 'about 115 km',
    drive: 'about 3 hr to the base',
    body: 'A 1,343-metre peak in the Western Ghats with open grassland on top and thick forest below. From the base you either trek up or take a local jeep on a very rough track, then walk the last stretch to the Sarvajna Peetha at the summit. October to February is the best time, and the hill is green but wet and slippery during the monsoon.',
    photo: 'places/kodachadri',
    alt: 'Bright green grassy ridges and dark shola forest on the slopes of Kodachadri under heavy monsoon cloud',
    map: 'Kodachadri, Karnataka',
  },
];

// Photos from Wikimedia Commons under the licence shown; the licence asks
// for this credit to be kept.
export const PHOTO_CREDITS = [
  { subject: 'Jog Falls', author: 'Debaditya 1', licence: 'CC BY-SA 4.0' },
  { subject: 'Sakrebailu Elephant Camp', author: 'Nitesh S D', licence: 'CC BY-SA 4.0' },
  { subject: 'Tyavarekoppa Lion and Tiger Safari', author: 'Debaditya 1', licence: 'CC BY-SA 4.0' },
  { subject: 'Gajanur Dam', author: 'Hareesh ks', licence: 'CC BY-SA 4.0' },
  { subject: 'Kudli', author: 'B K KULKARNI', licence: 'CC BY-SA 4.0' },
  { subject: 'Mandagadde Bird Sanctuary', author: 'Yashhegde', licence: 'CC BY-SA 4.0' },
  { subject: 'Agumbe', author: 'Shashidhara halady', licence: 'CC BY-SA 4.0' },
  { subject: 'Kodachadri', author: 'solarisgirl', licence: 'CC BY-SA 2.0' },
  { subject: 'Ikkeri Aghoreshwara Temple', author: 'Lodo from Moscow, Russia', licence: 'CC BY-SA 2.0' },
  { subject: 'Kuppalli', author: 'Krishna Kulkarni', licence: 'CC BY-SA 4.0' },
  { subject: 'Shivappa Nayaka Palace', author: 'Dineshkannambadi', licence: 'CC BY-SA 4.0' },
];
