// ── UI CONTROLS ──────────────────────────────────────────────────────────────

function showView(btn, v) {
  document.querySelectorAll('.view').forEach(el => el.classList.remove('active'));
  document.querySelectorAll('.top-btn').forEach(el => el.classList.remove('active'));
  document.getElementById('view-' + v).classList.add('active');
  btn.classList.add('active');
}

function showPhase(p) {
  document.querySelectorAll('.phase-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.phase-block').forEach(b => b.classList.remove('active'));
  document.querySelector(`.phase-btn[data-phase="${p}"]`).classList.add('active');
  document.getElementById('phase-' + p).classList.add('active');
}

function showGymPhase(btn, id) {
  document.querySelectorAll('.gym-phase').forEach(el => el.classList.remove('active'));
  document.querySelectorAll('.gym-phase-btn').forEach(el => el.classList.remove('active'));
  document.getElementById('gym-' + id).classList.add('active');
  btn.classList.add('active');
}

// ── KNEE EXERCISE LISTS ───────────────────────────────────────────────────────

const kneeP1 = ['TKE 3×15', 'Single-leg press 3×12', 'Step-ups 3×12', 'Glute bridge 3×15', 'Clamshells 3×20', 'Wall sit 3×45s'];
const kneeP2 = ['TKE 2×15 (always)', 'Bulgarian split squat 4×8', 'Hip thrust 4×12', 'Single-leg RDL 3×10'];
const kneeP3 = ['TKE 2×15 every 2 days', 'Glute bridges 2×20', 'Clamshells 2×15'];

// ── PHASE 1 DATA ──────────────────────────────────────────────────────────────

const p1 = [
  {
    label: 'W1', title: 'Week 1', dates: '5–11 May', focus: 'Baseline',
    totals: { bike: '85km', run: '28km', kayak: '2hr' },
    days: [
      { name: 'Mon', type: 'gym',   label: 'Gym A',      session: 'Session A — Knee rehab + lower body',          duration: '60min',        notes: 'Light load, perfect form. The knees need to earn heavier loading over weeks, not days.' },
      { name: 'Tue', type: 'bike',  label: 'Cycle',      session: 'Easy zone 2 ride, flat roads',                  duration: '1.5hr / ~35km', notes: 'Zone 2 means you can hold a full conversation. If you can\'t, slow down. It feels too easy — that\'s correct.' },
      { name: 'Wed', type: 'run',   label: 'Run',        session: 'Easy flat run',                                 duration: '40min',        notes: 'Resist any urge to push. Flat ground only this week — mountain running comes later.' },
      { name: 'Thu', type: 'gym',   label: 'Gym B',      session: 'Session B — Upper body + paddle prep',          duration: '60min',        notes: 'The rowing machine warm-up directly mimics the kayak catch and pull. Focus on the movement.' },
      { name: 'Fri', type: 'kayak', label: 'Kayak',      session: 'Flat water — technique intro',                  duration: '1.5hr',        notes: 'Book a coaching session if possible. The Waimakariri is 70km of river — good technique early saves enormous energy on race day.' },
      { name: 'Sat', type: 'bike',  label: 'Long Ride',  session: 'Steady flat to rolling ride',                   duration: '2.5hr / ~55km', notes: 'Eat every 45 minutes. Start building your nutrition habits now — you cannot wing food over 14 hours.' },
      { name: 'Sun', type: 'run',   label: 'Long Run',   session: 'Easy run — find undulating trail',              duration: '55min',        notes: '' },
    ]
  },
  {
    label: 'W2', title: 'Week 2', dates: '12–18 May', focus: 'Consistency',
    totals: { bike: '95km', run: '30km', kayak: '2hr' },
    days: [
      { name: 'Mon', type: 'gym',   label: 'Gym A',      session: 'Session A — increase step-up load slightly',    duration: '60min',        notes: '' },
      { name: 'Tue', type: 'bike',  label: 'Cycle',      session: 'Zone 2 + single-leg cadence drills',            duration: '1.5hr / ~38km', notes: 'Single-leg drills (30sec on/off each leg) smooth out the pedal stroke — big deal over 195km' },
      { name: 'Wed', type: 'run',   label: 'Run',        session: 'Find trail with rough uneven ground',           duration: '45min',        notes: 'Rocky and rooted trail is completely different to road. Start the body adapting now.' },
      { name: 'Thu', type: 'gym',   label: 'Gym B',      session: 'Session B — pull focus',                        duration: '60min',        notes: '' },
      { name: 'Fri', type: 'kayak', label: 'Kayak',      session: 'Flat water — catch angle and pull-through',     duration: '1.5hr',        notes: '' },
      { name: 'Sat', type: 'bike',  label: 'Long Ride',  session: 'Add some climbs',                               duration: '3hr / ~65km',  notes: 'Spin uphills in an easy gear — grinding up hills destroys knees over 195km of riding' },
      { name: 'Sun', type: 'run',   label: 'Long Run',   session: 'Undulating trail 65min',                        duration: '65min',        notes: '' },
    ]
  },
  {
    label: 'W3', title: 'Week 3', dates: '19–25 May', focus: 'Aerobic Base',
    totals: { bike: '105km', run: '33km', kayak: '3hr' },
    days: [
      { name: 'Mon', type: 'gym',   label: 'Gym A',      session: 'Session A — step-up load progression',          duration: '60min',        notes: '' },
      { name: 'Tue', type: 'bike',  label: 'Cycle',      session: 'Zone 2 endurance',                              duration: '1.5hr / ~40km', notes: '' },
      { name: 'Wed', type: 'run',   label: 'Run',        session: 'Rocky trail — start seeking genuinely rough terrain', duration: '50min', notes: 'Goat Pass is scree, boulders, and loose rock for 32km. Every rough run you do now is preparation.' },
      { name: 'Thu', type: 'gym',   label: 'Gym B',      session: 'Session B — increase pull strength',            duration: '60min',        notes: '' },
      { name: 'Fri', type: 'kayak', label: 'Kayak',      session: 'Flat water — build to 2hr continuous',          duration: '2hr',          notes: '' },
      { name: 'Sat', type: 'bike',  label: 'Long Ride',  session: 'Rolling hills 75km',                            duration: '3.5hr',        notes: '' },
      { name: 'Sun', type: 'run',   label: 'Long Run',   session: 'Rocky trail 75min',                             duration: '75min',        notes: '' },
    ]
  },
  {
    label: 'W4', title: 'Week 4 — Recovery', dates: '26 May–1 Jun', focus: 'Recovery Week',
    totals: { bike: '65km', run: '22km', kayak: '1.5hr' },
    days: [
      { name: 'Mon', type: 'rest',  label: 'Rest',       session: 'Full rest or gentle walk',                      duration: '—',            notes: '' },
      { name: 'Tue', type: 'bike',  label: 'Easy Spin',  session: 'Very easy flat, zone 1',                        duration: '1hr / ~25km',  notes: '' },
      { name: 'Wed', type: 'run',   label: 'Easy Run',   session: 'Flat easy jog',                                 duration: '35min',        notes: '' },
      { name: 'Thu', type: 'gym',   label: 'Gym A (light)', session: 'Session A — 2 sets only, same weights',      duration: '40min',        notes: '' },
      { name: 'Fri', type: 'kayak', label: 'Kayak',      session: 'Relaxed flat water',                            duration: '1.5hr',        notes: '' },
      { name: 'Sat', type: 'bike',  label: 'Moderate Ride', session: 'Easy-moderate 40km',                         duration: '2hr',          notes: '' },
      { name: 'Sun', type: 'run',   label: 'Easy Run',   session: 'Easy trail 45min',                              duration: '45min',        notes: '' },
    ]
  },
  {
    label: 'W5', title: 'Week 5', dates: '2–8 Jun', focus: 'Rebuild',
    totals: { bike: '115km', run: '35km', kayak: '3hr' },
    days: [
      { name: 'Mon', type: 'gym',   label: 'Gym A',      session: 'Session A — upgrade to barbell glute bridge',   duration: '65min',        notes: '' },
      { name: 'Tue', type: 'bike',  label: 'Cycle',      session: 'Zone 2 + first tempo work (2×10min at effort)', duration: '1.5hr / ~42km', notes: 'First real intensity on the bike — notice how different it feels to zone 2' },
      { name: 'Wed', type: 'run',   label: 'Run',        session: 'Rough terrain 55min',                           duration: '55min',        notes: '' },
      { name: 'Thu', type: 'gym',   label: 'Gym B',      session: 'Session B — add weight to rows',                duration: '65min',        notes: '' },
      { name: 'Fri', type: 'kayak', label: 'Kayak',      session: 'Flat water / first river introduction',         duration: '2hr',          notes: '' },
      { name: 'Sat', type: 'bike',  label: 'Long Ride',  session: 'Hilly route 80km',                              duration: '3.5hr',        notes: '' },
      { name: 'Sun', type: 'run',   label: 'Long Run',   session: 'Rocky trail 85min',                             duration: '85min',        notes: 'Walk technical sections — working with the terrain, not fighting it' },
    ]
  },
  {
    label: 'W6', title: 'Week 6', dates: '9–15 Jun', focus: 'Discipline Depth',
    totals: { bike: '125km', run: '37km', kayak: '3.5hr' },
    days: [
      { name: 'Mon', type: 'gym',   label: 'Gym A',      session: 'Session A — all exercises progressing',         duration: '65min',        notes: '' },
      { name: 'Tue', type: 'bike',  label: 'Cycle',      session: 'Zone 2 + 3×10min tempo',                        duration: '1.5hr / ~44km', notes: '' },
      { name: 'Wed', type: 'run',   label: 'Run',        session: 'Trail with sustained climb 60min',              duration: '60min',        notes: '' },
      { name: 'Thu', type: 'gym',   label: 'Gym B',      session: 'Session B — rowing intervals 4×1min warm-up',   duration: '65min',        notes: '' },
      { name: 'Fri', type: 'kayak', label: 'Kayak',      session: 'River paddle — grade 1–2',                      duration: '2hr',          notes: '' },
      { name: 'Sat', type: 'bike',  label: 'Long Ride',  session: '85km rolling hills',                            duration: '3.5–4hr',      notes: '' },
      { name: 'Sun', type: 'run',   label: 'Long Run',   session: 'Rocky trail 90min',                             duration: '90min',        notes: '' },
    ]
  },
  {
    label: 'W7', title: 'Week 7', dates: '16–22 Jun', focus: 'Volume Peak',
    totals: { bike: '130km', run: '40km', kayak: '4hr' },
    days: [
      { name: 'Mon', type: 'gym',   label: 'Gym A',      session: 'Session A — step-up with knee drive, increase load', duration: '65min',   notes: '' },
      { name: 'Tue', type: 'bike',  label: 'Cycle',      session: '2×20min sustained effort',                      duration: '2hr / ~50km',  notes: '' },
      { name: 'Wed', type: 'run',   label: 'Run',        session: 'Rough terrain 60min',                           duration: '60min',        notes: '' },
      { name: 'Thu', type: 'gym',   label: 'Gym B',      session: 'Session B — first attempt at pull-ups or weighted lat pulldown', duration: '65min', notes: 'Use assistance if needed. Building toward bodyweight pull-ups by mid Phase 2.' },
      { name: 'Fri', type: 'kayak', label: 'Kayak',      session: 'River 2.5hr — eddy catching practice',          duration: '2.5hr',        notes: '' },
      { name: 'Sat', type: 'bike',  label: 'Long Ride',  session: '90km hilly',                                    duration: '4hr',          notes: '' },
      { name: 'Sun', type: 'run',   label: 'Long Run',   session: 'Alpine trail 95min',                            duration: '95min',        notes: '' },
    ]
  },
  {
    label: 'W8', title: 'Week 8 — Recovery', dates: '23–29 Jun', focus: 'Recovery Week',
    totals: { bike: '70km', run: '22km', kayak: '2hr' },
    days: [
      { name: 'Mon', type: 'rest',  label: 'Rest',       session: 'Full rest',                                     duration: '—',            notes: '' },
      { name: 'Tue', type: 'bike',  label: 'Easy Ride',  session: 'Gentle spin, flat',                             duration: '1hr / ~28km',  notes: '' },
      { name: 'Wed', type: 'run',   label: 'Easy Run',   session: 'Flat jog',                                      duration: '40min',        notes: '' },
      { name: 'Thu', type: 'gym',   label: 'Gym B (light)', session: 'Session B — 2 sets only, maintain patterns', duration: '40min',        notes: '' },
      { name: 'Fri', type: 'kayak', label: 'Kayak',      session: 'Flat water',                                    duration: '2hr',          notes: '' },
      { name: 'Sat', type: 'bike',  label: 'Moderate Ride', session: 'Easy-moderate 42km',                         duration: '2hr',          notes: '' },
      { name: 'Sun', type: 'run',   label: 'Easy Run',   session: 'Easy trail 40min',                              duration: '40min',        notes: '' },
    ]
  },
  {
    label: 'W9', title: 'Week 9', dates: '30 Jun–6 Jul', focus: 'Peak Foundation',
    totals: { bike: '135km', run: '42km', kayak: '4hr' },
    days: [
      { name: 'Mon', type: 'gym',   label: 'Gym A',      session: 'Session A — intro Bulgarian split squat (light)', duration: '65min',      notes: 'Phase 2 movements starting to appear — conservative depth first session' },
      { name: 'Tue', type: 'bike',  label: 'Cycle',      session: 'Endurance + 3×15min tempo',                     duration: '2hr / ~50km',  notes: '' },
      { name: 'Wed', type: 'run',   label: 'Run',        session: 'Hilly rough trail',                             duration: '65min',        notes: '' },
      { name: 'Thu', type: 'gym',   label: 'Gym B',      session: 'Session B — bent-over row introduced',          duration: '65min',        notes: '' },
      { name: 'Fri', type: 'kayak', label: 'Kayak',      session: 'River 2.5hr continuous paddle',                 duration: '2.5hr',        notes: '' },
      { name: 'Sat', type: 'bike',  label: 'Long Ride',  session: '95km sustained',                                duration: '4–4.5hr',      notes: '' },
      { name: 'Sun', type: 'run',   label: 'Long Run',   session: 'Rocky trail 100min',                            duration: '100min',       notes: '' },
    ]
  },
  {
    label: 'W10', title: 'Week 10', dates: '7–13 Jul', focus: 'Aerobic Peak',
    totals: { bike: '140km', run: '44km', kayak: '4.5hr' },
    days: [
      { name: 'Mon', type: 'gym',   label: 'Gym A',      session: 'Session A — near Phase 2 loads',                duration: '65min',        notes: '' },
      { name: 'Tue', type: 'bike',  label: 'Cycle',      session: 'Tempo intervals 3×20min',                       duration: '2hr / ~55km',  notes: '' },
      { name: 'Wed', type: 'run',   label: 'Run',        session: 'Alpine terrain 70min',                          duration: '70min',        notes: '' },
      { name: 'Thu', type: 'gym',   label: 'Gym B',      session: 'Session B — rowing warm-up held at effort',     duration: '65min',        notes: '' },
      { name: 'Fri', type: 'kayak', label: 'Kayak',      session: 'River 3hr',                                     duration: '3hr',          notes: '' },
      { name: 'Sat', type: 'bike',  label: 'Long Ride',  session: '100km+',                                        duration: '4.5hr',        notes: 'Run your full race-day nutrition protocol from the first pedal stroke' },
      { name: 'Sun', type: 'run',   label: 'Long Run',   session: 'Technical rocky trail 105min',                  duration: '105min',       notes: '' },
    ]
  },
  {
    label: 'W11', title: 'Week 11', dates: '14–20 Jul', focus: 'Consolidate',
    totals: { bike: '135km', run: '42km', kayak: '4hr' },
    days: [
      { name: 'Mon', type: 'gym',   label: 'Gym A',      session: 'Session A — consolidate loads',                 duration: '65min',        notes: '' },
      { name: 'Tue', type: 'bike',  label: 'Cycle',      session: 'Endurance + cadence drills',                    duration: '2hr / ~50km',  notes: '' },
      { name: 'Wed', type: 'run',   label: 'Run',        session: 'Rocky trail 70min',                             duration: '70min',        notes: '' },
      { name: 'Thu', type: 'gym',   label: 'Gym B',      session: 'Session B',                                     duration: '65min',        notes: '' },
      { name: 'Fri', type: 'kayak', label: 'Kayak',      session: 'River 2.5hr — technique focus',                 duration: '2.5hr',        notes: '' },
      { name: 'Sat', type: 'bike',  label: 'Long Ride',  session: '90km hilly',                                    duration: '4hr',          notes: '' },
      { name: 'Sun', type: 'run',   label: 'Long Run',   session: 'Technical trail 100min',                        duration: '100min',       notes: '' },
    ]
  },
  {
    label: 'W12', title: 'Week 12 — Recovery', dates: '21–27 Jul', focus: 'Phase 1 Complete',
    totals: { bike: '75km', run: '24km', kayak: '2hr' },
    days: [
      { name: 'Mon', type: 'rest',  label: 'Rest',       session: 'Full rest — Phase 1 complete.',                 duration: '—',            notes: '12 weeks of specific work done. The fitness base is now C2C-shaped.' },
      { name: 'Tue', type: 'bike',  label: 'Easy Spin',  session: 'Very easy flat',                                duration: '1hr / ~28km',  notes: '' },
      { name: 'Wed', type: 'run',   label: 'Easy Run',   session: 'Flat jog',                                      duration: '40min',        notes: '' },
      { name: 'Thu', type: 'gym',   label: 'Gym A (light)', session: 'Knee maintenance — 2 sets',                  duration: '40min',        notes: '' },
      { name: 'Fri', type: 'kayak', label: 'Kayak',      session: 'Relaxed flat water',                            duration: '2hr',          notes: '' },
      { name: 'Sat', type: 'bike',  label: 'Moderate Ride', session: 'Easy-moderate 47km',                         duration: '2.5hr',        notes: '' },
      { name: 'Sun', type: 'run',   label: 'Easy Run',   session: 'Easy trail 45min',                              duration: '45min',        notes: '' },
    ]
  },
];

// ── PHASE 2 DATA ──────────────────────────────────────────────────────────────

const p2 = [
  {
    label: 'W1', title: 'Week 1', dates: '28 Jul–3 Aug', focus: 'Brick Intro',
    totals: { bike: '145km', run: '45km', kayak: '4.5hr' },
    days: [
      { name: 'Mon', type: 'gym',   label: 'Gym A',      session: 'Session A Phase 2 — Bulgarian split squat begins', duration: '70min',    notes: 'Conservative weight first session — depth and control over load' },
      { name: 'Tue', type: 'brick', label: 'Brick',      session: 'Bike 50km → Run 5km immediately off the bike',  duration: '3hr',          notes: 'First brick session. Your legs will feel strange and heavy when you start running. That\'s normal — this feeling is exactly what you\'re training out of your body.' },
      { name: 'Wed', type: 'run',   label: 'Run',        session: 'Rocky terrain 70min',                           duration: '70min',        notes: '' },
      { name: 'Thu', type: 'gym',   label: 'Gym B',      session: 'Session B Phase 2 — weighted pull-ups or assisted', duration: '70min',   notes: '' },
      { name: 'Fri', type: 'kayak', label: 'Kayak',      session: 'River grade 1–2, 2.5hr',                        duration: '2.5hr',        notes: '' },
      { name: 'Sat', type: 'bike',  label: 'Long Ride',  session: 'Hilly 100km',                                   duration: '4.5hr',        notes: '' },
      { name: 'Sun', type: 'run',   label: 'Long Run',   session: 'Alpine rocky terrain 110min',                   duration: '110min',       notes: 'Back-to-back with Saturday — key LD prep. Your legs should be tired. That\'s the point.' },
    ]
  },
  {
    label: 'W2', title: 'Week 2', dates: '4–10 Aug', focus: 'Brick Volume',
    totals: { bike: '150km', run: '47km', kayak: '5hr' },
    days: [
      { name: 'Mon', type: 'gym',   label: 'Gym A',      session: 'Session A — add 2.5kg to split squat',          duration: '70min',        notes: '' },
      { name: 'Tue', type: 'brick', label: 'Brick',      session: 'Bike 60km → Run 8km rough trail',               duration: '3.5hr',        notes: '' },
      { name: 'Wed', type: 'run',   label: 'Run',        session: 'Rocky trail with sustained climb 75min',        duration: '75min',        notes: '' },
      { name: 'Thu', type: 'gym',   label: 'Gym B',      session: 'Session B — bent-over row increase',            duration: '70min',        notes: '' },
      { name: 'Fri', type: 'kayak', label: 'Kayak',      session: 'River 3hr — eddy turns and ferry glides',       duration: '3hr',          notes: '' },
      { name: 'Sat', type: 'bike',  label: 'Long Ride',  session: '105km — multiple climbs',                       duration: '4.5–5hr',      notes: '' },
      { name: 'Sun', type: 'run',   label: 'Long Run',   session: 'Rocky trail 115min',                            duration: '115min',       notes: '' },
    ]
  },
  {
    label: 'W3', title: 'Week 3', dates: '11–17 Aug', focus: 'Intensity Block',
    totals: { bike: '155km', run: '48km', kayak: '5hr' },
    days: [
      { name: 'Mon', type: 'gym',   label: 'Gym A',      session: 'Session A — hip thrust increase',               duration: '70min',        notes: '' },
      { name: 'Tue', type: 'bike',  label: 'Cycle',      session: '3×20min threshold efforts',                     duration: '2hr / ~58km',  notes: '' },
      { name: 'Wed', type: 'run',   label: 'Run',        session: 'Hill run intervals 75min',                      duration: '75min',        notes: '' },
      { name: 'Thu', type: 'gym',   label: 'Gym B',      session: 'Session B — landmine rotation introduced',      duration: '70min',        notes: 'Rotational core is essential for sustaining power through 70km of paddling' },
      { name: 'Fri', type: 'brick', label: 'Brick',      session: 'Bike 40km → Run 10km rough trail',              duration: '3hr',          notes: '' },
      { name: 'Sat', type: 'bike',  label: 'Long Ride',  session: '110km sustained',                               duration: '5hr',          notes: '' },
      { name: 'Sun', type: 'run',   label: 'Long Run',   session: 'Technical trail 2hr',                           duration: '2hr',          notes: '' },
    ]
  },
  {
    label: 'W4', title: 'Week 4 — Recovery', dates: '18–24 Aug', focus: 'Recovery',
    totals: { bike: '75km', run: '25km', kayak: '2hr' },
    days: [
      { name: 'Mon', type: 'rest',  label: 'Rest',       session: 'Full rest',                                     duration: '—',            notes: '' },
      { name: 'Tue', type: 'bike',  label: 'Easy Ride',  session: 'Flat easy spin 30km',                           duration: '1hr',          notes: '' },
      { name: 'Wed', type: 'run',   label: 'Easy Run',   session: 'Easy trail 40min',                              duration: '40min',        notes: '' },
      { name: 'Thu', type: 'gym',   label: 'Gym A (light)', session: 'Phase 2 Session A — 2 sets, same weights',   duration: '45min',        notes: '' },
      { name: 'Fri', type: 'kayak', label: 'Kayak',      session: 'Easy flat water 2hr',                           duration: '2hr',          notes: '' },
      { name: 'Sat', type: 'bike',  label: 'Moderate Ride', session: 'Easy-moderate 45km',                         duration: '2.5hr',        notes: '' },
      { name: 'Sun', type: 'run',   label: 'Easy Run',   session: 'Easy trail 45min',                              duration: '45min',        notes: '' },
    ]
  },
  {
    label: 'W5', title: 'Week 5', dates: '25–31 Aug', focus: 'Goat Pass Terrain',
    totals: { bike: '155km', run: '50km', kayak: '5hr' },
    days: [
      { name: 'Mon', type: 'gym',   label: 'Gym A',      session: 'Session A — loaded carries added (farmer\'s walk)', duration: '70min',    notes: 'Loaded carries build full-body durability that pays off in the final 70km of the race' },
      { name: 'Tue', type: 'brick', label: 'Brick',      session: 'Bike 65km → Run 10km rough trail',              duration: '3.5hr',        notes: '' },
      { name: 'Wed', type: 'run',   label: 'Mountain Run', session: 'Best rocky/alpine route available 80min',     duration: '80min',        notes: 'Navigation practice — GPS or map. The Goat Pass crossing requires route awareness.' },
      { name: 'Thu', type: 'gym',   label: 'Gym B',      session: 'Session B — Copenhagen plank introduced',       duration: '70min',        notes: '' },
      { name: 'Fri', type: 'kayak', label: 'Kayak',      session: 'River 3hr — grade 2 sections',                  duration: '3hr',          notes: '' },
      { name: 'Sat', type: 'bike',  label: 'Long Ride',  session: '115km — into headwind if possible',             duration: '5–5.5hr',      notes: 'The final 70km of the Longest Day is often ridden into a nor\'wester. Train for it.' },
      { name: 'Sun', type: 'run',   label: 'Long Run',   session: 'Rocky alpine trail 2hr 10min',                  duration: '2hr 10min',    notes: '' },
    ]
  },
  {
    label: 'W6', title: 'Week 6', dates: '1–7 Sep', focus: 'Sustained Load',
    totals: { bike: '160km', run: '52km', kayak: '5.5hr' },
    days: [
      { name: 'Mon', type: 'gym',   label: 'Gym A',      session: 'Session A — split squat at peak Phase 2 load',  duration: '70min',        notes: '' },
      { name: 'Tue', type: 'bike',  label: 'Cycle',      session: 'Threshold intervals 4×15min',                   duration: '2hr / ~60km',  notes: '' },
      { name: 'Wed', type: 'run',   label: 'Run',        session: 'Rocky terrain 80min',                           duration: '80min',        notes: '' },
      { name: 'Thu', type: 'gym',   label: 'Gym B',      session: 'Session B — pull-up progression',               duration: '70min',        notes: '' },
      { name: 'Fri', type: 'brick', label: 'Brick',      session: 'Bike 50km → Run 12km trail',                    duration: '3.5hr',        notes: '' },
      { name: 'Sat', type: 'bike',  label: 'Long Ride',  session: '115km hilly',                                   duration: '5hr',          notes: '' },
      { name: 'Sun', type: 'run',   label: 'Long Run',   session: 'Alpine trail 2hr 15min',                        duration: '2hr 15min',    notes: '' },
    ]
  },
  {
    label: 'W7', title: 'Week 7', dates: '8–14 Sep', focus: 'Peak Build 1',
    totals: { bike: '165km', run: '53km', kayak: '5.5hr' },
    days: [
      { name: 'Mon', type: 'gym',   label: 'Gym A',      session: 'Session A — maintain peak loads',               duration: '70min',        notes: '' },
      { name: 'Tue', type: 'brick', label: 'Brick',      session: 'Bike 70km → Run 12km rocky trail',              duration: '4hr',          notes: '' },
      { name: 'Wed', type: 'run',   label: 'Run',        session: 'Alpine terrain 80min',                          duration: '80min',        notes: '' },
      { name: 'Thu', type: 'gym',   label: 'Gym B',      session: 'Session B — Arnold press + landmine combo',     duration: '70min',        notes: '' },
      { name: 'Fri', type: 'kayak', label: 'Kayak',      session: 'River 3.5hr — mixed water types',               duration: '3.5hr',        notes: '' },
      { name: 'Sat', type: 'bike',  label: 'Long Ride',  session: '120km — practice feed stops and transitions',   duration: '5.5hr',        notes: 'Time yourself getting on and off the bike, eating, drinking. Smooth transitions save minutes.' },
      { name: 'Sun', type: 'run',   label: 'Long Run',   session: 'Rocky rough trail 2hr 20min',                   duration: '2hr 20min',    notes: '' },
    ]
  },
  {
    label: 'W8', title: 'Week 8 — Recovery', dates: '15–21 Sep', focus: 'Recovery',
    totals: { bike: '80km', run: '27km', kayak: '2.5hr' },
    days: [
      { name: 'Mon', type: 'rest',  label: 'Rest',       session: 'Full rest',                                     duration: '—',            notes: '' },
      { name: 'Tue', type: 'bike',  label: 'Easy Ride',  session: 'Easy flat 32km',                                duration: '1.5hr',        notes: '' },
      { name: 'Wed', type: 'run',   label: 'Easy Run',   session: 'Easy trail 45min',                              duration: '45min',        notes: '' },
      { name: 'Thu', type: 'gym',   label: 'Gym A (light)', session: 'Session A — 2 sets, same weights',           duration: '45min',        notes: '' },
      { name: 'Fri', type: 'kayak', label: 'Kayak',      session: 'Flat water 2.5hr',                              duration: '2.5hr',        notes: '' },
      { name: 'Sat', type: 'bike',  label: 'Moderate Ride', session: '48km easy-moderate',                         duration: '2.5hr',        notes: '' },
      { name: 'Sun', type: 'run',   label: 'Easy Run',   session: 'Easy trail 50min',                              duration: '50min',        notes: '' },
    ]
  },
  {
    label: 'W9', title: 'Week 9', dates: '22–28 Sep', focus: 'Peak Build 2 — Lock Loads',
    totals: { bike: '170km', run: '54km', kayak: '6hr' },
    days: [
      { name: 'Mon', type: 'gym',   label: 'Gym A',      session: 'Session A — STOP adding weight from this week', duration: '70min',        notes: 'Maintain all loads to the end of Phase 2. No new personal bests from here.' },
      { name: 'Tue', type: 'brick', label: 'Brick',      session: 'Bike 75km → Run 14km rocky trail',              duration: '4.5hr',        notes: '' },
      { name: 'Wed', type: 'run',   label: 'Run',        session: 'Best alpine terrain available 85min',           duration: '85min',        notes: '' },
      { name: 'Thu', type: 'gym',   label: 'Gym B',      session: 'Session B — maintain all loads',                duration: '70min',        notes: '' },
      { name: 'Fri', type: 'kayak', label: 'Kayak',      session: 'River 4hr sustained paddle',                    duration: '4hr',          notes: '' },
      { name: 'Sat', type: 'bike',  label: 'Long Ride',  session: '120km race pace',                               duration: '5.5hr',        notes: '' },
      { name: 'Sun', type: 'run',   label: 'Long Run',   session: 'Rocky alpine 2hr 30min',                        duration: '2hr 30min',    notes: '' },
    ]
  },
  {
    label: 'W10', title: 'Week 10', dates: '29 Sep–5 Oct', focus: 'Combined Endurance',
    totals: { bike: '170km', run: '55km', kayak: '6hr' },
    days: [
      { name: 'Mon', type: 'gym',   label: 'Gym A',      session: 'Session A — maintain',                          duration: '70min',        notes: '' },
      { name: 'Tue', type: 'brick', label: 'Brick',      session: 'Bike 80km → Run 14km',                          duration: '4.5hr',        notes: '' },
      { name: 'Wed', type: 'run',   label: 'Run',        session: 'Alpine trail 85min',                            duration: '85min',        notes: '' },
      { name: 'Thu', type: 'gym',   label: 'Gym B',      session: 'Session B — maintain',                          duration: '70min',        notes: '' },
      { name: 'Fri', type: 'kayak', label: 'Kayak',      session: 'River 4hr — rapids practice',                   duration: '4hr',          notes: '' },
      { name: 'Sat', type: 'bike',  label: 'Long Ride',  session: '120km sustained',                               duration: '5.5hr',        notes: '' },
      { name: 'Sun', type: 'run',   label: 'Long Run',   session: 'Rough terrain 2hr 30min',                       duration: '2hr 30min',    notes: '' },
    ]
  },
  {
    label: 'W11', title: 'Week 11', dates: '6–12 Oct', focus: 'Peak Sustained',
    totals: { bike: '170km', run: '55km', kayak: '6hr' },
    days: [
      { name: 'Mon', type: 'gym',   label: 'Gym A',      session: 'Session A — final heavy sessions of the plan',  duration: '70min',        notes: '' },
      { name: 'Tue', type: 'brick', label: 'Brick',      session: 'Bike 80km → Run 15km rough trail',              duration: '4.5hr',        notes: '' },
      { name: 'Wed', type: 'run',   label: 'Run',        session: 'Rocky alpine 90min',                            duration: '90min',        notes: '' },
      { name: 'Thu', type: 'gym',   label: 'Gym B',      session: 'Session B — final heavy session of the entire plan', duration: '70min',   notes: 'This is the last high-load gym session. The hard work is now done.' },
      { name: 'Fri', type: 'kayak', label: 'Kayak',      session: 'River 4hr',                                     duration: '4hr',          notes: '' },
      { name: 'Sat', type: 'bike',  label: 'Long Ride',  session: '120km headwind',                                duration: '5.5hr',        notes: '' },
      { name: 'Sun', type: 'run',   label: 'Long Run',   session: 'Rocky alpine 2hr 30min — peak long run',        duration: '2hr 30min',    notes: 'This is as hard as it gets. From here, it gets easier.' },
    ]
  },
  {
    label: 'W12', title: 'Week 12 — Recovery', dates: '13–19 Oct', focus: 'Recovery',
    totals: { bike: '85km', run: '28km', kayak: '2.5hr' },
    days: [
      { name: 'Mon', type: 'rest',  label: 'Rest',       session: 'Full rest',                                     duration: '—',            notes: '' },
      { name: 'Tue', type: 'bike',  label: 'Easy Ride',  session: 'Easy 33km flat',                                duration: '1.5hr',        notes: '' },
      { name: 'Wed', type: 'run',   label: 'Easy Run',   session: 'Flat easy trail',                               duration: '50min',        notes: '' },
      { name: 'Thu', type: 'gym',   label: 'Combined (light)', session: 'First Phase 3 format — 50min combined, 2 sets', duration: '50min',  notes: 'Transition to once-per-week combined format' },
      { name: 'Fri', type: 'kayak', label: 'Kayak',      session: 'Easy flat water 2.5hr',                         duration: '2.5hr',        notes: '' },
      { name: 'Sat', type: 'bike',  label: 'Moderate Ride', session: 'Easy-moderate 52km',                         duration: '2.5hr',        notes: '' },
      { name: 'Sun', type: 'run',   label: 'Easy Run',   session: 'Easy trail 50min',                              duration: '50min',        notes: '' },
    ]
  },
  {
    label: 'W13', title: 'Week 13 — Bridge', dates: '20–26 Oct', focus: 'Phase 2→3 Bridge',
    totals: { bike: '150km', run: '48km', kayak: '5hr' },
    days: [
      { name: 'Mon', type: 'gym',   label: 'Combined Gym', session: 'Phase 3 format — 50min combined',             duration: '50min',        notes: 'Once per week only from here' },
      { name: 'Tue', type: 'brick', label: 'Brick',      session: 'Bike 70km → Run 12km',                          duration: '4hr',          notes: '' },
      { name: 'Wed', type: 'run',   label: 'Run',        session: 'Alpine terrain 80min',                          duration: '80min',        notes: '' },
      { name: 'Thu', type: 'kayak', label: 'Kayak',      session: 'River 3hr',                                     duration: '3hr',          notes: '' },
      { name: 'Fri', type: 'bike',  label: 'Cycle',      session: 'Easy spin',                                     duration: '1hr',          notes: '' },
      { name: 'Sat', type: 'bike',  label: 'Long Ride',  session: '110km — begin full gear checks',                duration: '5hr',          notes: '' },
      { name: 'Sun', type: 'run',   label: 'Long Run',   session: '2hr 15min — test race-day nutrition plan',      duration: '2hr 15min',    notes: '' },
    ]
  },
];

// ── PHASE 3 DATA ──────────────────────────────────────────────────────────────

const p3 = [
  {
    label: 'W1', title: 'Week 1', dates: '27 Oct–2 Nov', focus: 'Race Simulation Prep',
    totals: { bike: '160km', run: '50km', kayak: '5.5hr' },
    days: [
      { name: 'Mon', type: 'rest',  label: 'Rest',       session: 'Full rest',                                     duration: '—',            notes: '' },
      { name: 'Tue', type: 'brick', label: 'Brick',      session: 'Bike 75km → Run 13km rough',                    duration: '4.5hr',        notes: '' },
      { name: 'Wed', type: 'gym',   label: 'Combined Gym', session: 'Phase 3 combined — 50min',                    duration: '50min',        notes: 'Wednesday gym from here on' },
      { name: 'Thu', type: 'kayak', label: 'Kayak',      session: 'River 4hr — race-pace sections',                duration: '4hr',          notes: '' },
      { name: 'Fri', type: 'bike',  label: 'Cycle',      session: 'Easy spin + gear check',                        duration: '1hr',          notes: '' },
      { name: 'Sat', type: 'bike',  label: 'Long Ride',  session: '115km — headwind simulation',                   duration: '5.5hr',        notes: '' },
      { name: 'Sun', type: 'run',   label: 'Long Run',   session: '2hr 15min alpine rocky',                        duration: '2hr 15min',    notes: '' },
    ]
  },
  {
    label: 'W2', title: 'Week 2', dates: '3–9 Nov', focus: 'Transition Practice',
    totals: { bike: '160km', run: '50km', kayak: '5.5hr' },
    days: [
      { name: 'Mon', type: 'rest',  label: 'Rest',       session: 'Full rest',                                     duration: '—',            notes: '' },
      { name: 'Tue', type: 'brick', label: 'Brick',      session: 'Bike 80km → Run 13km — time every transition',  duration: '4.5hr',        notes: 'C2C has cut-offs at multiple points. Get in the habit of timing your transitions. Target under 3 minutes each.' },
      { name: 'Wed', type: 'gym',   label: 'Combined Gym', session: 'Phase 3 combined — 50min',                    duration: '50min',        notes: '' },
      { name: 'Thu', type: 'kayak', label: 'Kayak',      session: 'River 4hr — landing and launch practice',       duration: '4hr',          notes: 'Practice exiting the kayak and getting on the bike as fast as possible' },
      { name: 'Fri', type: 'bike',  label: 'Cycle',      session: 'Easy spin',                                     duration: '1hr',          notes: '' },
      { name: 'Sat', type: 'bike',  label: 'Long Ride',  session: '115km at race effort',                          duration: '5.5hr',        notes: '' },
      { name: 'Sun', type: 'run',   label: 'Long Run',   session: '2hr 15min — full race nutrition protocol',      duration: '2hr 15min',    notes: '' },
    ]
  },
  {
    label: 'W3', title: 'Week 3', dates: '10–16 Nov', focus: 'Full Simulation',
    totals: { bike: '165km', run: '53km', kayak: '6hr' },
    days: [
      { name: 'Mon', type: 'rest',  label: 'Rest',       session: 'Full rest',                                     duration: '—',            notes: '' },
      { name: 'Tue', type: 'brick', label: 'Brick',      session: 'Bike 80km → Run 14km rocky',                    duration: '4.5hr',        notes: '' },
      { name: 'Wed', type: 'gym',   label: 'Combined Gym', session: 'Phase 3 combined — 50min',                    duration: '50min',        notes: '' },
      { name: 'Thu', type: 'kayak', label: 'Kayak',      session: 'River 4hr',                                     duration: '4hr',          notes: '' },
      { name: 'Fri', type: 'rest',  label: 'Rest',       session: 'Rest — prepare for full simulation weekend',    duration: '—',            notes: 'Pack all gear, plan your route, write your nutrition schedule for the day' },
      { name: 'Sat', type: 'brick', label: 'Sim Part 1', session: 'Beach run 2km → Bike 55km → Mountain run 20km rocky alpine', duration: 'Full day', notes: 'Simulate the LD opening leg. Note your pacing against the course cut-offs.' },
      { name: 'Sun', type: 'brick', label: 'Sim Part 2', session: 'Bike 15km → Kayak 3hr river → Bike 50km into headwind', duration: 'Full day', notes: 'Run the full course in your head as you go. Finish line: New Brighton Pier.' },
    ]
  },
  {
    label: 'W4', title: 'Week 4 — Recovery', dates: '17–23 Nov', focus: 'Recovery',
    totals: { bike: '75km', run: '24km', kayak: '2hr' },
    days: [
      { name: 'Mon', type: 'rest',  label: 'Rest',       session: 'Full rest — debrief the simulation',            duration: '—',            notes: 'Write down what worked, what didn\'t, pacing issues, nutrition gaps, gear problems. Fix them before Sim 2.' },
      { name: 'Tue', type: 'bike',  label: 'Easy Ride',  session: 'Very easy 30km',                                duration: '1.5hr',        notes: '' },
      { name: 'Wed', type: 'gym',   label: 'Combined Gym (light)', session: 'Combined — 2 sets only',              duration: '40min',        notes: '' },
      { name: 'Thu', type: 'run',   label: 'Easy Run',   session: 'Flat easy 45min',                               duration: '45min',        notes: '' },
      { name: 'Fri', type: 'kayak', label: 'Kayak',      session: 'Flat water 2hr',                                duration: '2hr',          notes: '' },
      { name: 'Sat', type: 'bike',  label: 'Moderate Ride', session: '45km easy',                                  duration: '2hr',          notes: '' },
      { name: 'Sun', type: 'run',   label: 'Easy Run',   session: 'Easy trail 45min',                              duration: '45min',        notes: '' },
    ]
  },
  {
    label: 'W5', title: 'Week 5', dates: '24–30 Nov', focus: 'Sharpen',
    totals: { bike: '155km', run: '47km', kayak: '5.5hr' },
    days: [
      { name: 'Mon', type: 'rest',  label: 'Rest',       session: 'Full rest',                                     duration: '—',            notes: '' },
      { name: 'Tue', type: 'brick', label: 'Brick',      session: 'Bike 75km → Run 13km',                          duration: '4.5hr',        notes: 'Apply lessons from the simulation' },
      { name: 'Wed', type: 'gym',   label: 'Combined Gym', session: 'Phase 3 combined — 50min',                    duration: '50min',        notes: '' },
      { name: 'Thu', type: 'kayak', label: 'Kayak',      session: 'River 3.5hr — sharpen rapid technique',         duration: '3.5hr',        notes: '' },
      { name: 'Fri', type: 'bike',  label: 'Cycle',      session: 'Easy spin',                                     duration: '1hr',          notes: '' },
      { name: 'Sat', type: 'bike',  label: 'Long Ride',  session: '110km race pace',                               duration: '5hr',          notes: '' },
      { name: 'Sun', type: 'run',   label: 'Long Run',   session: '2hr 15min rocky terrain',                       duration: '2hr 15min',    notes: '' },
    ]
  },
  {
    label: 'W6', title: 'Week 6', dates: '1–7 Dec', focus: 'Sustained Sharpness',
    totals: { bike: '150km', run: '45km', kayak: '5hr' },
    days: [
      { name: 'Mon', type: 'rest',  label: 'Rest',       session: 'Full rest',                                     duration: '—',            notes: '' },
      { name: 'Tue', type: 'brick', label: 'Brick',      session: 'Bike 70km → Run 12km',                          duration: '4hr',          notes: '' },
      { name: 'Wed', type: 'gym',   label: 'Combined Gym', session: 'Phase 3 combined — 50min',                    duration: '50min',        notes: '' },
      { name: 'Thu', type: 'kayak', label: 'Kayak',      session: 'River 3hr',                                     duration: '3hr',          notes: '' },
      { name: 'Fri', type: 'bike',  label: 'Cycle',      session: 'Easy spin',                                     duration: '1hr',          notes: '' },
      { name: 'Sat', type: 'bike',  label: 'Long Ride',  session: '105km',                                         duration: '5hr',          notes: '' },
      { name: 'Sun', type: 'run',   label: 'Long Run',   session: '2hr rough terrain',                             duration: '2hr',          notes: '' },
    ]
  },
  {
    label: 'W7', title: 'Week 7', dates: '8–14 Dec', focus: 'Second Simulation',
    totals: { bike: '160km', run: '50km', kayak: '6hr' },
    days: [
      { name: 'Mon', type: 'rest',  label: 'Rest',       session: 'Full rest',                                     duration: '—',            notes: '' },
      { name: 'Tue', type: 'brick', label: 'Brick',      session: 'Bike 75km → Run 14km',                          duration: '4.5hr',        notes: '' },
      { name: 'Wed', type: 'gym',   label: 'Combined Gym', session: 'Phase 3 combined — 50min',                    duration: '50min',        notes: '' },
      { name: 'Thu', type: 'kayak', label: 'Kayak',      session: 'River 4hr',                                     duration: '4hr',          notes: '' },
      { name: 'Fri', type: 'rest',  label: 'Rest',       session: 'Rest — full gear and logistics check',          duration: '—',            notes: 'Confirm support crew arrangements. Check every piece of equipment.' },
      { name: 'Sat', type: 'brick', label: 'Sim 2 Part 1', session: 'Full LD simulation — apply all fixes from Sim 1', duration: 'Full day', notes: 'You should feel measurably stronger and smoother than the first simulation.' },
      { name: 'Sun', type: 'brick', label: 'Sim 2 Part 2', session: 'Full LD simulation Part 2',                   duration: 'Full day',     notes: 'Note every improvement. You now know what race day feels like.' },
    ]
  },
  {
    label: 'W8', title: 'Week 8 — Recovery', dates: '15–21 Dec', focus: 'Recovery',
    totals: { bike: '75km', run: '24km', kayak: '2hr' },
    days: [
      { name: 'Mon', type: 'rest',  label: 'Rest',       session: 'Full rest',                                     duration: '—',            notes: '' },
      { name: 'Tue', type: 'bike',  label: 'Easy Ride',  session: 'Easy 32km',                                     duration: '1.5hr',        notes: '' },
      { name: 'Wed', type: 'gym',   label: 'Combined Gym (light)', session: 'Combined — 2 sets only',              duration: '40min',        notes: '' },
      { name: 'Thu', type: 'run',   label: 'Easy Run',   session: 'Flat easy 45min',                               duration: '45min',        notes: '' },
      { name: 'Fri', type: 'kayak', label: 'Kayak',      session: 'Flat water 2hr',                                duration: '2hr',          notes: '' },
      { name: 'Sat', type: 'bike',  label: 'Moderate Ride', session: '43km easy',                                  duration: '2hr',          notes: '' },
      { name: 'Sun', type: 'run',   label: 'Easy Run',   session: 'Easy 45min',                                    duration: '45min',        notes: '' },
    ]
  },
  {
    label: 'W9', title: 'Week 9', dates: '22–28 Dec', focus: 'Holiday Maintenance',
    totals: { bike: '115km', run: '38km', kayak: '4hr' },
    days: [
      { name: 'Mon', type: 'rest',  label: 'Rest',       session: 'Rest — Christmas Eve',                          duration: '—',            notes: '' },
      { name: 'Tue', type: 'bike',  label: 'Cycle',      session: 'Endurance ride 58km',                           duration: '3hr',          notes: '' },
      { name: 'Wed', type: 'gym',   label: 'Combined Gym', session: 'Combined — 50min',                            duration: '50min',        notes: '' },
      { name: 'Thu', type: 'run',   label: 'Run',        session: 'Rocky trail 65min',                             duration: '65min',        notes: '' },
      { name: 'Fri', type: 'kayak', label: 'Kayak',      session: 'River 2.5hr',                                   duration: '2.5hr',        notes: '' },
      { name: 'Sat', type: 'bike',  label: 'Moderate Ride', session: '57km steady',                                duration: '3hr',          notes: '' },
      { name: 'Sun', type: 'run',   label: 'Long Run',   session: '2hr trail',                                     duration: '2hr',          notes: '6 weeks to race day' },
    ]
  },
  {
    label: 'W10', title: 'Week 10', dates: '29 Dec–4 Jan', focus: 'New Year Focus',
    totals: { bike: '135km', run: '43km', kayak: '5hr' },
    days: [
      { name: 'Mon', type: 'rest',  label: 'Rest',       session: 'Full rest',                                     duration: '—',            notes: '' },
      { name: 'Tue', type: 'brick', label: 'Brick',      session: 'Bike 68km → Run 11km',                          duration: '4hr',          notes: '' },
      { name: 'Wed', type: 'gym',   label: 'Combined Gym', session: 'Combined — last full session before taper gym', duration: '50min',      notes: '' },
      { name: 'Thu', type: 'kayak', label: 'Kayak',      session: 'River 3hr',                                     duration: '3hr',          notes: '' },
      { name: 'Fri', type: 'bike',  label: 'Cycle',      session: 'Easy spin',                                     duration: '1hr',          notes: '' },
      { name: 'Sat', type: 'bike',  label: 'Long Ride',  session: '95km race pace',                                duration: '4.5hr',        notes: '' },
      { name: 'Sun', type: 'run',   label: 'Long Run',   session: '2hr rocky terrain',                             duration: '2hr',          notes: '' },
    ]
  },
  {
    label: 'W11', title: 'Week 11 — Taper Start', dates: '5–11 Jan', focus: 'Begin Taper',
    totals: { bike: '105km', run: '33km', kayak: '3.5hr' },
    days: [
      { name: 'Mon', type: 'rest',  label: 'Rest',       session: 'Full rest',                                     duration: '—',            notes: '' },
      { name: 'Tue', type: 'brick', label: 'Brick',      session: 'Bike 52km → Run 9km',                           duration: '3.5hr',        notes: 'Keep intensity, reduce volume. Legs should start feeling sharp and responsive.' },
      { name: 'Wed', type: 'gym',   label: 'Taper Gym',  session: 'Combined — 2 sets only, same weights',          duration: '40min',        notes: 'Last proper gym session. From here — home TKE and activation only.' },
      { name: 'Thu', type: 'kayak', label: 'Kayak',      session: 'River 2.5hr — sharp and confident',             duration: '2.5hr',        notes: '' },
      { name: 'Fri', type: 'rest',  label: 'Rest',       session: 'Rest',                                          duration: '—',            notes: '' },
      { name: 'Sat', type: 'bike',  label: 'Ride',       session: '72km — with 3×10min race-pace efforts',         duration: '3.5hr',        notes: '' },
      { name: 'Sun', type: 'run',   label: 'Run',        session: '85min — maintain terrain feel',                 duration: '85min',        notes: '' },
    ]
  },
  {
    label: 'W12', title: 'Week 12 — Deep Taper', dates: '12–18 Jan', focus: 'Deep Taper · Stop Gym',
    totals: { bike: '75km', run: '24km', kayak: '2hr' },
    days: [
      { name: 'Mon', type: 'gym',   label: 'Home Knee Only', session: 'TKE 2×15 + glute bridges 2×20 at home',    duration: '15min',        notes: 'No gym from here. Home activation only.' },
      { name: 'Tue', type: 'brick', label: 'Short Brick', session: 'Bike 38km → Run 5km',                          duration: '2.5hr',        notes: 'Short and sharp — legs should feel quick and light' },
      { name: 'Wed', type: 'run',   label: 'Run',        session: 'Easy alpine 40min',                             duration: '40min',        notes: '' },
      { name: 'Thu', type: 'kayak', label: 'Kayak',      session: 'River 2hr — feel the water, feel the boat',     duration: '2hr',          notes: '' },
      { name: 'Fri', type: 'rest',  label: 'Rest',       session: 'Rest',                                          duration: '—',            notes: '' },
      { name: 'Sat', type: 'bike',  label: 'Ride',       session: '37km easy with 3×5min race-pace bursts',        duration: '2hr',          notes: '' },
      { name: 'Sun', type: 'run',   label: 'Easy Run',   session: '40min flat — just keep the legs moving',        duration: '40min',        notes: '' },
    ]
  },
  {
    label: 'W13', title: 'Race Week', dates: '9–13 Feb', focus: '🏁 Race Week',
    totals: { bike: '25km', run: '6km', kayak: '45min' },
    days: [
      { name: 'Mon', type: 'rest',  label: 'Rest',       session: 'Travel if needed — rest, hydrate, eat well',    duration: '—',            notes: 'Arrive early. Let the body settle into race location.' },
      { name: 'Tue', type: 'bike',  label: 'Shake Out',  session: 'Easy 20km — check bike after travel',           duration: '45min',        notes: 'Gears, brakes, saddle height — confirm everything works before race day' },
      { name: 'Wed', type: 'run',   label: 'Short Run',  session: 'Easy 15min jog, flat',                          duration: '15min',        notes: 'Stay loose — no effort at all' },
      { name: 'Thu', type: 'kayak', label: 'Kayak Shake Out', session: '45min flat water — get in the boat',       duration: '45min',        notes: 'Confirm paddle feather angle, seat, footrest — check everything fits' },
      { name: 'Fri', type: 'rest',  label: 'Rest',       session: 'Registration · gear rack · support crew brief', duration: '—',            notes: 'Big carb dinner. Gear laid out. In bed by 9pm.' },
      { name: 'Sat', type: 'rest',  label: 'Rest',       session: 'Rest — early to bed · race is tomorrow',        duration: '—',            notes: 'Breakfast at 4am. Everything is prepared. Trust the work you\'ve put in.' },
      { name: 'Sun', type: 'race',  label: '🏆 RACE DAY', session: 'Kumara Beach → New Brighton Pier · 243km · Longest Day', duration: '~11–14 hours', notes: 'Beach run 2km → Bike 55km → Mountain run 32km Goat Pass → Bike 15km → Kayak 70km Waimakariri → Bike 70km → FINISH' },
    ]
  },
];

// ── RENDER & BUILD ────────────────────────────────────────────────────────────

function renderWeek(w, phase) {
  const c = phase === 1 ? 'var(--phase1)' : phase === 2 ? 'var(--phase2)' : 'var(--phase3)';
  const kl = phase === 1 ? kneeP1 : phase === 2 ? kneeP2 : kneeP3;
  return `
    <div class="week-header">
      <div class="week-title" style="color:${c}">${w.title}</div>
      <div class="week-tag">${w.focus}</div>
      <div class="week-tag" style="color:var(--muted)">${w.dates}</div>
    </div>
    <div class="week-totals">
      <div class="total-card"><div class="total-icon">🚴</div><div><div class="total-label">Cycling</div><div class="total-value" style="color:#60a5fa">${w.totals.bike}</div></div></div>
      <div class="total-card"><div class="total-icon">🏃</div><div><div class="total-label">Running</div><div class="total-value" style="color:#fb923c">${w.totals.run}</div></div></div>
      <div class="total-card"><div class="total-icon">🛶</div><div><div class="total-label">Kayak</div><div class="total-value" style="color:#2dd4bf">${w.totals.kayak}</div></div></div>
    </div>
    <div class="days-grid">
      ${w.days.map(d => `
        <div class="day-card ${d.type}">
          <div class="day-name">${d.name}</div>
          <div class="day-type">${d.label}</div>
          <div class="day-session">${d.session}</div>
          <div class="day-duration">${d.duration}</div>
          ${d.notes ? `<div class="day-notes">${d.notes}</div>` : ''}
        </div>`).join('')}
    </div>
    <div class="knee-block">
      <div class="knee-block-title">🦵 Knee Work — ${phase === 3 ? 'Home maintenance every 2 days' : 'Every gym session'}</div>
      <div class="knee-exercises">${kl.map(e => `<span class="knee-ex">${e}</span>`).join('')}</div>
    </div>`;
}

function build(weeks, chipsId, contentId, phase) {
  const chips = document.getElementById(chipsId);
  const content = document.getElementById(contentId);
  weeks.forEach((w, i) => {
    const chip = document.createElement('button');
    chip.className = 'week-chip' + (i === 0 ? ' active' : '');
    chip.dataset.phase = phase;
    const tag = w.focus.includes('Recovery') ? '↓'
              : w.focus.includes('Taper')    ? '▽'
              : (w.focus.includes('Race') || w.focus.includes('Sim')) ? '⚡' : '';
    chip.textContent = w.label + (tag ? ' ' + tag : '');
    chip.onclick = () => {
      chips.querySelectorAll('.week-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      content.querySelectorAll('.week-plan').forEach(p => p.classList.remove('active'));
      document.getElementById(`${contentId}-w${i}`).classList.add('active');
    };
    chips.appendChild(chip);

    const div = document.createElement('div');
    div.className = 'week-plan' + (i === 0 ? ' active' : '');
    div.id = `${contentId}-w${i}`;
    div.innerHTML = renderWeek(w, phase);
    content.appendChild(div);
  });
}

build(p1, 'p1-chips', 'p1-content', 1);
build(p2, 'p2-chips', 'p2-content', 2);
build(p3, 'p3-chips', 'p3-content', 3);
