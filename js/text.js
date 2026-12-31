// All words of the game: [Telugu, English].
export let lang = 'te';
export const setLang = (l) => { lang = l; document.documentElement.lang = l; };
export const t = (k, ...a) => { const v = typeof k === 'string' ? S[k] : k; if (!v) return k; const s = v[lang === 'te' ? 0 : 1] ?? v[0]; return typeof s === 'function' ? s(...a) : s; };

const S = {
  kicker: ['1949 నుంచి మూసి ఉన్న ఇల్లు', 'A house sealed since 1949'],
  tease: ['లోపల నిధి ఉంది. దానికి కాపలా కూడా ఉంది.', 'There is treasure inside. Something guards it too.'],
  dealH: ['ఆగు. గడప దాటే ముందు ఇది విను.', 'Stop. Before you cross, listen.'], dealP: ['ఇది ఉచితంగా ఆడే కల్పిత భయానక ఆట. ఆడటం పూర్తిగా నీ ఇష్టం.', 'This is a free, invented horror game. Playing it is entirely your choice.'],
  noH: ['వీళ్ళు ఆడకూడదు', 'Do not play if you'], n1: ['గుండె జబ్బు, బీపీ ఉన్నవాళ్ళు', 'have a heart condition or high blood pressure'], n2: ['మూర్ఛ (ఫిట్స్) వచ్చేవాళ్ళు', 'have epilepsy or seizures'], n3: ['గర్భిణులు', 'are pregnant'], n4: ['18 ఏళ్ళు నిండనివాళ్ళు', 'are under 18'], n5: ['తీవ్రమైన ఆందోళన, పానిక్, మానసిక ఇబ్బంది ఉన్నవాళ్ళు', 'have severe anxiety, panic attacks or a mental health condition'], n6: ['దెయ్యాలంటే భయం ఉన్నవాళ్ళు అస్సలు లోపలికి వెళ్ళొద్దు.', 'If you are afraid of ghosts, do not go in at all.'],
  // the pause in the middle of the night
  qH: ['ఒక్క నిమిషం ఆగండి', 'Stop for a moment'], qP: ['ఆట ఆగింది. ఈ పేజీలో మిమ్మల్ని ఏదీ భయపెట్టదు. మూడు ప్రశ్నలకి నిజం చెప్పండి.', 'The game is paused. Nothing on this page will scare you. Answer these three questions honestly.'],
  qH2: ['ఇప్పుడు ఎలా ఉంది?', 'How is it now?'], qP2: ['ఒక నిమిషం విరామం అయింది. అవే ప్రశ్నలకి మళ్ళీ జవాబు చెప్పండి.', 'You have rested for a minute. Answer the same questions again.'],
  q0: ['మీ ఒంట్లో ఎలా ఉంది?', 'How does your body feel?'], q0p: ['ఛాతీ నొప్పి, ఊపిరి ఆడకపోవడం, కళ్ళు తిరగడం, తలనొప్పి, చూపు మసకబారడం: వీటిలో ఏది ఉన్నా "బాగాలేదు" నొక్కండి.', 'Chest pain, trouble breathing, dizziness, headache or blurred sight: if you have any of these, press "Not well".'], qa0: ['బాగానే ఉంది', 'I feel well'], qb0: ['బాగాలేదు', 'Not well'],
  q1: ['భయం, టెన్షన్ మరీ ఎక్కువైందా?', 'Has the fear or tension become too much?'], qa1: ['లేదు, పర్వాలేదు', 'No, I am fine'], qb1: ['అవును, ఎక్కువైంది', 'Yes, too much'],
  q2: ['ఇంకా ఆడగలరా?', 'Can you play on?'], qa2: ['ఆడగలను', 'Yes, I can'], qb2: ['వద్దు, చాలు', 'No, enough'],
  qNeed: ['మూడు ప్రశ్నలకీ జవాబు చెప్తేనే ముందుకు వెళ్ళగలరు.', 'Answer all three to go on.'], qGo: ['నా ఇష్టంతోనే ముందుకు వెళ్తా', 'I choose to go on'], qRestGo: ['ఒక నిమిషం ఆగుతా', 'Rest for a minute'], qStop: ['ఆట ఆపేస్తా', 'Stop playing'],
  qBody: ['ఇక ఆడకండి. లైటు వేసుకుని కూర్చోండి. నెమ్మదిగా ఊపిరి తీసుకోండి, నీళ్ళు తాగండి. ఛాతీ నొప్పి, ఊపిరి ఆడకపోవడం, స్పృహ తప్పేలా అనిపించడం ఉంటే వెంటనే డాక్టర్‌ని కలవండి. ప్రాణాపాయం అనిపిస్తే 112 కి కాల్ చేయండి.', 'Do not play on. Put a light on and sit down. Breathe slowly and drink some water. If you have chest pain, trouble breathing or feel faint, see a doctor at once. If it feels life-threatening, call your emergency number (112 in India).'],
  qEnough: ['సరే, ఇక్కడితో ఆపేయండి. ఎక్కడి వరకు ఆడారో సేవ్ అయింది. మళ్ళీ ఆడాలనిపిస్తే ఇక్కడి నుంచే మొదలుపెట్టొచ్చు.', 'That is fine, stop here. Your place is saved. If you ever want to play again, you can start from here.'],
  qTense: ['అయితే కొంచెం ఆగుదాం. లైటు వేసుకోండి, హెడ్‌ఫోన్స్ తీసేయండి. ఒక నిమిషం విరామం తర్వాత మళ్ళీ అడుగుతాం. అప్పటికీ భయం తగ్గకపోతే ఆట ఆపేయండి.', 'Then let us wait a little. Put a light on and take your headphones off. After a minute we will ask again. If the fear has not settled by then, stop playing.'],
  qRestH: ['ఒక నిమిషం విరామం', 'One minute of rest'], qRestP: ['లైటు వేసుకుని, ఊపిరి మీద మాత్రమే దృష్టి పెట్టండి.', 'Put a light on and think only of your breath.'], qIn: ['ఊపిరి తీసుకోండి', 'Breathe in'], qOut: ['నెమ్మదిగా వదలండి', 'Slowly breathe out'], qLeft: [(n) => `ఇంకా ${n} సెకన్లు`, (n) => `${n} seconds left`],
  qNo: ['గుండె జబ్బు, బీపీ, ఫిట్స్, తీవ్రమైన ఆందోళన ఉన్నవాళ్ళు, గర్భిణులు, 18 ఏళ్ళు నిండనివాళ్ళు, దెయ్యాలంటే భయం ఉన్నవాళ్ళు ఈ ఆట ఆడకూడదు.', 'Do not play this if you have a heart condition, high blood pressure, epilepsy or severe anxiety, if you are pregnant or under 18, or if you are afraid of ghosts.'], qCalm: ['మెరుపులు, కుదుపులు తగ్గించి ఆడతా', 'Reduce flashing and jolts for me'],
  dNeed: ['మూడూ టిక్ చేస్తేనే లోపలికి దారి.', 'Tick all three to go on.'], dNeedN: ['నీ పేరు రాస్తేనే లోపలికి దారి.', 'Write your name to go on.'], dNeedB: ['మూడూ టిక్ చేసి, నీ పేరు రాస్తేనే లోపలికి దారి.', 'Tick all three and write your name to go on.'],
  dNameL: ['నీ పేరు ఏంటి?', 'What is your name?'], dNameP: ['నీ పేరు, ఎప్పుడు ఆడావు, ఎంతసేపు ఆడావు, ఎక్కడి వరకు వెళ్ళావు అనేవి ఈ ఆట తయారుచేసిన అద్భుతహ వాళ్ళకి కనిపిస్తాయి. అసలు పేరు ఇష్టం లేకపోతే ముద్దుపేరు రాయి.', 'Adbhutaha, who made this game, will see your name, when you played, for how long, and how far you got. If you would rather not give your real name, use a nickname.'], topList: ['టాప్ లిస్ట్', 'Top list'],
  sureH: ['నిజంగానే లోపలికి వెళ్తావా?', 'Are you sure you want to go in?'], sureP: ['ఇది మామూలు ఆట కాదు. గుండె వేగంగా కొట్టుకుంటుంది, రాత్రి నిద్ర పట్టకపోవచ్చు. కొంచెం భయంగా ఉన్నా ఇప్పుడే వెనక్కి వెళ్ళిపో. లోపల ఏ క్షణమైనా తట్టుకోలేకపోతే వెంటనే పేజీ మూసెయ్.', 'This is not an ordinary game. Your heart will race, and you may not sleep tonight. If you feel even a little afraid, turn back now. If at any moment inside it is too much, close the page at once.'], sYes: ['అవును, వెళ్తా', 'Yes, I will go in'], sNo: ['వద్దు, వెనక్కి వెళ్తా', 'No, take me back'], sub: ['', 'The Last Threshold'],
  warnH: ['గేటు దాటే ముందు', 'Before you pass the gate'],
  w1h: ['హెడ్‌ఫోన్స్ పెట్టుకో', 'Put on your headphones'], w1p: ['ముందు ఎడమ చెవిలో, తర్వాత కుడి చెవిలో సన్నని గుసగుస వినిపిస్తుంది. వినిపిస్తే చాలు, సౌండ్ మరీ పెంచకు: ఆటలో అరుపులు దీనికంటే చాలా గట్టిగా ఉంటాయి.', 'A soft whisper comes in your left ear, then in your right. If you can hear it, that is enough. Do not turn the sound right up: the screams are far louder.'],
  w2h: ['లైట్లు ఆపెయ్', 'Switch off the lights'], w2p: ['చీకట్లో కూర్చుని ఆడితే భయం రెట్టింపు. మెరుపుల వల్ల ఇబ్బంది పడేవాళ్ళు మాత్రం ఒక చిన్న లైట్ ఉంచుకోండి.', 'Sit down and play in the dark: it is twice as frightening. If flashing light bothers you, keep a small lamp on.'],
  w3h: ['ఇది చాలా భయంకరమైన ఆట', 'This game is very frightening'], w3p: ['దయ్యం చెప్పకుండా ఎదురొస్తుంది. గట్టి అరుపులు, ఉలిక్కిపడే కుదుపులు, మెరుపులు ఉంటాయి. ఒంట్లో ఏ మాత్రం తేడాగా అనిపించినా వెంటనే ఆపెయ్.', 'The ghost comes without notice. There are loud screams, violent jolts and flashing light. If you feel at all unwell, stop at once.'],
  wGo: ['నాకు భయం లేదు, లోపలికి వెళ్తా', 'I am not afraid. Let me in'], wNo: ['వద్దు, వెనక్కి వెళ్తా', 'No, take me back'],
  go: ['గేటు తెరువు', 'Open the gate'], cont: ['ఆపిన చోటు నుంచి ఆడు', 'Play on from where you stopped'], fresh: ['మొదటి నుంచి', 'Start again'], waitH: ['ఇల్లు సిద్ధమవుతోంది', 'The house is being made ready'], waitP: [(n) => `${n}% అయింది. కొన్ని క్షణాలు ఆగు, దానంతట అదే తెరుచుకుంటుంది.`, (n) => `${n}% done. Wait a few moments. It opens by itself.`], atDoor: [(n) => `తలుపు దగ్గరే ఆగు. ఇల్లు సిద్ధమవుతోంది, ${n}%.`, (n) => `Wait at the door. The house is being made ready, ${n}%.`],
  waitBad: ['ఇల్లు తెరుచుకోలేదు', 'The house did not open'], loadBad: ['నెట్ ఆగిపోయినట్టుంది, ఇల్లు పూర్తిగా రాలేదు. నెట్ చూసుకుని మళ్ళీ తెరువు.', 'The connection seems to have stopped before the house arrived. Check it and open again.'], reopen: ['మళ్ళీ తెరువు', 'Open again'],
  otherLang: ['English', 'తెలుగు'],
  noGL: ['ఈ ఫోన్ లేదా బ్రౌజర్‌లో 3D (WebGL) పని చెయ్యట్లేదు. Chrome లో తెరిచి చూడు.', 'This browser cannot show 3D (WebGL). Try opening the page in Chrome.'],
  cue: ['వేలిని కింద నుంచి పైకి జరుపుతూ ఉండు. ఇంటి వైపు నడుస్తావు.', 'Keep swiping up to walk to the house.'],
  cueM: ['మౌస్‌తో స్క్రోల్ చేస్తూ ఉండు. ఇంటి వైపు నడుస్తావు.', 'Keep scrolling to walk to the house.'],
  w0: ['నల్లమల అడవి అంచున ఒక ఇల్లు. ఊళ్ళో ఎవరూ దాని పేరు కూడా పలకరు.', 'A house at the edge of the Nallamala forest. No one in the village will even name it.'],
  w1: ['భూపతి రాయుడు తన బంగారమంతా ఆ ఇంటి కింద దాచాడు.', 'Bhupathi Rayudu hid all his gold beneath it.'],
  w2: ['దానికి కాపలాగా... తన కోడల్ని ప్రాణంతో గోడలో కట్టించాడు.', 'And to guard it, he had his daughter-in-law walled up alive.'],
  w3: ['ఆమె పేరు ఎక్కడా మిగలకుండా చెరిపేశారు. పేరు లేని ఆత్మకు విముక్తి లేదు.', 'Her name was scratched out everywhere. A soul without a name cannot leave.'],
  w4: ['నువ్వు నిధి కోసం వచ్చావు. ఆమెకి ఆ సంగతి తెలుసు.', 'You came for the gold. She knows.'],
  // controls
  cTap: ['గుండ్రని పసుపు గుర్తు ఉన్న వస్తువు మీద నొక్కు. నేల మీద నొక్కితే అక్కడికి నడుస్తావు.', 'Tap the thing with the yellow ring on it. Tap the floor to walk there.'],
  torch: ['టార్చ్', 'Torch'], candle: ['కొవ్వొత్తి', 'Candle'], ask: ['హింట్', 'Hint'], book: ['ఆధారాలు', 'Clues'], menu: ['సెట్టింగ్స్', 'Settings'],
  close: ['మూసెయ్', 'Close'], back: ['వెనక్కి రా', 'Step back'], heat: ['కొవ్వొత్తి మంట దగ్గర పట్టు', 'Hold it over the candle'],
  mMusic: ['సంగీతం', 'Music'], mSfx: ['శబ్దాలు', 'Sounds'], mSens: ['తిరిగే వేగం', 'Turning speed'], mBright: ['వెలుగు', 'Brightness'], mCalm: ['మెరుపులు, కుదుపులు తగ్గించు', 'Reduce flashing and jolts'], mHow: ['ఎలా ఆడాలి', 'How to play'], mReset: ['మొదటి నుంచి ఆడు', 'Start over'], mResetSure: ['నిజంగా మొత్తం చెరిపెయ్యాలా? మళ్ళీ నొక్కు', 'Erase everything? Press again'], resume: ['ఇంట్లోకి తిరిగి వెళ్ళు', 'Back to the house'],
  // things
  door: ['తలుపు తియ్యి', 'Open the door'], doorc: ['తలుపు మూసెయ్', 'Close the door'], knock: ['తలుపు తట్టు', 'Knock'], locked: ['తాళం వేసి ఉంది.', 'It is locked.'],
  mainShut: ['తలుపు బయట నుంచి ఎవరో పట్టుకున్నట్టుంది, కదలట్లేదు. నిధి దగ్గరికి వెళ్ళేదాకా ఇది తెరుచుకోదు.', 'It will not move, as if someone holds it from outside. It will not open until you reach the treasure.'],
  plaque: ['పలక చదువు', 'Read the plate'], plaqueSay: ['"మూడుసార్లు తట్టు. తెరిచేది మేము కాదు."', '"Knock three times. It is not we who will open."'],
  report: ['కాగితాలు చదువు', 'Read the papers'], clock: ['గడియారం చూడు', 'Look at the clock'], clockDo: ['ఈ సమయం పెట్టు', 'Set this time'], clockHow: ['పెద్ద ముల్లుని వేలితో పట్టుకుని గుండ్రంగా తిప్పు. సరైన సమయం వచ్చాక కింద "ఈ సమయం పెట్టు" నొక్కు.', 'Take the long hand and turn it round. When the time is right, press "Set this time" below.'],
  drawer: ['డ్రాయర్ తెరువు', 'Open the drawer'], candles: ['కొవ్వొత్తి తీసుకో', 'Take a candle'], needMatch: ['కొవ్వొత్తి వెలిగించడానికి అగ్గిపెట్టె కావాలి. పక్కనే ఉన్న డ్రాయర్‌లో చూడు.', 'You need matches to light it. Look in the drawer beside it.'], portrait: ['చిత్రం చూడు', 'Look at the portrait'],
  stairs: ['మెట్లు చూడు', 'Look at the stairs'], stairsSay: ['మెట్లు కూలిపోయాయి. పై అంతస్తుకి దారి లేదు. కానీ పైన ఎవరో నడుస్తున్నారు.', 'The stairs have fallen in. There is no way up. But someone is walking up there.'],
  pan: ['పంచాంగం చదువు', 'Read the almanac'], diary: ['డైరీ పేజీ చదువు', 'Read the diary page'], shelf: ['పుస్తకాలు చూడు', 'Look at the books'], shelfHow: ['ఐదు పుస్తకాల మీద నొక్కు. డైరీలో చంద్రుడు కనిపించిన వరుసలోనే.', 'Tap five books, in the order the diary saw the moon.'],
  letter: ['ఉత్తరం తీసుకో', 'Take the letter'], gramo: ['గ్రామఫోన్ తిప్పు', 'Wind the gramophone'], rock: ['ఊగే కుర్చీ', 'Rocking chair'], rockSay: ['కుర్చీ ఇంకా వెచ్చగా ఉంది.', 'The seat is still warm.'],
  leaf: ['తాళపత్రం చదువు', 'Read the palm leaf'], lamps: ['దీపాలు వెలిగించు', 'Light the lamps'], lampsHow: ['ఐదు దీపాలు. వరుస తప్పితే అన్నీ ఆరిపోతాయి.', 'Five lamps. If the order is wrong, all five go out.'], needCandle: ['దీపం వెలిగించాలంటే చేతిలో కొవ్వొత్తి వెలుగుతూ ఉండాలి. కింద కొవ్వొత్తి బటన్ నొక్కు.', 'To light a lamp you need the candle burning in your hand. Press the candle button.'],
  box: ['పెట్టె తెరువు', 'Open the box'], boxShut: ['పెట్టె తెరుచుకోవట్లేదు. ముందు దాని చుట్టూ ఉన్న ఐదు దీపాలు సరైన వరుసలో వెలిగించాలి.', 'The box will not open. First light the five lamps around it, in the right order.'], muggu: ['ముగ్గు చూడు', 'Look at the muggu'],
  mirror: ['అద్దంలో చూడు', 'Look in the mirror'], mirrorSay: ['వెనక గోడ మీద ఏదో ఉంది. కానీ తిరిగి చూస్తే...', 'Something is on the wall behind you. But if you turn around...'], almirah: ['బీరువా చూడు', 'Look at the wardrobe'], almDo: ['తెరిచి చూడు', 'Try to open it'], almHow: ['అంకె మీద నొక్కితే అది మారుతుంది. నాలుగూ పెట్టాక కింద "తెరిచి చూడు" నొక్కు.', 'Tap a digit to change it. When all four are set, press "Try to open it".'], almLock: ['తెరుచుకోలేదు. ఈ అంకెలు కాదు.', 'It stays shut. Not these digits.'],
  doll: ['బొమ్మ', 'The doll'], dollSay: ['కొండపల్లి బొమ్మ. ఇందాక అటు తిరిగి ఉంది కదా?', 'A Kondapalli doll. Was it not facing the other way?'], bed: ['మంచం', 'The bed'], bedSay: ['పరుపు మీద మనిషి పడుకున్న గుంట. తడిగా ఉంది.', 'The shape of a body in the mattress. It is wet.'],
  take: ['తీసుకో', 'Take'], cellarNo: ['ఇనుప తలుపుకి పిడి లేదు, చదరపు రంధ్రం మాత్రమే ఉంది. ఆ పిడి పడకగది బీరువాలో ఉంది.', 'The iron door has no handle, only a square hole. The handle is in the bedroom wardrobe.'], cellarGo: ['పిడి బిగించి తెరువు', 'Fit the handle and open'],
  wheels: ['రాతి చక్రాలు చూడు', 'Look at the stone wheels'], wheelsDo: ['గోడని నెట్టు', 'Push the wall'], wheelsHow: ['చక్రం మీద నొక్కితే అక్షరం మారుతుంది. ఇత్తడి చట్రం లోపల ఆమె పేరు రావాలి.', 'Tap a wheel to change its letter. Her name must stand inside the brass frame.'], wheelsAlt: ['పాట చూడు', 'Read the song'], foundH: ['నీకు దొరికిన అక్షరాలు', 'Letters you have found'], found: ['గోడ పాటలో', 'in the song'], writing: ['గోడ మీద పాట చదువు', 'Read the song on the wall'],
  gold: ['నిధి', 'The treasure'], niche: ['గోడలో ఉన్నది చూడు', 'Look into the wall'],
  p0: ['భూపతి రాయుడు, 1888 – 1949. కళ్ళు నిన్నే అనుసరిస్తున్నాయి.', 'Bhupathi Rayudu, 1888 – 1949. His eyes keep following you.'], p1: ['రాజ్యలక్ష్మి, 1894 – 1931. ఆమె ఏదో చెప్పాలనుకుని ఆగిపోయినట్టుంది.', 'Rajyalakshmi, 1894 – 1931. As if she stopped herself from saying something.'], p2: ['వీరేంద్ర, 1915 – 1949. అతనూ అదే సంవత్సరం.', 'Veerendra, 1915 – 1949. The same year.'], p3: ['1927 – 1949. పేరు, ముఖం రెండూ గోళ్ళతో గీకేశారు.', '1927 – 1949. The name and the face, both clawed away.'],
  // items
  iKeyL: ['ఇత్తడి తాళంచెవి', 'Brass key'], iKeyP: ['గంట గుర్తు తాళంచెవి', 'Key with a bell mark'], iKeyB: ['వెండి తాళంచెవి', 'Silver key'], iHandle: ['ఇనుప పిడి', 'Iron handle'], iAnklet: ['ఒంటి గజ్జె', 'A single anklet'], iMatch: ['అగ్గిపెట్టె', 'Matchbox'],
  // speech
  s_in: ['తలుపు దానంతటదే మూసుకుంది.', 'The door shut by itself.'], s_draw: ['డ్రాయర్‌లో అగ్గిపెట్టె దొరికింది.', 'A matchbox, in the drawer.'], s_candle: ['కొవ్వొత్తి వెలిగింది. టార్చ్ ఆరిపోయినా ఇది నీ చేతిలో ఉంటుంది.', 'The candle is lit. If the torch dies, you still have this.'],
  s_clockNo: ['ఏమీ తెరుచుకోలేదు. ఇది సరైన సమయం కాదు.', 'Nothing opens. That is not the right time.'], s_clockOk: ['గడియారం లోపల ఏదో తెరుచుకుంది. తాళంచెవి.', 'Something opened inside the clock. A key.'],
  s_who: ['ఎవరు... నువ్వు...?', 'Who... are you...?'], s_behind: ['వెనక్కి... చూడు...', 'Look... behind you...'], s_wrong: ['తప్పు...! అది కాదు...', 'Wrong...! Not that...'], s_name: ['నా పేరు... నా పేరు ఏంటి...? చెప్పు...!', 'My name... what is my name...? Tell me...!'], s_dark: ['వెలుగు ఉన్నంతసేపు... నా పేరు నీకు కనపడదు...', 'As long as there is light... you will not see my name...'],
  s_shelf: ['అల్మరా పక్కకి జరిగింది. వెనక చీకటి గూడు.', 'The shelf slid aside. A dark hollow behind it.'], s_letter: ['కాగితం మీద ఏమీ కనిపించడం లేదు. నిమ్మకాయ వాసన వస్తోంది. దాని కింద ఒక తాళంచెవి ఉంది.', 'There is nothing to be seen on the paper. It smells of lemon. Under it lies a key.'],
  s_lampNo: ['గాలి లేదు. కానీ దీపాలన్నీ ఆరిపోయాయి.', 'There was no wind. But every lamp went out.'], s_lampOk: ['గంట దానంతటదే మోగింది. పెట్టె మూత లేచింది. ముగ్గు మెరుస్తోంది.', 'The bell rang by itself. The box lifted its lid. The muggu glows.'],
  s_almOk: ['ఒంటి గజ్జె, ఇనుప పిడి. తలుపు లోపల ఒక అక్షరం చెక్కి ఉంది.', 'A single anklet and an iron handle. A letter is carved inside the door.'], s_syl4: ['చీకట్లో మాత్రమే కనిపించే అక్షరం.', 'A letter that only shows in the dark.'],
  s_cellar: ['టార్చ్ ఆరిపోయింది. ఇక్కడ కొవ్వొత్తి ఒక్కటే పని చేస్తుంది.', 'The torch is dead. Down here only the candle works.'], s_angel: ['ఆమెని చూస్తున్నంతసేపు ఆమె కదలదు.', 'While you look at her, she does not move.'], s_wheelNo: [(n, r) => `ఇది ఆమె పేరు కాదు. ${['ఒక్క అక్షరం కూడా సరిపోలేదు', 'నాలుగింటిలో ఒక్క అక్షరం సరిపోయింది', 'నాలుగింటిలో రెండు అక్షరాలు సరిపోయాయి', 'నాలుగింటిలో మూడు అక్షరాలు సరిపోయాయి'][n]}.${r ? '' : ' ఎడమ గోడ మీద ఆమె రాసిన పాట ఉంది. అది చదువు.'}`, (n, r) => `That is not her name. ${['None of the letters is', 'One of the four letters is', 'Two of the four letters are', 'Three of the four letters are'][n]} right.${r ? '' : ' She wrote a song on the wall to the left. Read it.'}`], s_wall: ['గోడ కూలింది.', 'The wall came down.'], s_noCandle: ['చీకట్లో ఈ మెట్లు దిగలేవు. ముందు కింద "కొవ్వొత్తి" నొక్కి వెలిగించు.', 'You cannot go down these steps in the dark. Press "Candle" below and light it first.'],
  s_book: ['ఆధారాల పుస్తకంలో రాసుకున్నాను.', 'Written into the clue book.'], s_far: ['కొంచెం దగ్గరికి వెళ్ళాలి.', 'I need to get closer.'], s_dead: ['ఆమె నిన్ను వదిలేసింది. ఈసారికి.', 'She let you go. This time.'],
  lockLib: ['తాళం వేసి ఉంది. లైబ్రరీ తాళంచెవి ఈ హాల్లోని పెద్ద గడియారం లోపల ఉంది.', 'It is locked. The library key is inside the tall clock in this hall.'],
  lockPooja: ['తాళం వేసి ఉంది, దాని మీద గంట గుర్తు. ఆ తాళంచెవి లైబ్రరీలో పుస్తకాల అల్మరా వెనక ఉంది.', 'It is locked, with a bell on the lock. Its key is in the library, behind the bookshelf.'],
  lockBed: ['తాళం వేసి ఉంది. పడకగది వెండి తాళంచెవి పూజగదిలోని పెట్టెలో ఉంది.', 'It is locked. The silver bedroom key is in the box in the prayer room.'],
  doorLib: ['లైబ్రరీ తలుపు తెరువు', 'Open the library door'],
  doorPooja: ['పూజగది తలుపు తెరువు', 'Open the prayer room door'],
  doorBed: ['పడకగది తలుపు తెరువు', 'Open the bedroom door'],
  doorCellar: ['నేలమాళిగ తలుపు తెరువు', 'Open the cellar door'],
  gPorch: ['తలుపు దగ్గరికి వెళ్ళి మూడుసార్లు తట్టు.', 'Go to the door and knock three times.'],
  gKnock2: ['ఇంకో రెండుసార్లు తట్టు.', 'Knock twice more.'],
  gKnock1: ['ఇంకొక్కసారి తట్టు.', 'Knock once more.'],
  gWait: ['తలుపు తెరుచుకుంటోంది...', 'The door is opening...'],
  gEnter: ['తలుపు తెరుచుకుంది. లోపలికి నడువు.', 'The door is open. Walk in.'],
  gMatch: ['చీకటిగా ఉంది. బల్ల డ్రాయర్‌లో అగ్గిపెట్టె వెతుకు.', 'It is dark. Look for matches in the table drawer.'],
  gCandle: ['బల్ల మీద ఉన్న కొవ్వొత్తి తీసుకుని వెలిగించు.', 'Take the candle on the table and light it.'],
  gReport: ['హాల్లో గుండ్రటి బల్ల మీద పాత కాగితాలు ఉన్నాయి. చదువు.', 'Old papers lie on the round table in the hall. Read them.'],
  gClock: ['పెద్ద గడియారం దగ్గరికి వెళ్ళు. ఆఖరి ఇటుక పెట్టిన సమయం దాంట్లో పెట్టు.', 'Go to the tall clock. Set it to the moment of the last brick.'],
  gKeyL: ['గడియారం లోపల తాళంచెవి ఉంది. తీసుకో.', 'There is a key inside the clock. Take it.'],
  gLib: ['ఆ తాళంచెవితో లైబ్రరీ తలుపు తెరువు.', 'Open the library door with that key.'],
  gDiary: ['లైబ్రరీలో బల్ల మీద ఆమె డైరీ పేజీ ఉంది. చదువు.', 'A page of her diary is on the library table. Read it.'],
  gPan: ['డైరీ పక్కనే పంచాంగం ఉంది. అది కూడా చదువు.', 'The almanac lies beside the diary. Read that too.'],
  gBooks: ['పుస్తకాల మీద చంద్రుడి బొమ్మలు ఉన్నాయి. డైరీ చెప్పిన వరుసలో ఐదు పుస్తకాల మీద నొక్కు.', 'The books carry pictures of the moon. Tap five, in the order the diary tells.'],
  gLetter: ['అల్మరా వెనక గూడులో ఉత్తరం, తాళంచెవి ఉన్నాయి. తీసుకో.', 'A letter and a key are in the hollow behind the shelf. Take them.'],
  gHeat: ['ఉత్తరం నిజంగా ఖాళీ కాదు. ముందు కొవ్వొత్తి వెలిగించు. తర్వాత కింద "ఆధారాలు" నొక్కి, ఉత్తరం కింద "కొవ్వొత్తి మంట దగ్గర పట్టు" నొక్కు.', 'The letter is not really blank. Light the candle first. Then press "Clues" below and, under the letter, press "Hold it over the candle".'],
  gPooja: ['గంట గుర్తు తాళంచెవితో పూజగది తలుపు తెరువు.', 'Open the prayer room with the bell key.'],
  gLeaf: ['పూజగదిలో బల్ల మీద తాళపత్రం ఉంది. చదువు.', 'A palm leaf lies on the table in the prayer room. Read it.'],
  gLamps: ['ఉత్తరం చెప్పిన వరుసలో ఐదు దీపాలు వెలిగించు. ఏ గుర్తు ఏంటో తాళపత్రంలో ఉంది.', 'Light the five lamps in the order of the letter. The palm leaf explains the signs.'],
  gKeyB: ['పెట్టె తెరుచుకుంది. అందులోని వెండి తాళంచెవి తీసుకో.', 'The box is open. Take the silver key.'],
  gBed: ['వెండి తాళంచెవితో పడకగది తలుపు తెరువు.', 'Open the bedroom with the silver key.'],
  gMirror: ['పడకగదిలో పెద్ద అద్దం దగ్గరికి వెళ్ళి, "అద్దంలో చూడు" నొక్కు.', 'Go up to the tall mirror in the bedroom and press "Look in the mirror".'],
  gAlm: ['అద్దంలో కనిపించే నాలుగు అంకెలు బీరువా తాళంలో పెట్టు. వాటిని ఎలా చదవాలో "ఆధారాలు"లో ఉంది.', 'Set the four digits you see in the mirror on the lock of the wardrobe. "Clues" tells how to read them.'],
  gLoot: ['బీరువాలో గజ్జె, ఇనుప పిడి ఉన్నాయి. తీసుకో.', 'An anklet and an iron handle are in the wardrobe. Take them.'],
  gDark: ['ఆమె పేరులోని ఆఖరి అక్షరం హాల్లో ఉంది. కానీ వెలుగు ఉంటే అది కనపడదు. ఎలా చూడాలో "ఆధారాలు"లో ఉన్న చీటీ చదువు.', 'The last letter of her name is in the hall. But it hides from light. The slip under "Clues" tells how to see it.'],
  gCellar: ['ముందు కొవ్వొత్తి వెలిగించుకో. హాల్ చివర ఉన్న ఇనుప తలుపుకి పిడి బిగించి తెరువు.', 'Light the candle first. Then fit the handle to the iron door at the end of the hall and open it.'],
  gSong: ['నేలమాళిగ ఎడమ గోడ మీద ఆమె ఒక పాట రాసింది. ఆమె పూర్తి పేరు అందులోనే ఉంది.', 'She wrote a song on the left wall of the cellar. Her whole name is in it.'],
  gWheels: ['నేలమాళిగ చివర గోడ మీద నాలుగు రాతి చక్రాలు. పాటలో దాచిన ఆమె పేరు వాటి మీద పెట్టు.', 'Four stone wheels stand in the far cellar wall. Set them to the name hidden in the song.'],
  gNiche: ['గోడ కూలింది. లోపల ఏముందో చూడు.', 'The wall is down. Look inside.'],
  now: ['ఇప్పుడు', 'Now'],
  aim: ['నిధి ఈ ఇంటి కింద, నేలమాళిగలో ఒక గోడ వెనక ఉంది. ఆ గోడ మీద రాతి చక్రాలని ఆమె పేరు వచ్చేలా తిప్పితేనే అది తెరుచుకుంటుంది. ఐదు గదులు దాటాలి, దారిలో ఆమె పేరులోని నాలుగు అక్షరాలు వెతకాలి.', 'The treasure is under this house, behind a wall in the cellar. The wall opens only to her name. Cross five rooms, and find the four letters of her name on the way.'],
  r1: ['హాలు: పెద్ద గడియారం', 'Hall: the tall clock'],
  r2: ['లైబ్రరీ: చంద్రుడి పుస్తకాలు', 'Library: the moon books'],
  r3: ['పూజగది: ఐదు దీపాలు', 'Prayer room: five lamps'],
  r4: ['పడకగది: అద్దం, బీరువా', 'Bedroom: mirror and wardrobe'],
  r5: ['నేలమాళిగ: ఆమె పేరు', 'Cellar: her name'],
  road: ['దారి', 'The way'],
  mGuide: ['దారి చూపించు', 'Show the way'],
  cGoal: ['పైన "ఇప్పుడు" అని ఉన్న చోట, నువ్వు ఏం చేయాలో రాసి ఉంటుంది. ఎటు వెళ్ళాలో తెలియకపోతే దాని మీద నొక్కు.', 'The box marked "Now" at the top says what to do. If you do not know which way to go, tap it.'],
  cStuck: ['దొరకట్లేదా? కింద "హింట్" నొక్కు. ఆమె ఇంకో ఆధారం చెబుతుంది.', 'Stuck? Press "Hint" below. She will give you another clue.'],
  stickF: ['ముందుకు', 'Forward'], stickB: ['వెనక్కి', 'Back'], turnBack: ['వెనక్కి తిరుగు', 'Turn round'],
  learnF: ['ఇక్కడి నుంచి ఈ గుండ్రని బటన్‌తో నడుస్తావు. పైకి నెట్టి పట్టుకో: ముందుకు వెళ్తావు.', 'From here you walk with this round control. Push it up and hold it: you go forward.'], learnFM: ['కీబోర్డ్‌లో W నొక్కి పట్టుకో, లేదా మౌస్ చక్రం తిప్పు: ముందుకు వెళ్తావు.', 'Hold W on the keyboard, or turn the mouse wheel: you go forward.'],
  learnB: ['ఇప్పుడు అదే బటన్‌ని కిందికి లాగి పట్టుకో: వెనక్కి వస్తావు.', 'Now pull the same control down and hold it: you step back.'], learnBM: ['ఇప్పుడు S నొక్కి పట్టుకో: వెనక్కి వస్తావు.', 'Now hold S: you step back.'],
  learnL: ['ఇక్కడ వేలు పెట్టి పక్కకి లాగు: చుట్టూ తిరిగి చూస్తావు.', 'Put a finger here and drag it sideways: you turn and look around.'], learnLM: ['మౌస్ నొక్కి పట్టుకుని పక్కకి లాగు: చుట్టూ తిరిగి చూస్తావు.', 'Hold the mouse button and drag sideways: you turn and look around.'],
  learnOk: ['అంతే, వచ్చేసింది!', 'That’s it!'], learnNo: ['నాకు తెలుసు', 'I know this'],
  dk1: ['నాకు 18 ఏళ్ళు నిండాయి.', 'I am 18 or older.'],
  dk2: ['పైన ఎర్ర గడిలో చెప్పిన ఇబ్బందులు ఏవీ నాకు లేవు.', 'Nothing in the red box above applies to me.'],
  dk3: ['నిబంధనలు, ప్రైవసీ పాలసీ చదివాను, ఒప్పుకుంటున్నాను. ప్రమాదాలు తెలిసే, నా ఇష్టంతో, నా బాధ్యత మీద ఆడుతున్నాను.', 'I have read and accept the Terms and the Privacy Policy. I know the risks and play by my own choice, at my own risk.'],
  dCalm: ['మెరుపులు, కుదుపులు తగ్గించి ఆడతా', 'Reduce flashing and jolts for me'],
  dGo: ['ఒప్పుకుంటున్నా', 'I accept'],
  dNo: ['ఒప్పుకోను', 'I do not accept'],
  terms: ['నిబంధనలు', 'Terms'],
  privacy: ['ప్రైవసీ పాలసీ', 'Privacy Policy'],
  agreed: ['ఈ ఫోన్‌లో ఒప్పుకున్నది', 'Accepted on this device'],
  // choice, end
  choice: ['గోడలో ఒక చీర, రెండో గజ్జె, చిన్న ఎముకలు. పక్కనే భూపతి రాయుడి బంగారం.\nఆమె నీ వెనకే నిలబడి ఉంది.', 'In the wall: a saree, the other anklet, small bones. Beside them, all of Bhupathi Rayudu\'s gold.\nShe is standing right behind you.'],
  cFree: ['గజ్జె ఆమె దగ్గర పెట్టి, పేరు పెట్టి పిలువు', 'Lay the anklet beside her and call her name'], cGold: ['బంగారం తీసుకో', 'Take the gold'],
  goodH: ['నీలవేణి వెళ్ళిపోయింది', 'Neelaveni is free'], goodP: ['తెల్లారింది. ముందు తలుపు తెరిచి ఉంది. హాల్లో గీతలు పడిన చిత్రం కింద ఇప్పుడు ఒక పేరు ఉంది: నీలవేణి, 1927–1949. నువ్వు ఖాళీ చేతులతో బయటికి వచ్చావు. కానీ వచ్చావు.', 'It is dawn. The front door stands open. Under the scratched portrait there is a name now: Neelaveni, 1927–1949. You walked out with empty hands. But you walked out.'],
  badH: ['ఇక కాపలా నువ్వే', 'Now you are the guard'], badP: ['ఆమె గడప దాటి వెళ్ళిపోయింది. గోడ మళ్ళీ మూసుకుంది, ఈసారి నీ మీద. పైన ఎవరో ముందు తలుపు తడుతున్నారు. మూడు సార్లు. ఈసారి తలుపు తెరవాల్సింది నువ్వే.', 'She stepped over the threshold and was gone. The wall closed again, this time over you. Upstairs, someone is knocking on the front door. Three times. This time the one who must open it is you.'],
  eTime: ['పట్టిన సమయం', 'Time'], eScare: ['ఆమె కనిపించింది', 'She appeared'], eHint: ['హింట్ అడిగావు', 'Hints asked'], eAns: ['చూసిన జవాబులు', 'Answers seen'], eAnsN: [(n) => `${n} (+${n * 5} నిమిషాలు)`, (n) => `${n} (+${n * 5} min)`], times: [(n) => `${n} సార్లు`, (n) => `${n}×`],
  again: ['మళ్ళీ గేటు దగ్గరికి', 'Back to the gate'], other: ['ఇంకో నిర్ణయం తీసుకో', 'Make the other choice'], share: ['ఫ్రెండ్స్‌కి పంపు', 'Send to friends'], shareLink: ['లింక్ మాత్రం పంపు', 'Send only the link'], shareTxt: ['ఈ ఇంట్లోంచి నేను బయటపడ్డాను. నువ్వు పడగలవా? ఆఖరి గడప', 'I got out of this house. Can you? The Last Threshold'], copied: ['లింక్ కాపీ అయింది', 'Link copied'],
  more: ['మిగతా ఆటలు', 'Our other games'],
  cred: ['ఈ ఆట తయారుచేసింది అద్భుతహ (adbhutaha.in). చిత్రాలు Google Flow AI తో, శబ్దాలు, సంగీతం ElevenLabs AI తో చేసినవి. కథ, మనుషులు కల్పితం.', 'Made by Adbhutaha (adbhutaha.in). Pictures made with Google Flow AI, sounds and music with ElevenLabs AI. The story and its people are invented.'],
  by: ['అద్భుతహ సమర్పించు', 'Adbhutaha presents'], madeBy: ['ఈ ఆట తయారుచేసింది అద్భుతహ', 'This game was made by Adbhutaha'], madeP: ['మీ ఫోటోలు, పాట పెడితే వీడియో తయారవుతుంది. బేసిక్ టెంప్లేట్లు ఉచితం.', 'Add your photos and a song, and get a video. Basic templates are free.'], studio: ['Adbhutaha Studio తెరవండి', 'Open Adbhutaha Studio'],
  home: ['ఆటల మొదటి పేజీ', 'All games'], games: ['ఆటలు', 'Games'], 
  exit: ['ఆట నుంచి బయటకి', 'Exit the game'], oH: ['ఆట నుంచి బయటకి వచ్చేశారు', 'You are out of the game'], oSaved: ['సౌండ్ ఆగిపోయింది. మీరు ఆడినంతవరకు సేవ్ అయింది. ఇక ఈ పేజీ మూసేయొచ్చు.', 'The sound is off and your place is saved. You can close this page now.'], oNone: ['సౌండ్ ఆగిపోయింది. ఇక ఈ పేజీ మూసేయొచ్చు. మళ్ళీ వస్తే మొదటి నుంచి మొదలవుతుంది.', 'The sound is off. You can close this page now. If you come back, it starts from the beginning.'], oP2: ['ఇంకా భయంగా అనిపిస్తే లైటు వేసుకోండి, మీవాళ్ళతో కాసేపు మాట్లాడండి.', 'If you still feel afraid, put a light on and talk to someone you trust.'], oBack: ['మొదటి పేజీకి', 'To the first page'],
  flee: ['పారిపో', 'Run away'], fleeH: ['నువ్వు పారిపోయావు', 'You ran'], fleeP: [(n) => `ఐదు గడపల్లో ${n} దాటావు. ఆమె లెక్క పెట్టుకుంటోంది. తలుపు ఇంకా తెరిచే ఉంది.`, (n) => `You crossed ${n} of five thresholds. She is keeping count. The door is still open.`], fleeBack: ['మళ్ళీ లోపలికి', 'Go back in'],
  fleeShare: [(n) => `ఆఖరి గడప: ఐదు గడపల్లో ${n} దాటి పారిపోయాను. నువ్వు ఎన్ని దాటగలవు?`, (n) => `The Last Threshold: I got past ${n} of five and ran. How far can you go?`], away: ['ఆమె ఎదురుచూస్తోంది', 'She is waiting'],
  bookH: ['ఆధారాలు', 'Clues'], bookEmpty: ['ఇంకా ఏమీ దొరకలేదు.', 'Nothing found yet.'],
};

// Papers. id: [title, html]. hid = revealed by heat, cold = shown only until then. The box .do says in plain words what the paper asks for.
const box = (te, en) => [`<div class="do"><b>ఇప్పుడు ఏం చేయాలి</b><p>${te}</p></div>`, `<div class="do"><b>What to do</b><p>${en}</p></div>`];
const moon = (ph) => { const w = ph < 4, k = [0, .62, 0, -.62][w ? ph : 8 - ph], r = 10, lit = ph === 4 ? `<circle cx="12" cy="12" r="${r}" fill="#fff3c4"/>` : ph ? `<path fill="#fff3c4" d="M12 2A${r} ${r} 0 0 ${w ? 1 : 0} 12 22A${Math.abs(k) * r || .01} ${r} 0 0 ${w === k > 0 ? 0 : 1} 12 2"/>` : ''; return `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="${r}" fill="#2a1d12"/>${lit}<circle cx="12" cy="12" r="${r}" fill="none" stroke="#2a1d12"/></svg>`; }, moons = (a) => `<div class="moons">${a.map(moon).join('')}</div>`;
const sign = { earth: '<rect x="4" y="4" width="16" height="16"/>', water: '<path d="M2 7a10 10 0 0 0 20 0Q12 16 2 7Z"/>', fire: '<path d="M12 2 21 19H3Z"/>', air: '<path d="M12 2 20.7 7v10L12 22 3.3 17V7Z"/>', ether: '<circle cx="12" cy="12" r="3" fill="currentColor"/>' }, signs = (a) => `<ul class="signs">${a.map(([k, x]) => `<li><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2">${sign[k]}</svg><span>${x}</span></li>`).join('')}</ul>`;
const digits = (te) => `<div class="digits">${[...'౦౧౨౩౪౫౬౭౮౯'].map((d, i) => `<span><b>${d}</b><i>${d} = ${i}</i></span>`).join('')}</div><p class="cap">${te ? 'పైన ఎర్రగా: అద్దంలో కనిపించే ఆకారం. కింద: అసలు అంకె.' : 'Red, above: how it looks in the mirror. Below: the real digit.'}</p>`;
const note = (te, en, a) => { const b = box(...a); return [te + b[0], en + b[1]]; };
// the lullaby: line n hides letter n of her name in its n-th place
export const SONG = ['నీలి ఆకాశం నల్లబడింది', 'నెలవంక మబ్బులో దాక్కుంది', 'తొలివేకువ ఇంకా రాలేదు', 'యువరాణి గోడలో నిదరోయింది'];
export const NOTES = {
  report: [['విచారణ కాగితం, 1949', 'Inquiry paper, 1949'], note(
    `<p>రాయుడి గారి కోడలు కనిపించకుండా పోయిన రాత్రి ఏం జరిగిందో నలుగురు ఇలా చెప్పారు.</p>
<p><b>వంటమనిషి సూరమ్మ:</b> “గడియారం పన్నెండున్నర కొట్టిన తర్వాత కూడా ఆమె ఏడుపు వినిపించింది.”</p>
<p><b>కాపలా వెంకన్న:</b> “ఒంటిగంట కొట్టేసరికి ఇల్లంతా నిశ్శబ్దంగా ఉంది.”</p>
<p><b>మేస్త్రి రామయ్య:</b> “ఆఖరి ఇటుక పెడుతూ గడియారం చూశాను. పెద్ద ముల్లు, చిన్న ముల్లు ఎదురెదురుగా, ఒకే గీతలో ఉన్నాయి.”</p>
<p><b>భూపతి రాయుడు:</b> “మేమందరం పదకొండు గంటలకే పడుకున్నాం.”</p>
<p><em>కింద ఎవరో గోరుతో గీశారు: “వీళ్ళలో ఒకరు అబద్ధం చెప్పారు.”</em></p>`,
    `<p>Four people told the police about the night Rayudu's daughter-in-law disappeared.</p>
<p><b>Suramma, the cook:</b> “I still heard her crying after the clock struck half past twelve.”</p>
<p><b>Venkanna, the watchman:</b> “By the time it struck one, the whole house was silent.”</p>
<p><b>Ramayya, the mason:</b> “As I laid the last brick I looked at the clock. The two hands stood opposite each other, in one straight line.”</p>
<p><b>Bhupathi Rayudu:</b> “We were all asleep by eleven.”</p>
<p><em>Scratched below with a fingernail: “One of them lied.”</em></p>`,
    ['ఆఖరి ఇటుక ఏ సమయానికి పెట్టారో ఈ మాటల నుంచి కనుక్కో. హాల్లోని పెద్ద గడియారంలో ఆ సమయమే పెట్టు. గడియారం తెరుచుకుంటుంది.', 'Work out from their words when the last brick was laid. Set the big clock in the hall to that time. The clock will open.'])],
  pan: [['పంచాంగం పేజీ', 'A page of the almanac'], note(
    `<p><b>అమావాస్య నుంచి పౌర్ణమి వరకు:</b> చంద్రుడు రోజూ కొంచెం పెరుగుతాడు. వెలుగు కుడి వైపు ఉంటుంది.</p>${moons([0, 1, 2, 3, 4])}
<p><b>పౌర్ణమి నుంచి అమావాస్య వరకు:</b> చంద్రుడు రోజూ కొంచెం తగ్గుతాడు. వెలుగు ఎడమ వైపు ఉంటుంది.</p>${moons([4, 5, 6, 7, 0])}`,
    `<p><b>From new moon to full moon:</b> the moon grows a little every day. The light is on the right.</p>${moons([0, 1, 2, 3, 4])}
<p><b>From full moon to new moon:</b> the moon shrinks a little every day. The light is on the left.</p>${moons([4, 5, 6, 7, 0])}`,
    ['ఈ రెండు వరుసల్లో ఏది కావాలో ఆమె డైరీ చెబుతుంది. అదే వరుసలో అల్మరాలోని పుస్తకాల మీద నొక్కాలి.', 'Her diary tells you which of the two rows you need. Tap the books on the shelf in that order.'])],
  diary: [['ఆమె డైరీలో ఒక పేజీ', 'A page from her diary'], note(
    `<p class="dim">పైన ఉన్న పేరు ఎవరో చెరిపేశారు.</p>
<p>నన్ను ఈ గదిలో పెట్టి తాళం వేసిన రాత్రి పౌర్ణమి. కిటికీలోంచి నిండు చంద్రుడు కనిపించాడు.</p>
<p>ఆ రాత్రి నుంచి చంద్రుడు రోజు రోజుకీ తగ్గిపోతున్నాడు. నాలాగే.</p>
<p>ఈ రాత్రి అమావాస్య. ఆకాశంలో చంద్రుడు లేడు. రేపు మేస్త్రిని పిలిపిస్తున్నారట. ఎందుకో నాకు తెలుసు.</p>
<p><em>ఇన్ని రోజుల్లో ఐదు రాత్రులు చంద్రుణ్ణి చూశాను. ఆ ఐదు బొమ్మలూ ఈ గదిలోని పుస్తకాల మీద ఉన్నాయి.</em></p>`,
    `<p class="dim">Someone has scratched out the name at the top.</p>
<p>The night they locked me in this room was a full moon. I could see all of it through the window.</p>
<p>Since that night the moon has been shrinking, day after day. So have I.</p>
<p>Tonight is the new moon. The sky is empty. They are sending for the mason tomorrow. I know why.</p>
<p><em>In all these days I looked at the moon on five nights. Those five moons are on the books in this room.</em></p>`,
    ['పౌర్ణమి పుస్తకంతో మొదలుపెట్టు. చంద్రుడు తగ్గుతూ అమావాస్య అయ్యే వరకు, వరుసగా ఐదు పుస్తకాల మీద నొక్కు.', 'Start with the full moon book. Tap five books in order, as the moon shrinks until it is gone.'])],
  letter: [['ఆమె రాసిన ఉత్తరం', 'A letter she wrote'], [
    `<div class="cold"><p>కాగితం మీద అక్షరాలు ఏవీ కనిపించడం లేదు. కానీ నిమ్మకాయ వాసన వస్తోంది.</p>${box('నిమ్మరసంతో రాసిన అక్షరాలు వేడి తగిలితే కనిపిస్తాయి. వెలుగుతున్న కొవ్వొత్తి మంట దగ్గర ఈ కాగితాన్ని పట్టు.', '')[0]}</div>
<div class="hid"><p>ఈ ఇంటికి వచ్చిన రోజు, <b>కంటికి కనిపించనిది</b> ఒకటి నా చీర కొంగుని ఎగరేసింది.</p><p>ఏడాది తిరగకుండానే, <b>నా కళ్ళలోంచి</b> ఒకటి ఆగకుండా కారింది.</p><p>వాళ్ళు నా పుస్తకాలన్నీ ఒకదానిలో వేశారు. అది <b>వాటిని తినేస్తుంటే</b>, ఆ వెలుగులో చూస్తూ ఉండిపోయాను.</p><p>చివరికి నన్ను ఒకదానితో కప్పేశారు. అది ఇంకా <b>నా గోళ్ళలో</b> ఉంది.</p><p>ఇప్పుడు నాకు మిగిలింది ఒక్కటే. దానికి <b>గోడలు లేవు</b>, అంతు లేదు.</p><p>ఇట్లు,<br><span class="sig">నీ</span> <em>(మిగతా పేరు కాలిపోయింది)</em></p>${box('ఐదు మాటలూ పంచభూతాల గురించే: నేల, నీరు, నిప్పు, గాలి, ఆకాశం. ఏ మాట దేని గురించో కనుక్కో. పూజగదిలో ఐదు దీపాలని ఇదే వరుసలో వెలిగించు. ఆమె పేరులో మొదటి అక్షరం కూడా దొరికింది: నీ.', '')[0]}</div>`,
    `<div class="cold"><p>There are no words to be seen on the paper. But it smells of lemon.</p>${box('', 'Words written in lemon juice appear when they are warmed. Hold this paper near the flame of a lit candle.')[1]}</div>
<div class="hid"><p>The day I came to this house, something <b>no eye can see</b> lifted the end of my saree.</p><p>Before a year was out, something ran <b>from my eyes</b> without stopping.</p><p>They threw all my books into it. While it <b>ate them</b>, I stood and watched by its light.</p><p>In the end they covered me with it. It is still <b>under my nails</b>.</p><p>Only one thing is left to me now. It has <b>no walls</b> and no end.</p><p>Yours,<br><span class="sig">నీ</span> <em>(the rest of the name is burnt away)</em></p>${box('', 'The five lines are about the five elements: earth, water, fire, air, sky. Work out which line is which. Light the five lamps in the prayer room in this same order. You also have the first letter of her name: నీ (Nee).')[1]}</div>`]],
  leaf: [['తాళపత్రం: ఐదు గుర్తులు', 'Palm leaf: five signs'], note(
    `<p>ప్రతి దీపం మీద ఒక గుర్తు ఉంటుంది. ఆ గుర్తుల అర్థం ఇది.</p>${signs([['earth', 'నాలుగు మూలలు: అన్నిటినీ మోసేది'], ['water', 'అర్ధచంద్రం: పల్లానికి పారేది'], ['fire', 'మూడు కోణాలు: ముట్టుకున్నదాన్ని కాల్చేది'], ['air', 'ఆరు కోణాలు: ఒక చోట నిలబడనిది'], ['ether', 'ఒక చుక్క: అన్నిటినీ తనలో ఉంచుకునేది']])}`,
    `<p>Every lamp carries a sign. This is what the signs mean.</p>${signs([['earth', 'Four corners: carries everything'], ['water', 'Half moon: always runs downhill'], ['fire', 'Three points: burns what it touches'], ['air', 'Six corners: never stands still'], ['ether', 'One dot: holds all the others inside it']])}`,
    ['ఉత్తరం ఏ వరుసలో చెప్పిందో, ఆ వరుసలోనే దీపాలు వెలిగించు. ఐదూ వెలిగించాక వరుస తప్పయితే అన్నీ ఆరిపోతాయి.', 'Light the lamps in the order the letter gives. If the order is wrong, they all go out.'])],
  mirrorNote: [['అద్దం అంచు మీద రాసిన మాట', 'Words on the edge of the mirror'], note(
    `<p>ఈ ఇంట్లో అబద్ధం చెప్పనిది ఈ అద్దం ఒక్కటే.</p><p>కానీ ఇది కుడిని ఎడమగా, ఎడమని కుడిగా చూపిస్తుంది.</p>`,
    `<p>This mirror is the only thing in the house that does not lie.</p><p>But it shows right as left, and left as right.</p>`,
    ['నీ వెనక గోడ మీద నాలుగు అంకెలు ఉన్నాయి. అవి అద్దంలో మాత్రమే, తిరగబడి కనిపిస్తాయి. అద్దంలో కుడి నుంచి ఎడమకి ఒక్కో అంకె చూడు. అది ఏ అంకో కింద చూసి, బీరువా తాళంలో ఎడమ నుంచి వరుసగా పెట్టు.' + digits(1), 'There are four digits on the wall behind you. They show only in the mirror, and each one is flipped. Go from right to left in the glass, find the real digit for each below, and set them on the wardrobe lock.' + digits(0)])],
  last: [['బీరువాలో దొరికిన చీటీ', 'A slip found in the wardrobe'], note(
    `<p>నా పేరులో మూడు అక్షరాలు నీకు వెలుగులో దొరికాయి.</p><p>ఆఖరి అక్షరం వెలుగులో కనిపించదు. పెద్ద హాల్లో, మా కుటుంబం చిత్రాలకి ఎదురుగా ఉన్న గోడ మీద రాశాను.</p>`,
    `<p>You found three letters of my name by light.</p><p>The last one cannot be seen by light. I wrote it in the great hall, on the wall across from our family portraits.</p>`,
    ['హాల్లోకి వెళ్ళి టార్చ్, కొవ్వొత్తి రెండూ ఆపెయ్. చిత్రాలకి ఎదురు గోడ వైపు చూస్తూ కదలకుండా ఉండు.', 'Go to the hall and put out both the torch and the candle. Face the wall across from the portraits and stay still.'])],
  song: [['గోడ మీద గీసిన జోలపాట', 'A lullaby scratched into the wall'], note(
    `<p>నన్ను నిద్రపుచ్చడానికి అమ్మ పాడిన పాట ఇది. ఆఖరి వరుస మాత్రం నేను రాశాను.</p><ul class="song">${SONG.map((s, i) => `<li><i>${'•'.repeat(i + 1)}</i>${s}</li>`).join('')}</ul><p>ఆకాశం రంగు, నా పొడుగాటి జడ: నా పేరుకి అర్థం కూడా అదే.</p>`,
    `<p>My mother sang this to put me to sleep. Only the last line is mine.</p><ul class="song">${[['నీ·లి ఆ·కా·శం', 'The blue sky has gone black'], ['నె·ల·వం·క', 'The crescent moon hid in the clouds'], ['తొ·లి·వే·కు·వ', 'The first dawn has not come yet'], ['యు·వ·రా·ణి', 'The princess fell asleep inside the wall']].map(([s, e], i) => `<li><i>${'•'.repeat(i + 1)}</i>${s} … <small>${e}</small></li>`).join('')}</ul><p>The colour of the sky, and my long braid. That is also what my name means.</p>`,
    ['పాటలో ఆమె పేరు దాగి ఉంది. ఒక చుక్క ఉన్న వరుసలో ఒకటో అక్షరం తీసుకో. రెండు చుక్కలు ఉంటే రెండో అక్షరం. ఇలా నాలుగు అక్షరాలు కలుపు. రాతి చక్రాల మీద కూడా అవే చుక్కలు ఉన్నాయి.', 'Her name is hidden in the song. In the line with one dot, take the first letter. In the line with two dots, the second. Join all four. The stone wheels carry the same dots.'])],
};

// Hints: two steps per puzzle.
export const HINTS = {
  match: [['చీకట్లో వెతకాలి. పాత ఇళ్ళలో అగ్గిపెట్టె డ్రాయర్‌లోనే ఉంటుంది.', 'Search the dark. Old houses keep matches in a drawer.']],
  clock: [['వంటమనిషి, కాపలా, మేస్త్రి చెప్పింది నిజం. రాయుడి మాట నమ్మకు.', 'The cook, the watchman and the mason told the truth. Do not believe Rayudu.'], ['పన్నెండున్నర దాటాక, ఒంటిగంట లోపు. రెండు ముళ్ళూ ఒకే గీతలోకి వచ్చే వరకు తిప్పు.', 'After half past twelve, before one. Turn until both hands make one line.'], ['పన్నెండు గంటల ముప్పై మూడు నిమిషాలు. చిన్న ముల్లు పన్నెండు దాటి, పెద్ద ముల్లు ఆరు దాటి కొంచెం.', 'Twelve thirty-three. The short hand just past twelve, the long hand just past six.']],
  books: [['డైరీ పౌర్ణమితో మొదలై అమావాస్యతో ముగుస్తుంది.', 'The diary begins with a full moon and ends with none.'], ['నిండు చంద్రుడి తర్వాత వెలుగు ఎడమవైపే మిగలాలి: నిండు, ముప్పావు, సగం, సన్నని నెలవంక, చీకటి.', 'After the full moon the light must stay on the left: full, three quarters, half, sliver, dark.']],
  heat: [['నిమ్మరసంతో రాసిన అక్షరాలు వేడికి గోధుమరంగులోకి మారతాయి.', 'Words written in lemon juice turn brown with heat.'], ['ముందు కొవ్వొత్తి వెలిగించు. తర్వాత "ఆధారాలు" నొక్కి, ఉత్తరం కింద ఉన్న బటన్ నొక్కు.', 'Light the candle first. Then press "Clues" and press the button under the letter.']],
  lamps: [['చీర కొంగుని ఎగరేసింది గాలి. కళ్ళలోంచి కారింది నీరు. మిగతా మూడూ అలాగే ఆలోచించు. గుర్తులు తాళపత్రంలో ఉన్నాయి.', 'What lifted the saree was air. What ran from her eyes was water. Work out the other three the same way. The signs are on the palm leaf.'], ['ఆరు కోణాలు, అర్ధచంద్రం, మూడు కోణాలు, నాలుగు మూలలు, ఒక చుక్క.', 'Six points, half moon, triangle, square, dot.']],
  mirror: [['అద్దం ముందు నిలబడి, నీ వెనక గోడని అద్దంలోనే చూడు.', 'Stand before the mirror and read the wall behind you in the glass only.'], ['అద్దంలో అంకెలు, వాటి వరుస రెండూ తిరగబడి ఉంటాయి. ఏది ఏ అంకో "ఆధారాలు"లో ఉన్న కాగితంలో చూడు.', 'In the glass the digits and their order are both reversed. The paper under "Clues" shows which is which.'], ['తాళం అంకెలు ఇవే: {CODE}.', 'The digits of the lock are {CODE}.']],
  dark: [['హాల్లో టార్చ్, కొవ్వొత్తి రెండూ ఆపేసి, కదలకుండా ఉండు.', 'In the hall, put out every light and stay still.'], ['టార్చ్, కొవ్వొత్తి రెండూ ఆపి, చిత్రాలకి ఎదురు గోడ వైపు చూడు. ఊపిరి వినిపిస్తే భయపడకు.', 'Torch and candle both off. Face the wall across from the portraits. Do not mind the breathing.']],
  cellar: [['పిడి బీరువాలో దొరికింది. ఇనుప తలుపు హాల్ చివర ఉంది.', 'The handle was in the wardrobe. The iron door is at the end of the hall.']],
  wheels: [['మొదటి వరుసలో ఒకటో అక్షరం. రెండో వరుసలో రెండో అక్షరం. మిగతా రెండు వరుసలూ అలాగే చూడు.', 'The first letter of line one. The second letter of line two. Read the other two lines the same way.'], ['ఆకాశం రంగు నీలం. జడని వేణి అని కూడా అంటారు. రెండూ కలిపి చూడు.', 'The colour of the sky is neela. A braid is also called veni. Put the two together.'], ['చక్రాల మీద వరుసగా పెట్టు: నీ, ల, వే, ణి.', 'Set the wheels in order: నీ, ల, వే, ణి.']],
};
export const PORTRAITS = [
  { te: 'భూపతి రాయుడు', en: 'Bhupathi Rayudu', y: '1888 – 1949' }, { te: 'రాజ్యలక్ష్మి', en: 'Rajyalakshmi', y: '1894 – 1931' },
  { te: 'వీరేంద్ర', en: 'Veerendra', y: '1915 – 1949' }, { te: '▒▒▒▒', en: '▒▒▒▒', y: '1927 – 1949' }];
export const DIG = [...'౦౧౨౩౪౫౬౭౮౯'];
