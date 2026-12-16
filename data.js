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
    alias: ['kyta', 'hovezi kyta', 'vrchni sal', 'spodni sal', 'sal', 'zadni hovezi', 'zadni maso'],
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

// Voci speciali che non corrispondono a un solo taglio
window.SPECIAL = [
  { alias: ['mlete', 'mleta', 'mlete maso', 'mlete hovezi'], ids: ['collo', 'spalla', 'pancia'],
    title: 'Macinato (Mleté maso)', uses: ['Ragù e bolognese', 'Hamburger e polpette', 'Polpettone', 'Lasagne'],
    note: 'Il macinato viene di solito da collo, spalla e pancia.' },
  { alias: ['gulas', 'gulasove', 'gulasova'], ids: ['geretto_ant', 'geretto_post', 'collo', 'spalla'],
    title: 'Carne per gulasch (Guláš)', uses: ['Gulasch', 'Spezzatino', 'Stufato'],
    note: 'Pezzi da cottura lunga, di solito geretto (kližka), collo o spalla.' },
  { alias: ['polevkove', 'polevkova', 'na polevku', 'vyvar'], ids: ['punta', 'biancostato', 'coda'],
    title: 'Carne da brodo (Polévkové maso)', uses: ['Brodo', 'Bollito'],
    note: 'Tagli con osso, grasso e collagene: petto, costine, coda.' },
  { generic: true, alias: ['steak', 'steaky'], ids: ['costata', 'lombata', 'filetto', 'scamone'],
    title: 'Bistecca (Steak)', uses: ['Alla griglia', 'In padella'],
    note: 'Se l’etichetta non dice di più, controlla il nome del taglio accanto a "steak".' }
];
