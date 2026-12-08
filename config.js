/*
  ============================================================
  EDIT THIS FILE TO CHANGE THE INVITATION
  ============================================================
  - Every piece of text on BOTH pages comes from here.
      te = Telugu page   (yoursite/te/)
      en = English page  (yoursite/en/)
  - Leave a value as "" to hide that line on that page.
  - Times use India time (+05:30). If you move an event, change the
    display text AND its start/end values.
  - Keep the quotes and commas exactly as they are.
*/
window.INVITE = {

  pageTitle: { te: "గృహప్రవేశ ఆహ్వానము | మోటూరి వారు", en: "Housewarming Invitation | Moturi family" },

  // Ganesha picture shown inside the doorway and at the top of the invitation.
  // Replace the file to change it, or set "" to remove it.
  ganeshaImage: "ganesha.webp",

  // Opening screen (the closed doors)
  blessing: { te: "॥ ఓం శ్రీ గణేశాయ నమః ॥", en: "॥ Om Sri Ganeshaya Namaha ॥" },
  gateHint: { te: "దీపాలు వెలిగించి, ద్వారం తెరవండి", en: "Touch to light the lamps and open the doors" },

  // Main heading
  titleSmall: { te: "నూతన", en: "You are invited to our" },
  title: { te: "గృహప్రవేశ ఆహ్వానము", en: "Housewarming" },
  tagline: {
    te: "భగవంతుని ఆశీస్సులతో మా నూతన గృహంలోకి అడుగుపెడుతున్నాము",
    en: "With the blessings of the Almighty, we step into our new home"
  },

  // Invitation message
  inviteHeading: { te: "ఆహ్వానం", en: "Invitation" },
  inviteText: {
    te: "కావున తామెల్లరు సకుటుంబ సమేతంగా విచ్చేసి మా ఆతిధ్యం స్వీకరించి మమ్ము ఆశీర్వదించ ప్రార్ధన.",
    en: "We cordially invite you and your family to grace the occasion, accept our hospitality and bless us."
  },

  // Who is inviting (one entry per line; add or remove lines freely)
  hostsLabel: { te: "ఆహ్వానించువారు", en: "Invited by" },
  hosts: [
    { te: "శ్రీమతి & శ్రీ మోటూరి విజయ లక్ష్మి రాజలింగం", en: "Smt. & Sri Moturi Vijaya Lakshmi Rajalingam" },
    { te: "పల్లవి సురేష్", en: "Pallavi Suresh" }
  ],

  // Countdown (counts down to the FIRST event below)
  countdownLabel: { te: "సుముహూర్తానికి ఇంకా", en: "Until the muhurtham" },
  countdownDone: { te: "శుభ ముహూర్తం జరిగింది. మీ ఆశీస్సులకు ధన్యవాదాలు!", en: "The muhurtham is done. Thank you for your blessings!" },

  // Events (add, remove or reorder freely)
  eventsHeading: { te: "సుముహూర్తం", en: "Ceremonies" },
  eventsDate: { te: "తేది: 16-12-2026 బుధవారం", en: "Wednesday, 16 December 2026" },
  events: [
    {
      id: "gruhapravesam",
      icon: "kalash",
      name: { te: "గృహప్రవేశం", en: "Gruhapravesam" },
      detail: { te: "వాస్తుపూజ మరియు హోమం జరుగును", en: "Vastu Puja and Homam" },
      time: { te: "ఉదయం గం॥ 4:23 ని॥లకు", en: "4:23 AM" },
      start: "2026-12-16T04:23:00+05:30",
      end:   "2026-12-16T07:30:00+05:30"
    },
    {
      id: "vratam",
      icon: "lamp",
      name: { te: "శ్రీ సత్యనారాయణ స్వామివ్రతం", en: "Sri Satyanarayana Swamy Vratam" },
      detail: { te: "", en: "" },
      time: { te: "ఉ॥గం॥ 10:00 ని॥లకు", en: "10:00 AM" },
      start: "2026-12-16T10:00:00+05:30",
      end:   "2026-12-16T12:30:00+05:30"
    },
    {
      id: "lunch",
      icon: "leaf",
      name: { te: "విందు", en: "Lunch" },
      detail: { te: "", en: "" },
      time: { te: "మధ్యాహ్నం 1 గం॥ల నుండి", en: "From 1:00 PM" },
      start: "2026-12-16T13:00:00+05:30",
      end:   "2026-12-16T15:30:00+05:30"
    }
  ],

  // Venue
  venueHeading: { te: "వేదిక", en: "Venue" },
  venueName: { te: "అరాట్ ఆల్కెమీ ఎలిక్సిర్", en: "Aratt Alchemy Elixir" },
  flat: { te: "", en: "" },   // e.g. { te: "టవర్ A, ఫ్లాట్ 1203", en: "Tower A, Flat 1203" }
  venueAddress: { te: "ఎలక్ట్రానిక్ సిటీ ఫేజ్ 1, బెంగళూరు 560100", en: "Electronic City Phase 1, Bengaluru 560100" },
  mapLink: "https://maps.app.goo.gl/WZqMZPwMeZHNJyudA",
  mapQuery: "Aratt Alchemy Elixir, Electronic City Phase 1, Bengaluru 560100",  // used for the embedded map and directions

  // "Getting there" buttons (Google Maps directions from each place)
  travelHeading: { te: "ఎలా చేరుకోవాలి", en: "Getting there" },
  travel: [
    { te: "మీ ప్రదేశం నుండి", en: "From where you are", from: "" },
    { te: "కెంపేగౌడ విమానాశ్రయం నుండి", en: "From Kempegowda Airport", from: "Kempegowda International Airport, Bengaluru" },
    { te: "బెంగళూరు సిటీ రైల్వే స్టేషన్ నుండి", en: "From KSR Bengaluru station", from: "KSR Bengaluru City Junction" },
    { te: "మెజెస్టిక్ బస్ స్టాండ్ నుండి", en: "From Majestic bus stand", from: "Kempegowda Bus Station, Majestic, Bengaluru" }
  ],

  // Photos of the new home (optional). Put images in a "photos" folder
  // next to config.js and list them like:
  //   { src: "photos/1.jpg", te: "పూజ గది", en: "Pooja room" }
  // Leave [] to hide the gallery.
  galleryHeading: { te: "మా నూతన గృహం", en: "Our new home" },
  gallery: [],

  // RSVP: number that receives the WhatsApp message, country code + digits only,
  // e.g. "919876543210". Leave "" and guests choose the contact themselves.
  rsvpWhatsApp: "919989595956",
  rsvpHeading: { te: "మీ రాక మాకు ఆనందం", en: "Let us know you are coming" },

  // Background music (optional): put an mp3 next to config.js and name it here, e.g. "music.mp3"
  music: "music.mp3",

  // Closing
  showerButton: { te: "అక్షింతలు వేయండి", en: "Shower your blessings" },
  signoff: { te: "ప్రేమతో,", en: "With love," },

  // Small labels and buttons
  ui: {
    otherLang:  { te: "English", en: "తెలుగు" },
    scrollDown: { te: "క్రిందికి జరపండి ↓", en: "Scroll down ↓" },
    units:      { te: ["రోజులు", "గంటలు", "నిమిషాలు", "సెకన్లు"], en: ["days", "hours", "mins", "secs"] },
    addCal:     { te: "క్యాలెండర్‌లో చేర్చండి", en: "Add to Google Calendar" },
    saveAll:    { te: "అన్నీ క్యాలెండర్‌లో సేవ్ చేయండి", en: "Save all to calendar" },
    openMap:    { te: "గూగుల్ మ్యాప్స్‌లో తెరవండి", en: "Open in Google Maps" },
    attendYes:  { te: "తప్పక వస్తాము", en: "Joyfully attending" },
    attendNo:   { te: "ఆశీస్సులు పంపుతున్నాము", en: "Sending blessings" },
    name:       { te: "మీ పేరు", en: "Your name" },
    phone:      { te: "ఫోన్ నంబర్ (ఐచ్ఛికం)", en: "Phone (optional)" },
    guests:     { te: "ఎంతమంది వస్తున్నారు", en: "Number of guests" },
    joinFor:    { te: "మీరు పాల్గొనే కార్యక్రమాలు", en: "You will join for" },
    message:    { te: "కుటుంబానికి మీ సందేశం", en: "A message for the family" },
    send:       { te: "వాట్సాప్‌లో పంపండి", en: "Send RSVP on WhatsApp" },
    copy:       { te: "సందేశం కాపీ చేయండి", en: "Copy message" },
    needName:   { te: "పంపడానికి మీ పేరు రాయండి.", en: "Fill in your name to send." },
    ready:      { te: "మీ సందేశంతో వాట్సాప్ తెరుచుకుంటుంది.", en: "Opens WhatsApp with your message ready to send." },
    copied:     { te: "కాపీ అయింది. ఏ చాట్‌లోనైనా పేస్ట్ చేయండి.", en: "Copied. Paste it in any chat." },
    copyFail:   { te: "కాపీ కాలేదు. సందేశాన్ని మీరే ఎంచుకోండి.", en: "Copy was blocked. Please select the text manually." },
    photoOf:    { te: " / ", en: " of " },
    close:      { te: "మూసివేయండి", en: "Close" },
    footer:     { te: "మా నూతన గృహం కోసం ప్రేమతో", en: "Made with love for our new home" },
    // WhatsApp RSVP message wording
    msgTitle:   { te: "🙏 గృహప్రవేశం RSVP", en: "🙏 RSVP for the Gruhapravesam" },
    msgName:    { te: "పేరు", en: "Name" },
    msgPhone:   { te: "ఫోన్", en: "Phone" },
    msgYes:     { te: "వస్తున్నాము, మొత్తం", en: "Attending: Yes, guests:" },
    msgJoin:    { te: "పాల్గొనేవి", en: "Joining for" },
    msgNo:      { te: "రాలేకపోతున్నాము. మా ఆశీస్సులు పంపుతున్నాము!", en: "Sorry, we cannot make it. Sending our blessings!" },
    msgMsg:     { te: "సందేశం", en: "Message" }
  }
};
