import type { Lesson } from '../types';

/**
 * Sample lessons. These are written coaching content used by the demo library
 * and by the demonstration analysis engine. Every diagram is a generated
 * illustration, never a frame taken from a source video.
 */
export const sampleLessons: Lesson[] = [
  {
    id: 'sample-knock-and-go',
    title: 'The Knock-and-Go',
    summary:
      'Push the ball across your body, bait the defender into stepping in, then accelerate into the space behind him. A one-direction move that works because of the change of pace, not the change of direction.',
    category: 'dribbling',
    difficulty: 'Intermediate',
    practiceTime: '15–20 min',
    sourceType: 'youtube',
    sourceLabel: 'Demo tutorial · 0:42',
    createdAt: '2026-11-26T18:20:00.000Z',
    isDemo: true,
    cover: '/img/dribbling.jpg',
    keyPoints: [
      'Sell the pass across your body before you touch the ball forward',
      'First push is short and diagonal — no bigger than a stride',
      'Accelerate through the gate, do not drift sideways',
    ],
    steps: [
      {
        title: 'Approach the defender at an angle',
        body:
          'Carry the ball slightly across the defender\'s path rather than straight at him. Approaching on a diagonal forces him to turn his hips, which is the moment you need. Keep the ball within one arm\'s length of your body.',
        cue: 'Hips square, eyes up, ball close.',
      },
      {
        title: 'Open the body as if you are passing sideways',
        body:
          'Drop your passing-side shoulder and swing your non-kicking arm across your chest. The defender reads this as a square pass and shifts his weight towards the touchline. You are selling the pass, not making it.',
        cue: 'Shoulder drops before the foot moves.',
      },
      {
        title: 'Push the ball diagonally with the inside of the foot',
        body:
          'Use the inside of the foot you were pretending to pass with. Strike through the centre of the ball with a firm, short contact so it travels diagonally forward — one stride ahead into the space beside the defender, not behind him.',
        cue: 'Firm, flat contact. One stride of space.',
      },
      {
        title: 'Explode through the gap on the second step',
        body:
          'Your first two steps after the touch are low and hard. Drive your knee forward, pump the opposite arm hard and lean slightly into the run instead of standing up. The defender has to turn; you do not.',
        cue: 'Two hard steps, low hips.',
      },
      {
        title: 'Re-screen the ball',
        body:
          'Once you are level with the defender, put your body between him and the ball and slow down briefly rather than continuing to sprint in a straight line. This lets you pick the next action — a cross, a cut-back or a pass — instead of running into the next defender.',
        cue: 'Body between ball and defender.',
      },
    ],
    technique: {
      feet:
        'Inside of the foot for the push, toe pointing slightly down so the contact is flat rather than lifted. Keep the ankle locked — a loose ankle makes the ball bobble and slows your next step.',
      body:
        'Hips low, chest over the ball. The feint comes from the shoulder and arm, not from a big step-over. Stay balanced so you can accelerate immediately after contact.',
      timing:
        'Make the push as the defender\'s front foot lands. That is the half-second where he cannot push off in the new direction, and it gives you the largest head start.',
    },
    matchApplication:
      'Use it on the touchline when a defender shows you inside, or in the final third when a full-back is closing you down at speed. It is most effective against a defender who is already moving towards you — against a defender standing still, the knock-and-go buys less separation, so combine it with a second move.',
    diagrams: [
      {
        stage: '01',
        caption:
          'Approach on a diagonal so the defender has to turn his hips. Ball stays within one arm\'s length.',
        markers: [
          { x: 38, y: 32, kind: 'player', label: 'You' },
          { x: 48, y: 30, kind: 'opponent', label: 'Defender' },
          { x: 41, y: 34, kind: 'ball' },
        ],
        arrows: [{ from: [30, 40], to: [38, 32], label: 'approach line' }],
        circles: [{ x: 48, y: 30, r: 7, label: 'hips must turn' }],
      },
      {
        stage: '02',
        caption:
          'Drop the shoulder and push the ball diagonally forward with the inside of the foot.',
        markers: [
          { x: 38, y: 32, kind: 'player', label: 'You' },
          { x: 49, y: 33, kind: 'opponent' },
          { x: 33, y: 38, kind: 'ball' },
        ],
        arrows: [
          { from: [38, 32], to: [33, 38], label: 'push', curve: -8 },
          { from: [49, 33], to: [45, 38], label: 'defender steps', dashed: true },
        ],
        circles: [{ x: 33, y: 38, r: 5 }],
        ballPath: [
          [40, 34],
          [37, 36],
          [33, 38],
        ],
      },
      {
        stage: '03',
        caption:
          'Two hard steps through the gate, then screen the ball with your body as you slow down.',
        markers: [
          { x: 30, y: 40, kind: 'player', label: 'You' },
          { x: 45, y: 36, kind: 'opponent' },
          { x: 62, y: 22, kind: 'ball' },
        ],
        arrows: [
          { from: [31, 39], to: [60, 22], label: 'accelerate', curve: 6 },
          { from: [45, 36], to: [50, 31], label: 'recovery run', dashed: true },
        ],
        circles: [{ x: 52, y: 31, r: 8, label: 'space behind' }],
      },
    ],
    coaching: {
      mistakes: [
        'Pushing the ball too far — the defender simply steps across and takes it.',
        'Standing upright after the touch, which kills the acceleration.',
        'Doing the move at walking pace. The change of pace is the move.',
      ],
      tips: [
        'Practise the shoulder feint in a mirror before adding the ball.',
        'Set two cones as a gate and score yourself on how many of ten attempts you exit cleanly.',
        'Keep the first touch under 1.5 metres — measure it with a cone.',
      ],
      beginner:
        'Start at 50% pace with no defender. Your only job is a short diagonal push followed by three fast steps. Add a passive defender once the foot contact feels automatic.',
      advanced:
        'Ask a defender to recover at full speed. Your target is to exit the gate and complete a cross or cut-back within two seconds, so the move ends in a product, not just a dribble.',
      drills: [
        'Cone gate repetitions: 3 sets of 8 per foot, 60 seconds rest.',
        'Mirror drill with a partner shadowing your shoulder feint.',
        '1v1 in a 12×8 m box, restarting every time the defender wins the ball.',
      ],
    },
  },
  {
    id: 'sample-driven-pass',
    title: 'The Low Driven Pass',
    summary:
      'A firm, flat pass played with the laces that arrives in half the time of a side-foot pass. The technique is in the last step and the locked ankle — not in how hard you swing.',
    category: 'passing',
    difficulty: 'Intermediate',
    practiceTime: '15 min',
    sourceType: 'instagram',
    sourceLabel: 'Demo reel · 0:31',
    createdAt: '2026-11-24T09:05:00.000Z',
    isDemo: true,
    cover: '/img/passing.jpg',
    keyPoints: [
      'Last step lands beside the ball, not behind it',
      'Toe down, ankle locked, contact through the middle of the ball',
      'Follow through along the target line, low and short',
    ],
    steps: [
      {
        title: 'Set your standing foot beside the ball',
        body:
          'Plant your non-kicking foot roughly 20–25 cm to the side of the ball with the toe pointing at your target. If the foot lands behind the ball, the pass climbs; if it is too far in front, you lose power.',
        cue: 'Toe of standing foot points at the target.',
      },
      {
        title: 'Angle the kicking foot down',
        body:
          'Point the toes down and lock the ankle so the laces — the hard flat part of the boot — face the middle of the ball. A floppy ankle turns a driven pass into a scuffed one.',
        cue: 'Toe down, ankle rigid.',
      },
      {
        title: 'Strike through the equator of the ball',
        body:
          'Contact the centre of the ball slightly above the middle. Your foot travels along the ground through contact rather than scooping underneath it. The power comes from a short, fast swing of the lower leg, not a big backlift.',
        cue: 'Short backswing, fast through the middle.',
      },
      {
        title: 'Follow through low and straight',
        body:
          'Keep the follow-through short and towards the target. An exaggerated high finish sends the ball into the air; a low, clipped finish keeps it skimming across the surface — which is exactly what a receiver wants.',
        cue: 'Finish along the pass line.',
      },
      {
        title: 'Hold the pass line for a beat',
        body:
          'Stay balanced after the pass with your eyes on the receiver. Holding your shape for a beat lets you react to a bad first touch or a deflection, and it makes your next movement available immediately.',
        cue: 'Balanced, eyes on receiver.',
      },
    ],
    technique: {
      feet:
        'Laces through the middle of the ball. Standing foot close enough to the ball that you can touch it with your knee if you lift it. Contact is flat, not sliced.',
      body:
        'Slight forward lean over the ball, hips facing the target. Your chest should finish pointing where the ball went — a twisted torso means a twisted pass.',
      timing:
        'Strike as the ball is still rolling towards you or is at rest. Hitting a ball that is moving away from you costs accuracy and power.',
    },
    matchApplication:
      'Use it to break a line into a striker\'s feet when the passing lane is tight, or to switch the point of attack to a wide player. Because it arrives quickly, it lets the receiver take a touch before pressure arrives — so it is a pressing-beating pass as much as an attacking one.',
    diagrams: [
      {
        stage: '01',
        caption: 'Standing foot beside the ball, toe pointing at the target. Short, fast backlift.',
        markers: [
          { x: 30, y: 34, kind: 'player', label: 'Passer' },
          { x: 34, y: 34, kind: 'ball' },
          { x: 76, y: 24, kind: 'player', label: 'Receiver' },
        ],
        arrows: [{ from: [30, 34], to: [33, 34], label: 'plant' }],
        circles: [{ x: 34, y: 34, r: 6, label: 'contact point' }],
      },
      {
        stage: '02',
        caption: 'Strike the equator of the ball. The pass stays flat because the follow-through stays low.',
        markers: [
          { x: 30, y: 34, kind: 'player' },
          { x: 76, y: 24, kind: 'player', label: 'Receiver' },
          { x: 50, y: 30, kind: 'ball' },
        ],
        arrows: [{ from: [35, 33], to: [74, 25], label: 'flat, fast pass' }],
        ballPath: [
          [36, 33],
          [50, 30],
          [63, 27],
          [74, 25],
        ],
      },
      {
        stage: '03',
        caption: 'Receiver opens their body before the ball arrives so the first touch takes them forward.',
        markers: [
          { x: 76, y: 24, kind: 'player', label: 'Receiver' },
          { x: 84, y: 32, kind: 'ball' },
          { x: 70, y: 18, kind: 'opponent' },
        ],
        arrows: [{ from: [76, 24], to: [83, 31], label: 'first touch' }],
        circles: [{ x: 78, y: 27, r: 7, label: 'open body' }],
      },
    ],
    coaching: {
      mistakes: [
        'Leaning back at contact, which lifts the pass.',
        'A long backlift that gives the defender time to read the pass.',
        'Passing to the receiver\'s feet instead of into their path.',
      ],
      tips: [
        'Pass against a wall from 8 metres and count clean, flat returns in 30 seconds.',
        'Put a cone 40 cm behind the ball and make sure your standing foot never lands there.',
        'Aim at the receiver\'s back foot — it forces the pass to travel across the pitch, away from pressure.',
      ],
      beginner:
        'Start at 10 metres with a stationary ball and no defender. Focus purely on keeping the ball below knee height for the whole pass.',
      advanced:
        'Practise receiving the ball on the half-turn and playing the driven pass with your second touch, so the pass is disguised by the turn.',
      drills: [
        'Wall passing: 4 sets of 20 seconds, alternating feet.',
        'Gate passes at 12 m and 20 m, five successful passes per distance.',
        'Rondo with the rule that every third pass must be a driven pass through a gate.',
      ],
    },
  },
  {
    id: 'sample-side-foot-finish',
    title: 'The First-Time Side-Foot Finish',
    summary:
      'The most repeatable finish in football: open the hip, get the standing foot beside the ball, and pass it into the corner with the inside of the foot instead of trying to break the net.',
    category: 'shooting',
    difficulty: 'Intermediate',
    practiceTime: '20 min',
    sourceType: 'tiktok',
    sourceLabel: 'Demo clip · 0:18',
    createdAt: '2026-11-22T16:40:00.000Z',
    isDemo: true,
    cover: '/img/shooting.jpg',
    keyPoints: [
      'Open the hip early — the finish is decided before the ball arrives',
      'Contact the middle of the ball with the inside of the boot',
      'Aim low and across the goalkeeper, not high and near',
    ],
    steps: [
      {
        title: 'Scan the goalkeeper before the ball arrives',
        body:
          'As the pass travels, look at the goalkeeper\'s feet and starting position. If he is set on his near post, the far corner is available. Deciding early is what makes a first-time finish look easy.',
        cue: 'Eyes up, decision made early.',
      },
      {
        title: 'Open your hips and shape your run',
        body:
          'Approach the ball so your kicking-side hip opens towards the far post. Small, quick steps before contact let you adjust your body position without reaching for the ball.',
        cue: 'Hip opens towards the target.',
      },
      {
        title: 'Standing foot lands beside the ball',
        body:
          'The non-kicking foot goes down roughly a boot-length to the side of the ball, knee slightly bent for balance. Do not plant it behind the ball — you will reach and lose accuracy.',
        cue: 'Knee soft, foot beside the ball.',
      },
      {
        title: 'Pass the ball into the corner',
        body:
          'Turn the kicking foot outwards so the inside of the boot faces the target. Strike through the middle of the ball with a firm, controlled swing and keep the toe slightly up. Think of it as a firm pass rather than a shot.',
        cue: 'Inside of the boot, through the middle.',
      },
      {
        title: 'Follow through low and hold your balance',
        body:
          'Finish with the kicking foot low and pointing at the target, then hold a balanced pose for a second. A balanced finish is repeatable; a falling finish is a coin flip.',
        cue: 'Low finish, balanced landing.',
      },
    ],
    technique: {
      feet:
        'Inside of the boot for accuracy, contact through the centre. The ankle must be locked and the toe slightly raised, otherwise the ball rolls rather than travels.',
      body:
        'Chest over the ball at contact so the shot stays below the crossbar. Hips open towards the target, head still, arms out for balance.',
      timing:
        'Meet the ball in front of your body. If it arrives behind you, take a touch instead — a first-time finish from behind your standing foot will almost always go wide.',
    },
    matchApplication:
      'The finish you use from a cut-back, a low cross, or a rebound in the box. In those moments the goalkeeper is moving, so a firm low finish across him beats a powerful shot placed near him. It is also the safest finish when the pitch is wet and the ball is skidding.',
    diagrams: [
      {
        stage: '01',
        caption: 'Scan early: the goalkeeper is set near his near post, so the far corner is open.',
        markers: [
          { x: 62, y: 36, kind: 'player', label: 'You' },
          { x: 90, y: 26, kind: 'opponent', label: 'GK' },
          { x: 84, y: 34, kind: 'ball' },
        ],
        arrows: [{ from: [60, 42], to: [62, 36], label: 'run' }],
        circles: [
          { x: 90, y: 26, r: 6, label: 'GK position' },
          { x: 95, y: 42, r: 7, label: 'far corner' },
        ],
      },
      {
        stage: '02',
        caption: 'Open the hip and place the standing foot a boot-length beside the ball.',
        markers: [
          { x: 84, y: 34, kind: 'player', label: 'You' },
          { x: 86, y: 37, kind: 'ball' },
          { x: 90, y: 27, kind: 'opponent', label: 'GK' },
        ],
        arrows: [{ from: [84, 34], to: [87, 36] }],
        circles: [{ x: 86, y: 37, r: 5, label: 'plant' }],
      },
      {
        stage: '03',
        caption: 'Firm side-foot contact, low across the goalkeeper into the far corner.',
        markers: [
          { x: 84, y: 34, kind: 'player' },
          { x: 93, y: 40, kind: 'ball' },
          { x: 90, y: 27, kind: 'opponent', label: 'GK' },
        ],
        arrows: [
          { from: [86, 36], to: [99, 41], label: 'finish' },
          { from: [90, 28], to: [92, 36], label: 'GK dive', dashed: true },
        ],
        circles: [{ x: 96, y: 41, r: 5 }],
      },
    ],
    coaching: {
      mistakes: [
        'Trying to hit the ball too hard and losing the corner.',
        'Leaning back, which lifts the finish over the bar.',
        'Shooting near post when the goalkeeper is already set there.',
      ],
      tips: [
        'Practise the finish from a rolled pass, not a stationary ball — that is how it happens in a match.',
        'Score ten finishes into the bottom corners before you allow yourself to practice power.',
        'Place two cones inside each post; a finish between them is a goal in training.',
      ],
      beginner:
        'Start with a stationary ball six metres out and an open goal. Walk through the plant-and-pass movement, then build up to a jog.',
      advanced:
        'Add a recovering defender behind you and a goalkeeper who moves before contact, so you must read his position and change corner late.',
      drills: [
        'Cut-back finishes: 3 sets of 6 from each side.',
        'One-touch finishing from a partner\'s low pass at the edge of the box.',
        'Rebound reaction finishes with a goalkeeper parrying shots back into play.',
      ],
    },
  },
  {
    id: 'sample-cushion-control',
    title: 'Cushion Control with the Inside of the Foot',
    summary:
      'Take the pace out of a fast pass in one touch so the ball sits exactly where you can play next. The trick is a relaxed surface that gives as the ball arrives.',
    category: 'first-touch',
    difficulty: 'Beginner',
    practiceTime: '10–15 min',
    sourceType: 'youtube',
    sourceLabel: 'Demo tutorial · 1:04',
    createdAt: '2026-11-20T11:15:00.000Z',
    isDemo: true,
    cover: '/img/first-touch.jpg',
    keyPoints: [
      'Offer the inside of the foot as a soft surface, not a wall',
      'Withdraw the foot slightly on contact to absorb pace',
      'Take the touch into space, away from the nearest defender',
    ],
    steps: [
      {
        title: 'Check your shoulder before the ball arrives',
        body:
          'One quick look over your shoulder tells you where the nearest opponent is and which side of your body to take the touch. Do it before the ball reaches you, not after.',
        cue: 'Look, then receive.',
      },
      {
        title: 'Open the receiving foot',
        body:
          'Turn the foot so the inside faces the incoming ball. The knee is bent and the leg is relaxed — a stiff leg bounces the ball away instead of absorbing it.',
        cue: 'Soft knee, open foot.',
      },
      {
        title: 'Give with the ball on contact',
        body:
          'As the ball touches the inside of the boot, let the foot travel backwards a few centimetres in the same direction the ball is moving. This removes the pace and leaves the ball within a stride of your standing foot.',
        cue: 'Foot gives, ball stops close.',
      },
      {
        title: 'Direct the first touch into space',
        body:
          'The same contact can angle the ball away from pressure. Push slightly through the ball as you cushion it so it rolls a metre to the side you want to play from.',
        cue: 'One touch, one direction.',
      },
      {
        title: 'Set your body for the next action',
        body:
          'Before the ball settles, your hips should already be facing the direction of your next pass or dribble. A good first touch is judged by the second touch it sets up.',
        cue: 'Hips ready before the ball stops.',
      },
    ],
    technique: {
      feet:
        'Inside of the foot, ankle relaxed. Contact is on the middle of the ball so it does not spin up. The standing foot stays planted and slightly ahead so you can step into the next action.',
      body:
        'Knees bent, weight on the balls of your feet, shoulders loose. Do not lean backwards — lean slightly over the ball to keep it on the ground.',
      timing:
        'Contact happens as the ball is still travelling, not after it has bounced. Reaching for the ball with a straight leg is the most common cause of a heavy touch.',
    },
    matchApplication:
      'Use it whenever you receive with your back to goal or under pressure from behind. A soft first touch that stays within a stride gives you the extra half-second to turn or lay the ball off, which is often the difference between keeping possession and losing it.',
    diagrams: [
      {
        stage: '01',
        caption: 'Scan before the pass arrives. The defender is on your left, so take the touch to the right.',
        markers: [
          { x: 46, y: 34, kind: 'player', label: 'You' },
          { x: 38, y: 30, kind: 'opponent', label: 'Pressure' },
          { x: 24, y: 32, kind: 'ball' },
        ],
        arrows: [{ from: [24, 32], to: [44, 34], label: 'pass' }],
        circles: [{ x: 38, y: 30, r: 6, label: 'scan' }],
      },
      {
        stage: '02',
        caption: 'Open the inside of the foot and let it travel back with the ball on contact.',
        markers: [
          { x: 46, y: 34, kind: 'player' },
          { x: 44, y: 35, kind: 'ball' },
          { x: 38, y: 31, kind: 'opponent' },
        ],
        arrows: [{ from: [46, 35], to: [43, 36], label: 'cushion' }],
        circles: [{ x: 44, y: 35, r: 4 }],
      },
      {
        stage: '03',
        caption: 'The ball finishes a stride to your right, already outside the defender\'s reach.',
        markers: [
          { x: 46, y: 34, kind: 'player' },
          { x: 50, y: 42, kind: 'ball' },
          { x: 39, y: 33, kind: 'opponent' },
        ],
        arrows: [
          { from: [46, 36], to: [49, 41], label: 'touch' },
          { from: [39, 33], to: [43, 38], label: 'defender follows', dashed: true },
        ],
        circles: [{ x: 51, y: 43, r: 6, label: 'space' }],
      },
    ],
    coaching: {
      mistakes: [
        'A stiff leg that makes the ball bounce off the foot.',
        'Taking the touch straight into the defender\'s path.',
        'Watching the ball instead of scanning before it arrives.',
      ],
      tips: [
        'Throw a ball against a wall from 5 metres and try to leave it inside a 1 m box.',
        'Practise with your weaker foot for half of every session.',
        'Say the direction out loud before the ball arrives — right or left — then take it there.',
      ],
      beginner:
        'Use an underarm throw or a slow rolled pass. Your only target is to keep the ball inside a two-metre square and stay balanced.',
      advanced:
        'Receive with a defender behind you and add a turn on the second touch, so the control and escape become one movement.',
      drills: [
        'Wall cushion control: 3 sets of 20 touches per foot.',
        'Partner serve from 8 m, alternating high and low feeds.',
        'Box control: ten receptions inside a 2×2 m square, scoring each one out of ten.',
      ],
    },
  },
  {
    id: 'sample-jockey',
    title: 'Side-On Jockeying',
    summary:
      'Defend on the front foot without diving in. A side-on stance, a low centre of gravity and short steps let you stay in front of the attacker and wait for a mistake.',
    category: 'defending',
    difficulty: 'Beginner',
    practiceTime: '12 min',
    sourceType: 'youtube',
    sourceLabel: 'Demo tutorial · 0:55',
    createdAt: '2026-11-18T19:30:00.000Z',
    isDemo: true,
    cover: '/img/defending.jpg',
    keyPoints: [
      'Stand side-on with the back foot as your pivot',
      'Stay an arm\'s length away — close enough to touch, far enough to react',
      'Short, choppy steps. Never cross your feet',
    ],
    steps: [
      {
        title: 'Close the distance at an angle',
        body:
          'Approach the attacker at a slight curve rather than head-on. This shows him towards the touchline or onto his weaker foot and gives you a better angle to see both him and the ball.',
        cue: 'Curved approach, show him wide.',
      },
      {
        title: 'Take a side-on stance',
        body:
          'Turn your body so your shoulder points at the attacker, with one foot forward and one back. Your front foot is the brake, your back foot is the pivot. This stance lets you move in any direction without turning first.',
        cue: 'Shoulder to attacker, knees bent.',
      },
      {
        title: 'Keep short, choppy steps',
        body:
          'Move with quick, small steps rather than long strides. Never cross your feet. If you have to turn, turn with your back foot and stay facing the attacker — turning your back is how defenders get beaten.',
        cue: 'Small steps, never crossed.',
      },
      {
        title: 'Be patient and wait for a heavy touch',
        body:
          'Your job is to delay, not to win the ball instantly. Stay balanced, watch the attacker\'s hips rather than the ball, and commit only when he pushes the ball further than a stride away.',
        cue: 'Watch the hips, not the feet.',
      },
      {
        title: 'Win it with the front foot when the chance comes',
        body:
          'When the ball gets away from him, step in with the front foot and make contact through the middle of the ball. Keep your body between him and the ball after the tackle so he cannot recover it.',
        cue: 'Front foot, through the ball.',
      },
    ],
    technique: {
      feet:
        'Front foot to win the ball, back foot as the pivot. Stay on the balls of your feet with heels off the ground so you can push off in any direction.',
      body:
        'Side-on, hips low, chest up. Keep your arms relaxed and available for balance. Do not lean forward past your front foot — that is when you can be turned.',
      timing:
        'Commit on the attacker\'s heavy touch, never on his feint. A feint is a body movement; the ball tells the truth.',
    },
    matchApplication:
      'Used whenever you are the last defender or facing a 1v1 in a wide area. Delaying for two seconds is often the best outcome, because it gives your teammates time to recover. If you can hold the attacker until help arrives, you have done your job.',
    diagrams: [
      {
        stage: '01',
        caption: 'Curve your approach to show the attacker towards the touchline.',
        markers: [
          { x: 52, y: 32, kind: 'player', label: 'Attacker' },
          { x: 62, y: 40, kind: 'opponent', label: 'You' },
          { x: 55, y: 32, kind: 'ball' },
        ],
        arrows: [
          { from: [68, 46], to: [62, 40], label: 'curved approach' },
          { from: [52, 32], to: [46, 24], label: 'shown wide', dashed: true },
        ],
        circles: [{ x: 62, y: 40, r: 6 }],
      },
      {
        stage: '02',
        caption: 'Side-on stance, one arm\'s length away. Front foot is the brake, back foot the pivot.',
        markers: [
          { x: 54, y: 32, kind: 'player', label: 'Attacker' },
          { x: 57, y: 32, kind: 'ball' },
          { x: 63, y: 35, kind: 'opponent', label: 'You' },
        ],
        arrows: [{ from: [63, 35], to: [60, 33], dashed: true, label: 'arm\'s length' }],
        circles: [{ x: 63, y: 35, r: 5, label: 'stance' }],
      },
      {
        stage: '03',
        caption: 'The attacker takes a heavy touch — step in with the front foot and win the ball.',
        markers: [
          { x: 54, y: 34, kind: 'player' },
          { x: 60, y: 39, kind: 'ball' },
          { x: 62, y: 37, kind: 'opponent', label: 'You' },
        ],
        arrows: [
          { from: [62, 37], to: [60, 40], label: 'front foot in' },
          { from: [54, 34], to: [55, 38], label: 'reaction', dashed: true },
        ],
        circles: [{ x: 60, y: 39, r: 5, label: 'win it' }],
      },
    ],
    coaching: {
      mistakes: [
        'Diving into a tackle and getting beaten by a simple feint.',
        'Crossing your feet while moving backwards.',
        'Watching the ball instead of the attacker\'s hips.',
      ],
      tips: [
        'Practice with a partner who is allowed to feint but not sprint past you.',
        'Count two seconds out loud while jockeying — check you can still move freely after a delay.',
        'Keep your hands relaxed; tense arms mean tense balance.',
      ],
      beginner:
        'Work in a 6×6 m square with a partner walking at half pace. Your only aim is to stay between them and the exit cone for five seconds.',
      advanced:
        'Add a second attacker and a one-touch finish behind you, so you have to defend and track the pass at the same time.',
      drills: [
        '1v1 jockey drill in a 10×10 m box, 30-second efforts.',
        'Shadow mirroring: copy a partner\'s changes of direction without crossing your feet.',
        'Last-defender scenario, starting 25 m from goal with a recovering teammate.',
      ],
    },
  },
  {
    id: 'sample-third-man',
    title: 'Third-Man Runs Against a Low Block',
    summary:
      'A pattern rather than a move: pass into a marked teammate, move, and receive on the other side. The defender marking the first pass can never cover the second.',
    category: 'tactical',
    difficulty: 'Advanced',
    practiceTime: '25 min',
    sourceType: 'youtube',
    sourceLabel: 'Demo analysis · 2:10',
    createdAt: '2026-11-15T14:00:00.000Z',
    isDemo: true,
    cover: '/img/tactical.jpg',
    keyPoints: [
      'The first receiver is a wall, not the target',
      'The runner attacks space the defender is facing away from',
      'Timing: arrive as the ball travels, not before',
    ],
    steps: [
      {
        title: 'Recognise the block shape',
        body:
          'A low block defends the central lane first and pushes you wide. Look for the gap between their midfield line and their defence — usually 8–12 metres of space. That gap, not the goal, is your first target.',
        cue: 'Find the gap between lines.',
      },
      {
        title: 'Play into the marked first receiver',
        body:
          'Pass into a teammate who is being tightly marked, with his back to goal. The pass is not meant to be the assist — it is there to fix the defender and pull him out of position. Play it firmly so it can be returned first time.',
        cue: 'Firm pass, first time back.',
      },
      {
        title: 'Start the run from the defender\'s blind side',
        body:
          'As the pass travels, the defender focuses on the ball. Move from behind his shoulder into the space he has just left. A run that starts in his eyeline is easy to track; a run that starts behind him is not.',
        cue: 'Start behind him, arrive in space.',
      },
      {
        title: 'Play the return into the runner\'s path',
        body:
          'The first receiver lays the ball back with one touch, slightly across the runner\'s line so he can take it forward. The pass should be into the run, not into the feet — otherwise the momentum is lost.',
        cue: 'Into the run, not the feet.',
      },
      {
        title: 'Attack the space the block has vacated',
        body:
          'Once the third-man runner receives between the lines, the defence must step out or retreat. Either choice creates a gap: step out and the striker is free, retreat and the runner can advance and shoot. Read which one happens and play the next pass early.',
        cue: 'Advance, then decide.',
      },
    ],
    technique: {
      body:
        'Runners should keep their body open to the pitch so the first touch can go forward. The first receiver should check away and then come to the ball, so he arrives at pace.',
      timing:
        'The run peaks as the pass is played back, not before. Leaving too early lets the defender see you; leaving too late means the return pass has nowhere to go.',
    },
    matchApplication:
      'The core pattern for breaking a compact 4-4-2 or 5-3-2. It is also how a midfielder plays a striker into a wide overload. The pattern is repeatable, which is why it appears at every level above grassroots — it depends on timing, not individual brilliance.',
    diagrams: [
      {
        stage: '01',
        caption: 'Identify the gap between the opponent\'s midfield line and back line.',
        markers: [
          { x: 46, y: 32, kind: 'player', label: 'You' },
          { x: 62, y: 30, kind: 'player', label: 'First receiver' },
          { x: 62, y: 26, kind: 'opponent', label: 'Marker' },
          { x: 72, y: 22, kind: 'opponent' },
          { x: 72, y: 42, kind: 'opponent' },
        ],
        arrows: [{ from: [46, 32], to: [60, 30], label: 'pass in' }],
        circles: [{ x: 67, y: 34, r: 8, label: 'gap between lines' }],
      },
      {
        stage: '02',
        caption: 'The runner starts behind the defender\'s shoulder as the pass travels.',
        markers: [
          { x: 46, y: 32, kind: 'player' },
          { x: 62, y: 30, kind: 'player', label: 'Wall' },
          { x: 62, y: 27, kind: 'opponent' },
          { x: 54, y: 40, kind: 'run', label: 'Third man' },
        ],
        arrows: [
          { from: [60, 30], to: [48, 32], label: 'lay-off' },
          { from: [54, 40], to: [68, 36], label: 'blind-side run', curve: 10 },
        ],
        circles: [{ x: 68, y: 36, r: 6, label: 'arrive here' }],
      },
      {
        stage: '03',
        caption: 'The third man receives between the lines with the block now facing its own goal.',
        markers: [
          { x: 68, y: 36, kind: 'player', label: 'Third man' },
          { x: 76, y: 28, kind: 'opponent' },
          { x: 76, y: 44, kind: 'opponent' },
          { x: 84, y: 34, kind: 'run', label: 'Striker' },
        ],
        arrows: [
          { from: [68, 36], to: [80, 34], label: 'next pass' },
          { from: [76, 28], to: [78, 33], label: 'must step out', dashed: true },
        ],
        circles: [{ x: 78, y: 33, r: 6 }],
      },
    ],
    coaching: {
      mistakes: [
        'Running too early, so the defender tracks the movement easily.',
        'Playing the return pass into the runner\'s feet and stopping the momentum.',
        'Overcomplicating it — the pattern needs three passes, not eight.',
      ],
      tips: [
        'Walk through it first at quarter speed; the timing is the whole drill.',
        'Use a coach or cone as the "wall" so every player gets repetitions as the runner.',
        'Film the drill from the side and check the run starts when the pass leaves the foot.',
      ],
      beginner:
        'Practise with no defenders: pass, lay-off, run, receive. Build the pattern in an unopposed grid before adding pressure.',
      advanced:
        'Add a compact 6-defender block and score points for entering the gap between the lines rather than for goals.',
      drills: [
        'Unopposed pattern in a 30×20 m area, both directions.',
        '6v4 positional game with a bonus point for a third-man combination.',
        'Timed repetition: complete five third-man entries in 90 seconds.',
      ],
    },
  },
  {
    id: 'sample-between-lines',
    title: 'Receiving Between the Lines',
    summary:
      'How to find the pocket of space between midfield and defence, receive on the half-turn, and make the defender\'s decision impossible.',
    category: 'positioning',
    difficulty: 'Intermediate',
    practiceTime: '20 min',
    sourceType: 'instagram',
    sourceLabel: 'Demo reel · 0:47',
    createdAt: '2026-11-12T10:10:00.000Z',
    isDemo: true,
    cover: '/img/positioning.jpg',
    keyPoints: [
      'Stand where the defender cannot see both you and the ball',
      'Check away, then come back to the ball at pace',
      'Receive side-on so the first touch can go forward',
    ],
    steps: [
      {
        title: 'Find the line between two defenders',
        body:
          'Position yourself in the vertical gap between a midfielder and a defender, or between two defenders who are far apart. You want to be in a place where the player on the ball can see you but their marker cannot comfortably cover you.',
        cue: 'Half-turn, in the gap.',
      },
      {
        title: 'Scan constantly',
        body:
          'Before the ball comes, look over both shoulders to locate the nearest defender and the space behind you. Two quick looks are better than one long stare. The information changes every second.',
        cue: 'Left shoulder, right shoulder.',
      },
      {
        title: 'Check away to create separation',
        body:
          'Move two or three steps away from the ball, dragging your marker with you, then change direction sharply to come back into the pocket. This gives you a metre of space at the exact moment the pass is played.',
        cue: 'Away, then back hard.',
      },
      {
        title: 'Receive on the half-turn',
        body:
          'Open your body so your back foot receives the ball and your hips already face up the pitch. The first touch goes across your body into the space ahead, not into your feet. This is what turns a safe pass into an attack.',
        cue: 'Back foot, hips open.',
      },
      {
        title: 'Protect the ball if the space closes',
        body:
          'If the defender arrives with you, put your body between him and the ball and use your arm for balance. Play the simple pass backwards or sideways — keeping possession between the lines is a success, not a failure.',
        cue: 'Body between ball and defender.',
      },
    ],
    technique: {
      feet:
        'Receive with the foot furthest from the defender, so your body shields the ball. The first touch should be angled forward, not straight across.',
      body:
        'Side-on, knees bent, chest open to the pitch. Keep your head up so you can see the pass before it arrives.',
      timing:
        'Arrive in the pocket as the ball is played, not before. Standing in the space early lets the defender settle next to you.',
    },
    matchApplication:
      'The position an attacking midfielder or a false nine lives in. Receiving between the lines forces the opposition to choose between stepping out (leaving space behind) and holding shape (letting you turn). Either outcome is good for your team.',
    diagrams: [
      {
        stage: '01',
        caption: 'Occupy the gap between the midfield line and the back line, out of the marker\'s eyeline.',
        markers: [
          { x: 30, y: 32, kind: 'player', label: 'Ball carrier' },
          { x: 52, y: 34, kind: 'player', label: 'You' },
          { x: 52, y: 28, kind: 'opponent', label: 'Marker' },
          { x: 68, y: 26, kind: 'opponent' },
          { x: 68, y: 42, kind: 'opponent' },
        ],
        arrows: [{ from: [32, 32], to: [50, 34], label: 'pass option' }],
        circles: [{ x: 52, y: 38, r: 8, label: 'the pocket' }],
      },
      {
        stage: '02',
        caption: 'Check away to drag the marker, then sprint back into the space as the pass is played.',
        markers: [
          { x: 30, y: 32, kind: 'player' },
          { x: 52, y: 38, kind: 'player', label: 'You' },
          { x: 52, y: 30, kind: 'opponent' },
        ],
        arrows: [
          { from: [52, 38], to: [47, 46], label: 'check away', dashed: true },
          { from: [47, 46], to: [55, 37], label: 'come back' },
          { from: [32, 33], to: [52, 37], label: 'pass' },
        ],
        circles: [{ x: 47, y: 46, r: 5 }],
      },
      {
        stage: '03',
        caption: 'Half-turn first touch into the space ahead. Now the defender must step out or retreat.',
        markers: [
          { x: 56, y: 38, kind: 'player', label: 'You' },
          { x: 64, y: 36, kind: 'ball' },
          { x: 54, y: 32, kind: 'opponent' },
          { x: 76, y: 34, kind: 'run', label: 'Striker' },
        ],
        arrows: [
          { from: [56, 38], to: [63, 36], label: 'turn' },
          { from: [54, 32], to: [58, 36], label: 'press', dashed: true },
        ],
        circles: [{ x: 64, y: 36, r: 6 }],
      },
    ],
    coaching: {
      mistakes: [
        'Standing still in the pocket and letting a marker arrive alongside.',
        'Receiving flat, facing your own goal, which forces a backwards pass.',
        'Hiding behind a defender where the ball carrier cannot find you.',
      ],
      tips: [
        'Practise scanning out loud — call "left, right" as you look.',
        'Use a partner as a passive marker and score yourself on clean turns out of ten.',
        'Watch one professional who plays your position and count how often they check away.',
      ],
      beginner:
        'Start unopposed in a 20×20 m grid. Receive, turn, and pass to a target player. Add a passive defender once the turn feels natural.',
      advanced:
        'Add a defender who is allowed to press on the pass. Your target is to turn and play forward in two touches, or recycle possession without losing the ball.',
      drills: [
        'Four-cone pocket drill: receive, turn, pass, repeat for 60 seconds.',
        '3v2 in a 25×20 m area with a bonus point for a forward pass from the pocket.',
        'Scanning drill with a coach calling a colour as the ball travels.',
      ],
    },
  },
  {
    id: 'sample-first-step',
    title: 'First-Step Acceleration Mechanics',
    summary:
      'The first three steps decide most duels. Learn the forward lean, the shin angle and the arm drive that put force into the ground instead of into the air.',
    category: 'speed',
    difficulty: 'Intermediate',
    practiceTime: '20 min',
    sourceType: 'upload',
    sourceLabel: 'Demo upload · clip 03',
    createdAt: '2026-11-08T08:45:00.000Z',
    isDemo: true,
    cover: '/img/speed.jpg',
    keyPoints: [
      'Lean from the ankles, not the waist',
      'Push the ground backwards, do not step forwards',
      'Drive the arms hard — opposite arm to leg',
    ],
    steps: [
      {
        title: 'Start in a split stance',
        body:
          'Begin with one foot slightly in front of the other, knees bent and weight on the front foot. From this position you can push off immediately instead of rocking backwards first.',
        cue: 'Weight forward, ready to push.',
      },
      {
        title: 'Lean from the ankle',
        body:
          'Tilt your whole body forward as one line, pivoting at the ankles. Do not bend at the waist — a bent waist puts your chest down and kills the push. Aim for a lean where your shoulders are just ahead of your toes.',
        cue: 'One straight line, ankles to head.',
      },
      {
        title: 'Push the ground backwards',
        body:
          'Drive the back leg through the ground, as if you were pushing a wall away behind you. The leg extends fully, then recovers quickly. Speed comes from how much force you put into the ground, not how fast you swing your legs.',
        cue: 'Push back, not up.',
      },
      {
        title: 'Drive the arms hard',
        body:
          'Swing the arm opposite the driving leg forward to shoulder height, elbow at 90°. The arms set the rhythm for the legs. Loose arms mean loose steps.',
        cue: 'Opposite arm, hard swing.',
      },
      {
        title: 'Rise gradually',
        body:
          'Stay low for the first three steps, then come gradually upright as you reach top speed. Standing up early is the single most common reason players lose a duel in the first two metres.',
        cue: 'Low for three steps.',
      },
    ],
    technique: {
      feet:
        'Land on the ball of the foot, under your hips. Do not over-stride — a foot landing far in front of the body brakes you. Push the ground behind you with each step.',
      body:
        'Whole-body forward lean from the ankles, head in line with the spine, hips tall. Keep the core braced so the force goes into the ground.',
      timing:
        'React on the first movement of the ball or the opponent, not on the sound or the crowd. In a sprint duel, the player who moves first is usually the player who wins.',
    },
    matchApplication:
      'Winning the first two metres is what turns a 50/50 into a clean possession, or a through ball into a one-on-one. Acceleration, not top speed, is the quality that decides most duels — most sprints in football last under three seconds.',
    diagrams: [
      {
        stage: '01',
        caption: 'Split stance, weight on the front foot, whole body leaning from the ankle.',
        markers: [
          { x: 40, y: 32, kind: 'player', label: 'You' },
          { x: 46, y: 30, kind: 'cone', label: 'target' },
        ],
        arrows: [{ from: [40, 32], to: [45, 30], label: 'lean' }],
        circles: [{ x: 40, y: 32, r: 5 }],
      },
      {
        stage: '02',
        caption: 'Push the ground backwards. The leg extends fully behind the hips.',
        markers: [
          { x: 44, y: 32, kind: 'player' },
          { x: 52, y: 32, kind: 'ball' },
        ],
        arrows: [
          { from: [44, 32], to: [50, 32], label: 'drive forward' },
          { from: [43, 34], to: [38, 38], label: 'push the ground', dashed: true },
        ],
        circles: [{ x: 38, y: 38, r: 5, label: 'force here' }],
      },
      {
        stage: '03',
        caption: 'Stay low for three steps while the arms drive. Rise only after the initial burst.',
        markers: [
          { x: 58, y: 32, kind: 'player' },
          { x: 72, y: 32, kind: 'ball' },
        ],
        arrows: [
          { from: [58, 32], to: [70, 32], label: 'first three steps' },
        ],
        circles: [{ x: 63, y: 32, r: 7, label: 'stay low' }],
      },
    ],
    coaching: {
      mistakes: [
        'Standing up straight on the first step.',
        'Over-striding so the foot lands in front of the hips and brakes momentum.',
        'Letting the arms swing loosely or across the body.',
      ],
      tips: [
        'Film yourself side-on from five metres away and check the lean at the ankles.',
        'Use a wall drill: place your hands on a wall and practise driving one knee up at a time.',
        'Time a five-metre sprint monthly and track the change rather than the absolute number.',
      ],
      beginner:
        'Start with wall drills and walking push-offs. Ten quality repetitions beat thirty sloppy ones. Keep the lean small until it feels stable.',
      advanced:
        'Add resisted starts with a partner or a band, then contrast them with unresisted sprints so your body learns to express the extra force.',
      drills: [
        'Wall drives: 3 sets of 8 per leg.',
        'Five-metre accelerations from a split stance: 6 reps, full recovery.',
        'Reaction starts from a partner\'s hand signal: 8 reps.',
      ],
    },
  },
  {
    id: 'sample-outside-cut',
    title: 'The Outside Cut',
    summary:
      'Cut the ball across the defender with the outside of the foot and go the other way. The cut itself is small — the separation comes from how fast you get your hips over the new line.',
    category: 'dribbling',
    difficulty: 'Advanced',
    practiceTime: '20 min',
    sourceType: 'youtube',
    sourceLabel: 'Demo tutorial · 0:38',
    createdAt: '2026-11-21T17:10:00.000Z',
    isDemo: true,
    cover: '/img/dribbling.jpg',
    keyPoints: [
      'Attack the defender\'s front foot, then cut behind it',
      'Contact the outside of the ball, not the top of it',
      'The first step after the cut is a crossover, not a wide step',
    ],
    steps: [
      {
        title: 'Carry straight at the defender\'s front foot',
        body:
          'Approach so the ball is on the side of the defender\'s planted foot. If you attack his back foot he can simply drop a step and stay in front of you. Keep the ball close — a long carry tells him exactly when you are committed.',
        cue: 'Aim at the front foot, ball close.',
      },
      {
        title: 'Shape to go inside',
        body:
          'Open the hips and drop the shoulder on the inside as if you were going to cut across him. Most defenders will shift their weight to block the inside lane. You are not going inside — you are making him lean that way.',
        cue: 'Hips open, shoulder drops.',
      },
      {
        title: 'Cut across the ball with the outside of the foot',
        body:
          'Swing the foot around the outside of the ball and strike through its middle, sending it across the defender\'s path. Keep the contact short: the ball only needs to travel a stride and a half to the other side of him.',
        cue: 'Outside of the foot, through the middle.',
      },
      {
        title: 'Cross over and get the hips round',
        body:
          'The foot that made the cut lands across your body, and the trailing leg steps out behind it. Turning the hips fully is what stops the defender recovering with one lunge. If your hips stay square, he only has to reach a leg across.',
        cue: 'Hips turn before the second step.',
      },
      {
        title: 'Accelerate along the new line',
        body:
          'Two hard steps on the new line, then re-screen the ball with your body. The cut has bought you half a metre; the acceleration is what turns that into a clean run at goal or a cross.',
        cue: 'Two steps, then screen.',
      },
    ],
    technique: {
      feet:
        'Contact with the outside of the foot, ankle locked and toes slightly up so the ball runs flat along the ground. A loose ankle makes the ball bounce and gives the defender time to recover.',
      body:
        'Chest over the ball, hips low. The turn comes from the hips and shoulders together; bending only at the waist leaves your feet behind and the cut goes nowhere.',
      timing:
        'Cut as the defender\'s front foot lands. He cannot push off that foot in the new direction, so the first metre is yours without a race.',
    },
    matchApplication:
      'Use it against a defender who shows you the line instead of the inside, and in the final third when a full-back is closing you down at speed. It is less useful against a defender who stays on his feet and waits — against that player, a smaller cut and a quick second touch work better than one big change of direction.',
    diagrams: [
      {
        stage: '01',
        caption: 'Carry at the defender\'s front foot so the ball is on the side he has to protect.',
        markers: [
          { x: 40, y: 32, kind: 'player', label: 'You' },
          { x: 50, y: 30, kind: 'opponent', label: 'Defender' },
          { x: 43, y: 34, kind: 'ball' },
        ],
        arrows: [{ from: [34, 38], to: [40, 32], label: 'approach' }],
        circles: [{ x: 50, y: 30, r: 6, label: 'front foot' }],
      },
      {
        stage: '02',
        caption: 'Open the hips and shape to go inside. The defender shifts his weight to block it.',
        markers: [
          { x: 42, y: 32, kind: 'player', label: 'You' },
          { x: 51, y: 32, kind: 'opponent' },
          { x: 45, y: 30, kind: 'ball' },
        ],
        arrows: [
          { from: [42, 32], to: [46, 29], label: 'shape inside', curve: -5 },
          { from: [51, 32], to: [53, 29], label: 'commits', dashed: true, curve: 3 },
        ],
      },
      {
        stage: '03',
        caption: 'Cut across him with the outside of the foot, cross over, and accelerate along the new line.',
        markers: [
          { x: 44, y: 38, kind: 'player', label: 'You' },
          { x: 54, y: 30, kind: 'opponent' },
          { x: 48, y: 36, kind: 'ball' },
        ],
        arrows: [{ from: [44, 38], to: [60, 40], label: 'outside cut', curve: 4 }],
        circles: [{ x: 62, y: 41, r: 7, label: 'space to attack' }],
      },
    ],
    coaching: {
      mistakes: [
        'Cutting with the inside of the foot — the ball travels into the defender, not past him.',
        'Staying square through the turn, which lets the defender recover with one step.',
        'Taking a huge first touch after the cut and losing the ball into touch.',
      ],
      tips: [
        'Place two cones a stride and a half apart and cut from one to the other, both feet.',
        'Film the move from behind and check whether your hips actually turn.',
        'Practise the cut at 70% pace until the crossover step is automatic, then add speed.',
      ],
      beginner:
        'Start unopposed with the ball rolling. Cut from cone to cone slowly, checking that the outside of the foot contacts the middle of the ball. Ten clean reps per foot, then add a walking defender.',
      advanced:
        'Add a defender at full speed and a second defender five metres behind. Your target is to beat the first man and have the ball under control before the second arrives.',
      drills: [
        'Cone-to-cone outside cuts: 3 sets of 10 per foot.',
        '1v1 in a 10×14 m channel, defender starting side-on.',
        'Cut-and-cross: beat the man, then deliver into a target zone in under three seconds.',
      ],
    },
  },
  {
    id: 'sample-wall-pass',
    title: 'The Wall Pass',
    summary:
      'Play into a teammate and get it back first time behind the defender. The pass is the easy part — the run and the timing of the return are what actually beat the marker.',
    category: 'passing',
    difficulty: 'Beginner',
    practiceTime: '15 min',
    sourceType: 'youtube',
    sourceLabel: 'Demo tutorial · 0:44',
    createdAt: '2026-11-19T11:25:00.000Z',
    isDemo: true,
    cover: '/img/passing.jpg',
    keyPoints: [
      'Pass into your partner\'s front foot so he can return it in one touch',
      'Start the run as the ball leaves your foot, not after it comes back',
      'Ask for the return into the space ahead of you, never at your feet',
    ],
    steps: [
      {
        title: 'Draw the defender towards you',
        body:
          'Carry the ball at the defender until he commits a step. If he stays in his shape, the wall pass has no space to exploit — you are using him as the trigger, not just your teammate.',
        cue: 'Make him step first.',
      },
      {
        title: 'Pass firmly into your partner\'s front foot',
        body:
          'Play the ball to the foot nearest you, at a pace that lets him return it with one touch. A soft pass forces him to control it first, and that extra touch gives the defender time to turn.',
        cue: 'Firm pass, front foot.',
      },
      {
        title: 'Run past the defender\'s shoulder as the ball travels',
        body:
          'Move the moment the ball leaves your foot. Running after the return arrives is too late — by then the defender has turned with you. Go on the outside of his shoulder so he has to spin to follow.',
        cue: 'Go on the pass, not the return.',
      },
      {
        title: 'Meet the return in stride',
        body:
          'Your partner plays it into the space ahead of your run, not at you. Stay on your toes and take the return with the foot furthest from the defender so your body shields the ball.',
        cue: 'Receive on the far foot.',
      },
      {
        title: 'Carry into the space behind',
        body:
          'One touch out of your feet and accelerate. The wall pass has taken one defender out of the game; the next decision is whether to drive, cross or find the third man.',
        cue: 'First touch forward.',
      },
    ],
    technique: {
      feet:
        'Side-foot pass with the ankle locked, striking through the middle of the ball. The return should be played with the inside of the foot, low and firm — a bouncing return is a lost wall pass.',
      body:
        'Stay low through the pass so you can accelerate immediately. If you stand up to pass, your first step after the return is slow.',
      timing:
        'The run starts on the pass, and the return is played as you draw level with the defender. Either one early or late and the defender recovers.',
    },
    matchApplication:
      'The wall pass is the simplest way through a defender who presses you in a straight line. It works best near the touchline, where the defender has no room to recover, and around the box, where a quick return puts you in behind the last line.',
    diagrams: [
      {
        stage: '01',
        caption: 'Carry at the defender until he steps, then pass firmly into your partner\'s front foot.',
        markers: [
          { x: 36, y: 32, kind: 'player', label: 'You' },
          { x: 46, y: 24, kind: 'player', label: 'Partner' },
          { x: 46, y: 38, kind: 'opponent', label: 'Defender' },
          { x: 38, y: 33, kind: 'ball' },
        ],
        arrows: [{ from: [36, 32], to: [46, 24], label: 'pass into feet' }],
      },
      {
        stage: '02',
        caption: 'Run past his shoulder on the pass. The return goes into the space ahead of you.',
        markers: [
          { x: 40, y: 34, kind: 'player', label: 'You' },
          { x: 47, y: 25, kind: 'player', label: 'Partner' },
          { x: 44, y: 33, kind: 'opponent' },
          { x: 45, y: 28, kind: 'ball' },
        ],
        arrows: [
          { from: [47, 25], to: [50, 30], label: 'return' },
          { from: [40, 34], to: [51, 32], label: 'run', dashed: true },
        ],
      },
      {
        stage: '03',
        caption: 'Take the return in stride on the far foot, then carry into the space behind.',
        markers: [
          { x: 56, y: 31, kind: 'player', label: 'You' },
          { x: 59, y: 32, kind: 'ball' },
          { x: 47, y: 32, kind: 'opponent' },
        ],
        arrows: [{ from: [56, 31], to: [66, 29], label: 'carry into space' }],
        circles: [{ x: 68, y: 29, r: 7, label: 'space behind' }],
      },
    ],
    coaching: {
      mistakes: [
        'Playing the pass too softly, so your partner needs two touches.',
        'Standing still until the return is played.',
        'Running straight at the defender instead of past his shoulder.',
      ],
      tips: [
        'Count the touches out loud — a good wall pass is three touches in total.',
        'Practise with a partner against one passive defender, then one who can intercept.',
        'Mark a target zone five metres behind the defender and demand the return lands in it.',
      ],
      beginner:
        'Walk through it first: pass, move, receive, pass. No defender. Speed up only when the pass and the run happen together.',
      advanced:
        'Do it at full pace with a live defender who may follow the return. Your target is to complete the wall pass and end with a forward pass or a shot within three seconds.',
      drills: [
        'Pairs wall pass in a 10×10 m box: 3 sets of 10 per side.',
        '3v2 with a bonus point for a completed wall pass.',
        'Wall-pass-and-finish from the edge of the box.',
      ],
    },
  },
  {
    id: 'sample-near-post-drive',
    title: 'The Near-Post Laces Drive',
    summary:
      'Strike across the ball with the laces to squeeze it inside the near post from a tight angle. The shot stays low because the contact is above the middle of the ball and the follow-through is short.',
    category: 'shooting',
    difficulty: 'Advanced',
    practiceTime: '20 min',
    sourceType: 'instagram',
    sourceLabel: 'Demo reel · 0:29',
    createdAt: '2026-11-16T15:40:00.000Z',
    isDemo: true,
    cover: '/img/shooting.jpg',
    keyPoints: [
      'Aim at the inside edge of the near post, not the middle of the goal',
      'Contact above the middle of the ball to keep the shot down',
      'Short follow-through — a long swing lifts the ball over the bar',
    ],
    steps: [
      {
        title: 'Open the hips before the ball arrives',
        body:
          'Take the pass with the hips already half-turned towards goal. If you have to open up after the touch, the goalkeeper has time to set and the near post closes.',
        cue: 'Hips open on the touch.',
      },
      {
        title: 'Plant the standing foot beside the ball',
        body:
          'The standing foot lands level with the ball, slightly to the side, toes pointing at the target. Plant it too far behind the ball and the strike goes up; too far in front and you lose all the power.',
        cue: 'Foot level with the ball.',
      },
      {
        title: 'Strike across the ball with the laces',
        body:
          'Contact the ball above its midline and slightly on the far side, driving through it towards the near post. The locked ankle does the work — a floppy ankle sends the shot anywhere.',
        cue: 'Laces, above the middle.',
      },
      {
        title: 'Keep the follow-through short and low',
        body:
          'Stop the leg soon after contact, around hip height. A full, high follow-through is how players put good positions over the bar. The shorter swing keeps the ball under the crossbar and recovers your balance for a rebound.',
        cue: 'Stop the leg at hip height.',
      },
      {
        title: 'Follow the shot in',
        body:
          'Take two steps towards goal after the strike. Goalkeepers spill low drives, and the player who follows in gets the easiest chance of the match.',
        cue: 'Two steps after the shot.',
      },
    ],
    technique: {
      feet:
        'Strike with the laces, toes pointing down and ankle locked. Contact above the ball\'s centre line keeps the shot flat; contact underneath it is what sends shots over the bar.',
      body:
        'Chest over the ball at contact, head still. Do not lean back — leaning back opens the body and lifts the shot. Land on the striking foot and stay balanced.',
      timing:
        'Shoot early, before the goalkeeper sets his feet. The near post is only open for the half-second between his last step and his set position.',
    },
    matchApplication:
      'The near-post drive is the shot for a tight angle, a cut-back from the byline, or any situation where the goalkeeper is expecting a cross. Hit it hard and low and you only need a small target — a goalkeeper who has cheated towards the far post cannot get down in time.',
    diagrams: [
      {
        stage: '01',
        caption: 'Open the hips on the touch so you can shoot without resetting your feet.',
        markers: [
          { x: 76, y: 32, kind: 'player', label: 'You' },
          { x: 79, y: 33, kind: 'ball' },
          { x: 70, y: 30, kind: 'opponent', label: 'Defender' },
        ],
        arrows: [{ from: [70, 30], to: [76, 32], label: 'closes down', dashed: true }],
      },
      {
        stage: '02',
        caption: 'Plant beside the ball and strike across it with the laces, aiming inside the near post.',
        markers: [
          { x: 82, y: 34, kind: 'player', label: 'You' },
          { x: 84, y: 32, kind: 'ball' },
          { x: 92, y: 30, kind: 'opponent', label: 'Keeper' },
        ],
        arrows: [{ from: [82, 34], to: [85, 32], label: 'plant and strike', curve: -4 }],
        circles: [{ x: 92, y: 30, r: 6, label: 'near post' }],
      },
      {
        stage: '03',
        caption: 'Short follow-through, then two steps into the box for the rebound.',
        markers: [
          { x: 88, y: 35, kind: 'player' },
          { x: 86, y: 31, kind: 'ball' },
          { x: 94, y: 30, kind: 'opponent', label: 'Keeper' },
        ],
        arrows: [{ from: [86, 31], to: [96, 27] }],
      },
    ],
    coaching: {
      mistakes: [
        'Leaning back at contact, which lifts the shot over the bar.',
        'Aiming at the middle of the goal and hitting the goalkeeper\'s legs.',
        'Taking a big first touch that lets the goalkeeper set his feet.',
      ],
      tips: [
        'Put two cones inside the near post and score only between them.',
        'Practise the strike without a ball, checking that your follow-through stops at hip height.',
        'Shoot from the same angle ten times and count how many stay under the bar.',
      ],
      beginner:
        'Start with the ball stationary, eight metres out and wide. Focus on contact above the middle of the ball and a short follow-through. Ignore power until the ball stays down ten times in a row.',
      advanced:
        'Take a moving cut-back from a partner and shoot first time, with a goalkeeper starting off his line. Add a rebound rule: any spill must be finished within two touches.',
      drills: [
        'Near-post drives from a cut-back: 3 sets of 6 per side.',
        'First-time shooting from a bouncing ball, alternating feet.',
        'Follow-in drill: shoot, sprint to the six-yard box, finish the rebound.',
      ],
    },
  },
  {
    id: 'sample-sole-roll-touch',
    title: 'The Sole-Roll First Touch',
    summary:
      'Roll the ball across your body with the sole of the foot to kill its pace and set it onto your passing foot in one movement. The touch is a roll, not a stop — the ball is already moving where you want it.',
    category: 'first-touch',
    difficulty: 'Beginner',
    practiceTime: '15 min',
    sourceType: 'upload',
    sourceLabel: 'Demo upload · clip 02',
    createdAt: '2026-11-14T09:15:00.000Z',
    isDemo: true,
    cover: '/img/first-touch.jpg',
    keyPoints: [
      'Sole on top of the ball, toes up, ankle soft',
      'Roll across the body, not straight back',
      'Keep your weight over the ball so it stays within a stride',
    ],
    steps: [
      {
        title: 'Check your shoulder before the pass arrives',
        body:
          'Look over your shoulder while the ball is travelling. The roll only helps if you already know where the space and the nearest defender are. A good first touch with no picture is just a tidy way to lose the ball.',
        cue: 'Look before the ball arrives.',
      },
      {
        title: 'Present the sole of the foot',
        body:
          'Lift the toes and meet the ball with the sole, foot slightly off the ground. The sole is the widest, softest surface you have for killing pace — using the inside of the foot here lets the ball bounce away.',
        cue: 'Toes up, sole first.',
      },
      {
        title: 'Roll the ball across your body',
        body:
          'Let the ball run across the sole as you turn the foot inwards, moving it from your strong side to your weak side. The pace you take out of the pass is controlled by how much of the sole you give the ball.',
        cue: 'Roll across, not back.',
      },
      {
        title: 'Set the ball onto your passing foot',
        body:
          'Finish the roll so the ball sits just outside your other foot, ready to pass or shoot without another touch. The roll and the set should feel like one movement, not two.',
        cue: 'Ball lands ready to pass.',
      },
      {
        title: 'Head up on the second touch',
        body:
          'Your eyes come up as the ball settles. If you are still looking down at the ball after the roll, the touch was too heavy and you are about to be closed down.',
        cue: 'Eyes up as it settles.',
      },
    ],
    technique: {
      feet:
        'Sole of the foot, toes lifted, ankle relaxed but not loose. The roll is a light drag, not a stamp — stamping on the ball kills it dead and leaves you standing over it.',
      body:
        'Knees bent and weight over the ball. Stay side-on so your body shields the ball from the defender while you roll it across.',
      timing:
        'Meet the ball early, on the front foot, before it reaches your body. A late touch gives the defender time to arrive alongside you.',
    },
    matchApplication:
      'Use it when a firm pass arrives at your feet with a defender closing from behind. The roll takes the pace off the ball and moves it away from the defender\'s tackle in the same movement, giving you a clear pass or shot on your other side.',
    diagrams: [
      {
        stage: '01',
        caption: 'Check your shoulder as the pass travels, then meet it with the sole of the front foot.',
        markers: [
          { x: 38, y: 32, kind: 'player', label: 'You' },
          { x: 42, y: 34, kind: 'ball' },
          { x: 50, y: 32, kind: 'opponent', label: 'Defender' },
        ],
        arrows: [{ from: [44, 38], to: [42, 34], label: 'pass arrives', dashed: true }],
      },
      {
        stage: '02',
        caption: 'Roll across the body with the sole, taking the pace out of the pass.',
        markers: [
          { x: 38, y: 32, kind: 'player', label: 'You' },
          { x: 41, y: 33, kind: 'ball' },
          { x: 50, y: 32, kind: 'opponent' },
        ],
        arrows: [{ from: [41, 33], to: [35, 35], label: 'roll across', curve: 5 }],
      },
      {
        stage: '03',
        caption: 'Finish with the ball outside your other foot, head up, ready to pass or shoot.',
        markers: [
          { x: 38, y: 32, kind: 'player', label: 'You' },
          { x: 34, y: 36, kind: 'ball' },
        ],
        arrows: [{ from: [38, 32], to: [30, 40], label: 'set and pass' }],
      },
    ],
    coaching: {
      mistakes: [
        'Stamping on the ball so it stops dead under your feet.',
        'Rolling the ball straight back into the defender\'s path.',
        'Looking down through the whole touch and missing the press.',
      ],
      tips: [
        'Roll a ball against a wall and practise the touch as it comes back to you.',
        'Call out what you saw over your shoulder after every touch in a drill.',
        'Use cones as a target for where the ball should end up after the roll.',
      ],
      beginner:
        'Start with a stationary ball and roll it from foot to foot, feeling the contact. Then take firm passes from a partner and roll them to a target cone two metres away.',
      advanced:
        'Add a defender behind you and a partner in front. Receive firm passes and roll away from the press, then pass forward in one movement. Count how many of ten attempts end in a forward pass.',
      drills: [
        'Sole rolls against a wall: 3 sets of 20, alternating feet.',
        'Partner passing with a roll before every return, 60 seconds per set.',
        'Receive-under-pressure drill with a defender behind and a target ahead.',
      ],
    },
  },
  {
    id: 'sample-block-tackle',
    title: 'The Block Tackle',
    summary:
      'Win the ball with the inside of the foot while staying on your feet. A block is not a lunge: close the distance first, plant beside the ball, and take the contact through its middle.',
    category: 'defending',
    difficulty: 'Intermediate',
    practiceTime: '20 min',
    sourceType: 'tiktok',
    sourceLabel: 'Demo clip · 0:36',
    createdAt: '2026-11-12T18:05:00.000Z',
    isDemo: true,
    cover: '/img/defending.jpg',
    keyPoints: [
      'Close the distance before you commit — tackle from touching distance',
      'Plant the front foot level with the ball',
      'Take the ball, not the player, and stay on your feet',
    ],
    steps: [
      {
        title: 'Approach on a curved run',
        body:
          'Run at the attacker on a slight curve so you arrive side-on rather than square. A curved approach lets you show him one way and keeps your body between the ball and the goal.',
        cue: 'Curve in, side-on.',
      },
      {
        title: 'Stay low and wait for the heavy touch',
        body:
          'Keep your knees bent and your feet moving with short steps. Do not dive in on the first touch. Wait for the touch that takes the ball away from his feet — that is the only moment the block is safe.',
        cue: 'Short steps, wait for the touch.',
      },
      {
        title: 'Plant the front foot beside the ball',
        body:
          'Step in so your front foot lands level with the ball, not in front of it. Planting ahead of the ball means your weight is going forward and you cannot change direction if he shifts it.',
        cue: 'Foot level with the ball.',
      },
      {
        title: 'Block through the middle of the ball',
        body:
          'Swing the inside of the foot through the centre of the ball, firm and low. Aim to send it sideways out of play or to a teammate, not straight back to the attacker.',
        cue: 'Through the middle, firm.',
      },
      {
        title: 'Come away with the ball',
        body:
          'The tackle is only finished when you have the ball or it has gone somewhere useful. Follow the contact with a step forward and look for the pass before you celebrate the tackle.',
        cue: 'Win it, then play it.',
      },
    ],
    technique: {
      feet:
        'Inside of the foot, ankle locked, toes up. Contact the middle of the ball so it goes sideways; hitting underneath it pops the ball up and gives the attacker another chance.',
      body:
        'Low centre of gravity, chest over the ball, arms out for balance. Stay on your feet — a defender on the floor is out of the next two phases of play.',
      timing:
        'Tackle on the attacker\'s touch, never while he is shielding the ball with his body. The ball must be away from his feet for the block to be legal and clean.',
    },
    matchApplication:
      'Use it in wide areas where you can show the attacker down the line, and in the box when a forward takes a heavy touch. It is the safest way to win the ball back without giving away a foul in a dangerous position.',
    diagrams: [
      {
        stage: '01',
        caption: 'Approach on a curve so you arrive side-on, showing the attacker one way.',
        markers: [
          { x: 40, y: 32, kind: 'player', label: 'You' },
          { x: 50, y: 32, kind: 'opponent', label: 'Attacker' },
          { x: 48, y: 33, kind: 'ball' },
        ],
        arrows: [{ from: [40, 32], to: [45, 29], label: 'curved approach', curve: -6 }],
      },
      {
        stage: '02',
        caption: 'Stay low on short steps and wait for the touch that takes the ball away from him.',
        markers: [
          { x: 45, y: 33, kind: 'player', label: 'You' },
          { x: 50, y: 32, kind: 'opponent' },
          { x: 49, y: 32, kind: 'ball' },
        ],
        arrows: [{ from: [50, 33], to: [52, 36], label: 'heavy touch', dashed: true }],
      },
      {
        stage: '03',
        caption: 'Plant beside the ball and block through its middle, then step away with it.',
        markers: [
          { x: 49, y: 32, kind: 'player', label: 'You' },
          { x: 53, y: 30, kind: 'opponent' },
          { x: 51, y: 34, kind: 'ball' },
        ],
        arrows: [{ from: [49, 32], to: [52, 34], label: 'block through the ball' }],
        circles: [{ x: 54, y: 36, r: 5, label: 'win it' }],
      },
    ],
    coaching: {
      mistakes: [
        'Diving in early and getting beaten by the first touch.',
        'Planting the front foot ahead of the ball and losing balance.',
        'Tackling through the player instead of the ball, giving away a foul.',
      ],
      tips: [
        'Practise the approach at walking pace and check you arrive side-on.',
        'Have a partner take heavy touches on purpose and block the ball, not the man.',
        'Count how often you stay on your feet after the tackle — aim for every time.',
      ],
      beginner:
        'Work unopposed on the plant and the contact: a partner rolls the ball past you and you block it with the inside of the foot, staying low. Ten reps per foot.',
      advanced:
        'Defend 1v1 in a 12×18 m area with a rule that a tackle won must be followed by a completed pass within two seconds, or the ball goes back to the attacker.',
      drills: [
        'Block-tackle technique with a rolling ball: 3 sets of 10 per foot.',
        '1v1 defending in a channel, attacker starting with his back to goal.',
        'Tackle-to-pass: win the ball, then complete a pass to a target player.',
      ],
    },
  },
  {
    id: 'sample-low-block-width',
    title: 'Beating a Low Block With Width',
    summary:
      'A compact block defends the centre, so stretch it before you try to pass through it. Hold both touchlines, switch the ball in two touches, and attack the far-side gap as the block slides.',
    category: 'tactical',
    difficulty: 'Advanced',
    practiceTime: '25 min',
    sourceType: 'youtube',
    sourceLabel: 'Demo tutorial · 0:51',
    createdAt: '2026-11-10T13:30:00.000Z',
    isDemo: true,
    cover: '/img/tactical.jpg',
    keyPoints: [
      'Occupy both touchlines before you switch the ball',
      'Two touches maximum on the switch — the gap closes while you hold it',
      'Attack the far post the moment the block slides across',
    ],
    steps: [
      {
        title: 'Pin the block with wide players',
        body:
          'Keep a player on each touchline, as wide as the pitch allows. A block only stays compact if it does not have to defend the full width — give it that problem before you try anything through the middle.',
        cue: 'Both touchlines occupied.',
      },
      {
        title: 'Recycle through the pivot',
        body:
          'Play back into the holding midfielder to change the angle. The pivot\'s first touch should face the far side before the ball arrives, so the switch is available immediately.',
        cue: 'Pivot opens before the pass.',
      },
      {
        title: 'Switch in two touches',
        body:
          'Receive and play the switch in two touches. Every extra touch lets the block slide another two metres, and the gap you are aiming at disappears before the ball gets there.',
        cue: 'Two touches, no more.',
      },
      {
        title: 'Attack the sliding gap',
        body:
          'The far-side full-back should attack the space the block has just left, not the space it is moving into. Arrive as the ball arrives, not after it.',
        cue: 'Attack where they were.',
      },
      {
        title: 'Crash the far post',
        body:
          'Two runners attack the far post and the edge of the box as the cross comes in. A low block that has been stretched will always leave one of those two zones open.',
        cue: 'Two runners, far post.',
      },
    ],
    technique: {
      feet:
        'The switch is a driven pass with the laces or a firm side-foot, flat and fast. A lofted switch gives the block time to reorganise and the defenders time to see the ball.',
      body:
        'Open the body before the pass so the switch is one motion. Receiving square means an extra touch and a slower ball.',
      timing:
        'Switch as the block is still moving towards the ball side. If you wait until it is set, you are passing into a shape that is already balanced.',
    },
    matchApplication:
      'Use it against any team that defends deep and narrow — a back five, a low 4-4-2, or a team protecting a lead. The width is not the goal; it is the tool that pulls the block apart so a cut-back or a far-post runner can finish the move.',
    diagrams: [
      {
        stage: '01',
        caption: 'Hold both touchlines so the block has to defend the full width of the pitch.',
        markers: [
          { x: 26, y: 14, kind: 'player', label: 'Left' },
          { x: 26, y: 50, kind: 'player', label: 'Right' },
          { x: 50, y: 32, kind: 'ball' },
          { x: 60, y: 26, kind: 'opponent' },
          { x: 60, y: 32, kind: 'opponent' },
          { x: 60, y: 38, kind: 'opponent' },
        ],
        arrows: [],
        circles: [{ x: 61, y: 32, r: 8, label: 'compact block' }],
      },
      {
        stage: '02',
        caption: 'Switch in two touches. Every extra touch lets the block slide across.',
        markers: [
          { x: 44, y: 26, kind: 'player', label: 'Pivot' },
          { x: 44, y: 26, kind: 'ball' },
          { x: 26, y: 50, kind: 'player', label: 'Right' },
          { x: 66, y: 30, kind: 'opponent' },
        ],
        arrows: [{ from: [44, 26], to: [26, 50], label: 'switch', curve: 8 }],
      },
      {
        stage: '03',
        caption: 'Attack the far-side gap as the block slides, with two runners arriving at the far post.',
        markers: [
          { x: 70, y: 50, kind: 'player', label: 'Right' },
          { x: 70, y: 50, kind: 'ball' },
          { x: 68, y: 30, kind: 'opponent' },
          { x: 68, y: 36, kind: 'opponent' },
        ],
        arrows: [{ from: [72, 48], to: [88, 40], label: 'attack the gap', curve: -4 }],
        circles: [{ x: 88, y: 40, r: 8, label: 'far-side gap' }],
      },
    ],
    coaching: {
      mistakes: [
        'Switching with a lofted pass that gives the block time to slide.',
        'Standing still on the far side until the ball is played.',
        'Trying to pass through the middle of a compact block instead of around it.',
      ],
      tips: [
        'Set up a grid the full width of the pitch and count how often both touchlines are occupied.',
        'Time the switch with a stopwatch — anything over two touches is too slow.',
        'Reward far-post runners in training so the habit carries into matches.',
      ],
      beginner:
        'Start with no defenders: pass around a rectangle, switching every three passes, and make sure the far-side player is always wide and ready.',
      advanced:
        'Play 8v6 with a compact block in a 40×30 m area. The attacking team scores double for a goal that comes from a switch and a far-post finish.',
      drills: [
        'Switch-and-attack: 4 sets of 2 minutes, with a target zone on the far side.',
        '8v6 low-block game with a two-touch limit on the switch.',
        'Far-post crossing drill with two runners arriving at different heights.',
      ],
    },
  },
  {
    id: 'sample-blindside-run',
    title: 'The Blind-Side Run',
    summary:
      'Start behind the defender\'s shoulder, where he cannot watch you and the ball at the same time. Time the run so you arrive as the pass is struck, not before it.',
    category: 'positioning',
    difficulty: 'Intermediate',
    practiceTime: '20 min',
    sourceType: 'instagram',
    sourceLabel: 'Demo reel · 0:33',
    createdAt: '2026-11-06T10:50:00.000Z',
    isDemo: true,
    cover: '/img/positioning.jpg',
    keyPoints: [
      'Stand in his blind spot, not in front of him',
      'Stay still until the passer looks up',
      'Arrive as the ball is struck, not after it',
    ],
    steps: [
      {
        title: 'Take up a position behind the defender',
        body:
          'Stand on the side of the defender he cannot see without turning his head — usually behind his back shoulder. From there he has to choose between watching you and watching the ball.',
        cue: 'Behind his back shoulder.',
      },
      {
        title: 'Stay still until the passer looks up',
        body:
          'Moving early tells the defender where you are going and gives him time to drop off. Hold your position until the ball carrier\'s head comes round, then go.',
        cue: 'Hold, then go.',
      },
      {
        title: 'Go as the passer\'s head comes round',
        body:
          'Start the run on the passer\'s look, not on the pass. By the time the ball is struck you should already be level with the defender, so the pass is played into space rather than at your feet.',
        cue: 'Go on the look.',
      },
      {
        title: 'Curve the run across his back',
        body:
          'Run a shallow curve across the defender\'s back rather than a straight line. The curve keeps you out of his eyeline for longer and lets you meet the ball on the move instead of standing to receive it.',
        cue: 'Curve, do not sprint straight.',
      },
      {
        title: 'Arrive in the space, not on his toes',
        body:
          'Aim for the space a metre beyond the defender, so your first touch takes you away from him. Arriving right on his toes means the pass has to beat him twice.',
        cue: 'A metre beyond him.',
      },
    ],
    technique: {
      feet:
        'Stay on your toes before you go, with short adjusting steps so the first step of the run is explosive. Flat feet cost you the half-second that the run is built on.',
      body:
        'Keep your body open to the pitch so you can see the ball and the space. Turning your back to the ball to hide makes it harder to react when the pass comes.',
      timing:
        'The run starts when the passer looks up and peaks as the ball is struck. Too early and the defender drops off; too late and you arrive after the pass.',
    },
    matchApplication:
      'Use it against a defender who ball-watches, and in the final third against a back line that steps up together. The blind-side run is how you get in behind without asking for a pass that has to beat a defender in the air.',
    diagrams: [
      {
        stage: '01',
        caption: 'Stand behind the defender\'s back shoulder, where he cannot see you and the ball at once.',
        markers: [
          { x: 40, y: 32, kind: 'player', label: 'Passer' },
          { x: 43, y: 33, kind: 'ball' },
          { x: 56, y: 28, kind: 'opponent', label: 'Defender' },
          { x: 58, y: 20, kind: 'player', label: 'You' },
        ],
        arrows: [],
        circles: [{ x: 56, y: 24, r: 6, label: 'blind side' }],
      },
      {
        stage: '02',
        caption: 'Hold your position until the passer looks up, then start the run.',
        markers: [
          { x: 42, y: 32, kind: 'player', label: 'Passer' },
          { x: 46, y: 32, kind: 'ball' },
          { x: 60, y: 22, kind: 'player', label: 'You' },
          { x: 56, y: 28, kind: 'opponent' },
        ],
        arrows: [{ from: [60, 22], to: [70, 34], label: 'go on the look', dashed: true }],
      },
      {
        stage: '03',
        caption: 'Arrive in the space a metre beyond him as the ball is struck, not on his toes.',
        markers: [
          { x: 74, y: 30, kind: 'ball' },
          { x: 68, y: 24, kind: 'opponent' },
        ],
        arrows: [{ from: [74, 30], to: [82, 31], label: 'arrive in stride' }],
        circles: [{ x: 88, y: 33, r: 6, label: 'space' }],
      },
    ],
    coaching: {
      mistakes: [
        'Moving before the passer looks up, which lets the defender drop off.',
        'Running in a straight line across the defender\'s eyeline.',
        'Arriving right on the defender\'s toes so the pass has to be perfect.',
      ],
      tips: [
        'Practise starting on a partner\'s head movement, not on his pass.',
        'Film the run from the defender\'s side and check you are out of his eyeline.',
        'Mark a target zone a metre beyond the defender and require the first touch to land in it.',
      ],
      beginner:
        'Walk through the run with no defender and a partner holding the ball. Start on his look, curve behind an imaginary line, and receive in the target zone.',
      advanced:
        'Add a live defender and a goalkeeper. The pass may only be played if you are in the blind spot when the passer looks up. Score only goals from the blind-side run.',
      drills: [
        'Look-and-go: 10 runs per side off a partner\'s head movement.',
        '2v1 with a defender who may only watch the ball.',
        'Blind-side run and finish from a wide pass.',
      ],
    },
  },
  {
    id: 'sample-deceleration-turn',
    title: 'Decelerating Into the Turn',
    summary:
      'The quickest way to change direction is to slow down on purpose. Shorten the last two steps, drop the hips and brake with the outside foot so you turn instead of skidding wide.',
    category: 'speed',
    difficulty: 'Advanced',
    practiceTime: '20 min',
    sourceType: 'upload',
    sourceLabel: 'Demo upload · clip 04',
    createdAt: '2026-11-03T07:35:00.000Z',
    isDemo: true,
    cover: '/img/speed.jpg',
    keyPoints: [
      'Shorten the last two steps before the turn',
      'Drop the hips before you plant the foot',
      'Brake with the outside foot, turn off the inside',
    ],
    steps: [
      {
        title: 'Approach at full speed',
        body:
          'Run at the turn at match pace — a slow approach teaches nothing. The whole skill is managing the speed you actually arrive with, not a speed you have already given up.',
        cue: 'Arrive at full pace.',
      },
      {
        title: 'Shorten the last two steps',
        body:
          'Take two quick, short steps just before the turn. Long strides put your weight ahead of your feet and make the turn a skid. Short steps bring your body back over your base so you can push off.',
        cue: 'Two short steps.',
      },
      {
        title: 'Drop the hips and plant wide',
        body:
          'Lower your centre of gravity and plant the outside foot outside your line, about a foot\'s width wider than normal. That wide plant is the brake, and it is also the angle you will push off from.',
        cue: 'Hips down, foot wide.',
      },
      {
        title: 'Turn across the planted foot',
        body:
          'Rotate your hips and shoulders over the planted foot and let the inside leg swing through. Turning the upper body first is what lets the legs follow — leading with the feet makes the turn slow and wide.',
        cue: 'Shoulders turn first.',
      },
      {
        title: 'Re-accelerate in two steps',
        body:
          'The turn is only finished when you are moving again. Push hard out of the planted foot and take two explosive steps on the new line before you look up.',
        cue: 'Two steps out of the turn.',
      },
    ],
    technique: {
      feet:
        'Land the braking foot flat and slightly ahead of your hips, then push through the whole foot. Staying on the toes through the brake makes you skid; staying on the heel makes you fall backwards.',
      body:
        'Hips low, chest up, arms close to the body so they do not swing you off balance. A tall turn is a slow turn.',
      timing:
        'Begin braking one step earlier than feels natural. Players who turn late arrive wide and lose the space they were trying to attack.',
    },
    matchApplication:
      'Use it when you are running onto a through ball and the goalkeeper is coming out, or when you are chasing a ball towards the byline and need to cut back. The skill decides whether you get a shot away or run the ball out of play.',
    diagrams: [
      {
        stage: '01',
        caption: 'Approach the turn at full pace — the run starts before the skill, not at it.',
        markers: [
          { x: 30, y: 32, kind: 'player', label: 'You' },
          { x: 52, y: 32, kind: 'cone' },
        ],
        arrows: [{ from: [30, 32], to: [50, 32], label: 'full speed' }],
      },
      {
        stage: '02',
        caption: 'Two short steps, hips down, braking foot planted wide of your line.',
        markers: [
          { x: 46, y: 33, kind: 'player', label: 'You' },
          { x: 56, y: 32, kind: 'cone' },
        ],
        arrows: [{ from: [48, 37], to: [54, 37], label: 'short steps' }],
      },
      {
        stage: '03',
        caption: 'Turn across the planted foot, then push out with two explosive steps on the new line.',
        markers: [
          { x: 56, y: 34, kind: 'player', label: 'You' },
          { x: 52, y: 30, kind: 'cone' },
        ],
        arrows: [{ from: [56, 34], to: [66, 41], label: 'turn and go', curve: 4 }],
      },
    ],
    coaching: {
      mistakes: [
        'Arriving on long strides and skidding past the turn.',
        'Turning with the feet while the shoulders stay square.',
        'Stopping completely at the turn and losing all the momentum.',
      ],
      tips: [
        'Mark a turn zone with cones and check you plant inside it, not wide of it.',
        'Use a video side-on to check the hips drop before the plant.',
        'Time a 10 m sprint with a 180° turn monthly and track the change.',
      ],
      beginner:
        'Walk through the brake and the turn, then build to a jog. Keep the cone wide and the turn slow until the foot placement is consistent.',
      advanced:
        'Add a ball and a defender chasing. Your target is to turn, take one touch out of your feet, and get a shot away inside three seconds.',
      drills: [
        'Cone turns at 70% pace: 4 sets of 6 per side.',
        '10 m sprint into a 180° turn: 6 reps with full recovery.',
        'Chase-and-cut: turn under pressure from a trailing defender.',
      ],
    },
  },
  {
    id: 'sample-body-feint',
    title: 'The Body Feint',
    summary:
      'Sell a direction with your body and go the other way without touching the ball. A feint costs nothing: no touch means no extra step, so you keep the pace you arrived with.',
    category: 'dribbling',
    difficulty: 'Beginner',
    practiceTime: '10–15 min',
    sourceType: 'youtube',
    sourceLabel: 'Demo tutorial · 0:27',
    createdAt: '2026-11-22T16:20:00.000Z',
    isDemo: true,
    cover: '/img/dribbling.jpg',
    keyPoints: [
      'Drop the shoulder and dip the knee, not just the head',
      'Keep the ball on the same line through the feint',
      'Explode on the first step after the defender leans',
    ],
    steps: [
      {
        title: 'Carry the ball under control',
        body:
          'Arrive with the ball close enough to touch with either foot. A feint only works if the defender believes you can actually go either way — if the ball is on one side, he knows which way you can move.',
        cue: 'Ball central, both feet available.',
      },
      {
        title: 'Dip the shoulder and knee',
        body:
          'Drop the shoulder on the side you are pretending to go and bend the knee over that foot. The defender reads the knee, not the head — a head fake alone fools nobody.',
        cue: 'Knee over the ball, shoulder down.',
      },
      {
        title: 'Hold the ball still for a beat',
        body:
          'Do not touch the ball during the feint. The half-second where the ball sits still is what makes the defender commit; a touch tells him the ball is moving and where.',
        cue: 'No touch through the feint.',
      },
      {
        title: 'Go the other way as he leans',
        body:
          'The moment his weight shifts, push off the planted foot and take the ball the other way with your first touch. The feint has given you half a step; the push-off is what turns it into separation.',
        cue: 'Go on his lean.',
      },
      {
        title: 'Re-screen the ball',
        body:
          'Get your body between the ball and the defender once you are past him, then look up. A feint that ends with the ball still exposed invites a second challenge.',
        cue: 'Body first, then look up.',
      },
    ],
    technique: {
      feet:
        'No contact during the feint. The foot you are selling with stays beside the ball, toes pointing the way you are pretending to go, so the defender sees a foot ready to push.',
      body:
        'Dip from the knees, not the waist. A big shoulder drop with straight legs looks like a stumble; a small drop with bent knees looks like the first step of a real move.',
      timing:
        'Feint when the defender is close enough to see your body — around two metres. From further away he cannot read it, and from closer he can just tackle through it.',
    },
    matchApplication:
      'Use it in the final third when a defender is closing you down and you want to keep the ball on the ground. It is the cheapest way past a defender who is already moving towards you, and the easiest move to combine with a pass or a shot.',
    diagrams: [
      {
        stage: '01',
        caption: 'Approach with the ball central so you can genuinely go either way.',
        markers: [
          { x: 38, y: 32, kind: 'player', label: 'You' },
          { x: 48, y: 31, kind: 'opponent', label: 'Defender' },
          { x: 41, y: 33, kind: 'ball' },
        ],
        arrows: [{ from: [34, 38], to: [38, 32], label: 'approach' }],
      },
      {
        stage: '02',
        caption: 'Dip the shoulder and knee over the ball and hold it still.',
        markers: [
          { x: 40, y: 32, kind: 'player', label: 'You' },
          { x: 48, y: 32, kind: 'opponent' },
          { x: 43, y: 33, kind: 'ball' },
        ],
        arrows: [{ from: [40, 32], to: [44, 28], label: 'sell it', curve: -5 }],
      },
      {
        stage: '03',
        caption: 'Go the other way on his lean, then put your body between him and the ball.',
        markers: [
          { x: 42, y: 36, kind: 'player', label: 'You' },
          { x: 50, y: 28, kind: 'opponent' },
          { x: 46, y: 35, kind: 'ball' },
        ],
        arrows: [{ from: [42, 36], to: [56, 40], label: 'go the other way', curve: 4 }],
        circles: [{ x: 59, y: 41, r: 6, label: 'space' }],
      },
    ],
    coaching: {
      mistakes: [
        'Faking with the head only and leaving the feet still.',
        'Touching the ball during the feint, which tells the defender where it is going.',
        'Feinting from too far away, where the defender has time to read it.',
      ],
      tips: [
        'Practise in front of a mirror with no ball and check the knee bends.',
        'Have a partner call out whether your feint made him lean.',
        'Combine the feint with a pass so defenders cannot simply wait for the dribble.',
      ],
      beginner:
        'Walk through the feint against a passive partner. Your only goal is to make him lean once in five attempts, then add the push-off.',
      advanced:
        'Play 1v1 in a 10×10 m box against a defender who may not tackle during the feint. Score a point for every clean exit on the opposite side.',
      drills: [
        'Feint-and-go with a passive defender: 3 sets of 8 each way.',
        '1v1 in a small box, feints only in the first phase.',
        'Feint into a shot from the edge of the box.',
      ],
    },
  },
  {
    id: 'sample-weighted-through-ball',
    title: 'The Weighted Through Ball',
    summary:
      'Slide a pass into the space between the last defender and the goalkeeper, ahead of the runner rather than at his feet. The line is only half the pass — the weight decides whether it is a chance or a recovery.',
    category: 'passing',
    difficulty: 'Advanced',
    practiceTime: '20 min',
    sourceType: 'instagram',
    sourceLabel: 'Demo reel · 0:34',
    createdAt: '2026-11-18T12:10:00.000Z',
    isDemo: true,
    cover: '/img/passing.jpg',
    keyPoints: [
      'Pass into the space ahead of the run, never at the runner',
      'Play it first time if the angle is already open',
      'Weight it so the runner meets the ball in stride',
    ],
    steps: [
      {
        title: 'See the gap before the ball arrives',
        body:
          'Scan the last line while the ball is travelling to you. The gap between the centre-back and the full-back is only open for a moment, and you cannot find it after your first touch.',
        cue: 'Look early, decide early.',
      },
      {
        title: 'Open your body to the lane',
        body:
          'Take the ball across your body so your hips face the passing lane. If your body is square to the goal, the through ball becomes a stab with the outside of the foot and the weight goes.',
        cue: 'Hips to the lane.',
      },
      {
        title: 'Strike through the ball, not under it',
        body:
          'Use the inside of the foot with a firm, flat contact through the middle of the ball. The pass should stay on the ground and arrive rolling, not bouncing — a bouncing through ball is a goalkeeper\'s ball.',
        cue: 'Flat contact, rolling ball.',
      },
      {
        title: 'Disguise the pass until the last moment',
        body:
          'Shape as if you are playing square or backwards, then open the foot at contact. Defenders read the hips; showing them the wrong hips buys the runner the extra metre the pass needs.',
        cue: 'Wrong shape, right pass.',
      },
      {
        title: 'Follow the pass to support',
        body:
          'Move after playing it. If the runner is forced wide or the goalkeeper covers, the next pass has to come from somewhere — usually you, arriving at the edge of the box.',
        cue: 'Play, then move.',
      },
    ],
    technique: {
      feet:
        'Inside of the foot, ankle locked, contact through the middle so the ball stays low. The weight comes from the length of the follow-through, not from how hard you swing.',
      body:
        'Hips open to the lane, chest over the ball. Leaning back lifts the pass; leaning too far forward drags it short.',
      timing:
        'Play the pass as the runner starts his move, not after it. The defender reads the runner first — the ball has to be travelling before the defender can turn.',
    },
    matchApplication:
      'Use it against a back line that holds a high line or steps up together, and in transition when the opponent has committed players forward. It is the pass that turns a midfield turnover into a one-on-one.',
    diagrams: [
      {
        stage: '01',
        caption: 'Find the gap between the last two defenders while the ball is travelling to you.',
        markers: [
          { x: 42, y: 32, kind: 'player', label: 'You' },
          { x: 44, y: 33, kind: 'ball' },
          { x: 56, y: 26, kind: 'opponent' },
          { x: 56, y: 38, kind: 'opponent' },
        ],
        arrows: [],
        circles: [{ x: 57, y: 32, r: 8, label: 'the gap' }],
      },
      {
        stage: '02',
        caption: 'Open the hips and slide it into the space ahead of the run.',
        markers: [
          { x: 44, y: 32, kind: 'player', label: 'You' },
          { x: 46, y: 33, kind: 'ball' },
          { x: 72, y: 29, kind: 'player', label: 'Runner' },
        ],
        arrows: [{ from: [46, 33], to: [65, 30], label: 'through ball', curve: -3 }],
      },
      {
        stage: '03',
        caption: 'Meet the ball in stride, then carry it away from the recovering defenders.',
        markers: [
          { x: 72, y: 30, kind: 'player', label: 'Runner' },
          { x: 70, y: 31, kind: 'ball' },
          { x: 64, y: 24, kind: 'opponent' },
        ],
        arrows: [{ from: [72, 30], to: [81, 34], label: 'meet in stride' }],
      },
    ],
    coaching: {
      mistakes: [
        'Playing it at the runner\'s feet instead of into the space ahead of him.',
        'Hitting it too firm and letting the goalkeeper collect it.',
        'Passing after the runner has already moved, when the gap has closed.',
      ],
      tips: [
        'Mark a target zone between two cones and demand the pass rolls through it.',
        'Practise with a runner who starts on your look, not on the pass.',
        'Count how many through balls stay on the ground out of ten.',
      ],
      beginner:
        'Start unopposed with a stationary runner. Play the pass into a cone zone three metres ahead of him, then build to a moving runner.',
      advanced:
        'Play 5v4 with a last line that steps up. Score double for a goal that starts with a through ball played first time.',
      drills: [
        'Through-ball target zones: 3 sets of 6 each side.',
        '5v4 transition game with a two-touch limit on the passer.',
        'Pass-and-support: play the through ball, then arrive at the box edge for the cut-back.',
      ],
    },
  },
  {
    id: 'sample-recovery-run',
    title: 'The Recovery Run',
    summary:
      'When you are beaten, the first job is to get goal-side, not to win the ball back immediately. Sprint to the inside line, slow down as you arrive, and delay until the rest of the team is behind you.',
    category: 'defending',
    difficulty: 'Advanced',
    practiceTime: '20 min',
    sourceType: 'youtube',
    sourceLabel: 'Demo tutorial · 0:47',
    createdAt: '2026-11-15T19:00:00.000Z',
    isDemo: true,
    cover: '/img/defending.jpg',
    keyPoints: [
      'Sprint to the inside, not straight at the ball',
      'Slow down as you arrive — arriving at full speed gets you beaten twice',
      'Delay until a teammate is behind you',
    ],
    steps: [
      {
        title: 'Accept you are beaten and turn',
        body:
          'The moment the attacker is past you, stop chasing his heels and turn towards your own goal. Chasing from behind only gives him a push in the back and a free kick.',
        cue: 'Turn first, then run.',
      },
      {
        title: 'Sprint on the inside line',
        body:
          'Run the shortest line back towards your own goal, on the inside of the attacker. Getting goal-side is the whole point — if he reaches the box before you, no amount of effort matters.',
        cue: 'Inside line, goal-side.',
      },
      {
        title: 'Close the distance as you arrive',
        body:
          'The last five metres are a controlled approach, not a sprint. Come in at an angle so you can show him away from goal, and keep your eyes on the ball rather than his feet.',
        cue: 'Angle in, eyes on the ball.',
      },
      {
        title: 'Slow down and stay on your feet',
        body:
          'Brake before you reach him. A defender arriving at full speed either fouls or gets turned again. Arriving slower than him is what lets you react to his next touch.',
        cue: 'Arrive slower than him.',
      },
      {
        title: 'Delay and force him wide',
        body:
          'Hold him up until a teammate recovers behind you, then show him towards the touchline. The recovery run has done its job when the attack slows down, not when you win the ball.',
        cue: 'Delay, then show him wide.',
      },
    ],
    technique: {
      feet:
        'Short, quick steps on the recovery sprint, then small adjusting steps as you arrive. Heavy, long strides at the moment of contact are how defenders get turned.',
      body:
        'Side-on as you close, chest up and knees bent. Do not dive in — a defender on the floor has given the attacker a free run at goal.',
      timing:
        'Start the recovery the instant the ball passes you, not when the attacker is already five metres away. The first second of the run is the one that decides whether you get goal-side.',
    },
    matchApplication:
      'Use it whenever you are beaten in transition or dragged out of position by a runner. The recovery run is not about heroics — it is the run that turns a clear chance into a contested one and gives your teammates time to get back.',
    diagrams: [
      {
        stage: '01',
        caption: 'Turn and sprint on the inside line the moment the ball goes past you.',
        markers: [
          { x: 44, y: 26, kind: 'player', label: 'You' },
          { x: 60, y: 32, kind: 'opponent', label: 'Attacker' },
          { x: 58, y: 33, kind: 'ball' },
        ],
        arrows: [{ from: [44, 26], to: [57, 24], label: 'recovery run', curve: -4 }],
      },
      {
        stage: '02',
        caption: 'Close the last five metres at an angle, eyes on the ball.',
        markers: [
          { x: 64, y: 28, kind: 'player', label: 'You' },
          { x: 68, y: 34, kind: 'opponent' },
          { x: 67, y: 35, kind: 'ball' },
        ],
        arrows: [{ from: [64, 28], to: [67, 31], label: 'close the gap' }],
      },
      {
        stage: '03',
        caption: 'Arrive slower than him, stay on your feet, and show him towards the touchline.',
        markers: [
          { x: 70, y: 30, kind: 'player', label: 'You' },
          { x: 74, y: 36, kind: 'opponent' },
          { x: 73, y: 37, kind: 'ball' },
          { x: 80, y: 26, kind: 'player' },
        ],
        arrows: [{ from: [74, 36], to: [83, 40], label: 'force wide', dashed: true }],
        circles: [{ x: 84, y: 26, r: 6, label: 'support' }],
      },
    ],
    coaching: {
      mistakes: [
        'Chasing the attacker from behind instead of turning towards goal.',
        'Arriving at full speed and diving in for a tackle that was never on.',
        'Giving up on the run once he is inside the box.',
      ],
      tips: [
        'Practise recovering from a five-metre head start and measure how quickly you get goal-side.',
        'Have a partner call "turn" the moment you are beaten, so turning becomes automatic.',
        'Reward delaying in training, not just tackles won.',
      ],
      beginner:
        'Walk through the turn and the inside run with no ball, then build to a jog. The only target is to get between the attacker and goal.',
      advanced:
        'Play 2v2 with an attacker starting goal-side of you. Your target is to delay the attack for three seconds until a teammate recovers.',
      drills: [
        'Recovery sprints from a beaten position: 4 sets of 4.',
        '2v2 with a three-second delay rule before any tackle is allowed.',
        'Recovery into a 1v1 in the box, showing the attacker wide.',
      ],
    },
  },
];
