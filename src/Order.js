// Order.js — Dar Medina chatbot logic

const MENU = {
  tagine:   { small: 14, large: 20 },
  couscous: { small: 12, large: 18 },
  kefta:    { small: 11, large: 16 },
};

const DRINKS = {
  'mint tea':    { name: 'Mint Tea',    price: 3 },
  'mango lassi': { name: 'Mango Lassi', price: 4 },
  'water':       { name: 'Water',       price: 1 },
};

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function detectIntent(input) {
  const s = input.toLowerCase().trim();

  // ── Affirmatives ──────────────────────────────────────────────────────────
  if (/^(yes|yeah|yep|yup|yup|sure|ok|okay|k|ofc|of course|sounds good|sounds great|sounds amazing|absolutely|definitely|certainly|totally|for sure|100|100%|bet|go for it|go ahead|why not|lets go|let's go|let's do it|let's do this|do it|get it|i'll do it|i'll take it|i'll have it|i'll take that|i'll have that|perfect|great|amazing|wonderful|excellent|fantastic|brilliant|lovely|love it|bring it|bring it on|hit me|hit me up|lay it on me|make it happen|add it|add that|add one|throw it in|include it|please|yes please|please do|go on then|go on|alright|alright then|fine|fine by me|works for me|that works|that's fine|sounds right|sounds perfect|affirmative|roger|roger that|copy|copy that|aye|aye aye|indeed|naturally|absolutely yes|hell yeah|hell yes|yass|yaaaas|oh yeah|oh yes|oh go on then|deal|you know it|sign me up|i'm in|count me in|i'm down|down|down for it|i want|yes i do|i do|please yes|make it so)/.test(s))
    return 'yes';

  // ── Negatives ─────────────────────────────────────────────────────────────
  if (/^(no|nah|nope|nah thanks|no thanks|no thank you|not really|not today|not this time|skip|skip it|pass|pass on that|i'm good|im good|i'm fine|im fine|i'm ok|im ok|i'm set|im set|i'm alright|im alright|i'm sorted|im sorted|i'm all good|all good|all set|that's all|that's it|that's enough|that'll do|that will do|nothing else|nothing more|no more|no more thanks|i'm done|im done|all done|just that|just the one|just those|just what i have|stop here|stop there|stop|finish|finished|i think i'm good|i think that's it|i think that's all|i think that's enough|i think i'm done|i've had enough|that's plenty|that's more than enough|negative|negatory|no way|no chance|no no|nope nope|absolutely not|definitely not|thanks but no|no but thanks|i'll leave it|leave it|leave it thanks|i'll skip that|skip that one|not for me|not this time|i'm not hungry anymore|i'm full|i'm stuffed|i'm satisfied|too full|full up)/.test(s))
    return 'no';

  // ── Light / healthy ───────────────────────────────────────────────────────
  if (/(something light|light(er)?( meal| option| food| bite| dish)?|not (too )?heavy|not (too )?(much|big)|nothing (too )?(heavy|big|large|much)|healthy|health(y| food| option| conscious| eating)?|low[- ]?cal(orie)?s?|diet(ing)?|fresh(er)?( option)?|light on (my |the )?stomach|easy on (my |the )?stomach|easy to digest|not (too )?filling|won'?t (fill|stuff) me|small (meal|appetite|portion|bite)|watching (my )?(weight|calories|carbs|intake)|eat(ing)? (clean|healthy|light|right|well)|plant.?based vibe|nothing heavy|don'?t want (to be |to get )?(too )?full|don'?t want much|gym( food)?|fit(ness( food)?)?|lean( meal)?|keeping it light|light touch|just a bit(e)?( to eat)?|just a little|just a small( one)?|a snack|snack(ing)?|nibble|graze|grazing|not starving|not that hungry|a little hungry|peckish|could do with something light|want something light|feeling light|going light|keeping it simple|simple meal|nothing fancy|not too fancy|casual( meal)?|something small|a small (bite|amount|portion)|hardly hungry|barely hungry|just a taste|taste something)/.test(s))
    return 'light';

  // ── Hungry / want recommendation ─────────────────────────────────────────
  if (/(starv(ing|ed)|famish(ed)?|raven(ous)?|so (very |extremely )?hungry|very (very |extremely )?hungry|extremely hungry|i'?m? (so |very |really |quite |pretty |absolutely |completely |utterly )?(hungry|starving|famished|ravenous|peckish)|dying (of |from )?hunger|could eat (anything|a horse|everything|the whole menu|the world|a mountain|forever)|haven'?t (eaten|had food|had anything)( (all day|today|in ages|in hours|in a while|in forever))?|feed me( please)?|what('?s| is) (good|nice|great|popular|on|the best)|what (do you|would you) (recommend|suggest)|what should i (get|have|order|eat|go for|try)|help me (choose|decide|pick|out)|surprise me( please)?|pick for me( please)?|you pick( for me)?|you choose( for me)?|you decide( for me)?|you know best|i (don'?t|do not) (really )?know( what)?( to (get|have|order|eat|choose|pick))?|not sure( (what|which)( to (get|have|order|eat|pick|choose))?)?|no idea( what to (get|have|order))?|idk|idek|recommend(ation)?s?|suggest(ion)?s?|what'?s? (popular|best|your (fav(ourite)?|favourite|pick|recommendation|suggestion|go.?to)|the (chef('?s)?|house|day'?s?) (special|pick|choice|recommendation|favourite)|on (the menu|today|special)|trending|most ordered)|can'?t (decide|choose|pick)|just (pick|choose|decide|order)( for me)?|dealer'?s choice|chef'?s (choice|pick|selection)|treat me( please)?|impress me( please)?|blow my mind|i trust you|you know (best|better)|hit me (with (something|your best|(a )?recommendation))?|what'?s? your (best|favourite|fav(ourite)?|pick|recommendation|go.?to)|random|mystery (dish)?|lucky dip|just order for me|anything( (good|great|nice|you recommend|you like|popular))?|whatever('?s (good|great|nice|popular|on))?|anything goes|all good|open (to anything|to suggestions)|up to you|your call|your choice|your pick|make (me )?(something|a choice|a decision)|i'?m? (open|flexible|easy)|easy (for me)?|whatever you think|i'll have whatever|i'll eat anything|not fussy|not picky|easy to please|go crazy|go wild|go nuts|knock (me |my socks )?out|floor me|dazzle me|wow me|make it good|make it great|make it special|just pick something|anything (is fine|is great|will do|works|is good)|it'?s? all good|i'?m? not (fussy|picky)|beginner'?s choice|newbie here|first time( here)?|never been here( before)?|first visit|new here|don'?t know (the menu|what('?s good)?)|haven'?t (tried|been here) before)/.test(s))
    return 'recommend';

  // ── Warm / comfort / cosy → Tagine ───────────────────────────────────────
  if (/(warm(ing)?( meal| food| dish| option)?|comfort(ing)?( food| meal| dish| option)?|cosy|cozy|something (warm|hot|cosy|cozy|comforting|hearty)|hot (dish|meal|food|option)|soul (food|warming)|slow.?cook(ed)?|rich( flavou?r| taste| dish)?|stew(ed)?|braised|moroccan (classic|traditional|dish)|spiced|aromatic|fragrant|warming (dish|meal|food)|feel.good (food|meal)|winter warmer|a proper meal|proper (food|grub)|something (proper|filling|satisfying|substantial|warming)|stick to (my |your )?(ribs|bones))/.test(s))
    return 'tagine';

  // ── Hearty / big appetite → Large ────────────────────────────────────────
  if (/(hearty|filling|heavy( meal)?|big (meal|portion|appetite|hunger|serving)|feast|feasting|go(ing)? big|make it (big|large|huge|massive|enormous)|i'?m? (very|so|really|absolutely|completely|utterly|extremely) (hungry|starving|famished)|super (hungry|starving)|really (really )?(hungry|starving)|double hungry|extra hungry|the (biggest|largest)|maximum( size)?|max(ed)? out|biggest( one)?( you have)?|upsize( it)?|size( it)? up|go all out|full (meal|portion|serving|plate)|everything|the (full |whole )?(works|lot|menu|shebang)|king.?size|jumbo( size)?|extra (large|big)|xl|xxl|a ton( of food)?|loads (of food)?|stack (it )?up|pile it (high|on)|load me (up)?|i (could|can) eat (a lot|loads|heaps|tons|forever|for days)|i'?m? absolutely (starving|famished|ravenous))/.test(s))
    return 'large';

  // ── Specific items ────────────────────────────────────────────────────────
  if (/tagine|tajine|ta[jg]in|slow.?cooked (pot|clay)|clay pot( dish)?/.test(s))    return 'tagine';
  if (/couscous|cous.?cous|kuskus|semolina( dish)?/.test(s))                        return 'couscous';
  if (/kefta|kofta|kafta|meatball(s)?|spiced mince|ground (lamb|meat)/.test(s))    return 'kefta';

  // ── Size ─────────────────────────────────────────────────────────────────
  if (/(^small$|small(er)?( (one|size|portion|plate|serving))?|a small (one|portion|size|plate|serving)|little( (one|bit|portion))?|just a little|compact|half( size)?|petite|regular( size)?|medium( size)?|standard( size)?|modest( portion)?|not (too |that )?(much|big|large|heavy)|a bit( less)?|on the smaller side|the smaller (one|option|size)|keep it (small|light|modest)|not too much|not a lot|a lighter (portion|option)|taster( size| portion)?)/.test(s)) return 'small';
  if (/(^large$|large(r)?( (one|size|portion|plate|serving))?|big(ger)?( (one|size|portion|plate|serving))?|a large (one|portion|size|plate|serving)|extra large|xl|xxl|full( size)?|full( sized)?|go(ing)? (large|big)|make it (large|big|bigger|huge)|the (big|large|bigger|largest|biggest) (one|size|option|portion)|maximum( size)?|max( out)?|super size( it)?|supersize( it)?|upsize( it)?|size( it)? up|king.?size|jumbo( size)?|the (largest|biggest)|i want (a lot|loads|heaps|plenty)|give me (a lot|loads|heaps|plenty|more)|pile it (up|on|high)|the whole (thing|lot)|as big as (you have|possible|it gets))/.test(s)) return 'large';

  // ── Proteins ──────────────────────────────────────────────────────────────
  if (/(lamb|mutton|sheep|slow.?cooked (meat|lamb)|red meat|tender (meat|lamb)|\blamb\b)/.test(s))                                                        return 'lamb';
  if (/(chicken|poultry|hen|chick\b|white meat|grilled (chicken|breast)|breast( meat)?|\bchicken\b)/.test(s))                                             return 'chicken';
  if (/(veggie|veg\b|vegetarian|vegan|plant[- ]?based|no meat|meat(less|.?free)|without meat|skip the meat|hold the meat|v option|vegetables?( only)?|herbivore|green( option)?|the (green|veg(gie)?|plant) (option|one|choice)|meatless( option)?)/.test(s)) return 'veggie';

  // ── Drinks ────────────────────────────────────────────────────────────────
  if (/(mint tea|moroccan tea|atay|green tea|herbal tea|\bmint\b|tea please|i'?ll have (a |the )?tea|bring (me )?(a |the )?tea|hot (drink|tea)|something hot( to drink)?|warm (drink|tea)|a (tea|cuppa|cup of tea)|cuppa|brew)/.test(s))     return 'mint tea';
  if (/(mango lassi|lassi|mango (drink|juice|shake|smoothie)|\bmango\b|fruity (drink|something)|something (fruity|sweet|creamy)|cold (and )?(sweet|fruity|creamy)|creamy (drink|something)|a smoothie|something refreshing and sweet)/.test(s))  return 'mango lassi';
  if (/(^water$|still (water)?|sparkling (water)?|\bh2o\b|just water|plain water|agua|a (bottle|glass)( of water)?|something (still|plain|simple|light to drink)|no (flavour|flavor)|unflavoured|tap (water)?)/.test(s))                         return 'water';
  if (/(no (drink|drinks|beverage|beverages|thanks( for the drink)?)|skip (the )?(drink|drinks|beverage)|nothing (to drink|on the side)|i'?m? (good|fine|ok|set|sorted|alright)( on drinks| for drinks| for now)?|no (to the )?drink|just (the )?food|food only|drink(s)? not needed|i (have|got|bring) (my own|water)|already (have|got) (a drink|water|something))/.test(s)) return 'no';

  return s;
}

let currentState;
let currentOrder;
let currentItem;

function reset() {
  currentState = welcoming;
  currentOrder = [];
  currentItem = {};
}

export function handleInput(sInput) {
  return currentState(sInput);
}

export function clearInput() {
  reset();
}

export function getOrder() {
  return currentOrder;
}

// ── State functions ────────────────────────────────────────────────────────

function welcoming(sInput) {
  currentState = choosingItem;
  const greeting = pick([
    '🌙 Marhaba! Welcome to Dar Medina 🇲🇦',
    '🌙 Ahlan wa sahlan! You\'ve reached Dar Medina 🇲🇦',
    '🌙 Salam! Great to have you at Dar Medina 🇲🇦',
    '🌙 Welcome in! Dar Medina at your service 🇲🇦',
  ]);

  const intent = detectIntent(sInput || '');
  const forwardable = ['recommend', 'light', 'tagine', 'couscous', 'kefta', 'large'];
  if (forwardable.includes(intent)) {
    return [greeting, ...choosingItem(sInput)];
  }

  return [
    greeting,
    pick([
      'Just tell me what you\'re feeling — "I\'m starving", "something light", "surprise me" — I\'ll take it from there 😊',
      'What are you in the mood for? You can just talk to me naturally — "something warm", "I\'m famished", "you pick" 🍽️',
      'Hungry? Just say how you\'re feeling and I\'ll find the perfect dish for you ✨',
      'Tell me anything — "I\'m ravenous", "keep it light", "something comforting" — I understand it all 😄',
      'What can I get started for you? Feel free to speak naturally — I\'m pretty good at this 😎',
    ]),
  ];
}

function choosingItem(sInput) {
  const intent = detectIntent(sInput);

  if (intent === 'large') {
    const chosen = pick(['Tagine', 'Kefta']);
    currentItem = { name: chosen };
    currentState = choosingSize;
    return [
      pick([
        `Sounds like you need something serious — our ${chosen} will absolutely sort you out 💪`,
        `Big appetite? I respect that. Our ${chosen} is exactly what you need 🔥`,
        `You came hungry and I love it — ${chosen} is the move 💪`,
        `We don't do half-portions of enthusiasm here 😄 ${chosen} it is — going large?`,
      ]),
      'I\'m guessing large — or would you prefer small?',
    ];
  }

  if (intent === 'recommend') {
    const chosen = pick(['Tagine', 'Kefta', 'Couscous']);
    currentItem = { name: chosen };
    currentState = choosingSize;
    return [
      pick([
        `Ooh, leaving it to me? Bold move 😄 I'd go with the ${chosen} — it's the chef's absolute favourite right now!`,
        `Easy choice — our ${chosen} is incredible today. You're going to love it 🔥`,
        `You can't go wrong with the ${chosen} — it's what I'd order if I were you 😍`,
        `Trust me on this one — ${chosen} is where it's at right now 👌`,
        `My honest recommendation? The ${chosen}. Every single time. 🌟`,
        `If I had to eat one thing here tonight, it'd be the ${chosen} — no question 🔥`,
      ]),
      pick([
        'Would you like a small or large?',
        'Small or large — what\'s your appetite like today?',
        'How hungry are we talking — small or large?',
      ]),
    ];
  }

  if (intent === 'light') {
    currentItem = { name: 'Couscous' };
    currentState = choosingSize;
    return [
      pick([
        'Perfect — our Couscous is light, fluffy, and incredibly fresh 🌿 Great call!',
        'Couscous is definitely the move for something light — you\'ll feel great after 🌿',
        'Going easy today? The Couscous is lovely — light, satisfying, and full of flavour 🌿',
        'I like how you think — Couscous is exactly right for that. Light but still delicious ✨',
        'Keeping it light and I respect that 🌿 Our Couscous is the one — fluffy, fresh, perfect.',
        'Smart choice — Couscous hits the spot without weighing you down 🌿',
      ]),
      'Small or large portion?',
    ];
  }

  if (intent === 'tagine') {
    currentItem = { name: 'Tagine' };
    currentState = choosingSize;
    return [
      pick([
        'Tagine — now you\'re speaking my language 🏺 Slow-cooked for hours with beautiful Moroccan spices!',
        'Excellent choice! Our Tagine is simmered low and slow — the flavour is incredible 🏺',
        'The Tagine? Absolutely 🏺 You\'re in for a real treat — it\'s what we\'re known for!',
        'Ohh the Tagine 🏺 Classic. Timeless. Delicious. Great taste!',
        'Nothing beats a proper Tagine 🏺 Slow-cooked, aromatic, deeply satisfying — good choice!',
        'The Tagine is always a yes from me 🏺 Moroccan cooking at its finest!',
      ]),
      pick([
        'Would you like it small ($14) or large ($20)?',
        'Small ($14) or large ($20) — what are you feeling?',
        'Going small ($14) or large ($20) today?',
      ]),
    ];
  }

  if (intent === 'couscous') {
    currentItem = { name: 'Couscous' };
    currentState = choosingSize;
    return [
      pick([
        'Classic Couscous 🌿 — always a great shout, honestly!',
        'Couscous it is! Light, fluffy, and totally delicious 🌿',
        'Great pick — Couscous is a Moroccan staple for very good reason 🌿',
        'The Couscous? Love that choice 🌿 It\'s beautifully made here!',
        'You\'ve got good taste — Couscous is wonderful 🌿 Let\'s do this!',
        'Couscous is such a good shout 🌿 One of my personal favourites honestly!',
      ]),
      pick([
        'Small ($12) or large ($18)?',
        'Going small ($12) or large ($18)?',
        'What size are we thinking — small ($12) or large ($18)?',
      ]),
    ];
  }

  if (intent === 'kefta') {
    currentItem = { name: 'Kefta' };
    currentState = choosingSize;
    return [
      pick([
        'Kefta! Bold, spiced, beautifully made 🔥 Great call!',
        'Oh you want the Kefta — yes! It\'s packed with flavour and spice 🔥',
        'Kefta is always a crowd-pleaser 🔥 You\'ve got excellent taste!',
        'The Kefta 🔥 Honestly such a good choice — rich, spiced, incredible.',
        'YES to the Kefta 🔥 It\'s one of the most popular things we do — and for good reason!',
        'Kefta lover — I see you 🔥 Bold choice, can\'t argue with it!',
      ]),
      pick([
        'Small ($11) or large ($16)?',
        'Going small ($11) or large ($16) today?',
        'What size are we thinking — small ($11) or large ($16)?',
      ]),
    ];
  }

  // Fallback — be conversational and guide toward natural language
  return [
    pick([
      'I\'m all ears! 😄 You can say things like "I\'m starving", "something warm and filling", or just name a dish — tagine 🏺, couscous 🌿, or kefta 🔥',
      'Hmm, I didn\'t quite catch that — but no worries! Try "surprise me", "something light", or just tell me how hungry you are 😊',
      'Not sure what you\'re after? Just talk to me — "I want something comforting", "I\'m not that hungry", "you pick" all work perfectly 🧠',
      'I understand all kinds of things — "I\'m famished", "something healthy", "I trust you", "going big today"... give it a go! 😎',
      'Feel free to be natural about it — tell me your mood, your hunger level, anything! Or just pick: tagine, couscous, or kefta 🇲🇦',
    ]),
  ];
}

function choosingSize(sInput) {
  const intent = detectIntent(sInput);
  const key = currentItem.name.toLowerCase();
  const prices = MENU[key] || { small: 12, large: 18 };

  if (intent === 'small') {
    currentItem.size = 'Small';
    currentItem.price = prices.small;
    currentState = choosingProtein;
    return [
      pick([
        'Small it is! 👍 Perfect choice.',
        'Nice — a lovely small portion coming up!',
        'Going small — solid, I like it 👌',
        'Small! Great — let\'s keep it neat 👍',
        'Perfect — small and beautiful 😊',
      ]),
      pick([
        'Now, what protein would you like? Lamb 🐑, chicken 🍗, or veggie 🌱?',
        'And the protein — lamb 🐑, chicken 🍗, or keeping it veggie 🌱?',
        'Nearly there! Lamb 🐑, chicken 🍗, or veggie 🌱 — what\'s calling to you?',
        'Last big choice — lamb 🐑, chicken 🍗, or veggie 🌱?',
      ]),
    ];
  }

  if (intent === 'large') {
    currentItem.size = 'Large';
    currentItem.price = prices.large;
    currentState = choosingProtein;
    return [
      pick([
        'Large — I respect that energy 🔥',
        'Going large! Love the appetite 💪',
        'Large it is — you\'re in for a proper feast 😄',
        'Big portion incoming 🔥 Great call!',
        'LARGE. I love the commitment 💪',
        'Now that\'s what I call an order 🔥 Large it is!',
      ]),
      pick([
        'And the protein — lamb 🐑, chicken 🍗, or veggie 🌱?',
        'Now, what protein? Lamb 🐑, chicken 🍗, or veggie 🌱?',
        'Nearly done — lamb 🐑, chicken 🍗, or veggie 🌱?',
        'Protein time — lamb 🐑, chicken 🍗, or veggie 🌱?',
      ]),
    ];
  }

  return [
    pick([
      'Just say small or large and we\'ll get going 😊',
      'Small or large — you\'re the boss!',
      'How big are we going — small or large? 😄',
      'Small for something neat, large if you\'re really hungry — your call!',
    ]),
  ];
}

function choosingProtein(sInput) {
  const intent = detectIntent(sInput);
  const match = ['lamb', 'chicken', 'veggie'].find(p => intent === p);

  if (match) {
    currentItem.protein = match;
    currentOrder.push({ ...currentItem });
    currentItem = {};
    currentState = upselling;
    const label = match.charAt(0).toUpperCase() + match.slice(1);
    return [
      pick([
        `${label} — excellent taste! ✅ That's going in!`,
        `${label} it is! Added to your order 👌`,
        `Love the ${label} choice — locked in ✅`,
        `${label}! Great pick — that's confirmed 👌`,
        `Mmm ${label} — you can't go wrong with that ✅`,
        `${label} — perfect. Order updated 🎉`,
      ]),
      pick([
        'Now, can I tempt you with a drink? 🍵 Mint Tea ($3), Mango Lassi ($4), or Water ($1)?',
        'How about something to drink? Mint Tea ($3), Mango Lassi ($4), or Water ($1) — or say no thanks!',
        'Drink to go with that? 🍵 We have Mint Tea ($3), Mango Lassi ($4), and Water ($1)!',
        'Last thing — any drinks? Mint Tea ($3), Mango Lassi ($4), Water ($1), or none at all?',
        'Shall I add a drink? Mint Tea ($3) is very Moroccan 🍵, Mango Lassi ($4) is gorgeous, or Water ($1) — your choice!',
      ]),
    ];
  }

  if (/(meat|beef|pork|fish|seafood|steak|tuna|salmon|prawn|shrimp|tofu)/.test(sInput.toLowerCase())) {
    return [
      pick([
        'We keep it classic here — lamb 🐑, chicken 🍗, or veggie 🌱 — which of those works?',
        'Our proteins are lamb, chicken, or veggie — which one sounds good to you? 😊',
      ]),
    ];
  }

  return [
    pick([
      'Which protein would you like — lamb 🐑, chicken 🍗, or veggie 🌱? 😊',
      'Lamb 🐑, chicken 🍗, or veggie 🌱 — pick whichever calls to you!',
      'Just say lamb, chicken, or veggie and we\'re good to go! 🐑🍗🌱',
      'Three options — lamb 🐑, chicken 🍗, or veggie 🌱. What\'s it going to be?',
    ]),
  ];
}

function upselling(sInput) {
  const intent = detectIntent(sInput);
  const drink = DRINKS[intent];
  currentState = addingMore;

  if (drink) {
    currentOrder.push({ ...drink });
    return [
      pick([
        `${drink.name} — lovely choice! 🍵 That pairs so well!`,
        `Great — ${drink.name} added to your order ☕ Excellent taste!`,
        `${drink.name}! You're going to enjoy that 😊`,
        `Perfect — ${drink.name} coming right up ☕`,
        `Great call — ${drink.name} is a great match for that dish 🍵`,
        `${drink.name} added! I think you'll love that combination 😍`,
      ]),
      pick([
        'Would you like to add another dish? (yes / no)',
        'Anything else to add to your order? (yes / no)',
        'Shall I add another item for you? (yes / no)',
        'Want to add anything else? Yes or no?',
      ]),
    ];
  }

  return [
    pick([
      'No drink — staying strong 💪 Noted!',
      'No worries — keeping it simple 😊',
      'Got it, no drink! All good 👌',
      'Fair enough — skipping the drink 😄',
      'Noted — no drink for you 👍',
    ]),
    pick([
      'Would you like to add another dish? (yes / no)',
      'Anything else to add to your order? (yes / no)',
      'Shall I add another dish? Yes or no?',
      'Want anything else? Just say yes or no!',
    ]),
  ];
}

function addingMore(sInput) {
  const intent = detectIntent(sInput);

  if (intent === 'yes') {
    currentState = choosingItem;
    return [
      pick([
        'Of course! What else can I get you? 🍽️',
        'Going back for more — I love the enthusiasm! What\'ll it be?',
        'Sure thing! What else are you feeling — tagine 🏺, couscous 🌿, or kefta 🔥?',
        'Adding another! Same rules — just tell me what you fancy 😄',
        'Love it! What else? Tagine, couscous, kefta, or just say what you feel 🇲🇦',
        'More food? Always the right answer 😄 What are we adding?',
      ]),
    ];
  }

  currentState = done;
  return [
    pick([
      'Amazing — here\'s your order summary 🎉',
      'Perfect — let me tally that up for you! 🧾',
      'Great choices all round — here\'s what you\'ve got 🎉',
      'Wonderful — here\'s your full order 🧾',
    ]),
    buildSummary(),
  ];
}

function done(_input) {
  return [
    pick([
      'Shukran! Your order is confirmed 🙏 Enjoy your meal — Bsaha! (To your health!)',
      'All set! Your food is being prepared 🌙 Refresh to start a new order.',
      'Bsaha! That means "to your health" in Darija 🇲🇦 Enjoy every bite!',
      'Confirmed! 🎉 Thank you for dining with Dar Medina — Shukran wa bsaha! 🌙',
      'Your order is in! 🙏 Sit back and enjoy — Dar Medina takes care of the rest 🇲🇦',
    ]),
  ];
}

function buildSummary() {
  let total = 0;
  const lines = ['────────────────────'];
  currentOrder.forEach(item => {
    const label = item.protein
      ? `${item.size} ${item.name} (${item.protein})`
      : item.name;
    lines.push(`${label}  $${item.price}`);
    total += item.price;
  });
  lines.push('────────────────────');
  lines.push(`Total: $${total}`);
  return lines.join('\n');
}

reset();
