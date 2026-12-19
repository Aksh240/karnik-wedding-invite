export interface ChapterItem {
  id: string
  numGu: string
  numEn: string
  labelKey: string
}

export const CHAPTERS: ChapterItem[] = [
  { id: 'shubharambh', numGu: '૦૧', numEn: '01', labelKey: 'chapters.shubharambh' },
  { id: 'prasang', numGu: '૦૨', numEn: '02', labelKey: 'chapters.prasang' },
  { id: 'sthal', numGu: '૦૩', numEn: '03', labelKey: 'chapters.sthal' },
  { id: 'parivar', numGu: '૦૪', numEn: '04', labelKey: 'chapters.parivar' },
  { id: 'rsvp', numGu: '૦૫', numEn: '05', labelKey: 'chapters.rsvp' },
]

export interface CeremonyPin {
  id: string
  dayLabelGu: string
  dayLabelEn: string
  titleGu: string
  titleEn: string
  dateGu: string
  dateEn: string
  timeGu: string
  timeEn: string
  hostGu?: string
  hostEn?: string
  venueGu: string
  venueEn: string
  verseGu: string
  descriptionEn: string
  dressCodeGu: string
  dressCodeEn: string
  swatches: string[]
  /** Percentage coordinates on the interactive SVG route map (0-100) */
  mapCoords: { x: number; y: number }
  calendarStart: string
  calendarEnd: string
}

export const weddingMeta = {
  targetDateIso: '2027-02-02T12:33:00+05:30',
  vikramSamvatGu: 'વિક્રમ સંવત ૨૦૮૩ પોષ વદ - ૧૧',
  dateLabelGu: 'તા. ૦૧ અને ૦૨ ફેબ્રુઆરી, ૨૦૨૭',
  dateLabelEn: '1st & 2nd February 2027',
  weddingDayGu: 'તા. ૦૨-૦૨-૨૦૨૭, મંગળવાર',
  weddingDayEn: 'Tuesday, 2nd February 2027',
  cityGu: 'અમદાવાદ · બોરલા · ત્રાપજ (ભાવનગર)',
  cityEn: 'Ahmedabad · Borla · Trapaj (Bhavnagar)',
  hashtag: '#કર્ણિકપ્રતિભા૨૦૨૭',
  monogram: 'KP',
}

export const deitiesGu = [
  '॥ શ્રી વારાહી માતાય નમઃ ॥',
  '॥ શ્રી બુટ ભવાની માતાય નમઃ ॥',
  '॥ શ્રી સાંદિડા મહાદેવ દાદા ॥',
  '॥ શ્રી ભીમાશંકર દાદા ॥',
]

export const coupleProfile = {
  groom: {
    nameGu: 'ચિ. કર્ણિક',
    shortGu: 'કર્ણિક',
    nameEn: 'Karnik',
    lineageGu: 'ધારુકા (હાલ અમદાવાદ) નિવાસી અ.સૌ. વિણાબેન તથા શ્રી ગીરીશભાઈ (કાળુભાઈ) મનસુખભાઈ જોષીના આત્મજ',
    lineageEn: 'Son of Smt. Vinaben & Shri Girishbhai (Kalubhai) Mansukhbhai Joshi (Dharuka / Ahmedabad)',
  },
  bride: {
    nameGu: 'ચિ. પ્રતિભા',
    shortGu: 'પ્રતિભા',
    nameEn: 'Pratibha',
    lineageGu: 'બોરલા નિવાસી અ.સૌ. હર્ષાબેન તથા શ્રી કીરણભાઈ ચંદુલાલ જોષીની આત્મજા',
    lineageEn: 'Daughter of Smt. Harshaben & Shri Kiranbhai Chandulal Joshi (Borla, Talaja, Bhavnagar)',
  },
}

export const kankotriPoetry = {
  sanskritLine: '॥ વક્રતુંડ મહાકાય સૂર્યકોટિ સમપ્રભઃ નિર્વિઘ્નં કુરુ મે દેવ સર્વકાર્યેષુ સર્વદા ॥',
  ganeshVerseGu: [
    '॥ પ્રથમ નિમંત્રણ આપજો ગૌરીનંદન ગણેશ,',
    'રિદ્ધિ સિદ્ધિ સહિત પધારજો શ્રી બ્રહ્મા, વિષ્ણુ, મહેશ ॥',
  ],
  invitationBodyGu:
    'સહર્ષ ખુશાલી સાથે જણાવવાનું કે અમારા કુળદેવી શ્રી વારાહી માતાજી, શ્રી ભીમાશંકર દાદા તથા શ્રી સાંદિડા મહાદેવ દાદાની અસીમ કૃપાથી વિક્રમ સંવત ૨૦૮૩ પોષ વદ - ૧૧ ને મંગળવાર તા. ૦૨-૦૨-૨૦૨૭ ના શુભ દિવસે તોરણ નિરધાર્યા છે, તો આ માંગલિક પ્રસંગે નવયુગલને અંતરના આશીર્વાદ આપવા આપ સહકુટુંબ પધારી શોભામાં અભિવૃદ્ધિ કરશોજી.',
  englishSummary:
    'With the divine grace of Kuldevi Shree Varahi Mataji, Shree Bhimashankar Dada, and Shree Sandida Mahadev Dada, we cordially invite you and your family to bless Karnik & Pratibha on Vikram Samvat 2083, Tuesday, 2nd February 2027.',
}

export const tahukoVerse = {
  titleGu: '॥ ટહુકો ॥',
  linesGu: [
    'થશે આપનું આગમન તો ફુલોમાં સુગંધ પુરાઈ જશે,',
    'ઉંચેરા આભમાં ખુશીઓથી પંખીઓ લહેરાઈ જશે,',
    'જો આપ પધારશો તો ખુશીઓથી હૈયું હરખાઈ જશે,',
    'તો અમારા કાકાના લગ્નમાં જરૂર જરૂરથી આવજો હોં કે..',
  ],
  kidsGu: 'મહર્ષિ, કાવેરી',
  kidsEn: 'Don’t miss our uncle’s wedding! — Maharshi & Kaveri',
}

export const ceremonies: CeremonyPin[] = [
  {
    id: 'mandap',
    dayLabelGu: 'દિવસ ૧ · બપોર',
    dayLabelEn: 'Day 1 · Afternoon',
    titleGu: 'મંડપ મુહૂર્ત',
    titleEn: 'Mandap Muhurat',
    dateGu: 'તા. ૦૧-૦૨-૨૦૨૭, સોમવાર',
    dateEn: 'Monday, 1st Feb 2027',
    timeGu: 'બપોરે ૩-૧૫ કલાકે',
    timeEn: '3:15 PM',
    hostGu: 'નિવેદક: અ.સૌ. નયનાબેન બકુલભાઈ જોષી',
    hostEn: 'Hosted by: Smt. Nayanaben Bakulbhai Joshi',
    venueGu: '“હોટલ હેત પેલેસ”, ત્રાપજ, મનાર, અલંગ રોડ, ભાવનગર-તળાજા રોડ',
    venueEn: 'Hotel Het Palace, Trapaj, Manar, Alang Road, Bhavnagar-Talaja Road',
    verseGu: 'માંડવો રોપાયો ને ગણેશ પધાર્યા, શુભ શગુને અવસર સજાવ્યા.',
    descriptionEn: 'Auspicious raising of the wedding canopy with traditional Vedic blessings.',
    dressCodeGu: 'પરંપરાગત પીળો અથવા કેસરી',
    dressCodeEn: 'Traditional Yellow / Saffron',
    swatches: ['#D4931E', '#F5C451', '#FBF6EC'],
    mapCoords: { x: 18, y: 24 },
    calendarStart: '20270201T151500',
    calendarEnd: '20270201T170000',
  },
  {
    id: 'geet',
    dayLabelGu: 'દિવસ ૧ · સાંજ',
    dayLabelEn: 'Day 1 · Evening',
    titleGu: 'ગીત ગુંજન',
    titleEn: 'Geet Gunjan',
    dateGu: 'તા. ૦૧-૦૨-૨૦૨૭, સોમવાર',
    dateEn: 'Monday, 1st Feb 2027',
    timeGu: 'સાંજે ૫-૧૫ કલાકે',
    timeEn: '5:15 PM',
    hostGu: 'નિવેદક: ગં.સ્વ. પૂર્વીબેન ચેતનભાઈ જોષી',
    hostEn: 'Hosted by: Smt. Purviben Chetanbhai Joshi',
    venueGu: '“હોટલ હેત પેલેસ”, ત્રાપજ, મનાર, અલંગ રોડ',
    venueEn: 'Hotel Het Palace, Trapaj, Manar, Alang Road',
    verseGu: 'ઢોલકના તાલે મધુરા લગ્ન ગીતોની ગુંજ.',
    descriptionEn: 'Melodious traditional Gujarati Lagna Geet sung by family and elders.',
    dressCodeGu: 'પરંપરાગત બાંધણી અથવા ફ્લોરલ',
    dressCodeEn: 'Bandhani or Festive Floral',
    swatches: ['#B8332A', '#D4931E', '#F1E6D2'],
    mapCoords: { x: 46, y: 20 },
    calendarStart: '20270201T171500',
    calendarEnd: '20270201T193000',
  },
  {
    id: 'garba',
    dayLabelGu: 'દિવસ ૧ · રાત્રિ',
    dayLabelEn: 'Day 1 · Night',
    titleGu: 'રાસ ગરબા',
    titleEn: 'Raas Garba',
    dateGu: 'તા. ૦૧-૦૨-૨૦૨૭, સોમવાર',
    dateEn: 'Monday, 1st Feb 2027',
    timeGu: 'રાત્રે ૯-૧૫ કલાકે',
    timeEn: '9:15 PM',
    hostGu: 'નિવેદક: અ.સૌ. કોમલબેન નિમેશભાઈ જોષી',
    hostEn: 'Hosted by: Smt. Komalben Nimeshbhai Joshi',
    venueGu: '“હોટલ હેત પેલેસ”, ત્રાપજ, મનાર, અલંગ રોડ',
    venueEn: 'Hotel Het Palace, Trapaj, Manar, Alang Road',
    verseGu: 'તાલીઓના તાલે ને દાંડિયાના રણકારે ગરબે ઘૂમીએ આજ.',
    descriptionEn: 'Energetic Garba and Dandiya celebration under the night sky.',
    dressCodeGu: 'ચણિયા ચોળી / કેડિયું',
    dressCodeEn: 'Chaniya Choli / Kediyu',
    swatches: ['#0F5C5C', '#B8332A', '#1E2320'],
    mapCoords: { x: 78, y: 28 },
    calendarStart: '20270201T211500',
    calendarEnd: '20270202T000000',
  },
  {
    id: 'hastmelap',
    dayLabelGu: 'દિવસ ૨ · બપોર',
    dayLabelEn: 'Day 2 · Noon',
    titleGu: 'હસ્ત મેળાપ',
    titleEn: 'Hast Melap',
    dateGu: 'તા. ૦૨-૦૨-૨૦૨૭, મંગળવાર',
    dateEn: 'Tuesday, 2nd Feb 2027',
    timeGu: 'બપોરે ૧૨-૩૩ કલાકે',
    timeEn: '12:33 PM',
    hostGu: 'શુભ લગ્ન સ્થળ: શ્રી ચંદુલાલ પ્રભાશંકર જોષી, ગામ બોરલા',
    hostEn: 'Venue: Shri Chandulal Prabhankar Joshi, Village Borla',
    venueGu: 'ગામ બોરલા, તા. તળાજા, જિ. ભાવનગર',
    venueEn: 'Village Borla, Taluka Talaja, Dist. Bhavnagar',
    verseGu: 'મંગળ ફેરા ચાર ને હસ્તમેળાપે જોડાયા બે પવિત્ર જીવન.',
    descriptionEn: 'The sacred Hastmelap and four Mangal Pheras at the bride’s village Borla.',
    dressCodeGu: 'પરંપરાગત ભારતીય પરિધાન',
    dressCodeEn: 'Traditional Indian Ethnic',
    swatches: ['#B8332A', '#FBF6EC', '#D4931E'],
    mapCoords: { x: 30, y: 58 },
    calendarStart: '20270202T123300',
    calendarEnd: '20270202T150000',
  },
  {
    id: 'satkar',
    dayLabelGu: 'દિવસ ૨ · સાંજ',
    dayLabelEn: 'Day 2 · Evening',
    titleGu: 'સત્કાર સમારંભ',
    titleEn: 'Satkar Samarambh (Reception)',
    dateGu: 'તા. ૦૨-૦૨-૨૦૨૭, મંગળવાર',
    dateEn: 'Tuesday, 2nd Feb 2027',
    timeGu: 'સાંજે ૬-૧૫ કલાકે થી આપના આગમન સુધી',
    timeEn: '6:15 PM onwards',
    hostGu: 'નિવેદક: અ.સૌ. ભાવનાબેન મુકેશભાઈ જોષી',
    hostEn: 'Hosted by: Smt. Bhavnaben Mukeshbhai Joshi',
    venueGu: '“હોટલ હેત પેલેસ”, ત્રાપજ, મનાર, અલંગ રોડ',
    venueEn: 'Hotel Het Palace, Trapaj, Manar, Alang Road',
    verseGu: 'નવદંપતીને હૃદયપૂર્વકના આશીર્વાદ પાઠવવાનો સ્નેહ મિલન પ્રસંગ.',
    descriptionEn: 'Warm reception welcoming guests to bless the newlyweds.',
    dressCodeGu: 'ફોર્મલ / એલિગન્ટ',
    dressCodeEn: 'Formal / Elegant',
    swatches: ['#0F5C5C', '#D4931E', '#FBF6EC'],
    mapCoords: { x: 64, y: 54 },
    calendarStart: '20270202T181500',
    calendarEnd: '20270202T201500',
  },
  {
    id: 'jaan',
    dayLabelGu: 'દિવસ ૨ · સવાર',
    dayLabelEn: 'Day 2 · Morning',
    titleGu: 'જાન પ્રસ્થાન',
    titleEn: 'Jaan Prasthan',
    dateGu: 'તા. ૦૨-૦૨-૨૦૨૭, મંગળવાર',
    dateEn: 'Tuesday, 2nd Feb 2027',
    timeGu: 'સવારે ૮-૧૫ કલાકે બોરલા મુકામે જશે',
    timeEn: '8:15 AM (To Borla)',
    hostGu: 'નિવેદક: અ.સૌ. માધુરીબેન દર્શનભાઈ જોષી',
    hostEn: 'Hosted by: Smt. Madhuriben Darshanbhai Joshi',
    venueGu: 'ગામ બોરલા, તા. તળાજા, જિ. ભાવનગર',
    venueEn: 'Village Borla, Taluka Talaja, Dist. Bhavnagar',
    verseGu: 'ઢોલ-નગારા અને શરણાઈના સથવારે જાન પ્રસ્થાન.',
    descriptionEn: 'Ceremonial Jaan procession towards Borla village.',
    dressCodeGu: 'સાફો અને પરંપરાગત પરિધાન',
    dressCodeEn: 'Traditional with Safa',
    swatches: ['#B8332A', '#0F5C5C', '#D4931E'],
    mapCoords: { x: 46, y: 80 },
    calendarStart: '20270202T081500',
    calendarEnd: '20270202T103000',
  },
  {
    id: 'bhojan',
    dayLabelGu: 'દિવસ ૨ · રાત્રિ',
    dayLabelEn: 'Day 2 · Dinner',
    titleGu: 'સ્વરૂચિ ભોજન',
    titleEn: 'Swaruchi Bhojan (Dinner)',
    dateGu: 'તા. ૦૨-૦૨-૨૦૨૭, મંગળવાર',
    dateEn: 'Tuesday, 2nd Feb 2027',
    timeGu: 'સાંજે ૮-૧૫ કલાકેથી આપના આગમન સુધી',
    timeEn: '8:15 PM onwards',
    hostGu: 'નિવેદક: અ.સૌ. અરૂણાબેન પ્રવિણભાઈ જોષી',
    hostEn: 'Hosted by: Smt. Arunaben Pravinbhai Joshi',
    venueGu: '“હોટલ હેત પેલેસ”, ત્રાપજ, મનાર, અલંગ રોડ',
    venueEn: 'Hotel Het Palace, Trapaj, Manar, Alang Road',
    verseGu: 'આપ સૌ સ્નેહીજનો સાથે પ્રેમભર્યું સ્વરુચિ ભોજન.',
    descriptionEn: 'Grand festive dinner hosted for family and friends.',
    dressCodeGu: 'ફેસ્ટિવ એલિગન્ટ',
    dressCodeEn: 'Festive Elegant',
    swatches: ['#1E2320', '#D4931E', '#FBF6EC'],
    mapCoords: { x: 80, y: 74 },
    calendarStart: '20270202T201500',
    calendarEnd: '20270202T230000',
  },
]

export const venueInfo = {
  mainVenueTitleGu: 'શુભ સ્થળ (મંડપ, ગરબા અને સત્કાર સમારંભ)',
  mainVenueTitleEn: 'Primary Celebration Venue',
  nameGu: '“હોટલ હેત પેલેસ”, ત્રાપજ, મનાર',
  nameEn: 'Hotel Het Palace, Trapaj, Manar',
  addressGu: 'અલંગ રોડ, ભાવનગર - તળાજા રોડ, જિ. ભાવનગર',
  addressEn: 'Alang Road, Bhavnagar - Talaja Road, Dist. Bhavnagar',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Trapaj+Talaja+Bhavnagar+Gujarat',
  lagnaVenueTitleGu: 'શુભ લગ્ન સ્થળ (બોરલા)',
  lagnaVenueTitleEn: 'Wedding Ceremony Venue (Borla)',
  lagnaVenueHostGu: 'શ્રી ચંદુલાલ પ્રભાશંકર જોષી · ગામ બોરલા, તા. તળાજા, જિ. ભાવનગર',
  lagnaVenueHostEn: 'Shri Chandulal Prabhankar Joshi · Village Borla, Taluka Talaja, Dist. Bhavnagar',
  residenceTitleGu: 'નિમંત્રક નિવાસ સ્થાન (અમદાવાદ)',
  residenceTitleEn: 'Host Residence (Ahmedabad)',
  residenceAddressGu: '“નિવાન બંગલોઝ”, ઈસનપુર, અમદાવાદ · મો. ૯૩૭૪૯૪૦૨૦૩',
  residenceAddressEn: '“Nivan Bungalows”, Isanpur, Ahmedabad · Mob. 9374940203',
  contactPhone: '+919374940203',
}

export const familyDirectory = {
  nimantrakGu: [
    'શ્રી મુકેશભાઈ મનસુખભાઈ જોષી',
    'શ્રી બકુલભાઈ મનસુખભાઈ જોષી',
    'શ્રી ગીરીશભાઈ (કાળુભાઈ) મનસુખભાઈ જોષી',
  ],
  snehAdhinEldersGu: 'સ્વ. મોહનભાઈ વાલજીભાઈ જોષી - સ્વ. પ્રભાબેન મોહનભાઈ જોષી',
  snehAdhinMembersGu: [
    'શ્રી મહિપતભાઈ શામજીભાઈ જોષી',
    'શ્રી મનસુખભાઈ મોહનભાઈ જોષી',
    'સ્વ. વલ્લભભાઈ મોહનભાઈ જોષી',
    'શ્રી પ્રવિણભાઈ મોહનભાઈ જોષી',
    'સ્વ. ભુપતભાઈ લાભશંકરભાઈ જોષી',
    'સ્વ. શશીકાંતભાઈ લાભશંકરભાઈ જોષી',
    'શ્રી વિનોદભાઈ લાભશંકરભાઈ જોષી',
    'શ્રી સુરેશભાઈ લાભશંકરભાઈ જોષી',
    'સ્વ. નિતિનભાઈ મહિપતભાઈ જોષી',
    'સ્વ. કિર્તીકાંતભાઈ પ્રભાશંકરભાઈ જોષી',
    'શ્રી દેવેન્દ્રભાઈ પ્રભાશંકરભાઈ જોષી',
    'શ્રી મુકેશભાઈ મનસુખભાઈ જોષી',
    'શ્રી જગદીશભાઈ મહિપતભાઈ જોષી',
    'શ્રી બકુલભાઈ મનસુખભાઈ જોષી',
    'શ્રી બીપીનભાઈ મહિપતભાઈ જોષી',
    'શ્રી દર્શનભાઈ પ્રવિણભાઈ જોષી',
    'સ્વ. ચેતનભાઈ પ્રવિણભાઈ જોષી',
    'શ્રી નિમેશભાઈ મુકેશભાઈ જોષી',
    'ચિ. મનન મુકેશભાઈ જોષી',
    'ચિ. અપૂર્વ બકુલભાઈ જોષી',
    'ચિ. મેઘ બકુલભાઈ જોષી',
    'ચિ. શ્યામલ દર્શનભાઈ જોષી',
    'ચિ. મહર્ષિ નિમેશભાઈ જોષી',
    'સ્વ. નમન ચેતનભાઈ જોષી',
  ],
  darshanabhilashiGu: [
    'અ.સૌ. મંગળાબેન મનસુખભાઈ જોષી',
    'અ.સૌ. અરૂણાબેન પ્રવિણભાઈ જોષી',
    'અ.સૌ. ભાવનાબેન મુકેશભાઈ જોષી',
    'અ.સૌ. નયનાબેન બકુલભાઈ જોષી',
    'અ.સૌ. માધુરીબેન દર્શનભાઈ જોષી',
    'ગં.સ્વ. પૂર્વીબેન ચેતનભાઈ જોષી',
    'અ.સૌ. કોમલબેન નિમેશભાઈ જોષી',
  ],
  dikriJamaiGu: [
    'અ.સૌ. આશાબેન ધિરેન્દ્રકુમાર પંડ્યા',
    'અ.સૌ. આરતીબેન રાજુભાઈ વ્યાસ',
    'અ.સૌ. નંદિનીબેન ધર્મેન્દ્રકુમાર રાણા',
    'અ.સૌ. શિલ્પાબેન જયપ્રકાશ દવે',
    'કુ. ખુશાલીબેન ચેતનભાઈ જોષી',
  ],
  hridayNaTantneGu: [
    'ચિ. ધવલ મનસુખભાઈ રાદડિયા',
    'ચિ. જયેન્દ્ર મનસુખભાઈ રાદડિયા',
  ],
  mosalPakshGu: [
    'સ્વ. મગનલાલ ગૌરીશંકર જોષી',
    'સ્વ. ટીનાબેન અલ્પેશકુમાર બધેકા (બહેન)',
    'શ્રી ચેતનભાઈ અરૂણભાઈ દવે',
    'શ્રી ભવદીપભાઈ અરૂણભાઈ દવે (જયપુર)',
  ],
  bhanejGu: [
    'ચિ. આદિત્ય ધિરેન્દ્રકુમાર પંડ્યા',
    'ચિ. યશાંગ રાજુભાઈ વ્યાસ',
    'શ્રી કુલદીપ ધર્મેન્દ્રકુમાર રાણા',
    'ચિ. વત્સલ ધર્મેન્દ્રકુમાર રાણા',
    'ચિ. ઋષભ જયપ્રકાશ દવે',
  ],
  firmGu: 'શ્રી મહર્ષિ નેચરકેર ● નવકાર મેડિકલ સ્ટોર, સુરત',
}

export const rsvpConfig = {
  googleSheetScriptUrl: '',
  defaultBlessings: [
    {
      name: 'શ્રી મુકેશભાઈ અને પરિવાર',
      message: 'નવયુગલ ચિ. કર્ણિક અને ચિ. પ્રતિભાને હાર્દિક શુભેચ્છાઓ અને અંતરના આશીર્વાદ!',
      ceremoniesCount: 7,
    },
    {
      name: 'ચેતનભાઈ દવે (મોસાળ પક્ષ)',
      message: 'હર્ષભેર સહકુટુંબ પધારી રહ્યા છીએ!',
      ceremoniesCount: 5,
    },
  ],
}
