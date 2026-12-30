// Ordered by card number. `card` files live in /public.
// NOTE: `tagline` is placeholder copy (shown under the carousel) — edit freely.
// Optional `rules`: [{ title, items[] }] — shown on the event page under "Rules & eligibility".
// Optional `form`: the event's own registration Google Form; without it, no Register button is shown.
// Optional `logo`: { src, alt } — a sponsor/partner logo shown in the event page's About card.
// Official fees/pocs/faculty/about/prize are applied from the `official` map at the bottom of the events list.
// Optional `fees`: [{ label?, amount }] in ₹, 0 = free (label = Solo/Duo/Group etc.) and `pocs`: [{ name, phone }] — from the Sub-Event Details sheet.
// `group` sorts each event into a segment on the Events page (see `segments`).
const baseEvents = [
  {
    no: '01', group: 'cultural', sub: 'dance', name: 'Eastern Euphoria', form: 'https://forms.gle/BDApcbSmMkoZvNzdA', category: 'Eastern Dance', card: '/euphoria.jpg', tagline: 'Where tradition moves to the rhythm of the soul',
    fees: [{ label: 'Solo', amount: 150 }, { label: 'Duo', amount: 400 }, { label: 'Group', amount: 800 }],
    pocs: [{ name: 'Samriddha Singha Roy', phone: '9330960839' }, { name: 'Sauranjali Dhar', phone: '8597027268' }, { name: 'Debapriya Das', phone: '8336023688' }],
    rules: [
      {
        title: 'Time limit (empty stage to empty stage)',
        items: [
          'Solo: 3 + 1 minutes',
          'Duet: 4 + 1 minutes',
          'Group: 6 + 2 minutes',
          'The time limit includes the entire performance, from an empty stage to an empty stage.',
        ],
      },
      {
        title: 'Rules',
        items: [
          'Preliminary rounds for the solo and duet categories will be conducted. All relevant information will be notified in due course.',
          'Pre-edited tracks in MP3 format must be emailed to eastern.euphoria@gmail.com at least 7 days before the event. Participants must carry a backup of their tracks on a pen drive on the day of the event.',
          'Theme for Group Category - Navarasa.',
          'Number of participants for Group Category: minimum 6, maximum 10.',
          'All participants must report to the Event Coordinator at least 1 hour before the event starts.',
          'The use of props is optional. Appropriate and creative use of props that enhances the performance may earn additional marks.',
          'Props must complement the performance and should not obstruct the choreography or cause inconvenience to other participants.',
          'No hazardous materials or dangerous elements should be used during the performance.',
          'A minimum of 5 participants must remain on stage throughout the performance.',
        ],
      },
      {
        title: 'Judging criteria',
        items: [
          'The choreography and presentation should reflect the chosen interpretation of Navarasa.',
          'Exceeding the prescribed time limit may result in negative marking.',
          'Any form of vulgarity or obscenity will result in disqualification.',
          'The use of item songs is strictly prohibited and will result in negative marking.',
          'Originality, coordination and rhythm is highly considerable.',
        ],
      },
      {
        title: 'Note',
        items: ['All decisions made by the judges will be considered final and binding.'],
      },
    ],
  },
  {
    no: '02', group: 'cultural', sub: 'dance', name: 'Step Up', form: 'https://forms.gle/rmsEo28UDcNd1JnM7', category: 'Western Dance', card: '/step-up.jpg', tagline: 'A western dance journey through decades',
    fees: [{ label: 'Solo', amount: 199 }, { label: 'Duo', amount: 299 }, { label: 'Group', amount: 799 }],
    pocs: [{ name: 'Akansha Sinha', phone: '6292017298' }, { name: 'Debapriya Roy', phone: '8910657581' }],
    rules: [
      {
        title: 'Main performance',
        items: [
          'Solo: 3 + 1 minutes.',
          'Duo: 3 + 1 minutes.',
          'Group: 6 + 1 minutes.',
          'Participants must strictly adhere to the prescribed time limits.',
          'Failure to adhere to the prescribed time limit will lead to disqualification.',
          'Following the event theme is not mandatory.',
        ],
      },
      {
        title: 'Props and costumes',
        items: [
          'Participants are responsible for arranging their own props and costumes.',
          'A list of all props required for the performance must be submitted before the event.',
          'The stage must be cleared of all props and equipment before the next performance begins.',
          'All props must be safe and suitable for a college-level event.',
        ],
      },
      {
        title: 'Group category',
        items: [
          'Each group must consist of 5 to 12 participants.',
          'A minimum of 4 participants must remain on stage at all times during the group performance.',
        ],
      },
      {
        title: 'Reporting time',
        items: [
          'Participants must report to their respective Event Coordinator at least 1 hour before the scheduled start of the event.',
        ],
      },
      {
        title: 'Judging',
        items: [
          'The decisions made by the judges and the organizing committee are final and binding.',
        ],
      },
      {
        title: 'Certificates',
        items: [
          'All participating individuals will receive participation certificates.',
        ],
      },
      {
        title: 'Prohibited acts and content',
        items: [
          'The following are strictly prohibited:',
          'Vulgar or obscene acts on stage.',
          'Inappropriate songs or music containing offensive or explicit content.',
          'Revealing costumes or outfits inappropriate for a college-level event.',
          'The use of dangerous props or materials that may cause harm to participants or the audience.',
          'All performances must maintain proper decorum and comply with the event guidelines.',
        ],
      },
      {
        title: 'Music track and prop list submission',
        items: [
          'All music tracks must be submitted in MP3 format to iempact.stepup@gmail.com at least 2–3 days before the event.',
          'Participants must carry a pen drive containing their final performance track as a backup on the day of the event.',
          'A list of all props required for the performance must be sent to the same email ID before the event.',
          'All submitted music tracks and prop lists must be clearly labelled with the participant\'s name/team name, category, and college name.',
        ],
      },
      {
        title: 'Additional rules',
        items: [
          'Additional rules for the finals will be communicated on-site.',
          'The organizing committee reserves the right to update the rules as required.',
          'Any violation of the event rules may lead to disqualification.',
          'Participants must follow all instructions given by the organizing committee to ensure the smooth conduct of the event.',
        ],
      },
      {
        title: 'Stepistan — Eligibility & reporting',
        items: [
          'Open to registered participants only.',
          'Valid ID required during registration & entry.',
          'All dancers must report 30 minutes before the event start time.',
          'No-show after two calls = automatic disqualification.',
        ],
      },
      {
        title: 'Stepistan — Time rules',
        items: [
          'Prelims: 40 seconds.',
          'Battles: 60 seconds per dancer.',
          'Tie-breaks: 30–40 seconds (judge’s call).',
          'Overtime may lead to score deduction or disqualification.',
        ],
      },
      {
        title: 'Stepistan — Music rules',
        items: [
          'Only official event DJ music is allowed.',
          'No personal music requests.',
          'Dancer must begin as soon as music starts.',
          'Music restarts only for legitimate technical issues.',
        ],
      },
      {
        title: 'Stepistan — Judging criteria',
        items: [
          'Judges evaluate dancers on:',
          'Musicality – Rhythm, timing, beat hits.',
          'Technique – Clean controls, foundations, footwork.',
          'Originality – Unique moves, concepts, risks.',
          'Execution – Energy, confidence, clarity.',
          'Battle Presence – Engagement, response, attitude.',
        ],
      },
      {
        title: 'Stepistan — Performance rules',
        items: [
          'No vulgar gestures, obscene moves, or disrespectful behavior.',
          'No intentional physical contact with opponent.',
          'Wearable props allowed; dangerous props prohibited.',
          'Unsafe moves may lead to warnings or disqualification.',
        ],
      },
      {
        title: 'Stepistan — Disqualification conditions',
        items: [
          'Reporting late.',
          'Unsafe / offensive moves.',
          'Touching or threatening an opponent.',
          'Trying to influence judges.',
          'Violating battle rules.',
        ],
      },
      {
        title: 'Stepistan — Judges’ decisions',
        items: [
          'Judges’ decisions are final, binding, and non-negotiable.',
          'Judges control tie-breakers and final eliminations.',
        ],
      },
    ],
  },
  {
    no: '03', group: 'cultural', sub: 'music', name: 'Raagify', form: 'https://forms.gle/dZNaEtK4HUMqdtQz8', category: 'Eastern Music', card: '/raagify.jpg', tagline: 'Let the ragas of India find their voice',
    fees: [{ amount: 300 }],
    pocs: [{ name: 'Shinjini Bhattacharyya', phone: '9339750060' }, { name: 'Pragyo Banerjee', phone: '9073833447' }],
    rules: [
      {
        title: 'Rules',
        items: [
          'All participants must carry their valid college ID cards.',
          'Multiple registrations from the same college are allowed.',
          'Each participant may have a maximum of one accompanist, either a guitarist or a percussionist/beatboxer, but not both.',
          'If the singer has an accompanist, the singer cannot play an instrument, and vice versa.',
          'Each performance must not exceed 4 minutes, including 3 minutes of performance and 1 minute for setup/transition.',
          'Backing tracks, e-Tanpura and e-Tabla are permitted.',
          'Any karaoke or backing track must be brought on a pen drive on the event day and emailed to shinjinibhattacharyya23@gmail.com at least five days before the event.',
          'The competition will consist of two rounds: prelims and finals. The prelims will be held before the main event, with dates announced later. Shortlisted participants will qualify for the finals.',
          'Participants are not allowed to refer to lyrics while singing.',
          'Permitted genres are Indian Classical, Semi-Classical, Rabindra Sangeet and Bengali Adhunik.',
          'Bollywood and Western songs are not permitted.',
          'Participants must bring all the instruments required for their performance.',
          'Performances will be judged on singing prowess, uniqueness and stage presence.',
          'Only 10 participants will be selected for the finals.',
        ],
      },
    ],
  },
  {
    no: '04', group: 'cultural', sub: 'music', name: 'Westwood', form: 'https://forms.gle/mr3p5CUxyXyQqEea8', category: 'Western Music', card: '/westwood.jpg', tagline: 'Western melodies, one voice, one stage',
    fees: [{ amount: 300 }],
    pocs: [{ name: 'Vedarghya Kundu', phone: '9339463247' }, { name: 'Shinjini Bhattacharyya', phone: '9339750060' }],
    rules: [
      {
        title: 'Rules',
        items: [
          'All participants should carry their respective college IDs.',
          'Multiple registrations from a single college are allowed.',
          'Solo performers can only have one accompanist (Instrument either Guitar or any Percussion/Beatbox, not both), i.e. 1 + 1 (solo). If the singer has an accompanist, then the singer can’t play any instrument, or if the singer is playing any instrument, then the singer can’t have an accompanist.',
          'Time Duration: 4 mins (3 mins + 1 min).',
          'All participants must carry their karaoke tracks (if any) on a pen drive on the day of the event and email the same to iemmusicclub.8thnote@gmail.com at least five days before the event.',
          'There will be 2 rounds of the competition. Round 1 will be Prelims (to be conducted before the event, dates to be announced later) and shortlisted participants will compete in the finals.',
          'Participants cannot see the lyrics and sing.',
          'Criteria for scores include Singing prowess, Uniqueness, Stage presence and Soundcheck proficiency.',
          'All instruments must be brought by the participants.',
        ],
      },
    ],
  },
  {
    no: '05', group: 'cultural', sub: 'music', name: 'Instrumental Echoes', form: 'https://forms.gle/8d9GPLdbtcuroZbv7', category: 'Battle of Instruments', card: '/instrumental-echoes.jpg', tagline: 'Strings, drums and keys in a battle of sound',
    fees: [{ amount: 300 }],
    pocs: [{ name: 'Sugata Bazani', phone: '8910171630' }, { name: 'Vedarghya Kundu', phone: '9339463247' }],
    rules: [
      {
        title: 'Rules',
        items: [
          'All participants should carry their respective college IDs.',
          'Multiple registrations from a single college are allowed.',
          'Time Duration: 5 mins (4 mins + 1 min).',
          'Eastern and Western instruments are allowed. Multi-instrumentalist is allowed.',
          'Backing Track/Metronome/e-Tanpura/e-Tabla is allowed.',
          'All participants must carry their backing tracks (if any) on a pen drive on the day of the event and email the same to iemmusicclub.8thnote@gmail.com at least five days before the event. No instrumental stem of the instrumentalist or vocal stems should be present in the track.',
          'There will be 2 rounds in the competition. Round 1 will be Prelims (to be conducted before the event, dates to be announced later) and shortlisted participants will compete in the finals.',
          'Ragas and original compositions are appreciated. Judging criteria: The judging may be based on qualities such as tal/beat, selection of raga, composition, and overall impression. Participants have to bring their instruments.',
          'Only a 5-piece drum kit will be provided. Prior information should be provided if the drummer is left-handed. (Add-ons such as double pedal, cymbals, etc. need to be brought by the participant.)',
        ],
      },
    ],
  },
  {
    no: '06', group: 'cultural', sub: 'music', name: 'The Illusion Jam', form: 'https://forms.gle/Wz8Um4RNX6cZfuQE6', category: 'Battle of Bands', card: '/illusion-jam.jpg', tagline: 'Bands collide on one electrifying stage',
    fees: [{ amount: 1000 }],
    pocs: [{ name: 'Pragyo Banerjee', phone: '9073833447' }, { name: 'Sugata Bazani', phone: '8910171630' }],
    rules: [
      {
        title: 'Rules',
        items: [
          'Cross college teams are allowed.',
          'All team members should carry their respective college IDs.',
          'A Group must have a minimum of 4 members & can have a maximum of 7 members.',
          'Time Duration: 12 mins (8 mins + 4 mins).',
          'Negative markings will be awarded if the performance exceeds the time limit.',
          'All technical requirements must be informed to the coordinators before the event.',
          'MIDI devices and laptops are not allowed in the competition.',
          'There will be 2 rounds of the competition. Round 1 will be Prelims (to be conducted before the event, dates to be announced later), and shortlisted Bands will compete in the finals.',
          'Participants cannot see the lyrics and sing.',
          'No track is allowed for this competition.',
          'No restriction is there in terms of the language of the song.',
          'In case of original compositions, the lyrics should be provided to the judges beforehand.',
          'Criteria for scores include Singing prowess, Uniqueness, Stage presence, and Soundcheck proficiency.',
          'All instruments must be brought by the participants.',
          'A 5-piece Drum Kit will be provided. Prior information should be provided if the drummer is left-handed.',
          'Participants requiring a double pedal should bring their own.',
          'Bands will be disqualified on the spot for misconduct, obscenity, or foul language.',
        ],
      },
    ],
  },
  { no: '09', group: 'cultural', sub: 'music', name: 'Re:লৌক', category: 'Folk Music', card: '/re-lok.jpg', tagline: 'Folk traditions, reborn on stage' },
  { no: '07', group: 'sports', sub: 'outdoor', name: 'Champions League', form: 'https://forms.gle/v5oaCehF7VmNwbdn8', category: 'Futsal', card: '/futsal.jpg', tagline: 'Fast feet, fierce goals, five-a-side glory', fees: [{ label: 'Per team', amount: 599 }] },
  {
    no: '08', group: 'cultural', sub: 'dance', name: 'Step-is-tan', form: 'https://forms.gle/3ntGEFhWHQbLz7gt5', category: 'Street Dance Battle', card: '/step-is-tan.jpg', tagline: 'Own the ground, bring your best move',
    fees: [{ amount: 199 }],
    pocs: [{ name: 'Srija Das', phone: '8910055095' }, { name: 'Debapriya Das', phone: '8336023688' }, { name: 'Sauranjali Dhar', phone: '8597027268' }],
    rules: [
      {
        title: 'Eligibility & reporting',
        items: [
          'Open to registered participants only.',
          'A valid ID is required during registration and entry.',
          'All dancers must report 30 minutes before the event start time.',
          'No-show after two calls means automatic disqualification.',
        ],
      },
      {
        title: 'Time rules',
        items: [
          'Prelims: 40 seconds.',
          'Battles: 60 seconds per dancer.',
          'Tie-breaks: 30–40 seconds (the judges’ call).',
          'Overtime may lead to score deduction or disqualification.',
        ],
      },
      {
        title: 'Music rules',
        items: [
          'Only official event DJ music is allowed.',
          'No personal music requests.',
          'The dancer must begin as soon as the music starts.',
          'Music restarts only for legitimate technical issues.',
        ],
      },
      {
        title: 'Judging criteria',
        items: [
          'Musicality: rhythm, timing, beat hits.',
          'Technique: clean controls, foundations, footwork.',
          'Originality: unique moves, concepts, risks.',
          'Execution: energy, confidence, clarity.',
          'Battle presence: engagement, response, attitude.',
        ],
      },
      {
        title: 'Performance rules',
        items: [
          'No vulgar gestures, obscene moves or disrespectful behaviour.',
          'No intentional physical contact with an opponent.',
          'Wearable props are allowed; dangerous props are prohibited.',
          'Unsafe moves may lead to warnings or disqualification.',
        ],
      },
      {
        title: 'Disqualification',
        items: [
          'Reporting late.',
          'Unsafe or offensive moves.',
          'Touching or threatening an opponent.',
          'Trying to influence the judges.',
          'Violating battle rules.',
        ],
      },
      {
        title: 'Judges’ decisions',
        items: [
          'The judges’ decisions are final, binding and non-negotiable.',
          'The judges control tie-breakers and final eliminations.',
        ],
      },
    ],
  },
  {
    no: '11', group: 'literary', name: 'Quizzard', form: 'https://forms.gle/H9oUeo6Xct2sbTfeA', category: 'Mela Quiz', card: '/quizzard.jpg', tagline: 'Music, arts and trivia — only the sharpest survive',
    fees: [{ amount: 100 }],
    pocs: [{ name: 'Atrijo Banerjee', phone: '9007148837' }, { name: 'Ridhi Anand', phone: '8016580047' }],
    rules: [
      {
        title: 'Prelims',
        items: [
          'Teams can consist of 1 to 2 members.',
          'There will be 20 questions in the preliminary round.',
          'Each team will be provided with an answer sheet to write their responses.',
          'Answer sheets must be submitted at the end of the round.',
          'More rules for the final round will be shared with the qualifying teams on the day of the finals.',
          'The top 6 teams based on scores will qualify for the Finals.',
        ],
      },
      {
        title: 'Star-marked questions',
        items: [
          'Questions 4, 8, 12, 16, and 20 are Star-Marked.',
          'In case of a tie in scores, the team with more correct star-marked answers will be ranked higher.',
        ],
      },
      {
        title: 'General instructions',
        items: [
          'Participants are expected to maintain decorum and integrity throughout the event.',
          'Use of unfair means, including mobile phones or external help during the quiz, will lead to disqualification.',
          'The decision of the Quizmaster is final and binding on all matters related to the quiz.',
        ],
      },
    ],
  },
  {
    no: '12', group: 'cultural', sub: 'drama', name: 'Halla Bol', form: 'https://forms.gle/qKjC1U9AGg2yVqDb9', category: 'Street Play', card: '/halla-bol.jpg', tagline: 'Raise your voice, take the street',
    fees: [{ amount: 499 }],
    rules: [
      {
        title: 'Team and time',
        items: [
          'Team limit: maximum 20 members, including musicians and instrumentalists.',
          'Time limit: 12 + 3 minutes, from start to end.',
          'Maximum team slots: 10.',
        ],
      },
      {
        title: 'Registration',
        items: [
          'Registration is open for all college teams.',
          'Only one team can register from a single college. Cross-college teams are not allowed.',
          'Registration is on a first come, first served basis.',
        ],
      },
      {
        title: 'Performance',
        items: [
          'Theme: open.',
          'Language: Bengali or Hindi.',
          'Teams are expected to perform at an open-air venue with the audience on all sides.',
          'Only live music is allowed.',
          'Participating teams must carry their own instruments.',
        ],
      },
      {
        title: 'Props and safety',
        items: [
          'The use of fire, liquid and smoke is strictly prohibited.',
          'Gulaal / abir or any other props, if used, must be cleared by the team after their performance, within the time limit.',
        ],
      },
      {
        title: 'Disqualification',
        items: [
          'Any instance of vulgarity or disturbing content of any order will lead to a forced halt of the performance, and the team may be disqualified (with the judges’ permission).',
        ],
      },
      {
        title: 'Note',
        items: ['The decision of the judges will be final.'],
      },
    ],
  },
  {
    no: '13', group: 'cultural', sub: 'drama', name: 'IEM Unfiltered', form: 'https://forms.gle/TyMAUZSnLM1iyZ7f7', category: 'Open-Mic Acts', card: '/iem-unfiltered.jpg', tagline: 'Picked from the crowd, live between the acts',
    fees: [{ amount: 0 }],
    rules: [
      {
        title: 'Format',
        items: [
          'IEM Unfiltered will take place continuously, in between the scheduled performances of IEMPACT 2026.',
          'Participants for this sub-event will be picked at random from the audience.',
        ],
      },
      {
        title: 'Conduct',
        items: [
          'Participants must maintain decency and decorum, since the event is conducted on the college premises.',
          'Slang or any derogatory words referring to the college administration are strictly prohibited.',
          'There should not be any political reference of any kind during the acts.',
        ],
      },
    ],
  },
  { no: '15', group: 'sports', sub: 'esports', name: 'Real Cricket', form: 'https://forms.gle/t7E4h5gYWDq2VFXB8', category: 'Mobile Esports', card: '/real-cricket.jpg', logo: { src: '/kie-logo.png', alt: 'Krafton India Esports' }, tagline: 'Step up to the crease, play the winning shot', fees: [{ amount: 0 }] },
  { no: '16', group: 'sports', sub: 'esports', name: 'BGMI', form: 'https://forms.gle/ySsSKNMEPqa256fs6', category: 'Mobile Esports', card: '/bgmi.jpg', tagline: 'Drop in, survive, be the last squad standing', logo: { src: '/kie-logo.png', alt: 'Krafton India Esports' }, fees: [{ amount: 0 }] },
  { no: '17', group: 'sports', sub: 'indoor', name: 'Mind Over Moves', form: 'https://forms.gle/gmAZnVqtpro1byvP8', category: 'Rapid Chess Tournament', card: '/chess.jpg', tagline: 'Outthink your opponent, one move at a time', fees: [{ amount: 80 }] },
  { no: '22', group: 'sports', sub: 'indoor', name: 'Carrom', form: 'https://forms.gle/XUApY1sGXovBcgoD7', category: 'Board Game Tournament', card: '/carrom.jpg', tagline: 'Aim sharp, strike smart, chase the queen', fees: [{ amount: 70 }] },
  { no: '23', group: 'sports', sub: 'indoor', name: 'Table Tennis', form: 'https://docs.google.com/forms/d/e/1FAIpQLSdBS5RqIM5VEvzbQiik47D_ueL85WZiazLhDmUxc4nf-xp0Aw/viewform?usp=publish-editor', category: 'Table Tennis Tournament', card: '/table-tennis.jpg', tagline: 'Fast rallies, sharp reflexes, ultimate glory', fees: [{ label: 'Singles', amount: 100 }, { label: 'Doubles', amount: 200 }] },
  { no: '24', group: 'sports', sub: 'outdoor', name: 'Badminton', form: 'https://docs.google.com/forms/d/1rktoR_SjtBsOm8XBhzjRznZfl2jikuG39yALgnUbECQ/viewform', category: 'Badminton Tournament', card: '/badminton.jpg', tagline: 'Every rally counts, every point matters', fees: [{ label: 'Singles', amount: 200 }, { label: 'Doubles', amount: 400 }] },
  { no: '25', group: 'sports', sub: 'outdoor', name: 'Tug of War', form: 'https://forms.gle/u8aRSG2vhUi3Agkq5', category: 'Team Strength Contest', card: '/tug-of-war.jpg', tagline: 'Pull hard, stand strong, conquer together', fees: [{ amount: 200 }] },
  { no: '26', group: 'sports', sub: 'outdoor', name: 'Arm Wrestling', form: 'https://forms.gle/75W6JdCAAsjKyqoB9', category: 'Strength Contest', card: '/arm-wrestling.jpg', tagline: 'Lock in, power up, dominate', fees: [{ amount: 49 }] },
  { no: '27', group: 'sports', sub: 'esports', name: 'E-Football', form: 'https://forms.gle/CWtsQCV8h8ENu8up9', category: 'Football Esports', card: '/e-football.jpg', tagline: 'Controllers locked in, glory is real', fees: [{ amount: 400 }], pocs: [{ name: 'Samim Khan', phone: '8100133496' }, { name: 'Akash Das', phone: '9123919755' }] },
  {
    no: '28', group: 'cultural', sub: 'drama', name: 'Shrutirawngo', form: 'https://forms.gle/oUfQpDH4wSBF7D7JA', category: 'Audio Drama', card: '/shrutirawngo.jpg', tagline: 'The screen goes dark, the story comes alive',
    fees: [{ amount: 299 }],
    rules: [
      {
        title: 'Team and time',
        items: [
          'Team limit: maximum 8 members, in a 6 + 2 division: 6 performers and 2 technical participants.',
          'Time limit: 8 + 2 minutes, from stage in to stage out.',
          'Number of slots: 8.',
          'Exceeding the time limit will cause deduction of marks.',
        ],
      },
      {
        title: 'Registration',
        items: [
          'Registration is open for all, and cross-college teams are allowed.',
          'Registration is on a first come, first served basis. We strongly recommend registering online at the earliest.',
          'Spot registration will only take place in case of vacancies.',
          'Timings will be notified through college POCs.',
        ],
      },
      {
        title: 'Performance',
        items: [
          'Language: Bengali or Hindi.',
          'The script can be original or adapted. An adapted script must carry proper acknowledgement.',
          'Physical movement resembling any form of drama is not allowed. Judgement is based only on voice acting.',
          'Each team gets 5 minutes for a sound check before the event starts.',
        ],
      },
      {
        title: 'Audio submission',
        items: [
          'Mail backing audio (if any) to chorusproduction26@gmail.com with the subject "Background Audio for SHRUTIRAWNGO <TEAM NAME>".',
          'Pre-recorded tracks must be mailed in advance, and also brought on the day on a pen drive in MP3 format.',
        ],
      },
      {
        title: 'Judging criteria',
        items: [
          'Script.',
          'Voice acting (pronunciation and expression).',
          'Music and soundtracks.',
          'Time accuracy.',
        ],
      },
      {
        title: 'Disqualification',
        items: [
          'Any form of vulgarity, abusive language or direct political comments will lead to immediate disqualification of the team.',
        ],
      },
      {
        title: 'Note',
        items: ['The decision of the judges will be considered final.'],
      },
    ],
  },
  // Technical workshops — names and details are still to be announced
  {
    no: '19', group: 'technical', name: 'MAYA: Beyond Prompts', form: 'https://forms.gle/jayZNyk5qxgeP4Mr9', category: 'Agentic AI Workshop', card: '/workshop-1.png', tagline: 'Go beyond prompts and build with agentic AI',
    fees: [{ amount: 0 }],
    pocs: [{ name: 'Debangshu Chatterjee', phone: '6290277345' }],
    rules: [
      {
        title: 'What to bring',
        items: [
          'Every participant must bring a personal laptop for the hands-on workshop.',
          'Ensure your laptop is fully charged and carry your charger.',
          'Make sure your device can connect to the internet.',
        ],
      },
      {
        title: 'Accounts and setup',
        items: [
          'Participants should have access to a GitHub account and any tools or platforms announced by the organizers.',
          'Install Python and Visual Studio Code (VS Code) beforehand, if possible. Any additional setup instructions will be shared by the organizers.',
        ],
      },
      {
        title: 'Eligibility',
        items: [
          'Familiarity with Python and basic AI concepts is helpful, but beginners are welcome.',
        ],
      },
      {
        title: 'Conduct',
        items: [
          'Be hands-on: follow the demonstrations, experiment with the code, and actively participate in the activities.',
          'Use AI tools ethically and do not share passwords, API keys, or other confidential information.',
          'Arrive on time to complete the setup and participate in the full session.',
          'Cooperate with the organizers and follow all workshop instructions.',
        ],
      },
    ],
  },
  { no: '20', group: 'technical', name: 'Workshop 02', category: 'Name to be announced', card: '/workshop-2.png', tagline: 'Details to be announced' },
  { no: '21', group: 'technical', name: 'Workshop 03', category: 'Name to be announced', card: '/workshop-3.png', tagline: 'Details to be announced' },
]
// Official event list (Draft, 29 Dec 2026): fees, event coordinators, faculty heads and descriptions.
// These override the base entries above, keyed by event number.
const official = {
  '04': { fees: [{ amount: 300 }], pocs: [{ name: 'Vedarghya Kundu', phone: '9339463247' }, { name: 'Shinjini Bhattacharyya', phone: '9339750060' }], faculty: 'Prof. Amartya Mukherjee, Prof. Monalisa De', about: 'Solo singing competition for Western music, from blues and rock to pop.' },
  '03': { fees: [{ amount: 300 }], pocs: [{ name: 'Shinjini Bhattacharyya', phone: '9339750060' }, { name: 'Pragyo Banerjee', phone: '9073833447' }], faculty: 'Prof. Amartya Mukherjee, Prof. Shreeparna Guha, Prof. Gauri Majumdar', about: 'Solo singing competition for Eastern music, from classical ragas to contemporary songs.' },
  '06': { fees: [{ label: 'Per band', amount: 1000 }], pocs: [{ name: 'Pragyo Banerjee', phone: '9073833447' }, { name: 'Sugata Bazani', phone: '8910171630' }], faculty: 'Prof. Amartya Mukherjee, Prof. Monalisa De', about: 'Battle of the bands, with teams of 4 to 7 members.' },
  '05': { fees: [{ amount: 300 }], pocs: [{ name: 'Sugata Bazani', phone: '8910171630' }, { name: 'Vedarghya Kundu', phone: '9339463247' }], faculty: 'Prof. Amartya Mukherjee, Prof. Shreeparna Guha, Prof. Gauri Majumdar', about: 'Solo instrumental competition, open to Eastern and Western instruments.' },
  '09': { fees: [{ amount: 149 }], pocs: [{ name: 'Paramartha Ghosh', phone: '7797032617' }, { name: 'Pragyo Banerjee', phone: '9073833447' }], faculty: 'Prof. Mihirlal Saha', about: 'A new folk music event that brings folk traditions to the main stage. Details yet to be announced.' },
  '01': { fees: [{ label: 'Solo', amount: 150 }, { label: 'Duo', amount: 400 }, { label: 'Group', amount: 800 }], pocs: [{ name: 'Samriddha Singha Roy', phone: '9330960839' }, { name: 'Debapriya Das', phone: '8336023688' }], faculty: 'Prof. Mili Sarkar, Prof. Koyel Ganguly, Prof. Samapika Das Biswas', about: 'Eastern dance competition on the theme Navarasa, the nine emotions of expression.' },
  '02': { fees: [{ label: 'Solo', amount: 199 }, { label: 'Duo', amount: 299 }, { label: 'Group', amount: 799 }], pocs: [{ name: 'Akansha Sinha', phone: '6292017298' }, { name: 'Debapriya Roy', phone: '8910657581' }], faculty: 'Prof. Mili Sarkar, Prof. Soumi Dutta, Prof. Koyel Ganguly, Prof. Samapika Das Biswas', about: 'Western dance competition on the theme The Invisible Thread, the unseen bonds that connect us.' },
  '08': { fees: [{ amount: 199 }], pocs: [{ name: 'Srija Das', phone: '8910055095' }, { name: 'Souranjali Dhar', phone: '8597027268' }], faculty: 'Prof. Dr. Sanghamitra Poddar', about: 'Street dance battle, starting with individual rounds and moving to one-on-one battles.' },
  '28': { fees: [{ label: 'Per team', amount: 299 }], pocs: [{ name: 'Sreyasi Mondal', phone: '9883177160' }], faculty: 'Prof. Dr. Sanghamitra Poddar', about: 'Audio drama competition, where teams tell a story through voice and sound.' },
  '12': { fees: [{ label: 'Per team', amount: 499 }], pocs: [{ name: 'Ariktam De', phone: '7003854680' }, { name: 'Kuntal Goswami', phone: '8336810807' }], faculty: 'Prof. Gora Chakraborty', about: 'Street play competition, performed by teams in the open.' },
  '13': { fees: [{ amount: 0 }], pocs: [{ name: 'Spandan Chakraborty', phone: '9836364257' }, { name: 'Kuntal Goswami', phone: '8336810807' }, { name: 'Ariktam De', phone: '7003854680' }], faculty: 'Prof. Dr. Sanghamitra Poddar', about: 'Open-mic acts held between the scheduled performances.' },
  '07': { fees: [{ label: 'Per team', amount: 599 }], pocs: [{ name: 'Adarsh Sahoo', phone: '6295395031' }, { name: 'Anish Basu', phone: '8145093055' }], faculty: 'Prof. Asim Kumar Dawn', about: 'Small-sided football tournament for teams.' },
  '24': { fees: [{ label: 'Singles', amount: 200 }, { label: 'Doubles and mixed (per team)', amount: 400 }], pocs: [{ name: 'Arman Raza', phone: '8235906112' }], faculty: 'Prof. Dr. Sanghamitra Poddar', about: 'Tournament in singles, doubles and mixed doubles.' },
  '26': { fees: [{ amount: 129 }], pocs: [{ name: 'Chirag Sanghi', phone: '9874972832' }, { name: 'Priyangshu Ghosh', phone: '7980355490' }, { name: 'Ankush Das', phone: '9051488256' }], faculty: 'Prof. Dr. Sanghamitra Poddar', about: 'One-on-one strength contest, conducted by Monster Energy.' },
  '25': { fees: [{ label: 'Per team', amount: 149 }], pocs: [{ name: 'Priyangshu Ghosh', phone: '7980355490' }, { name: 'Ankush Das', phone: '9051488256' }], faculty: 'Prof. Dr. Sanghamitra Poddar', about: 'Team strength contest, conducted by Monster Energy.' },
  '11': { fees: [{ label: 'Per team', amount: 100 }], pocs: [{ name: 'Atrijo Banerjee', phone: '9007148837' }, { name: 'Ridhi Anand', phone: '8016580047' }], faculty: 'Prof. Gunjan Kumar, Prof. Writaparna Mukherjee', about: 'Quiz on music, entertainment, literature and arts, for teams of up to 2.' },
  '17': { fees: [{ amount: 80 }], pocs: [{ name: 'Sagnik Hui', phone: '9476497780' }], faculty: 'Prof. Dr. Sanghamitra Poddar', about: 'Rapid chess tournament.' },
  '22': { fees: [{ amount: 70 }], pocs: [{ name: 'Meghnath Gorai', phone: '8167243225' }], faculty: 'Prof. Dr. Sanghamitra Poddar', about: 'Carrom board tournament.' },
  '23': { fees: [{ label: 'Singles', amount: 100 }, { label: 'Doubles', amount: 200 }], pocs: [{ name: 'Shashi Sekhar Singh', phone: '9835643538' }, { name: 'Arman Raza', phone: '8235906112' }], faculty: 'Prof. Dr. Sanghamitra Poddar', about: 'Tournament in singles and doubles.' },
  '16': { fees: [{ amount: 0 }], pocs: [{ name: 'Priyangshu Ghosh', phone: '7980355490' }], faculty: 'Prof. Dr. Sanghamitra Poddar', about: 'Battle royale tournament on mobile, hosted in partnership with Krafton.', prize: 'Prize pool ₹20,000' },
  '15': { fees: [{ amount: 0 }], pocs: [{ name: 'Priyangshu Ghosh', phone: '7980355490' }, { name: 'Paramartha Ghosh', phone: '7797032617' }], faculty: 'Prof. Dr. Sanghamitra Poddar', about: 'Solo one-on-one mobile cricket knockout, hosted in partnership with Krafton.', prize: 'Prize pool ₹5,000' },
  '27': { fees: [{ amount: 400 }], pocs: [{ name: 'Paramartha Ghosh', phone: '7797032617' }, { name: 'Ankush Das', phone: '9051488256' }], faculty: 'Prof. Dr. Sanghamitra Poddar', about: 'Virtual football tournament.' },
}

export const events = baseEvents.map((e) => ({ ...e, ...official[e.no] }))


// Segments on the Events page, in display order. `phase` picks the
// moon-phase icon (0 = new moon … 4 = full moon).
// `subs` split a segment into sub-sections on the Events page; an event's `sub` is one of its ids.
export const segments = [
  {
    id: 'cultural', name: 'Cultural', phase: 4, blurb: 'Music, dance and drama.',
    subs: [
      { id: 'music', name: 'Music', blurb: 'Solo voices, instruments and bands.' },
      { id: 'dance', name: 'Dance', blurb: 'Eastern, western and street.' },
      { id: 'drama', name: 'Drama', blurb: 'Street play, audio drama and open-mic acts.' },
    ],
  },
  { id: 'literary', name: 'Literary & Arts', phase: 3, blurb: 'The mela quiz.' },
  {
    id: 'sports', name: 'Sports & Gaming', phase: 2, blurb: 'Esports, outdoor and indoor games.',
    subs: [
      { id: 'esports', name: 'E-Sports', blurb: 'Mobile and console esports.' },
      { id: 'outdoor', name: 'Outdoor Sports', blurb: 'Futsal, racquet sports and tests of strength.' },
      { id: 'indoor', name: 'Indoor Games', blurb: 'Chess, carrom and table tennis.' },
    ],
  },
  { id: 'technical', name: 'Technical', phase: 1, blurb: 'Three hands-on workshops — names and details to be announced.' },
]
