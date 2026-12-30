// Official event list and tentative schedule (Draft, 29 Dec 2026).
//
// Each slot is shown on the Schedule page in the order given, and refers to an
// event by its number in events.js (`no`), or is a plain `title` for a
// non-competition item (Performance Lots, the choir). Optional `note` adds a
// detail such as "Solo and duo".
export const announced = true

export const days = [
  {
    id: 'day-1',
    label: 'Day 01',
    date: '16 January 2027',
    short: '16 Jan',
    slots: [
      { time: '9:30 AM – 10:15 AM', no: '05', venue: 'Main Stage, IEM Management House' },
      { time: '10:00 AM – 1:00 PM', no: '26', venue: 'Basketball Court, Management House' },
      { time: '10:00 AM – 2:00 PM', no: '17', venue: 'MBA Room 1, Management House' },
      { time: '10:00 AM – 2:00 PM', no: '16', venue: 'Rooms 1.1 and 1.2, Management House' },
      { time: '10:00 AM – 2:00 PM', no: '27', venue: 'Room 1.3, Management House' },
      { time: '10:15 AM – 11:15 AM', no: '09', venue: 'Main Stage, IEM Management House' },
      { time: '11:15 AM – 12:00 PM', no: '03', venue: 'Main Stage, IEM Management House' },
      { time: '12:00 PM – 1:00 PM', no: '01', note: 'Solo and duo', venue: 'Main Stage, IEM Management House' },
      { time: '1:00 PM – 2:00 PM', title: 'Choir by the official IEM Music Club', category: 'Music', venue: 'Main Stage, IEM Management House' },
      { time: '1:30 PM – 3:30 PM', no: '28', venue: 'IEM Gurukul campus (room to be confirmed)' },
      { time: '2:00 PM – 3:00 PM', no: '01', note: 'Group', venue: 'Main Stage, IEM Management House' },
      { time: '3:00 PM – 3:15 PM', title: 'Performance Lot 2', category: 'Performance', venue: 'Main Stage, IEM Management House' },
      { time: '3:15 PM – 4:15 PM', title: 'Performance Lot 3', category: 'Performance', venue: 'Main Stage, IEM Management House' },
      { time: '4:15 PM – 5:45 PM', title: 'Performance Lot 4', category: 'Performance', venue: 'Main Stage, IEM Management House' },
      { time: '5:45 PM – 6:30 PM', title: 'Performance Lot 5', category: 'Performance', venue: 'Main Stage, IEM Management House' },
      { time: '6:30 PM – 6:45 PM', title: 'Performance Lot 6', category: 'Performance', venue: 'Main Stage, IEM Management House' },
    ],
  },
  {
    id: 'day-2',
    label: 'Day 02',
    date: '17 January 2027',
    short: '17 Jan',
    slots: [
      { time: '10:00 AM – 12:30 PM', no: '06', venue: 'Main Stage, IEM Management House' },
      { time: '10:00 AM – 2:00 PM', no: '11', venue: 'CII Auditorium, Management House' },
      { time: '10:00 AM – 2:00 PM', no: '16', venue: 'Rooms 1.1 and 1.2, Management House' },
      { time: '10:00 AM – 2:00 PM', no: '27', venue: 'Room 1.3, Management House' },
      { time: '11:00 AM – 1:00 PM', no: '25', venue: 'Basketball Court, Management House' },
      { time: '12:30 PM – 2:00 PM', no: '12', venue: 'Basketball Court, IEM Gurukul campus' },
      { time: '12:30 PM – 2:00 PM', no: '08', venue: 'Basketball Court, Management House' },
      { time: '2:00 PM – 2:45 PM', no: '02', note: 'Solo and duo', venue: 'Main Stage, IEM Management House' },
      { time: '2:00 PM – 3:00 PM', no: '04', venue: 'CII Auditorium, Management House' },
      { time: '2:45 PM – 3:15 PM', title: 'Performance Lot 7', category: 'Performance', venue: 'Main Stage, IEM Management House' },
      { time: '3:15 PM – 4:15 PM', no: '02', note: 'Group', venue: 'Main Stage, IEM Management House' },
      { time: '4:45 PM – 6:00 PM', title: 'Performance Lot 8', category: 'Performance', venue: 'Main Stage, IEM Management House' },
      { time: '6:00 PM – 6:30 PM', title: 'Performance Lot 9', category: 'Performance', venue: 'Main Stage, IEM Management House' },
    ],
  },
]

// Before the fest
export const before = {
  title: 'Before the fest',
  dates: '9 and 10 January 2027',
  sports: [
    { no: '24', time: 'To be confirmed', venue: 'IEM Management House' },
    { no: '07', time: 'To be confirmed', venue: 'Basketball Court, Management House' },
  ],
  prelims: {
    date: 'Sunday, 10 January 2027',
    venue: 'IEM Gurukul campus',
    note: 'The preliminary rounds run from morning until about 6:00 PM to 7:00 PM. Shortlisted participants go through to the finals on 16 and 17 January. Requirements: a drum set. The college’s microphones and sound system will be used.',
    rows: [
      { no: '04', round: 'Preliminary round' },
      { no: '03', round: 'Preliminary round' },
      { no: '06', round: 'Preliminary round' },
      { no: '01', round: 'Preliminary round, solo and duo only' },
      { no: '02', round: 'Preliminary round' },
    ],
  },
}

// Day and time still to be confirmed
export const tbc = [
  { no: '13', when: 'Runs between the scheduled performances; day and time to be confirmed', venue: 'CII Auditorium, Management House' },
  { no: '22', when: 'To be confirmed', venue: 'IEM Management House' },
  { no: '23', when: 'To be confirmed', venue: 'IEM Management House' },
  { no: '15', when: 'Day 1: open rounds. Day 2: quarter-finals, semi-finals and third-place match. Times to be confirmed', venue: 'Separate venue, to be confirmed' },
  { title: 'Real Cricket final', no: '15', when: 'Day 2, time to be confirmed', venue: 'Main Stage, IEM Management House' },
]

export const scheduleNote =
  'Tentative schedule (draft). Performance Lots are slots for bands, folk acts, alumni and other non-competition performances; performers’ names will be added once finalised.'
