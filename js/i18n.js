/**
 * Bilingual translations (English & Tamil) for all pages.
 */
(function (root) {
  'use strict';

  var TRANSLATIONS = {
    en: {
      // Meta titles & descriptions
      'meta.home.title': 'TNPSC Group 4 Marks Calculator (Unofficial)',
      'meta.home.desc':
        'Free, fast, unofficial TNPSC Group 4 marks calculator in English and Tamil. Check Part A Tamil eligibility (60/150), section marks, and total out of 300.',
      'meta.about.title': 'About — TNPSC Group 4 Marks Calculator (Unofficial)',
      'meta.about.desc':
        'Learn how this unofficial TNPSC Group 4 marks calculator works, the marking scheme used, and important disclaimers.',
      'meta.contact.title': 'Contact — TNPSC Group 4 Marks Calculator (Unofficial)',
      'meta.contact.desc':
        'Report calculation issues, suggest translation improvements, or send feedback for the unofficial TNPSC Group 4 marks calculator.',
      'meta.privacy.title': 'Privacy Policy — TNPSC Group 4 Marks Calculator (Unofficial)',
      'meta.privacy.desc':
        'Privacy policy for the unofficial TNPSC Group 4 marks calculator. All calculations run locally in your browser with no login or database.',

      // Global chrome
      'skip.main': 'Skip to main content',
      'notice.unofficial.strong': 'Unofficial site:',
      'notice.unofficial.text':
        'Not connected with, endorsed by, or affiliated with TNPSC.',
      'brand.name': 'TNPSC Group 4',
      'brand.sub': 'Marks Calculator',
      'nav.aria': 'Main navigation',
      'nav.home': 'Calculator',
      'nav.about': 'About',
      'nav.contact': 'Contact',
      'nav.privacy': 'Privacy Policy',
      'lang.aria': 'Select language',
      'theme.toLight': 'Switch to light theme',
      'theme.toDark': 'Switch to dark theme',
      'footer.unofficial':
        'This is an independent, unofficial tool built for candidates to estimate their TNPSC Group 4 marks. It is not connected with the Tamil Nadu Public Service Commission (TNPSC).',
      'footer.rights': 'All calculations run in your browser.',

      // Home header & facts
      'home.title': 'TNPSC Group 4 Marks Calculator',
      'home.lead':
        'Enter the number of correct answers in each section to calculate your estimated marks out of 300.',
      'fact.perQ.label': 'Per correct answer',
      'fact.perQ.value': '1.5 marks',
      'fact.neg.label': 'Negative marking',
      'fact.neg.value': 'None',
      'fact.tamilMin.label': 'Tamil minimum',
      'fact.tamilMin.value': '60 / 150',
      'fact.totalMin.label': 'Total minimum',
      'fact.totalMin.value': '90 / 300',

      // Calculator form
      'form.title': 'Enter Correct Answers',
      'form.subtitle': 'Whole numbers only. Blank or decimal values are not accepted.',
      'field.tamil.label': 'Part A — Tamil Eligibility & Scoring',
      'field.tamil.range': '0 to 100',
      'field.tamil.hint': '100 questions · Maximum 150 marks · Minimum 60 marks (40 correct)',
      'field.gs.label': 'General Studies',
      'field.gs.range': '0 to 75',
      'field.gs.hint': '75 questions · Maximum 112.5 marks',
      'field.aptitude.label': 'Aptitude & Mental Ability',
      'field.aptitude.range': '0 to 25',
      'field.aptitude.hint': '25 questions · Maximum 37.5 marks',
      'field.suffix.correct': 'correct',
      'btn.calculate': 'Calculate Marks',
      'btn.reset': 'Reset',
      'btn.print': 'Print / Save PDF',
      'form.footnote':
        'Your numbers stay on this device. Nothing is sent to any server.',

      // Validation errors
      'err.required': 'Please enter a whole number between {min} and {max}.',
      'err.whole_number':
        'Enter whole numbers only (no decimals, minus signs, or letters).',
      'err.range': 'Value must be between {min} and {max}.',

      // Result panel
      'result.title': 'Calculated Result',
      'result.subtitle': 'Based on 1.5 marks per correct answer with no negative marking.',
      'result.empty.title': 'Your scorecard will appear here',
      'result.empty.body': 'Enter your correct answers and select Calculate Marks to check:',
      'result.empty.li1': 'Whether Part A Tamil meets the 60 / 150 minimum requirement.',
      'result.empty.li2': 'Section-wise marks for Tamil, General Studies, and Aptitude.',
      'result.empty.li3': 'Your total score out of 300 against the 90 mark minimum.',

      'status.passed.label': 'Qualifying Status — Minimum Met',
      'status.passed.msg':
        'Part A Tamil meets the 60 / 150 minimum, and your total score reaches the 90 / 300 minimum.',
      'status.belowTotal.label': 'Qualifying Status — Total Below 90',
      'status.belowTotal.msg':
        'Part A Tamil passes (60 / 150 or higher), but your total score is below the 90 mark minimum.',
      'status.tamilFailed.label': 'Not Evaluated — Tamil Minimum Not Met',
      'status.tamilFailed.msg':
        'Part A Tamil marks are below 60 of 150. Because the Tamil minimum is not met, General Studies and Aptitude will not be evaluated.',

      'total.label': 'Total Marks',
      'total.notEvaluated': 'Not evaluated',
      'total.pct': '{pct}% of 300 marks',
      'total.tamilOnlyHint':
        'Minimum 40 correct answers (60 marks) required in Part A Tamil.',

      'table.section': 'Section',
      'table.correct': 'Correct',
      'table.marks': 'Marks',
      'table.status': 'Status',
      'table.tamil.name': 'Part A — Tamil',
      'table.tamil.note': 'Min. 60 / 150 required',
      'table.gs.name': 'General Studies',
      'table.gs.note': 'Max 112.5 marks',
      'table.apt.name': 'Aptitude & Mental Ability',
      'table.apt.note': 'Max 37.5 marks',

      'badge.pass': 'Pass',
      'badge.fail': 'Below 60',
      'badge.evaluated': 'Evaluated',
      'badge.notEvaluated': 'Not evaluated',

      'bar.tamil': 'Part A Tamil (60 min line marked)',
      'bar.total': 'Total Score (90 min line marked)',

      'cutoff.strong': 'Important:',
      'cutoff.text':
        'Reaching the minimum qualifying marks (60 in Tamil and 90 overall) does not mean selection. Actual cut-off marks differ by post, reservation category, gender, PSTM status, and number of vacancies.',

      // Ad slots
      'ad.label': 'Advertisement',
      'ad.slot1.desc': 'Reserved space — no ad code loaded',
      'ad.slot2.desc': 'Reserved space — no ad code loaded',

      // Reference section
      'ref.title': 'Marking Scheme & Evaluation Rules',
      'ref.col.part': 'Paper Section',
      'ref.col.q': 'Questions',
      'ref.col.max': 'Max Marks',
      'ref.row.tamil': 'Part A — Tamil Eligibility & Scoring',
      'ref.row.gs': 'Part B — General Studies',
      'ref.row.apt': 'Part B — Aptitude & Mental Ability',
      'ref.row.total': 'Total',
      'rules.title': 'How Evaluation Works',
      'rules.li1': 'Each correct answer awards 1.5 marks. There is no negative marking for wrong or unanswered questions.',
      'rules.li2': 'Candidates must score at least 60 marks (40 correct answers) out of 150 in Part A Tamil.',
      'rules.li3': 'If Part A Tamil marks are below 60, the remaining sections (General Studies and Aptitude) are not evaluated.',
      'rules.li4': 'Always verify final scores and rules against the official TNPSC Group 4 notification and answer key.',

      // About page
      'about.title': 'About This Calculator',
      'about.lead':
        'A fast, lightweight, unofficial tool built to help TNPSC Group 4 candidates check their estimated marks accurately.',
      'about.h1': 'Purpose',
      'about.p1':
        'After checking answers against a provisional or final answer key, candidates often need a quick way to calculate marks across all three sections without arithmetic mistakes. This tool works reliably even on slow mobile data connections with no login, no tracking accounts, and no unnecessary downloads.',
      'about.h2': 'Scoring Method Used',
      'about.li1': 'Part A — Tamil Eligibility-cum-Scoring Test: 0 to 100 questions (max 150 marks).',
      'about.li2': 'General Studies: 0 to 75 questions (max 112.5 marks).',
      'about.li3': 'Aptitude & Mental Ability: 0 to 25 questions (max 37.5 marks).',
      'about.li4': 'Each correct answer equals 1.5 marks. Wrong or blank answers carry 0 marks (no negative marking).',
      'about.li5': 'If Part A Tamil marks are below 60 out of 150, other sections are marked as not evaluated.',
      'about.li6': 'When Tamil meets the 60 mark minimum, the total out of 300 is checked against the 90 mark minimum.',
      'about.h3': 'Unofficial Notice',
      'about.p3':
        'This website is independent and unofficial. It is not connected with, sponsored by, or endorsed by the Tamil Nadu Public Service Commission (TNPSC). Reaching the minimum qualifying marks does not guarantee selection; actual cut-offs vary by post, category, and year.',

      // Contact page
      'contact.title': 'Contact',
      'contact.lead':
        'Found a bug, a Tamil translation issue, or a discrepancy with the marking scheme? Let us know.',
      'contact.box.label': 'Email (placeholder — update before launch)',
      'contact.p1':
        'Because this site has no backend server or database, we do not collect form submissions here. Please write directly by email for:',
      'contact.li1': 'Reporting calculation or validation errors.',
      'contact.li2': 'Suggesting clearer English or Tamil wording.',
      'contact.li3': 'Flagging changes in official TNPSC Group 4 exam pattern notifications.',
      'contact.p2':
        'Note: As an unofficial site, we cannot answer queries regarding official applications, hall tickets, exam dates, certificates, or selection results. For those, please use the official TNPSC portal.',

      // Privacy Policy page
      'privacy.title': 'Privacy Policy',
      'privacy.lead':
        'Plain-language summary of how this website handles your data.',
      'privacy.updated': 'Last updated: December 2026',
      'privacy.h1': 'No Personal Data Collection',
      'privacy.p1':
        'This calculator does not require registration, login, phone number, or email. The answer counts you type into the calculator are processed entirely inside your web browser using JavaScript and are never sent to any server or stored in a database.',
      'privacy.h2': 'Local Browser Storage',
      'privacy.p2':
        'When you switch between English and Tamil or between dark and light themes, your browser stores those preferences locally using localStorage (keys: tnpsc_g4_lang and tnpsc_g4_theme) so the same settings load next time. You can clear them anytime through your browser settings.',
      'privacy.h3': 'Advertising & Future Third-Party Cookies',
      'privacy.p3':
        'Currently, this site contains empty reserved spaces for future advertisements and does not load any advertising scripts or tracking cookies. If advertising (such as Google AdSense) is enabled in the future, this policy will be updated to explain how ad providers use cookies or device identifiers and how you can manage your choices.',
      'privacy.h4': 'Hosting & Server Logs',
      'privacy.p4':
        'This static website is designed to be hosted on Cloudflare Pages. Standard technical request logs (such as IP address, browser type, and requested page) may be processed by the hosting provider for security and reliability.',
      'privacy.h5': 'Questions',
      'privacy.p5':
        'If you have questions about this privacy policy, please visit the Contact page.',
    },

    ta: {
      // Meta titles & descriptions
      'meta.home.title': 'TNPSC குரூப் 4 மதிப்பெண் கணிப்பான் (அதிகாரப்பூர்வமற்றது)',
      'meta.home.desc':
        'தமிழ் மற்றும் ஆங்கிலத்தில் வேகமான, அதிகாரப்பூர்வமற்ற TNPSC குரூப் 4 மதிப்பெண் கணிப்பான். பகுதி அ தமிழ் தகுதி (60/150) மற்றும் 300-க்கு மொத்த மதிப்பெண்ணை கணக்கிடுங்கள்.',
      'meta.about.title': 'எங்களைப் பற்றி — TNPSC குரூப் 4 மதிப்பெண் கணிப்பான்',
      'meta.about.desc':
        'இந்த அதிகாரப்பூர்வமற்ற TNPSC குரூப் 4 மதிப்பெண் கணிப்பான் எவ்வாறு செயல்படுகிறது மற்றும் மதிப்பீட்டு விதிமுறைகள்.',
      'meta.contact.title': 'தொடர்பு — TNPSC குரூப் 4 மதிப்பெண் கணிப்பான்',
      'meta.contact.desc':
        'கணக்கீட்டுத் தவறுகள் அல்லது மொழிபெயர்ப்பு மேம்பாடுகளைத் தெரிவிக்க எங்களைத் தொடர்பு கொள்ளவும்.',
      'meta.privacy.title': 'தனியுரிமைக் கொள்கை — TNPSC குரூப் 4 மதிப்பெண் கணிப்பான்',
      'meta.privacy.desc':
        'இந்த அதிகாரப்பூர்வமற்ற TNPSC குரூப் 4 மதிப்பெண் கணிப்பானின் தனியுரிமைக் கொள்கை.',

      // Global chrome
      'skip.main': 'முக்கிய உள்ளடக்கத்திற்குச் செல்லவும்',
      'notice.unofficial.strong': 'அதிகாரப்பூர்வமற்ற தளம்:',
      'notice.unofficial.text':
        'தமிழ்நாடு அரசுப் பணியாளர் தேர்வாணையத்துடன் (TNPSC) எந்தத் தொடர்பும் இல்லை.',
      'brand.name': 'TNPSC குரூப் 4',
      'brand.sub': 'மதிப்பெண் கணிப்பான்',
      'nav.aria': 'முதன்மை வழிசெலுத்தல்',
      'nav.home': 'கணிப்பான்',
      'nav.about': 'அறிமுகம்',
      'nav.contact': 'தொடர்பு',
      'nav.privacy': 'தனியுரிமைக் கொள்கை',
      'lang.aria': 'மொழியைத் தேர்ந்தெடுக்கவும்',
      'theme.toLight': 'வெளிர் வண்ணத்திற்கு மாற்று',
      'theme.toDark': 'கருமை வண்ணத்திற்கு மாற்று',
      'footer.unofficial':
        'இது தேர்வர்கள் தங்கள் TNPSC குரூப் 4 மதிப்பெண்களை மதிப்பிடுவதற்காக உருவாக்கப்பட்ட சுயாதீனமான, அதிகாரப்பூர்வமற்ற கருவியாகும். இதற்கும் TNPSC-க்கும் எந்தத் தொடர்பும் இல்லை.',
      'footer.rights': 'அனைத்துக் கணக்கீடுகளும் உங்கள் உலாவியிலேயே நடைபெறுகின்றன.',

      // Home header & facts
      'home.title': 'TNPSC குரூப் 4 மதிப்பெண் கணிப்பான்',
      'home.lead':
        '300-க்கு உங்கள் மதிப்பெண்ணைக் கணக்கிட ஒவ்வொரு பிரிவிலும் சரியாக விடையளித்த கேள்விகளின் எண்ணிக்கையை உள்ளிடவும்.',
      'fact.perQ.label': 'ஒரு சரியான விடைக்கு',
      'fact.perQ.value': '1.5 மதிப்பெண்',
      'fact.neg.label': 'எதிர்மறை மதிப்பெண்',
      'fact.neg.value': 'இல்லை',
      'fact.tamilMin.label': 'தமிழ் குறைந்தபட்சம்',
      'fact.tamilMin.value': '60 / 150',
      'fact.totalMin.label': 'மொத்த குறைந்தபட்சம்',
      'fact.totalMin.value': '90 / 300',

      // Calculator form
      'form.title': 'சரியான விடைகளின் எண்ணிக்கை',
      'form.subtitle': 'முழு எண்களை மட்டும் உள்ளிடவும். தசம எண்கள் ஏற்கப்படாது.',
      'field.tamil.label': 'பகுதி அ — தமிழ் தகுதி மற்றும் மதிப்பீடு',
      'field.tamil.range': '0 முதல் 100',
      'field.tamil.hint': '100 கேள்விகள் · அதிகபட்சம் 150 · குறைந்தபட்சம் 60 மதிப்பெண் (40 சரி)',
      'field.gs.label': 'பொது அறிவு (General Studies)',
      'field.gs.range': '0 முதல் 75',
      'field.gs.hint': '75 கேள்விகள் · அதிகபட்சம் 112.5 மதிப்பெண்',
      'field.aptitude.label': 'திறனறிவு & மனக்கணக்கு (Aptitude)',
      'field.aptitude.range': '0 முதல் 25',
      'field.aptitude.hint': '25 கேள்விகள் · அதிகபட்சம் 37.5 மதிப்பெண்',
      'field.suffix.correct': 'சரி',
      'btn.calculate': 'மதிப்பெண் கணக்கிடு',
      'btn.reset': 'அழி',
      'btn.print': 'அச்சிடு / PDF சேமி',
      'form.footnote':
        'நீங்கள் உள்ளிடும் எண்கள் உங்கள் சாதனத்திலேயே இருக்கும்; எந்த சர்வருக்கும் அனுப்பப்படாது.',

      // Validation errors
      'err.required': 'தயவுசெய்து {min} முதல் {max} வரை ஒரு முழு எண்ணை உள்ளிடவும்.',
      'err.whole_number':
        'முழு எண்களை மட்டும் உள்ளிடவும் (புள்ளி, மைனஸ் குறி அல்லது எழுத்துக்கள் கூடாது).',
      'err.range': 'மதிப்பு {min} முதல் {max} வரை இருக்க வேண்டும்.',

      // Result panel
      'result.title': 'மதிப்பெண் முடிவு',
      'result.subtitle': 'ஒரு சரியான விடைக்கு 1.5 மதிப்பெண்; எதிர்மறை மதிப்பெண் இல்லை.',
      'result.empty.title': 'உங்கள் மதிப்பெண் விவரம் இங்கே காட்டப்படும்',
      'result.empty.body':
        'சரியான விடைகளை உள்ளிட்டு "மதிப்பெண் கணக்கிடு" என்பதை அழுத்தவும்:',
      'result.empty.li1': 'பகுதி அ தமிழ் 60 / 150 குறைந்தபட்சத்தை எட்டுகிறதா என அறியலாம்.',
      'result.empty.li2': 'தமிழ், பொது அறிவு, திறனறிவு ஆகிய பிரிவு வாரியான மதிப்பெண்கள்.',
      'result.empty.li3': '300-க்கு மொத்த மதிப்பெண் மற்றும் 90 குறைந்தபட்சத் தகுதி நிலை.',

      'status.passed.label': 'தகுதி நிலை — குறைந்தபட்சம் பூர்த்தி',
      'status.passed.msg':
        'பகுதி அ தமிழ் 60 / 150 குறைந்தபட்சத்தைப் பூர்த்தி செய்துள்ளது; மொத்த மதிப்பெண்ணும் 90 / 300 குறைந்தபட்சத்தை எட்டியுள்ளது.',
      'status.belowTotal.label': 'தகுதி நிலை — மொத்தம் 90-க்கு குறைவு',
      'status.belowTotal.msg':
        'பகுதி அ தமிழ் தகுதித் தேர்வில் தேர்ச்சி (60 / 150 அல்லது அதற்கு மேல்). ஆனால் மொத்த மதிப்பெண் 90 குறைந்தபட்சத்தை எட்டவில்லை.',
      'status.tamilFailed.label': 'மதிப்பீடு செய்யப்படாது — தமிழ் குறைந்தபட்சம் இல்லை',
      'status.tamilFailed.msg':
        'பகுதி அ தமிழ் மதிப்பெண் 150-க்கு 60-க்கும் குறைவாக உள்ளது. தமிழ் குறைந்தபட்சம் பூர்த்தியாகாததால், பொது அறிவு மற்றும் திறனறிவுப் பகுதிகள் மதிப்பீடு செய்யப்படாது.',

      'total.label': 'மொத்த மதிப்பெண்',
      'total.notEvaluated': 'மதிப்பீடு இல்லை',
      'total.pct': '300-க்கு {pct}%',
      'total.tamilOnlyHint':
        'பகுதி அ தமிழில் குறைந்தது 40 சரியான விடைகள் (60 மதிப்பெண்) அவசியம்.',

      'table.section': 'பிரிவு',
      'table.correct': 'சரி',
      'table.marks': 'மதிப்பெண்',
      'table.status': 'நிலை',
      'table.tamil.name': 'பகுதி அ — தமிழ்',
      'table.tamil.note': 'குறைந்தது 60 / 150',
      'table.gs.name': 'பொது அறிவு',
      'table.gs.note': 'அதிகபட்சம் 112.5',
      'table.apt.name': 'திறனறிவு & மனக்கணக்கு',
      'table.apt.note': 'அதிகபட்சம் 37.5',

      'badge.pass': 'தேர்ச்சி',
      'badge.fail': '60-க்கு கீழ்',
      'badge.evaluated': 'மதிப்பிடப்பட்டது',
      'badge.notEvaluated': 'மதிப்பீடு இல்லை',

      'bar.tamil': 'பகுதி அ தமிழ் (60 குறைந்தபட்சக் கோடு)',
      'bar.total': 'மொத்த மதிப்பெண் (90 குறைந்தபட்சக் கோடு)',

      'cutoff.strong': 'முக்கியக் குறிப்பு:',
      'cutoff.text':
        'குறைந்தபட்சத் தகுதி மதிப்பெண்ணை (தமிழில் 60, மொத்தத்தில் 90) பெறுவது பணித் தேர்வை உறுதி செய்யாது. பதவி, இடஒதுக்கீடுப் பிரிவு, பாலினம், PSTM மற்றும் காலியிடங்களைப் பொறுத்து கட்-ஆஃப் (Cut-off) மதிப்பெண்கள் மாறுபடும்.',

      // Ad slots
      'ad.label': 'விளம்பரம்',
      'ad.slot1.desc': 'விளம்பரத்திற்கான ஒதுக்கப்பட்ட இடம் — குறியீடு இணைக்கப்படவில்லை',
      'ad.slot2.desc': 'விளம்பரத்திற்கான ஒதுக்கப்பட்ட இடம் — குறியீடு இணைக்கப்படவில்லை',

      // Reference section
      'ref.title': 'மதிப்பீட்டுத் திட்டம் மற்றும் விதிகள்',
      'ref.col.part': 'தேர்வுப் பிரிவு',
      'ref.col.q': 'கேள்விகள்',
      'ref.col.max': 'அதிகபட்சம்',
      'ref.row.tamil': 'பகுதி அ — தமிழ் தகுதி & மதிப்பீடு',
      'ref.row.gs': 'பகுதி ஆ — பொது அறிவு',
      'ref.row.apt': 'பகுதி ஆ — திறனறிவு & மனக்கணக்கு',
      'ref.row.total': 'மொத்தம்',
      'rules.title': 'மதிப்பீடு செய்யும் முறை',
      'rules.li1': 'ஒவ்வொரு சரியான விடைக்கும் 1.5 மதிப்பெண். தவறான அல்லது விடையளிக்காத கேள்விகளுக்கு எதிர்மறை மதிப்பெண் இல்லை.',
      'rules.li2': 'பகுதி அ தமிழில் 150-க்கு குறைந்தது 60 மதிப்பெண்கள் (40 சரியான விடைகள்) பெற வேண்டும்.',
      'rules.li3': 'தமிழில் 60 மதிப்பெண்ணிற்குக் கீழ் பெற்றால், பொது அறிவு மற்றும் திறனறிவுப் பகுதிகள் மதிப்பீடு செய்யப்படாது.',
      'rules.li4': 'இறுதி மதிப்பெண் மற்றும் விதிகளை எப்போதும் அதிகாரப்பூர்வ TNPSC அறிவிப்பு மற்றும் விடைக்குறிப்புடன் ஒப்பிட்டு சரிபார்க்கவும்.',

      // About page
      'about.title': 'இந்தக் கணிப்பானைப் பற்றி',
      'about.lead':
        'TNPSC குரூப் 4 தேர்வர்கள் தங்கள் மதிப்பெண்களை எளிதாகவும் துல்லியமாகவும் கணக்கிட உதவும் அதிகாரப்பூர்வமற்ற கருவி.',
      'about.h1': 'நோக்கம்',
      'about.p1':
        'விடைக்குறிப்பைச் சரிபார்த்த பிறகு, மூன்று பிரிவுகளிலும் கூட்டல் தவறுகள் இல்லாமல் மதிப்பெண்ணை உடனே கணக்கிட இந்தத் தளம் உதவுகிறது. மெதுவான மொபைல் டேட்டாவிலும் வேகமாகச் செயல்படும் வகையில் எளிமையாக உருவாக்கப்பட்டுள்ளது.',
      'about.h2': 'பயன்படுத்தப்படும் மதிப்பீட்டு முறை',
      'about.li1': 'பகுதி அ — தமிழ் தகுதி மற்றும் மதிப்பீட்டுத் தேர்வு: 0 முதல் 100 கேள்விகள் (அதிகபட்சம் 150).',
      'about.li2': 'பொது அறிவு: 0 முதல் 75 கேள்விகள் (அதிகபட்சம் 112.5).',
      'about.li3': 'திறனறிவு & மனக்கணக்கு நுண்ணறிவு: 0 முதல் 25 கேள்விகள் (அதிகபட்சம் 37.5).',
      'about.li4': 'ஒரு சரியான விடைக்கு 1.5 மதிப்பெண். எதிர்மறை மதிப்பெண் கிடையாது.',
      'about.li5': 'தமிழில் 60 / 150-க்குக் கீழ் பெற்றால் மற்ற பிரிவுகள் மதிப்பீடு செய்யப்படாது எனக் காட்டப்படும்.',
      'about.li6': 'தமிழ் தகுதி பூர்த்தியானால், 300-க்கு மொத்த மதிப்பெண் 90 குறைந்தபட்சத்துடன் ஒப்பிடப்படும்.',
      'about.h3': 'அதிகாரப்பூர்வமற்ற அறிவிப்பு',
      'about.p3':
        'இத்தளம் தமிழ்நாடு அரசுப் பணியாளர் தேர்வாணையத்துடன் (TNPSC) எந்தத் தொடர்பும் கொண்டதல்ல. குறைந்தபட்ச மதிப்பெண் பெறுவது பணித் தேர்வை உறுதி செய்யாது; கட்-ஆஃப் மதிப்பெண்கள் மாறுபடும்.',

      // Contact page
      'contact.title': 'தொடர்பு',
      'contact.lead':
        'கணக்கீட்டுப் பிழை, தமிழ் மொழிபெயர்ப்புத் திருத்தம் அல்லது பரிந்துரைகள் இருந்தால் எங்களுக்குத் தெரிவிக்கவும்.',
      'contact.box.label': 'மின்னஞ்சல் (மாதிரி — வெளியிடும் முன் மாற்றவும்)',
      'contact.p1':
        'இந்தத் தளத்தில் டேட்டாபேஸ் அல்லது படிவச் சேமிப்பு இல்லாததால், கீழ்க்கண்டவற்றிற்கு நேரடியாக மின்னஞ்சல் அனுப்பவும்:',
      'contact.li1': 'கணக்கீடு அல்லது உள்ளீட்டுச் சரிபார்ப்புப் பிழைகளைத் தெரிவிக்க.',
      'contact.li2': 'தமிழ் அல்லது ஆங்கில வாசகங்களை மேம்படுத்தப் பரிந்துரைக்க.',
      'contact.li3': 'அதிகாரப்பூர்வ TNPSC தேர்வு முறை மாற்றங்களைக் குறிப்பிட.',
      'contact.p2':
        'குறிப்பு: இது அதிகாரப்பூர்வமற்ற தளம் என்பதால் விண்ணப்பம், ஹால் டிக்கெட், தேர்வுத் தேதி, சான்றிதழ் அல்லது தேர்வு முடிவு தொடர்பான கேள்விகளுக்கு எங்களால் பதிலளிக்க இயலாது.',

      // Privacy Policy page
      'privacy.title': 'தனியுரிமைக் கொள்கை',
      'privacy.lead':
        'இத்தளம் உங்கள் தகவல்களை எவ்வாறு கையாள்கிறது என்பதன் எளிய விளக்கம்.',
      'privacy.updated': 'கடைசியாகப் புதுப்பிக்கப்பட்டது: டிசம்பர் 2026',
      'privacy.h1': 'தனிப்பட்ட தரவு சேகரிப்பு இல்லை',
      'privacy.p1':
        'இக்கணிப்பானைப் பயன்படுத்தப் பதிவு, உள்நுழைவு அல்லது மின்னஞ்சல் தேவையில்லை. நீங்கள் உள்ளிடும் விடை எண்ணிக்கைகள் உங்கள் உலாவியிலேயே கணக்கிடப்படுகின்றன; அவை எந்த சர்வருக்கும் அனுப்பப்படவோ சேமிக்கப்படவோ இல்லை.',
      'privacy.h2': 'உலாவி உள்ளூர்ச் சேமிப்பு (localStorage)',
      'privacy.p2':
        'நீங்கள் தமிழ் / ஆங்கிலம் அல்லது கருமை / வெளிர் வண்ணத் தீமைத் தேர்ந்தெடுக்கும்போது, அடுத்த முறையும் அதே அமைப்பு வர உங்கள் உலாவியின் localStorage (tnpsc_g4_lang, tnpsc_g4_theme) இல் மட்டும் அவை சேமிக்கப்படுகின்றன.',
      'privacy.h3': 'விளம்பரம் மற்றும் எதிர்காலக் குக்கீகள்',
      'privacy.p3':
        'தற்போது இத்தளத்தில் எதிர்கால விளம்பரங்களுக்காகக் காலியான இடங்கள் மட்டுமே ஒதுக்கப்பட்டுள்ளன; எந்த விளம்பரக் குறியீடும் இல்லை. எதிர்காலத்தில் விளம்பரங்கள் (எ.கா. Google AdSense) இணைக்கப்பட்டால், குக்கீகள் பற்றிய விவரம் இங்கே புதுப்பிக்கப்படும்.',
      'privacy.h4': 'ஹோஸ்டிங் மற்றும் சர்வர் பதிவுகள்',
      'privacy.p4':
        'இந்தத் தளம் Cloudflare Pages இல் இயக்கப்பட வடிவமைக்கப்பட்டுள்ளது. பாதுகாப்பு மற்றும் நம்பகத்தன்மைக்காக அடிப்படை தொழில்நுட்பக் கோரிக்கைப் பதிவுகள் ஹோஸ்டிங் நிறுவனத்தால் செயலாக்கப்படலாம்.',
      'privacy.h5': 'கேள்விகள்',
      'privacy.p5':
        'இந்தத் தனியுரிமைக் கொள்கை குறித்த கேள்விகளுக்கு தொடர்புப் பக்கத்தைப் பார்க்கவும்.',
    },
  };

  var STORAGE_KEY = 'tnpsc_g4_lang';

  function getSavedLang() {
    try {
      var saved = root.localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'ta') {
        return saved;
      }
    } catch (e) {
      // Ignore storage errors (private browsing / restricted settings)
    }
    return 'en';
  }

  function saveLang(lang) {
    try {
      root.localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      // Ignore storage errors
    }
  }

  function t(lang, key, vars) {
    var dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
    var template =
      Object.prototype.hasOwnProperty.call(dict, key)
        ? dict[key]
        : Object.prototype.hasOwnProperty.call(TRANSLATIONS.en, key)
          ? TRANSLATIONS.en[key]
          : key;

    if (!vars) {
      return template;
    }

    return template.replace(/\{(\w+)\}/g, function (_, name) {
      return Object.prototype.hasOwnProperty.call(vars, name)
        ? String(vars[name])
        : '{' + name + '}';
    });
  }

  function applyTranslations(lang) {
    var active = lang === 'ta' ? 'ta' : 'en';
    var doc = root.document;
    doc.documentElement.setAttribute('lang', active);

    // Update page title & meta description
    var pageKey = doc.body.getAttribute('data-page');
    if (pageKey) {
      doc.title = t(active, 'meta.' + pageKey + '.title');
      var metaDesc = doc.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', t(active, 'meta.' + pageKey + '.desc'));
      }
    }

    // Update text content bindings
    var nodes = doc.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i += 1) {
      var el = nodes[i];
      el.textContent = t(active, el.getAttribute('data-i18n'));
    }

    // Update aria-label bindings
    var ariaNodes = doc.querySelectorAll('[data-i18n-aria]');
    for (var j = 0; j < ariaNodes.length; j += 1) {
      var ariaEl = ariaNodes[j];
      ariaEl.setAttribute('aria-label', t(active, ariaEl.getAttribute('data-i18n-aria')));
    }

    // Update toggle button states
    var toggleButtons = doc.querySelectorAll('[data-lang-btn]');
    for (var k = 0; k < toggleButtons.length; k += 1) {
      var btn = toggleButtons[k];
      var isCurrent = btn.getAttribute('data-lang-btn') === active;
      btn.setAttribute('aria-pressed', isCurrent ? 'true' : 'false');
    }

    saveLang(active);
    return active;
  }

  root.Group4I18n = {
    TRANSLATIONS: TRANSLATIONS,
    getSavedLang: getSavedLang,
    t: t,
    applyTranslations: applyTranslations,
  };
})(window);
