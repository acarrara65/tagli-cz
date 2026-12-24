// Dati dei tagli: nome italiano, nome ceco, sinonimi cechi (senza accenti),
// posizione dell'etichetta sul disegno (coordinate dell'immagine 1210x720)
// e usi culinari in italiano.
window.CUTS = [
  {
    id: 'collo', it: 'Collo', cz: 'Krk',
    alias: ['krk', 'krkovice hovezi', 'hovezi krk'],
    label: { x: 300, y: 205, lines: ['COLLO'], inside: true },
    path: 'M314 102 L290 102 L279 123 L261 143 L265 162 L252 174 L253 203 L247 211 L246 243 L258 255 L253 292 L274 328 L283 336 L289 336 L289 329 L281 315 L280 305 L286 297 L296 295 L302 286 L318 285 L351 216 L362 173 L364 144 L360 116Z',
    uses: ['Brasato e stufato', 'Bollito e brodo', 'Gulasch', 'Macinato per ragù e hamburger'],
    note: 'Taglio economico, ricco di tessuto connettivo: vuole cotture lunghe e lente.'
  },
  {
    id: 'reale', it: 'Reale / Sottospalla', cz: 'Podplečí (Pero)',
    alias: ['podpleci', 'pero', 'hovezi podpleci', 'chuck'],
    label: { x: 468, y: 40, lines: ['REALE /', 'SOTTOSPALLA'] },
    path: 'M476 122 L435 114 L368 117 L369 160 L366 182 L359 209 L335 263 L335 269 L341 269 L358 249 L375 236 L405 225 L423 225 L438 229 L455 239 L470 255 L477 254 L487 207 L489 167 L486 145Z',
    uses: ['Brasato e arrosto lento', 'Bollito', 'Gulasch e spezzatino', 'Bistecca in padella (fette sottili)'],
    note: 'Saporito e leggermente marezzato; ottimo per piatti in umido.'
  },
  {
    id: 'spalla', it: 'Spalla', cz: 'Plec',
    alias: ['plec', 'hovezi plec', 'loupana plec', 'plec bez kosti', 'flat iron'],
    label: { x: 405, y: 325, lines: ['SPALLA'], inside: true },
    path: 'M389 235 L369 246 L352 262 L330 299 L324 333 L332 373 L345 393 L358 393 L364 398 L367 411 L404 407 L457 420 L463 407 L473 402 L474 384 L485 350 L486 314 L479 281 L467 258 L445 238 L420 230Z',
    uses: ['Arrosto', 'Brasato', 'Bollito', 'Spezzatino', 'Involtini (ptáčky)'],
    note: 'Taglio versatile; il "fesone di spalla" è adatto anche a fettine.'
  },
  {
    id: 'costata', it: 'Costata', cz: 'Vysoký roštěnec',
    alias: ['vysoky rostenec', 'rostenec vysoky', 'vysoka rostena', 'ribeye', 'rib eye', 'entrecote', 'tomahawk'],
    label: { x: 565, y: 215, lines: ['COSTATA'], sub: '(Rib / Ribeye)', inside: true },
    path: 'M486 124 L486 131 L492 141 L494 196 L480 270 L492 314 L639 306 L644 264 L643 219 L637 181 L623 138 L619 134Z',
    uses: ['Alla griglia', 'In padella (ribeye, costata spessa)', 'Arrosto al forno'],
    note: 'Molto marezzata e tenera: cottura veloce, al sangue o media.'
  },
  {
    id: 'lombata', it: 'Lombata / Controfiletto', cz: 'Nízký roštěnec (Roštěná)',
    alias: ['nizky rostenec', 'rostenec nizky', 'rostena', 'nizka rostena', 'hovezi rostena', 'striploin', 'sirloin', 'roastbeef', 'rostbif'],
    label: { x: 690, y: 40, lines: ['LOMBATA /', 'CONTROFILETTO'] },
    path: 'M629 134 L801 125 L816 124 L818 221 L812 232 L808 280 L800 324 L738 311 L648 307 L648 213 Z',
    uses: ['Alla griglia', 'In padella', 'Roastbeef', 'Tagliata', 'Controfiletto / entrecôte'],
    note: 'Tenera e saporita: cotture brevi ad alta temperatura.'
  },
  {
    id: 'filetto', it: 'Filetto', cz: 'Svíčková',
    alias: ['svickova', 'svickova pecene', 'hovezi svickova', 'biftek', 'bifteky', 'tenderloin', 'chateaubriand'],
    label: { x: 872, y: 62, lines: ['FILETTO'] },
    path: 'M821 209 L811 218 L764 224 L725 225 L695 223 L668 214 L668 207 L675 202 L701 192 L723 187 L790 176 L815 177 L821 181Z',
    uses: ['Medaglioni in padella o alla griglia', 'Crudo: tartare e carpaccio', 'Arrosto intero (filetto al forno, Wellington)'],
    note: 'Il taglio più tenero e pregiato. Attenzione: il piatto ceco "svíčková na smetaně" usa spesso altri tagli (fesa/kýta).'
  },
  {
    id: 'scamone', it: 'Scamone', cz: 'Květová špička',
    alias: ['kvetova spicka', 'spicka', 'hovezi spicka', 'rump', 'rumpsteak', 'picanha'],
    label: { x: 1045, y: 48, lines: ['SCAMONE'], sub: '(Rump)' },
    path: 'M816 124 L825 171 L841 180 L848 190 L845 204 L825 219 L825 230 L866 229 L910 223 L979 202 L1005 197 L1017 203 L1024 225 L1033 223 L1027 188 L1015 161 L1001 143 L979 128 L958 122 L933 123 L880 116 L862 116Z',
    uses: ['Alla griglia (rumpsteak, picanha)', 'Arrosto', 'Carpaccio e tagliata'],
    note: 'Magro e saporito, ottimo rapporto qualità/prezzo per bistecche.'
  },
  {
    id: 'fesa', it: 'Fesa / Sottofesa (Coscia)', cz: 'Kýta (Vrchní / Spodní šál)',
    alias: ['kyta', 'hovezi kyta', 'sal'],
    label: { x: 880, y: 290, lines: ['FESA /', 'SOTTOFESA'], sub: '(Coscia)', inside: true },
    path: 'M818 236 L901 230 L961 216 L959 248 L951 271 L950 311 L945 322 L951 353 L934 383 L929 409 L900 414 L875 427 L864 426 L869 407 L846 387 L833 387 L825 368 L813 354 L806 327 L800 319 L812 280Z',
    uses: ['In padella: scaloppine e cotolette', 'Arrosto', 'Brasato', 'Involtini', 'Svíčková na smetaně (piatto ceco)'],
    note: 'Magra: la fesa è più tenera, la sottofesa è più adatta a cotture lunghe.'
  },
  {
    id: 'noce', it: 'Noce', cz: 'Ořech / Předkýtí',
    alias: ['orech', 'predkyti', 'hovezi orech', 'kyta orech'],
    label: { x: 1115, y: 340, lines: ['NOCE'] },
    path: 'M1005 211 L1008 246 L1005 301 L982 353 L977 361 L970 361 L952 337 L950 330 L955 269 L968 213 L981 207 L1001 205Z',
    uses: ['Arrosto', 'Brasato', 'Fettine in padella', 'Spezzatino', 'Carpaccio e tartare'],
    note: 'Magra e compatta, molto versatile.'
  },
  {
    id: 'girello', it: 'Girello', cz: 'Váleček',
    alias: ['valecek', 'hovezi valecek'],
    label: { x: 1120, y: 447, lines: ['GIRELLO'] },
    path: 'M971 369 L971 384 L965 407 L952 412 L938 412 L935 409 L935 400 L946 366 L953 355 L960 355Z',
    uses: ['Arrosto (roastbeef)', 'Bollito freddo, manzo tonnato', 'Fettine', 'Carpaccio'],
    note: 'Forma cilindrica, molto magro: si affetta bene a freddo.'
  },
  {
    id: 'geretto_post', it: 'Geretto posteriore / Stinco', cz: 'Zadní kližka',
    alias: ['zadni klizka', 'klizka zadni', 'klizka'],
    label: { x: 1112, y: 560, lines: ['GERETTO', 'POSTERIORE', '/ STINCO'] },
    path: 'M910 417 L965 416 L974 482 L968 494 L951 505 L939 506 L899 472 L886 433 L886 427Z',
    uses: ['Ossobuco', 'Spezzatino', 'Gulasch e cotture lunghe', 'Bollito e brodo'],
    note: 'Ricco di collagene: diventa morbidissimo dopo ore di cottura.'
  },
  {
    id: 'geretto_ant', it: 'Geretto anteriore / Stinco', cz: 'Přední kližka',
    alias: ['predni klizka', 'klizka predni', 'klizka'],
    label: { x: 205, y: 578, lines: ['GERETTO ANTERIORE', '/ STINCO'] },
    path: 'M385 413 L408 413 L451 425 L456 429 L454 452 L431 495 L408 496 L382 490 L378 484 L366 437 L367 420Z',
    uses: ['Spezzatino', 'Gulasch', 'Bollito', 'Brodo ricco di collagene'],
    note: 'Come il geretto posteriore, ideale per cotture lente.'
  },
  {
    id: 'punta', it: 'Punta di petto / Petto', cz: 'Hrudí',
    alias: ['hrudi', 'hrud', 'hovezi hrudi', 'hrudni', 'brisket'],
    label: { x: 150, y: 455, lines: ['PUNTA DI PETTO', '/ PETTO'] },
    path: 'M262 300 L330 302 L352 360 L362 420 L368 472 L330 468 L295 445 L268 400 L258 350Z',
    uses: ['Bollito (bollito misto)', 'Brodo', 'Brasato lento', 'Barbecue (brisket)'],
    note: 'Grasso e gelatinoso: perfetto per il bollito; in Cechia è classico per il brodo (vývar).'
  },
  {
    id: 'biancostato', it: 'Biancostato / Costine', cz: 'Vysoké žebro / Žebra',
    alias: ['vysoke zebro', 'zebro', 'zebra', 'hovezi zebro', 'hovezi zebra', 'short ribs', 'zebirko'],
    label: { x: 595, y: 548, lines: ['BIANCOSTATO', '/ COSTINE'] },
    path: 'M638 314 L604 313 L494 320 L489 366 L495 374 L492 412 L528 432 L613 438 L631 384 L637 345Z',
    uses: ['Bollito', 'Brodo', 'Brasato lento (short ribs)', 'Barbecue e griglia lenta'],
    note: 'Con osso e grasso: molto saporito nelle cotture lunghe.'
  },
  {
    id: 'pancia', it: 'Pancia / Bavetta', cz: 'Pupek / Bok',
    alias: ['pupek', 'bok', 'hovezi pupek', 'hovezi bok', 'flank', 'flank steak', 'bavetta'],
    label: { x: 765, y: 535, lines: ['PANCIA /', 'BAVETTA'] },
    path: 'M647 313 L637 382 L622 432 L622 440 L641 441 L647 449 L647 462 L651 464 L691 465 L726 458 L729 441 L735 436 L745 435 L779 400 L779 387 L789 377 L789 368 L800 340 L799 330 L771 322 L733 316Z',
    uses: ['Alla griglia (flank steak, bavetta)', 'Bollito', 'Brasato lento', 'Rotolo ripieno', 'Macinato'],
    note: 'La bavetta va cotta veloce e tagliata contro fibra; il resto della pancia vuole cotture lunghe.'
  },
  {
    id: 'coda', it: 'Coda', cz: 'Oháňka',
    alias: ['ohanka', 'hovezi ohanka', 'oxtail'],
    label: { x: 1112, y: 204, lines: ['CODA'] },
    stroke: 'M960 140 Q1022 150 1028 235 L1034 340 L1042 420 L1046 480',
    uses: ['Coda alla vaccinara (stufato in umido)', 'Brodo ricco (vývar)', 'Bollito'],
    note: 'Molto gelatinosa: cottura di almeno 3 ore.'
  }
];

// Parole generiche da ignorare nelle etichette ceche
window.STOPWORDS = ['hovezi', 'maso', 'bez', 'kosti', 's', 'kosti', 'chlazene', 'chlazena', 'chlazeny',
  'cerstve', 'cerstva', 'balene', 'kg', 'g', 'cca', 'na', 'a', 'z', 've', 'vakuove', 'vakuu', 'plat', 'platky',
  'kus', 'kusy', 'mlade', 'mladeho', 'byka', 'byk', 'vyzrale', 'vyzralo', 'premium', 'tesco', 'albert', 'lidl', 'kaufland', 'billa', 'globus', 'penny'];

// Zone extra del disegno senza etichetta (testa: guancia, lingua)
window.EXTRA_AREAS = {
  testa: 'M175 180 C215 180 238 210 236 240 C234 272 210 292 178 292 C140 292 118 268 120 238 C122 205 142 180 175 180Z'
};

// Dettagli dell'etichetta, tradotti e mostrati sotto il nome
window.MODIFIERS = [
  { a: ['s kosti', 's kosti'], it: 'con osso' },
  { a: ['bez kosti', 'vykostene', 'vykostena'], it: 'disossato' },
  { a: ['mlete', 'mleta', 'mlety'], it: 'macinato' },
  { a: ['platky', 'platek', 'platkovane'], it: 'a fette' },
  { a: ['kostky', 'kostka', 'na kostky'], it: 'a cubetti' },
  { a: ['teleci', 'telete'], it: 'di vitello' },
  { a: ['vyzrale', 'vyzrala', 'dry aged', 'zrale'], it: 'frollato' },
  { a: ['chlazene', 'chlazena', 'chlazeny'], it: 'fresco (refrigerato)' },
  { a: ['mrazene', 'mrazena', 'zmrazene'], it: 'surgelato' },
  { a: ['marinovane', 'marinovana', 'v marinade'], it: 'marinato' },
  { a: ['uzene', 'uzena', 'uzeny'], it: 'affumicato' },
  { a: ['vakuove', 'vakuu', 've vakuu'], it: 'sottovuoto' },
  { a: ['bio'], it: 'biologico' },
  { a: ['angus', 'black angus'], it: 'razza Angus' },
  { a: ['wagyu'], it: 'razza Wagyu' }
];

const FRONT = ['collo', 'reale', 'spalla', 'punta', 'biancostato', 'geretto_ant'];
const HIND = ['lombata', 'filetto', 'scamone', 'fesa', 'noce', 'girello', 'geretto_post'];

// Sottotipi e voci che non coincidono con un solo nome sul disegno.
// it = traduzione italiana esatta; ids = zona approssimativa sul disegno.
window.SPECIAL = [
  // --- quarti e tagli generici ---
  { alias: ['predni', 'hovezi predni', 'predni maso', 'predni hovezi', 'predni ctvrt'], ids: FRONT,
    it: 'Manzo, quarto anteriore', cz: 'Hovězí přední (bez kosti = senza osso)',
    uses: ['Brodo e bollito', 'Gulasch e spezzatino', 'Brasato', 'Macinato'],
    note: 'Carne della parte davanti (collo, spalla, petto, costine): economica, da cotture lunghe. Con osso è ideale per il brodo.' },
  { alias: ['predni s kosti', 'hovezi predni s kosti', 'predni maso s kosti', 'hovezi predni maso s kosti'], ids: ['biancostato', 'punta'],
    it: 'Manzo, quarto anteriore con osso (di solito biancostato / punta di petto)', cz: 'Hovězí přední s kostí',
    uses: ['Brodo e bollito', 'Brasato lento', 'Gulasch e ragù', 'Salse ceche (omáčky)'],
    note: 'L’etichetta ceca dice solo "parte anteriore con osso": di solito sono pezzi di costine (biancostato) e petto, a volte di collo o spalla. L’osso dà collagene: ottimo per brodo e cotture lunghe.' },
  { alias: ['zadni', 'hovezi zadni', 'zadni maso', 'zadni hovezi', 'zadni ctvrt'], ids: HIND,
    it: 'Manzo, quarto posteriore', cz: 'Hovězí zadní',
    uses: ['Arrosto', 'Fettine e scaloppine', 'Brasato', 'Svíčková na smetaně'],
    note: 'Carne della parte posteriore (coscia, lombo): più magra e pregiata del quarto anteriore.' },
  { alias: ['polevkove', 'polevkova', 'na polevku', 'vyvar', 'polevkove maso', 'polevkova kost', 'polevkove kosti', 'kosti'], ids: ['punta', 'biancostato', 'coda'],
    it: 'Carne e ossa da brodo', cz: 'Polévkové maso / kosti',
    uses: ['Brodo', 'Bollito'], note: 'Tagli con osso, grasso e collagene: petto, costine, coda.' },
  { alias: ['morkova kost', 'morkove kosti', 'morek', 'kost s morkem'], ids: ['geretto_ant', 'geretto_post'],
    it: 'Osso con midollo', cz: 'Morková kost',
    uses: ['Brodo ricco', 'Midollo al forno su pane tostato', 'Risotto alla milanese (midollo)'],
    note: 'Viene dalla gamba (stinco).' },
  { alias: ['klizka s kosti', 'ossobuco', 'osso buco', 'hovezi plátky s kosti'], ids: ['geretto_ant', 'geretto_post'],
    it: 'Ossobuco (stinco con osso, a fette)', cz: 'Kližka s kostí',
    uses: ['Ossobuco alla milanese', 'Brasato', 'Brodo'], note: 'Fette di geretto con l’osso e il midollo al centro.' },
  { alias: ['mlete', 'mleta', 'mlete maso', 'mlete hovezi', 'hovezi mlete', 'hamburger', 'burger', 'burgery', 'mlete hovezi maso'], ids: ['collo', 'spalla', 'pancia'],
    it: 'Macinato di manzo', cz: 'Mleté hovězí maso',
    uses: ['Ragù e bolognese', 'Hamburger e polpette', 'Polpettone', 'Lasagne'],
    note: 'Il macinato viene di solito da collo, spalla e pancia.' },
  { alias: ['mlete smisene', 'mlete michane', 'mlete veprove hovezi', 'mlete hovezi veprove', 'mlete masto smisene'], ids: ['collo', 'spalla', 'pancia'],
    it: 'Macinato misto manzo e maiale', cz: 'Mleté míchané (vepřové-hovězí)',
    uses: ['Polpette', 'Ragù', 'Ripieni', 'Sekaná (polpettone ceco)'], note: '' },
  { alias: ['gulas', 'gulasove', 'gulasova', 'na gulas', 'gulasove maso'], ids: ['geretto_ant', 'geretto_post', 'collo', 'spalla'],
    it: 'Carne per gulasch / spezzatino', cz: 'Gulášové maso',
    uses: ['Gulasch', 'Spezzatino', 'Stufato'], note: 'Pezzi da cottura lunga, di solito geretto (kližka), collo o spalla.' },
  { alias: ['kostky', 'hovezi kostky', 'na kostky', 'kostka'], ids: ['spalla', 'collo', 'fesa'],
    it: 'Spezzatino (carne a cubetti)', cz: 'Hovězí kostky',
    uses: ['Spezzatino', 'Gulasch', 'Spiedini (se da coscia)'], note: '' },
  { alias: ['na svickovou', 'maso na svickovou', 'svickova na smetane'], ids: ['fesa', 'girello', 'noce'],
    it: 'Carne per svíčková (fesa/girello)', cz: 'Maso na svíčkovou',
    uses: ['Svíčková na smetaně (arrosto marinato con salsa di verdure e panna)', 'Arrosto', 'Brasato'],
    note: 'Nonostante il nome, di solito non è il filetto ma la coscia (vrchní šál, váleček).' },
  { alias: ['rizky', 'na rizky', 'hovezi rizky', 'platky', 'hovezi platky'], ids: ['fesa', 'noce'],
    it: 'Fettine / scaloppine di manzo', cz: 'Hovězí řízky / plátky',
    uses: ['In padella', 'Cotolette e scaloppine', 'Involtini (ptáčky)', 'Pizzaiola'], note: 'Di solito dalla coscia (fesa o noce).' },
  { alias: ['roštěnky', 'rostenky', 'na rostenou', 'znojemska', 'znojemska rostena'], ids: ['lombata', 'costata'],
    it: 'Fette di controfiletto', cz: 'Roštěnky',
    uses: ['Znojemská roštěná (in umido con cetrioli)', 'In padella', 'Alla griglia'], note: '' },
  { alias: ['tatarak', 'tatarsky biftek', 'tatarsky', 'tartare'], ids: ['filetto', 'fesa'],
    it: 'Battuta per tartare', cz: 'Tatarský biftek',
    uses: ['Tartare (crudo)', 'Su pane fritto con aglio (alla ceca)'], note: 'Si consuma cruda: rispetta la data di scadenza.' },
  { alias: ['carpaccio'], ids: ['filetto', 'girello', 'noce'],
    it: 'Carpaccio', cz: 'Carpaccio', uses: ['Crudo con olio, limone e grana'], note: '' },
  { generic: true, alias: ['steak', 'steaky', 'hovezi steak'], ids: ['costata', 'lombata', 'filetto', 'scamone'],
    it: 'Bistecca', cz: 'Steak', uses: ['Alla griglia', 'In padella'],
    note: 'Se l’etichetta non dice di più, controlla il nome del taglio accanto a "steak".' },
  // --- bistecche specifiche ---
  { alias: ['t bone', 'tbone', 't bone steak', 'porterhouse'], ids: ['lombata', 'filetto'],
    it: 'Bistecca alla fiorentina (T-bone)', cz: 'T-bone steak',
    uses: ['Alla griglia, al sangue', 'Fiorentina'], note: 'Lombata con osso a T e una parte di filetto.' },
  { alias: ['tomahawk', 'tomahawk steak', 'vysoky rostenec s kosti', 'rib steak s kosti', 'cote de boeuf'], ids: ['costata'],
    it: 'Costata con osso (Tomahawk / Côte de bœuf)', cz: 'Vysoký roštěnec s kostí',
    uses: ['Alla griglia', 'Al forno dopo rosolatura'], note: '' },
  { alias: ['nizky rostenec s kosti', 'rostena s kosti', 'club steak'], ids: ['lombata'],
    it: 'Controfiletto con osso (costata di lombata)', cz: 'Nízký roštěnec s kostí',
    uses: ['Alla griglia', 'In padella'], note: '' },
  { alias: ['flat iron', 'flatiron', 'plocha plec', 'flat iron steak'], ids: ['spalla'],
    it: 'Flat iron (copertina di spalla)', cz: 'Flat iron steak (plec)',
    uses: ['Alla griglia', 'In padella, al sangue'], note: 'Taglio tenero della spalla, da tagliare contro fibra.' },
  { alias: ['steak z plece', 'steak plec', 'plec steak', 'steaky z plece'], ids: ['spalla'],
    it: 'Bistecca di spalla', cz: 'Steak z plece',
    uses: ['In padella o alla griglia, al sangue o media', 'Tagliata contro fibra', 'Se resta duro: brasato'],
    note: 'L’etichetta dice solo "steak dalla spalla": può essere il flat iron (la parte più tenera) oppure una parte più dura della spalla.' },
  { alias: ['falesna svickova', 'falesna'], ids: ['spalla'],
    it: 'Girello di spalla (fusello)', cz: 'Falešná svíčková',
    uses: ['Brasato', 'Arrosto', 'Bollito'], note: '"Falso filetto": ha la forma del filetto ma viene dalla spalla.' },
  { alias: ['kulata plec', 'loupana plec'], ids: ['spalla'],
    it: 'Spalla (polpa di spalla)', cz: 'Loupaná / kulatá plec', uses: ['Arrosto', 'Brasato', 'Spezzatino'], note: '' },
  { alias: ['hrudni spicka', 'spicka hrudi', 'hrudi s kosti', 'hrud s kosti'], ids: ['punta'],
    it: 'Punta di petto (con osso se indicato)', cz: 'Hrudí / hrudní špička',
    uses: ['Bollito misto', 'Brodo', 'Brisket al barbecue'], note: '' },
  { alias: ['kytova spicka', 'picanha', 'spicka kyty'], ids: ['scamone'],
    it: 'Codone / punta di scamone (picanha)', cz: 'Kýtová špička',
    uses: ['Alla griglia a fette spesse', 'Arrosto'], note: 'Con la sua copertura di grasso: non toglierla prima di cuocere.' },
  { alias: ['vrchni sal'], ids: ['fesa'], it: 'Fesa', cz: 'Vrchní šál',
    uses: ['Scaloppine e cotolette', 'Arrosto', 'Carpaccio', 'Svíčková na smetaně'], note: 'La parte più tenera della coscia.' },
  { alias: ['spodni sal'], ids: ['fesa'], it: 'Sottofesa (controgirello)', cz: 'Spodní šál',
    uses: ['Brasato', 'Arrosto lento', 'Involtini', 'Spezzatino'], note: 'Più fibrosa della fesa: meglio cotture lunghe.' },
  { alias: ['branice', 'skirt', 'skirt steak'], ids: ['pancia'], it: 'Diaframma (skirt)', cz: 'Bránice',
    uses: ['Alla griglia veloce', 'Fajitas', 'Tagliata'], note: 'Tagliare sottile contro fibra.' },
  { alias: ['onglet', 'hanger', 'hanger steak', 'lopatka bránice'], ids: ['pancia'], it: 'Lombatello (onglet)', cz: 'Onglet / hanger steak',
    uses: ['Alla griglia', 'In padella, al sangue'], note: '' },
  { alias: ['denver', 'denver steak'], ids: ['reale'], it: 'Denver steak (sottospalla)', cz: 'Denver steak',
    uses: ['Alla griglia', 'In padella'], note: '' },
  // --- testa e frattaglie ---
  { alias: ['licka', 'licko', 'hovezi licka', 'hovezi licko', 'teleci licka'], ids: ['testa'],
    it: 'Guancia (guanciale di manzo)', cz: 'Hovězí líčka',
    uses: ['Brasato al vino rosso', 'Stracotto', 'Ragù'], note: 'Molto gelatinosa: 3 ore di cottura lenta.' },
  { alias: ['jazyk', 'hovezi jazyk', 'teleci jazyk'], ids: ['testa'],
    it: 'Lingua', cz: 'Hovězí jazyk',
    uses: ['Lingua bollita con salsa verde', 'Bollito misto', 'In salsa (alla ceca: s polskou omáčkou)'], note: '' },
  { alias: ['drstky', 'drstka'], ids: ['pancia'], it: 'Trippa', cz: 'Dršťky',
    uses: ['Trippa alla romana / fiorentina', 'Zuppa di trippa (dršťková polévka)'], note: 'È lo stomaco: la zona sul disegno è indicativa.' },
  { alias: ['jatra', 'hovezi jatra', 'teleci jatra'], ids: [], it: 'Fegato', cz: 'Játra',
    uses: ['Fegato alla veneziana', 'In padella con burro e salvia'], note: 'Frattaglia: non è indicata sul disegno.' },
  { alias: ['ledvinky', 'ledviny', 'hovezi ledvinky'], ids: [], it: 'Rognone', cz: 'Ledvinky',
    uses: ['Trifolato', 'In padella con cipolla'], note: 'Frattaglia: non è indicata sul disegno.' },
  { alias: ['srdce', 'hovezi srdce'], ids: [], it: 'Cuore', cz: 'Srdce', uses: ['Spezzatino', 'Alla griglia a fette'], note: 'Frattaglia.' },
  { alias: ['teleci', 'telecí maso', 'teleci maso'], generic: true, ids: [], it: 'Vitello', cz: 'Telecí',
    uses: ['Scaloppine', 'Vitello tonnato', 'Ossobuco', 'Arrosto'], note: 'Carne di vitello: i tagli sono gli stessi del manzo.' },

  // --- maiale (non sul disegno) ---
  { alias: ['veprove', 'veprova', 'veprovy', 'veprove maso'], generic: true, ids: [], animal: 'maiale',
    it: 'Maiale', cz: 'Vepřové maso', uses: [], note: 'Non è manzo: il disegno mostra solo il manzo.' },
  { alias: ['krkovice', 'veprova krkovice'], ids: [], animal: 'maiale', it: 'Coppa / capocollo di maiale', cz: 'Vepřová krkovice',
    uses: ['Alla griglia', 'Arrosto', 'Spiedini'], note: 'Non è manzo. Il taglio più usato per la griglia in Cechia.' },
  { alias: ['panenka', 'veprova panenka', 'veprova svickova'], ids: [], animal: 'maiale', it: 'Filetto di maiale', cz: 'Vepřová panenka',
    uses: ['Medaglioni in padella', 'Arrosto intero', 'In crosta'], note: 'Non è manzo.' },
  { alias: ['kotleta', 'veprova kotleta', 'veprove kotlety', 'kotlety', 'karé', 'kare', 'veprova pecene'], ids: [], animal: 'maiale', it: 'Lonza / braciola di maiale', cz: 'Vepřová kotleta / pečeně',
    uses: ['Braciole alla griglia o in padella', 'Arrosto di lonza', 'Řízek (cotoletta impanata)'], note: 'Non è manzo. "S kostí" = braciola con osso.' },
  { alias: ['bucek', 'veprovy bucek', 'bok veprovy'], ids: [], animal: 'maiale', it: 'Pancetta fresca di maiale', cz: 'Vepřový bůček',
    uses: ['Arrosto croccante', 'Alla griglia', 'Brasato'], note: 'Non è manzo.' },
  { alias: ['veprova plec', 'veprove plece'], ids: [], animal: 'maiale', it: 'Spalla di maiale', cz: 'Vepřová plec',
    uses: ['Arrosto (vepřo knedlo zelo)', 'Pulled pork', 'Spezzatino'], note: 'Non è manzo.' },
  { alias: ['veprova kyta', 'veprove stehno'], ids: [], animal: 'maiale', it: 'Coscia di maiale (prosciutto fresco)', cz: 'Vepřová kýta',
    uses: ['Fettine e cotolette', 'Arrosto', 'Spezzatino'], note: 'Non è manzo.' },
  { alias: ['veprova zebra', 'veprova zebirka', 'zebirka', 'spare ribs', 'zebra veprova'], ids: [], animal: 'maiale', it: 'Costine / puntine di maiale', cz: 'Vepřová žebírka',
    uses: ['Al forno o barbecue', 'Alla griglia'], note: 'Non è manzo.' },
  { alias: ['koleno', 'veprove koleno', 'kolinko'], ids: [], animal: 'maiale', it: 'Stinco di maiale', cz: 'Vepřové koleno',
    uses: ['Stinco al forno (alla birra)', 'Bollito'], note: 'Non è manzo.' },
  { alias: ['veprova licka', 'veprove licko'], ids: [], animal: 'maiale', it: 'Guanciale fresco di maiale', cz: 'Vepřová líčka',
    uses: ['Brasato', 'Stufato'], note: 'Non è manzo.' },
  { alias: ['slanina', 'anglicka slanina'], ids: [], animal: 'maiale', it: 'Pancetta / bacon', cz: 'Slanina',
    uses: ['Carbonara e amatriciana (in mancanza di guanciale)', 'Rosolata'], note: 'Non è manzo.' },
  // --- pollame ---
  { alias: ['kureci', 'kure', 'cele kure'], generic: true, ids: [], animal: 'pollo', it: 'Pollo', cz: 'Kuřecí',
    uses: ['Arrosto', 'Brodo'], note: 'Non è manzo.' },
  { alias: ['kureci prsa', 'kureci prsni rizky', 'prsni rizky', 'prsa', 'prsicka', 'kureci prsni filety'], ids: [], animal: 'pollo', it: 'Petto di pollo', cz: 'Kuřecí prsa',
    uses: ['Fettine in padella', 'Cotolette', 'Alla griglia'], note: 'Non è manzo.' },
  { alias: ['kureci stehna', 'stehna', 'stehno', 'horni stehna', 'kureci horni stehna'], ids: [], animal: 'pollo', it: 'Cosce / sovracosce di pollo', cz: 'Kuřecí stehna',
    uses: ['Al forno', 'Alla cacciatora', 'Alla griglia'], note: 'Non è manzo. "Horní stehna" = sovracosce, "spodní stehna" = fusi.' },
  { alias: ['spodni stehna', 'palicky', 'kureci palicky'], ids: [], animal: 'pollo', it: 'Fusi di pollo', cz: 'Kuřecí paličky',
    uses: ['Al forno', 'Fritti'], note: 'Non è manzo.' },
  { alias: ['kridla', 'kridelka', 'kureci kridla'], ids: [], animal: 'pollo', it: 'Ali di pollo', cz: 'Kuřecí křídla',
    uses: ['Al forno', 'Fritte (wings)'], note: 'Non è manzo.' },
  { alias: ['ctvrtky', 'kureci ctvrtky', 'zadni ctvrtky'], ids: [], animal: 'pollo', it: 'Cosce intere di pollo', cz: 'Kuřecí čtvrtky',
    uses: ['Al forno', 'In umido'], note: 'Non è manzo.' },
  { alias: ['kruti', 'kruti prsa', 'kruta'], ids: [], animal: 'tacchino', it: 'Tacchino', cz: 'Krůtí',
    uses: ['Fettine', 'Arrosto'], note: 'Non è manzo.' },
  { alias: ['jehneci', 'jehne'], ids: [], animal: 'agnello', it: 'Agnello', cz: 'Jehněčí',
    uses: ['Arrosto', 'Scottadito alla griglia'], note: 'Non è manzo.' }
];
