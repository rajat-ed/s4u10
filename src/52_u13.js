/* ==================== UNIT 13 START: Information and Communication Technology (C13.1–C13.4, 10 hours) ==================== */
UNITS[12] = {
  n: 13, title: 'Information and Communication Technology',
  lessons: [
    { id: 'u13-l1', num: '13.1', title: 'Digital signals, bits and bytes', curriculum: ['C13.1'],
      keys: ['An analogue signal varies smoothly; a digital signal has only two levels, 0 and 1.', 'A bit is one binary digit; a byte is 8 bits and can store 256 different values, such as one letter.'],
      blocks: [
        { think: 'A light switch is either on or off. How many switches would you need to give each letter of the English alphabet its own pattern? Work it out, then read on.' },
        { p: 'A **signal** carries information. An [[analogue signal]] changes smoothly and can take any value, like the sound wave of your voice or the needle of an old meter. A [[digital signal]] has only two levels: on or off, high or low voltage, written **1** and **0**. Computers, phones and fibre links all use digital signals.' },
        { p: 'Each 0 or 1 is a [[bit]] (binary digit). Eight bits make a [[byte]]. With 8 bits there are 2⁸ = **256** different patterns, enough to give every letter, digit and symbol its own code. In the ASCII code, for example, the letter A is 01000001.' },
        { ix: 'u13bits' },
        { table: { caption: 'Units of digital information', head: ['Unit', 'Size', 'Roughly holds'], rows: [['1 bit', '0 or 1', 'One yes-or-no answer'], ['1 byte (B)', '8 bits', 'One letter'], ['1 kilobyte (KB)', '1,024 bytes', 'A short paragraph'], ['1 megabyte (MB)', '1,024 KB', 'A minute of MP3 music, a phone photo is 2–5 MB'], ['1 gigabyte (GB)', '1,024 MB', 'About 1–2 hours of standard video'], ['1 terabyte (TB)', '1,024 GB', 'Hundreds of thousands of photos']] } },
        { ix: 'u13size' }
      ] },
    { id: 'u13-l2', num: '13.2', title: 'Sending digital signals', curriculum: ['C13.1'],
      keys: ['Sound, pictures and text are converted to bits, sent through cable, fibre or radio, and converted back.', 'Digital signals resist noise: a repeater can rebuild perfect 0s and 1s, so copies do not lose quality.'],
      blocks: [
        { think: 'When you send a voice message from Jumla to Kathmandu, it may pass through towers, cables and optical fibres. Why does it arrive as clear as it left? Decide, then read on.' },
        { olist: ['**Encoding**: a microphone or camera turns sound or light into an electrical signal; an analogue-to-digital converter samples it and turns each sample into a binary number.', '**Compression**: the data is made smaller (MP3, JPEG, MP4) so it sends faster.', '**Transmission**: the bits travel as voltage pulses in copper wire, light pulses in optical fibre, or radio waves from mobile towers and satellites.', '**Regeneration**: on long routes, repeaters read the weakened pulses and send out fresh, clean ones.', '**Decoding**: the receiver turns the bits back into sound, pictures or text.'] },
        { ix: 'u13signal' },
        { list: ['Digital signals can be copied and re-sent many times without losing quality.', 'Extra check bits let errors be found and corrected.', 'Data can be compressed and encrypted (scrambled for privacy).', 'Many signals can share one fibre or radio channel.'] }
      ] },
    { id: 'u13-l3', num: '13.3', title: 'Digital technology in daily life', curriculum: ['C13.2'],
      keys: ['Digital technology brings learning, payments, health care, government services and friends closer.', 'It also brings screen overuse, cyberbullying, fraud, misinformation, privacy loss and e-waste.', 'In Nepal, mobile broadband subscriptions exceed 90% of the population, yet the ITU estimates only about 48% of people actually use the internet (2026).'],
      blocks: [
        { think: 'Think of one way a phone made your family’s life easier this month, and one way it caused a problem. Which was easier to think of? Read on.' },
        { ix: 'u13nepal' },
        { table: { caption: 'Effects of digital technology', head: ['Positive', 'Negative'], rows: [['Online learning and digital libraries', 'Too much screen time; poor sleep and posture; eye strain'], ['Mobile banking and QR payments save time', 'Online fraud and phishing; losing money to scams'], ['Telemedicine reaches remote districts', 'Cyberbullying and harassment'], ['Government services online (passports, tax, licences)', 'Fake news and misinformation spread quickly'], ['Video calls keep migrant families in touch', 'Loss of privacy; personal data misused'], ['Digital maps, weather and disaster alerts', 'Addiction to games and social media'], ['New jobs in IT and online business', 'Electronic waste from old devices']] } },
        { ix: 'u13effects' }
      ] },
    { id: 'u13-l4', num: '13.4', title: 'Netizenship, online reputation and digital wellbeing', curriculum: ['C13.3'],
      keys: ['A good netizen (digital citizen) is respectful, honest, safe and responsible online.', 'Your digital footprint is permanent: think before you post, protect your accounts, and keep personal details private.', 'Digital wellbeing means using technology in a way that supports your health, sleep, learning and relationships.'],
      blocks: [
        { think: 'A post you write today might be read by a college admissions officer or employer in five years. Does that change what you would post? Read on.' },
        { p: 'A [[netizen]] (network citizen) is anyone who uses the internet. Being a **good digital citizen** means bringing the same values online that we use offline: respect, honesty, kindness and responsibility. It also means knowing your rights and the law: in Nepal, the Electronic Transactions Act, 2063 makes hacking, publishing illegal material and online harassment punishable offences, and cybercrime can be reported to the Nepal Police Cyber Bureau.' },
        { h3: 'Online reputation' },
        { p: 'Everything you post, share, like or comment on leaves a [[digital footprint]]. Screenshots and copies can last for years even after you delete a post. Your [[online reputation]] is what people learn about you from this footprint.' },
        { list: ['Think before you post: would you be happy for a teacher, parent or future employer to see it?', 'Never share passwords, your address, phone number or photos you would not want public.', 'Use strong, different passwords and turn on two-step verification.', 'Check privacy settings so only people you know see your posts.', 'Check facts and sources before sharing news.', 'Give credit when you use other people’s work.'] },
        { h3: 'Digital wellbeing' },
        { list: ['Set times without screens, especially the hour before sleep.', 'Turn off non-essential notifications.', 'Follow the 20-20-20 rule for your eyes: every 20 minutes, look at something 20 feet (6 m) away for 20 seconds.', 'Keep phones away during meals and homework.', 'If something online makes you upset or unsafe, stop, save evidence, block, and tell a trusted adult.'] },
        { ix: 'u13netizen' },
        { help: ['1098', '100'] }
      ] },
    { id: 'u13-l5', num: '13.5', title: 'Creating and editing audio and video', curriculum: ['C13.4'],
      keys: ['Phones and computers record audio (MP3, WAV, AAC/M4A) and video (MP4, MOV, MKV, AVI).', 'Basic editing: cut (trim unwanted parts) and join (put clips in order).'],
      blocks: [
        { think: 'You record a 3-minute video for a school project, but the first 20 seconds are you fixing the camera. What do you need to do before presenting it? Read on.' },
        { p: 'A phone’s voice recorder and camera app can record good audio and video. Record in a quiet place, hold the device steady (or rest it on something firm), keep the microphone 15–30 cm from the speaker, and film with light falling on the subject, not behind it.' },
        { table: { caption: 'Common media file formats', head: ['Type', 'Format', 'Note'], rows: [['Audio', 'MP3', 'Compressed; small files; plays almost everywhere'], ['Audio', 'WAV', 'Uncompressed; large; best quality for editing'], ['Audio', 'AAC / M4A', 'Compressed; used by many phones'], ['Video', 'MP4', 'Most common video format; good quality, small size'], ['Video', 'MOV', 'Used by Apple devices'], ['Video', 'MKV, AVI', 'Container formats for video and audio']] } },
        { p: 'Editing apps (free ones exist for every phone and computer) work in the same way: clips are placed on a **timeline**. **Cutting** (trimming) removes unwanted parts from the start, end or middle. **Joining** places clips one after another. The finished project is **exported** as a single file, usually MP4 for video or MP3 for audio.' },
        { ix: 'u13editor' },
        { ix: 'u13formats' }
      ] }
  ],
  glossary: [
    { term: 'Analogue signal', def: 'A signal that varies continuously and can take any value.' },
    { term: 'Digital signal', def: 'A signal with only two levels, represented by 0 and 1.' },
    { term: 'Bit', def: 'A binary digit, 0 or 1: the smallest unit of digital information.' },
    { term: 'Byte', def: 'A group of 8 bits; it can store 256 different values.' },
    { term: 'Binary', def: 'The base-2 number system using only 0 and 1.' },
    { term: 'Repeater', def: 'A device that receives a weakened digital signal and sends out a fresh, clean copy.' },
    { term: 'Netizen', def: 'A citizen of the internet: anyone who uses online networks.' },
    { term: 'Digital citizen', def: 'A person who uses technology responsibly, safely and respectfully.' },
    { term: 'Digital footprint', def: 'The record of everything a person does online.' },
    { term: 'Online reputation', def: 'What others learn and think about a person from their digital footprint.' },
    { term: 'Digital wellbeing', def: 'Using technology in a way that supports physical and mental health.' },
    { term: 'Phishing', def: 'A trick to steal passwords or money with fake messages or websites.' },
    { term: 'Cyberbullying', def: 'Using digital technology to threaten, embarrass or harass someone.' },
    { term: 'File format', def: 'The way data is arranged in a file, shown by its extension such as .mp3 or .mp4.' }
  ],
  formulas: [
    { l: 'u13-l1', codes: ['C13.1'], name: 'Patterns with n bits', f: 'number of values = 2ⁿ (8 bits → 256)' },
    { l: 'u13-l1', codes: ['C13.1'], name: 'Storage units', f: '1 B = 8 bits; 1 KB = 1,024 B; 1 MB = 1,024 KB; 1 GB = 1,024 MB' }
  ],
  mistakes: [
    { l: 'u13-l1', codes: ['C13.1'], title: 'Mixing up bits and bytes', text: 'Internet speeds are usually in megabits per second (Mbps); file sizes in megabytes (MB). 8 bits = 1 byte, so a 40 Mbps line downloads about 5 MB a second.' },
    { l: 'u13-l3', codes: ['C13.2'], title: 'Subscriptions = users', text: 'Many people have two SIM cards. Over 90% subscription does not mean over 90% of people use the internet.' },
    { l: 'u13-l4', codes: ['C13.3'], title: 'Deleting removes it forever', text: 'Others may already have copied or screenshotted a post. Assume anything posted can become permanent.' },
    { l: 'u13-l5', codes: ['C13.4'], title: 'Format = quality', text: 'Changing a file’s extension does not change its contents. Converting to a compressed format reduces quality that cannot be got back.' }
  ],
  worked: [
    { title: 'Binary to decimal', q: 'What decimal number is the byte 01000001, and which letter is it in ASCII?', steps: ['Place values from the right: 1, 2, 4, 8, 16, 32, 64, 128.', 'The 1s are at 64 and 1: 64 + 1 = **65**.', 'In ASCII, 65 is the capital letter **A**.'] },
    { title: 'How long to download?', q: 'A 300 MB video is downloaded on a 40 Mbps connection. Estimate the time.', steps: ['40 Mbps = 40 ÷ 8 = **5 MB per second**.', 'Time = 300 ÷ 5 = **60 seconds** (in practice a little longer).'] }
  ],
  practice: [
    { id: 'u13-q1', type: 'short', m: 2, codes: ['C13.1'], ca: true, q: 'Define digital signal, bit and byte.', model: 'A digital signal has only two levels, 0 and 1. A bit is one binary digit (0 or 1). A byte is a group of 8 bits.', points: ['Digital signal (1).', 'Bit and byte (1).'] },
    { id: 'u13-q2', type: 'mcq', codes: ['C13.1'], ca: true, q: 'How many different values can one byte represent?', options: ['8', '16', '128', '256'], answer: 3, fbOk: 'Correct. 2⁸ = 256.', fbNo: 'Not quite. 8 bits give 2⁸ = 256 patterns.' },
    { id: 'u13-q3', type: 'mcq', codes: ['C13.1'], q: 'What is the decimal value of the binary number 00001010?', options: ['8', '10', '12', '1010'], answer: 1, fbOk: 'Correct. 8 + 2 = 10.', fbNo: 'Not quite. The 1s are in the 8 and 2 places: 8 + 2 = 10.' },
    { id: 'u13-q4', type: 'tf', codes: ['C13.1'], q: 'Digital signals can be regenerated by repeaters, so they lose less quality over long distances than analogue signals.', answer: true, fbOk: 'Correct.', fbNo: 'Not quite. A repeater can rebuild clean 0s and 1s; noise on an analogue signal is amplified along with it.' },
    { id: 'u13-q5', type: 'short', m: 3, codes: ['C13.1'], q: 'Briefly describe how a voice message is transmitted digitally.', model: 'The microphone converts sound into an electrical signal; it is sampled and converted into binary numbers (bits) and compressed; the bits are sent as pulses of electricity, light (fibre) or radio waves; repeaters regenerate them; the receiving phone converts the bits back into sound.', points: ['Conversion to bits (1).', 'Transmission medium (1).', 'Decoding back to sound (1).'] },
    { id: 'u13-q6', type: 'short', m: 3, codes: ['C13.2'], ca: true, q: 'Write three positive and three negative effects of digital technology in daily life.', model: 'Positive: online learning, mobile banking and payments, telemedicine, e-government services, communication with family abroad, disaster alerts. Negative: excessive screen time, cyberbullying, online fraud, misinformation, privacy loss, addiction, e-waste.', points: ['Three positives (1.5).', 'Three negatives (1.5).'] },
    { id: 'u13-q7', type: 'mcq', codes: ['C13.2'], q: 'Nepal’s mobile broadband subscriptions are above 90% of the population, but the ITU estimates about 48% of people use the internet. The main reason for the gap is that…', options: ['the ITU counts only computers', 'many people have more than one SIM card while others have none', 'fibre users are not counted', 'subscriptions include TV'], answer: 1, fbOk: 'Correct. Subscriptions count SIMs, not people.', fbNo: 'Not quite. One person may have two or three subscriptions; others have none. Subscriptions are not people.' },
    { id: 'u13-q8', type: 'short', m: 2, codes: ['C13.3'], ca: true, q: 'What is digital wellbeing? Give one way to maintain it.', model: 'Using digital technology in a balanced way that supports physical and mental health. Ways: limit screen time, no screens before sleep, turn off notifications, take breaks (20-20-20), talk to a trusted adult if upset online.', points: ['Definition (1).', 'One way (1).'] },
    { id: 'u13-q9', type: 'short', m: 3, codes: ['C13.3'], ca: true, q: 'Write three ways to manage your online reputation.', model: 'Think before posting; keep personal details private; use privacy settings; use strong passwords and two-step verification; share only true, respectful content; remove or untag unwanted posts.', points: ['Any three correct ways.'] },
    { id: 'u13-q10', type: 'mcq', codes: ['C13.3'], ca: true, q: 'You receive a message: “You won a prize! Send your OTP to claim it.” What should you do?', options: ['Send the OTP quickly', 'Forward it to friends', 'Do not reply or share the OTP, and report or block it', 'Reply asking for more details'], answer: 2, fbOk: 'Correct. This is phishing; no genuine service asks for your OTP.', fbNo: 'Not quite. Never share an OTP. It is a scam (phishing): block and report it.' },
    { id: 'u13-q11', type: 'tf', codes: ['C13.3'], q: 'A good digital citizen gives credit when using someone else’s photo or writing.', answer: true, fbOk: 'Correct.', fbNo: 'Not quite. Respecting others’ work and crediting it is part of good digital citizenship.' },
    { id: 'u13-q12', type: 'mcq', codes: ['C13.4'], ca: true, q: 'Which of these is a video file format?', options: ['MP3', 'WAV', 'MP4', 'M4A'], answer: 2, fbOk: 'Correct.', fbNo: 'Not quite. MP3, WAV and M4A are audio formats; MP4 is video.' },
    { id: 'u13-q13', type: 'short', m: 2, codes: ['C13.4'], ca: true, q: 'What do cutting and joining mean in audio or video editing?', model: 'Cutting (trimming) removes unwanted parts of a clip; joining places two or more clips one after another to make a single recording.', points: ['Cutting (1).', 'Joining (1).'] },
    { id: 'u13-q14', type: 'tf', codes: ['C13.4'], q: 'WAV files are usually larger than MP3 files of the same recording.', answer: true, fbOk: 'Correct. WAV is uncompressed.', fbNo: 'Not quite. WAV is uncompressed, so it is several times bigger than MP3.' }
  ],
  tasks: [],
  revision: { codes: ['C13.1', 'C13.2', 'C13.3', 'C13.4'], groups: [
    { h: 'Digital signals', points: ['Analogue: continuous. Digital: 0 and 1.', 'Bit; byte = 8 bits = 256 values; KB, MB, GB, TB (× 1,024).', 'Encode → compress → transmit (wire, fibre, radio) → regenerate → decode.'] },
    { h: 'Effects', points: ['+ learning, payments, telemedicine, e-government, family contact.', '− screen time, cyberbullying, fraud, misinformation, privacy, addiction, e-waste.'] },
    { h: 'Netizenship', points: ['Respect, honesty, safety, responsibility; Electronic Transactions Act 2063.', 'Footprint is permanent; privacy settings; strong passwords and 2-step.', 'Wellbeing: limits, sleep, breaks, tell a trusted adult.'] },
    { h: 'Media', points: ['Audio: MP3, WAV, AAC/M4A. Video: MP4, MOV, MKV, AVI.', 'Cut (trim) and join on a timeline; export.'] }] }
};

IX.u13bits = {
  title: 'Eight switches make a byte', code: ['C13.1'], activity: ['C13-A1'], assess: ['C13-S1'],
  goal: 'Turn the eight lamps on and off to make a binary number. Try to make the letter you want.',
  notice: 'Each lamp is worth double the one to its right. Eight lamps give 256 patterns, from 0 to 255.',
  alt: '<p>Place values from left to right: 128, 64, 32, 16, 8, 4, 2, 1. 01000001 = 65 = “A”; 01001110 = 78 = “N”; 01010000 = 80 = “P”; 00110001 = 49 = “1”.</p>',
  init(body) {
    const b = [0, 1, 0, 0, 1, 1, 1, 0];
    body.innerHTML = `<div class="bits" role="group" aria-label="Eight bits">${b.map((x, i) => `<button type="button" data-b="${i}" aria-pressed="${!!x}" aria-label="${x}, bit worth ${128 >> i}"><span>${x}</span></button>`).join('')}</div><p class="mut">${[128, 64, 32, 16, 8, 4, 2, 1].join(' · ')}</p><div class="readout" aria-live="polite"></div><p class="mut">Challenge: make your initial in capital letters (A = 65 … Z = 90).</p>`;
    const show = () => { const n = b.reduce((s, x, i) => s + x * (128 >> i), 0); H.$('.readout', body).innerHTML = `Binary <b>${b.join('')}</b> = decimal <b>${n}</b>${n >= 32 && n < 127 ? ` = ASCII “<b>${H.esc(String.fromCharCode(n))}</b>”` : ''}`; };
    body.addEventListener('click', e => { const t = e.target.closest('[data-b]'); if (!t) return; const i = +t.dataset.b; b[i] = 1 - b[i]; t.setAttribute('aria-pressed', String(!!b[i])); t.querySelector('span').textContent = b[i]; t.setAttribute('aria-label', b[i] + ', bit worth ' + (128 >> i)); show(); }); show();
  }
};
IX.u13size = {
  title: 'How much fits?', code: ['C13.1'], assess: ['C13-S1'],
  goal: 'Choose a storage size and see roughly how many photos, songs or minutes of video it holds.',
  notice: 'Each step up (KB → MB → GB) is about a thousand times bigger. Video fills storage fastest.',
  alt: '<p>Using typical sizes: phone photo 3 MB, MP3 song 4 MB, one minute of HD video 100 MB. 16 GB holds about 5,400 photos, 4,000 songs or 160 minutes of HD video.</p>',
  init(body) { body.innerHTML = '<div class="out" aria-live="polite"></div>'; H.sliders(body, [{ k: 'g', label: 'Storage', min: 1, max: 256, step: 1, v: 16, unit: 'GB' }], v => { const mb = v.g * 1024; H.$('.out', body).innerHTML = H.barChart({ items: [{ label: 'Phone photos (3 MB)', value: mb / 3, text: H.num(Math.floor(mb / 3), 0) }, { label: 'MP3 songs (4 MB)', value: mb / 4, text: H.num(Math.floor(mb / 4), 0) }, { label: 'Minutes of HD video (100 MB)', value: mb / 100, text: H.num(Math.floor(mb / 100), 0) }], label: `What ${v.g} GB holds` }) + `<p>${v.g} GB = ${H.num(mb, 0)} MB = ${H.num(mb * 1024 * 1024 * 8, 0)} bits.</p>`; }); }
};
IX.u13signal = {
  title: 'Noise: analogue versus digital', code: ['C13.1'], activity: ['C13-A2'], assess: ['C13-S1'],
  goal: 'Add noise along a long line, then switch on the repeater.',
  notice: 'Noise distorts both signals. The analogue signal cannot be cleaned without losing detail, but the repeater rebuilds the digital pulses perfectly as long as each is still clearly high or low.',
  alt: '<p>A digital pulse train 1 0 1 1 0 0 1 0 and an analogue wave travel through a noisy line. Small noise: the digital signal is read correctly; the analogue one is visibly distorted. The repeater compares each pulse with a half-way threshold and resends a clean 1 or 0.</p>',
  init(body) {
    const bits = [1, 0, 1, 1, 0, 0, 1, 0]; let rep = false;
    body.innerHTML = `<div class="ctl"><button type="button" class="btn" data-rep aria-pressed="false">Repeater off</button></div><div class="sim"></div><p class="readout" aria-live="polite"></p>`;
    let noise = 0.2;
    const rnd = i => Math.sin(i * 12.9898 + 78.233) * 43758.5453 % 1;
    const draw = () => {
      let a = '', d = '', dr = '', read = [];
      for (let x = 0; x <= 480; x += 3) { const n = rnd(x) * noise; const ya = 60 - 35 * Math.sin(x / 30) + n * 40; a += (x ? 'L' : 'M') + (20 + x) + ' ' + ya.toFixed(1); const bi = Math.min(7, Math.floor(x / 60)), yd = 200 - bits[bi] * 50 + n * 40; d += (x ? 'L' : 'M') + (20 + x) + ' ' + yd.toFixed(1); }
      bits.forEach((bt, i) => { const sample = bt * 50 - rnd(i * 60 + 30) * noise * 40; const r = sample > 25 ? 1 : 0; read.push(r); dr += `M${20 + i * 60} ${200 - r * 50} H${80 + i * 60}`; });
      H.$('.sim', body).innerHTML = `<svg viewBox="0 0 520 260" role="img" aria-label="Analogue and digital signals with noise"><text x="20" y="18" font-size="12" fill="var(--mut)">analogue</text><path d="${a}" fill="none" stroke="${H.C[0]}" stroke-width="2"/><text x="20" y="138" font-size="12" fill="var(--mut)">digital</text><line x1="20" y1="175" x2="500" y2="175" stroke="var(--line)" stroke-dasharray="4 4"/><path d="${rep ? dr : d}" fill="none" stroke="${H.C[1]}" stroke-width="${rep ? 3 : 2}"/></svg>`;
      const ok = read.every((r, i) => r === bits[i]);
      H.$('.readout', body).innerHTML = `Sent <b>${bits.join('')}</b> · received <b>${read.join('')}</b> · ${ok ? 'all bits correct' : '<b>errors</b>: noise is too large to tell 1 from 0'}${rep ? ' · repeater rebuilt clean pulses' : ''}`;
    };
    H.sliders(body, [{ k: 'n', label: 'Noise on the line', min: 0, max: 1.5, step: 0.1, v: 0.2, fmt: x => x.toFixed(1) }], v => { noise = v.n; draw(); });
    body.addEventListener('click', e => { const b = e.target.closest('[data-rep]'); if (!b) return; rep = !rep; b.setAttribute('aria-pressed', String(rep)); b.textContent = rep ? 'Repeater on' : 'Repeater off'; draw(); });
  }
};
IX.u13nepal = {
  title: 'Connected or online? Nepal in numbers', code: ['C13.2'], activity: ['C13-A3'], assess: ['C13-S2'],
  goal: 'Compare subscriptions with the share of people who actually use the internet.',
  notice: 'Subscription counts can exceed 100% because people own several SIMs. The share of people who are online is much lower.',
  alt: '<p>Nepal Telecommunications Authority, mid-May 2026: total broadband subscriptions 146.6% of the population; mobile broadband 94.3%. International Telecommunication Union, ICT Development Index 2026: 48.4% of people use the internet; 73.1% own a mobile phone; 52.5% of households have internet access.</p>',
  init(body) { body.innerHTML = H.barChart({ items: [{ label: 'Broadband subscriptions (all kinds)', value: 146.6 }, { label: 'Mobile broadband subscriptions', value: 94.3 }, { label: 'People who own a mobile phone', value: 73.1 }, { label: 'Households with internet access', value: 52.5 }, { label: 'People who use the internet', value: 48.4 }], unit: '%', max: 150, src: 'Nepal Telecommunications Authority MIS (mid-May 2026); ITU ICT Development Index 2026', label: 'Digital access in Nepal' }); }
};
IX.u13effects = {
  title: 'Sort the effects', code: ['C13.2'], activity: ['C13-A4'], assess: ['C13-S2'],
  goal: 'Sort each example into positive or negative effects of digital technology.',
  notice: 'The same tool can do both: a phone gives a farmer the weather forecast and can also keep a student awake until 2 am.',
  alt: '<p>Positive: paying fees by QR code, telemedicine consultation from Humla, video call with a parent working abroad, earthquake early alerts, free online lessons. Negative: scam OTP messages, mocking comments on a classmate’s photo, scrolling until 2 am, a fake news post shared widely, old phones dumped with household waste.</p>',
  init(body) { H.sorter(body, { bins: [{ id: 'p', label: 'Positive' }, { id: 'n', label: 'Negative' }], items: [['Paying school fees with a QR code', 'p'], ['A doctor in Kathmandu advising a health post in Humla by video', 'p'], ['Video calls with a parent working abroad', 'p'], ['Free online lessons and digital libraries', 'p'], ['Flood warnings by text message', 'p'], ['Scam messages asking for your OTP', 'n'], ['Mocking comments on a classmate’s photo', 'n'], ['Scrolling until 2 am before an exam', 'n'], ['A fake news post shared thousands of times', 'n'], ['Old phones thrown away with household waste', 'n']].map((x, i) => ({ id: 'e' + i, text: x[0], bin: x[1] })) }); }
};
IX.u13netizen = {
  title: 'What would a good netizen do?', code: ['C13.3'], activity: ['C13-A5'], assess: ['C13-S1', 'C13-S2'],
  goal: 'Choose the most responsible action in each situation.',
  notice: 'The best choices protect you and others, keep evidence, and involve a trusted adult when someone may be harmed.',
  alt: '<p>Six situations with the best actions: do not share a friend’s embarrassing photo; check a news story against reliable sources before sharing; never share an OTP and report the message; save evidence, block and tell a trusted adult about harassment; use a strong unique password with two-step verification; credit the creator of a photo you use.</p>',
  init(body) { H.mcqSet(body, [
    { q: 'A friend sends you an embarrassing photo of a classmate and asks you to forward it to the class group.', options: ['Forward it; everyone will laugh', 'Do not forward it, and tell your friend it could hurt the classmate', 'Post it on your own profile', 'Forward it but without a caption'], answer: 1, why: 'Sharing it could humiliate someone and may be cyberbullying. A good netizen stops it spreading.' },
    { q: 'A post says a well-known medicine causes a disease and asks you to share it urgently.', options: ['Share it quickly to warn people', 'Check it against reliable sources such as the Ministry of Health before deciding', 'Share it with “not sure” added', 'Ignore all health news forever'], answer: 1, why: 'Misinformation spreads by quick sharing. Check first.' },
    { q: 'Someone keeps sending you threatening messages.', options: ['Reply with insults', 'Delete everything and say nothing', 'Save screenshots, block the person and tell a trusted adult; report to the platform or police', 'Share their number publicly'], answer: 2, why: 'Evidence and adult help protect you; blocking stops further contact. Child Helpline 1098 can also help.' },
    { q: 'Which password is best for your email?', options: ['Your birthday', 'password123', 'A long phrase only you know, used nowhere else, with two-step verification on', 'The same password as your social media'], answer: 2, why: 'Long, unique passwords with a second step are much harder to break.' },
    { q: 'You use a photo you found online in your school presentation.', options: ['Say you took it', 'Give credit to the creator and check that it may be reused', 'Crop out the watermark', 'There are no rules online'], answer: 1, why: 'Respecting creators’ rights is part of digital citizenship.' },
    { q: 'You notice you spend four hours a day on a game and your sleep is suffering.', options: ['Play more to finish faster', 'Set time limits, keep the phone out of the bedroom at night, and plan other activities', 'Hide it from your family', 'Nothing can be done'], answer: 1, why: 'Small changes to habits restore balance: that is digital wellbeing.' }
  ]); }
};
IX.u13editor = {
  title: 'Cut and join: a mini audio editor', code: ['C13.4'], activity: ['C13-A6'], assess: ['C13-S4'],
  goal: 'Trim the silent parts from two clips, put them in order on the timeline and play the result. You can also record your own clip; it stays on this device.',
  notice: 'Cutting changes a clip’s start and end; joining only changes the order. The exported length is the sum of the trimmed clips.',
  alt: '<p>Clip A: a 6-second tune with 1 second of silence at the start. Clip B: a 4-second bell sound with 1.5 seconds of silence at the end. Trimming A to 1–6 s and B to 0–2.5 s and joining A then B gives a 7.5-second recording.</p>',
  init(body) {
    let ctx = null; const SR = 22050; const clips = [];
    const mk = (name, dur, fn) => { const n = Math.floor(dur * SR), d = new Float32Array(n); for (let i = 0; i < n; i++) d[i] = fn(i / SR); return { name, data: d, a: 0, b: dur }; };
    clips.push(mk('Clip A: tune', 6, t => t < 1 ? 0 : 0.3 * Math.sin(2 * Math.PI * [262, 330, 392, 523, 392][Math.min(4, Math.floor((t - 1)))] * t) * Math.exp(-((t - 1) % 1) * 2)));
    clips.push(mk('Clip B: bell', 4, t => t > 2.5 ? 0 : 0.35 * Math.sin(2 * Math.PI * 880 * t) * Math.exp(-t * 1.6)));
    let order = [0, 1];
    body.innerHTML = '<div class="clips"></div><div class="ctl"><button type="button" class="btn" data-a="swap">Swap order</button><button type="button" class="btn pri" data-a="play">Play joined result</button><button type="button" class="btn" data-a="rec">Record my own clip</button></div><p class="readout" aria-live="polite"></p>';
    const wave = c => { const W = 440, Hh = 60, step = Math.floor(c.data.length / W); let p = ''; for (let x = 0; x < W; x++) { let m = 0; for (let k = 0; k < step; k += 20) m = Math.max(m, Math.abs(c.data[x * step + k] || 0)); p += `M${x} ${30 - m * 70}L${x} ${30 + m * 70}`; } const dur = c.data.length / SR; return `<svg viewBox="0 0 ${W} ${Hh}" role="img" aria-label="Waveform of ${H.esc(c.name)}"><rect x="${c.a / dur * W}" width="${(c.b - c.a) / dur * W}" height="${Hh}" fill="var(--pri-soft)"/><path d="${p}" stroke="var(--pri)" stroke-width="1"/></svg>`; };
    const draw = () => { H.$('.clips', body).innerHTML = order.map((ci, pos) => { const c = clips[ci], dur = c.data.length / SR; return `<div class="panel" style="padding:10px 12px"><strong>${pos + 1}. ${H.esc(c.name)}</strong> <span class="mut">(${dur.toFixed(1)} s)</span><div data-w="${ci}">${wave(c)}</div><div class="sls"><div class="sl"><label for="ca${ci}">Cut start at</label><input type="range" id="ca${ci}" data-c="${ci}" data-e="a" min="0" max="${dur}" step="0.1" value="${c.a}"><output data-o="${ci}a">${c.a.toFixed(1)} s</output></div><div class="sl"><label for="cb${ci}">Cut end at</label><input type="range" id="cb${ci}" data-c="${ci}" data-e="b" min="0" max="${dur}" step="0.1" value="${c.b}"><output data-o="${ci}b">${c.b.toFixed(1)} s</output></div></div></div>`; }).join(''); const tot = order.reduce((s, ci) => s + clips[ci].b - clips[ci].a, 0); H.$('.readout', body).innerHTML = `Joined length: <b>${tot.toFixed(1)} s</b>`; };
    body.addEventListener('input', e => { const r = e.target.closest('[data-c]'); if (!r) return; const c = clips[+r.dataset.c]; const ci = +r.dataset.c; c[r.dataset.e] = +r.value; if (c.a > c.b - 0.2) { if (r.dataset.e === 'a') c.a = c.b - 0.2; else c.b = c.a + 0.2; } H.$(`[data-o="${ci}a"]`, body).textContent = c.a.toFixed(1) + ' s'; H.$(`[data-o="${ci}b"]`, body).textContent = c.b.toFixed(1) + ' s'; H.$(`[data-w="${ci}"]`, body).innerHTML = wave(c); const tot = order.reduce((t, k) => t + clips[k].b - clips[k].a, 0); H.$('.readout', body).innerHTML = `Joined length: <b>${tot.toFixed(1)} s</b>`; });
    body.addEventListener('click', async e => {
      const a = e.target.closest('[data-a]'); if (!a) return;
      if (a.dataset.a === 'swap') { order.reverse(); draw(); return; }
      if (a.dataset.a === 'play') { try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); const parts = order.map(ci => { const c = clips[ci]; return c.data.subarray(Math.floor(c.a * SR), Math.floor(c.b * SR)); }); const n = parts.reduce((s, p) => s + p.length, 0), buf = ctx.createBuffer(1, n, SR), ch = buf.getChannelData(0); let o = 0; parts.forEach(p => { ch.set(p, o); o += p.length; }); const src = ctx.createBufferSource(); src.buffer = buf; src.connect(ctx.destination); src.start(); H.say('Playing the joined recording.'); } catch (err) { H.$('.readout', body).textContent = 'Sound cannot play on this device.'; } return; }
      if (a.dataset.a === 'rec') { if (!navigator.mediaDevices || !window.MediaRecorder) { H.$('.readout', body).textContent = 'Recording is not available in this browser. You can still edit the two clips.'; return; } try { const stream = await navigator.mediaDevices.getUserMedia({ audio: true }); const rec = new MediaRecorder(stream), chunks = []; rec.ondataavailable = ev => chunks.push(ev.data); rec.onstop = async () => { stream.getTracks().forEach(t => t.stop()); ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); const ab = await new Blob(chunks).arrayBuffer(); const dec = await ctx.decodeAudioData(ab); const src = dec.getChannelData(0), ratio = dec.sampleRate / SR, n = Math.floor(src.length / ratio), d = new Float32Array(n); for (let i = 0; i < n; i++) d[i] = src[Math.floor(i * ratio)]; clips.push({ name: 'My recording', data: d, a: 0, b: n / SR }); order.push(clips.length - 1); draw(); }; rec.start(); H.$('.readout', body).textContent = 'Recording for 5 seconds…'; setTimeout(() => rec.stop(), 5000); } catch (err) { H.$('.readout', body).textContent = 'Microphone permission was not given. You can still edit the two clips.'; } }
    });
    draw();
    return { destroy() { try { ctx && ctx.close(); } catch (e) {} } };
  }
};
IX.u13formats = {
  title: 'Audio or video format?', code: ['C13.4'], assess: ['C13-S3'],
  goal: 'Sort each file name by its format.',
  notice: 'The extension after the dot tells you the format.',
  alt: '<p>Audio: song.mp3, interview.wav, voice-note.m4a, podcast.aac. Video: project.mp4, clip.mov, film.mkv, old-recording.avi.</p>',
  init(body) { H.sorter(body, { bins: [{ id: 'a', label: 'Audio' }, { id: 'v', label: 'Video' }], items: [['song.mp3', 'a'], ['interview.wav', 'a'], ['voice-note.m4a', 'a'], ['podcast.aac', 'a'], ['project.mp4', 'v'], ['clip.mov', 'v'], ['film.mkv', 'v'], ['old-recording.avi', 'v']].map((x, i) => ({ id: 'f' + i, text: x[0], bin: x[1] })) }); }
};
/* ==================== UNIT 13 END ==================== */
