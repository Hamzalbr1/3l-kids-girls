/* GENERATED from core/js/activities.js by tools/build_edition.mjs — edit the core file, then rebuild. */
/* 3L Kids — Activity database (shared by every edition).
 * 60 activities in 6 categories. Edition-neutral wording.
 * Media paths are built by media.js from `file` (e.g. "01_frog_jump"):
 *   assets/videos/01_frog_jump.mp4  ·  assets/images/01_frog_jump.png (or .webp)
 * Per-activity overrides (remote URLs, other names) go in the edition's media-config.js.
 */
(function (K) {
  'use strict';

  K.CATEGORIES = [
    { key: 'animal',  code: 'AA', name: 'Animal Adventures',        short: 'Animals',  color: '#55D6A4', deep: '#0E8A63', icon: 'paw' },
    { key: 'cardio',  code: 'FC', name: 'Fun Cardio',               short: 'Cardio',   color: '#FF914D', deep: '#C4541A', icon: 'bolt' },
    { key: 'strength',code: 'BG', name: 'Bodyweight Games',         short: 'Strength', color: '#60BFFF', deep: '#1F7FC2', icon: 'power' },
    { key: 'balance', code: 'BC', name: 'Balance & Coordination',   short: 'Balance',  color: '#FFD34E', deep: '#B8860B', icon: 'balance' },
    { key: 'stretch', code: 'SR', name: 'Stretch & Relax',          short: 'Stretch',  color: '#B49CFF', deep: '#6B4FD1', icon: 'leaf' },
    { key: 'family',  code: 'FA', name: 'Family Challenges',        short: 'Family',   color: '#FF7BA9', deep: '#C2386A', icon: 'family' }
  ];

  var SPACE = {
    S: 'Small space: about 1 × 1 m (3 × 3 ft) around the child.',
    M: 'Medium space: about 2 × 2 m (6 × 6 ft), clear of furniture.',
    L: 'Larger space: a clear path of about 3–4 m (10–13 ft), like a hallway.'
  };
  var SUP = {
    std: 'An adult nearby. Clear floor, no socks on slippery floors.',
    floor: 'An adult nearby. Use a rug or mat; keep the head and neck relaxed.',
    jump: 'An adult nearby. Non-slip floor, nothing sharp around, soft landings.',
    bal: 'An adult within arm’s reach. A wall or chair nearby to hold if needed.',
    wall: 'Use a solid wall (not a door). Shoes or bare feet, never socks.',
    calm: 'Light supervision. Move slowly and never force a stretch.',
    fam: 'Played with an adult or sibling. Keep it light and fun — no winners or losers.'
  };

  // [catKey, name, kid, parent, seconds, easier, supervision, space, tags]
  var RAW = [
    // 1 — ANIMAL ADVENTURES
    ['animal','Frog Jump','Squat down low, then jump like a happy little frog!','Feet wide, hands touch the floor, small jump forward, land softly with bent knees.',30,'Do small frog bounces without leaving the floor.','jump','M',['jump']],
    ['animal','Bear Walk','Walk on your hands and feet like a big friendly bear.','Hands and feet on the floor, hips up, slow steps forward. Keep the head relaxed.',30,'Walk with knees on the floor like a little bear cub.','floor','L',[]],
    ['animal','Crab Walk','Sit, lift your tummy and walk sideways like a crab!','Hands behind the hips, fingers toward the feet, lift the hips a little and walk.',30,'Keep your bottom on the floor and scoot like a sleepy crab.','floor','M',[]],
    ['animal','Flamingo Balance','Stand on one leg like a proud flamingo. Then switch!','Lift one foot, arms out like wings. Switch legs halfway through.',30,'Keep your toes touching the floor, or hold a wall.','bal','S',['balance']],
    ['animal','Penguin Waddle','Keep your legs straight and waddle like a penguin!','Small side-to-side steps with straight legs, arms down like flippers.',30,'Waddle slowly in place.','std','L',['warmup']],
    ['animal','Bunny Hops','Hands up like bunny ears — hop, hop, hop!','Small hops with feet together, soft landings on the balls of the feet.',30,'Bounce gently on your toes without jumping.','jump','M',['jump']],
    ['animal','Elephant Walk','Swing your long trunk and stomp like an elephant!','Arms together hanging in front like a trunk, big slow steps, swing the arms.',30,'Walk slowly with smaller steps.','std','L',['warmup']],
    ['animal','Butterfly Stretch','Sit, feet together, and flap your butterfly wings.','Seated, soles of the feet together, knees flap gently up and down. Tall back.',30,'Keep your feet further from your body.','calm','S',['calm','cooldown']],
    ['animal','Cobra Stretch','Lie on your tummy and rise up like a gentle cobra. Hiss!','Lying face down, hands under the shoulders, lift the chest gently. Hips stay down.',20,'Stay on your forearms like a baby cobra.','calm','S',['calm','cooldown']],
    ['animal','Cat Stretch','On hands and knees: round your back like a cat, then make it flat.','Slowly round the back up, then return to a flat back. Breathe slowly.',30,'Make smaller, slower movements.','calm','S',['calm','cooldown']],
    // 2 — FUN CARDIO
    ['cardio','Jumping Jacks','Jump out like a star, jump back in. Go!','Feet out and arms up, then feet in and arms down. Land softly.',30,'Step one foot out at a time instead of jumping.','jump','S',['jump']],
    ['cardio','March in Place','March like a brave explorer. Knees up, arms swinging!','Steady marching in place with swinging arms.',30,'March slowly and lift the knees a little.','std','S',['warmup']],
    ['cardio','Star Jumps','Crouch small, then jump up into a big bright star!','Small crouch, jump up spreading arms and legs, land softly with bent knees.',20,'Rise up on tiptoes into a star shape — no jump.','jump','M',['jump']],
    ['cardio','Side Steps','Step to the side, together, and back again.','Quick side steps left and right with a slight bend in the knees.',30,'Slow side steps with a clap each time.','std','M',['warmup']],
    ['cardio','Invisible Jump Rope','Swing a magic jump rope and bounce, bounce, bounce!','Small bounces on the balls of the feet while circling the wrists.',30,'Do the arm circles and march instead of bouncing.','jump','S',['jump']],
    ['cardio','Dance Party','Put on your favorite song and dance your best moves!','Free dance. Play a cheerful song and dance along with your child.',45,'Dance sitting on a chair or just move your arms.','std','M',['dance']],
    ['cardio','Gentle High Knees','Lift your knees up high, one, two, one, two!','Lift the knees toward hip height at an easy pace, arms swinging.',20,'March with knees lower and slower.','std','S',[]],
    ['cardio','Skater Steps','Glide side to side like an ice skater!','Step wide to one side, swing the other leg behind, then switch sides.',30,'Small side steps with arms swinging.','std','M',[]],
    ['cardio','Heel Taps','Tap your heels out in front, one after the other!','Alternate tapping each heel in front, light hop or step between taps.',30,'Step and tap slowly without hopping.','std','S',['warmup']],
    ['cardio','Freeze Dance','Dance! When the music stops… FREEZE like a statue!','Play music and pause it at random. Everyone freezes until it starts again.',45,'Freeze sitting down.','std','M',['dance']],
    // 3 — BODYWEIGHT GAMES
    ['strength','Bodyweight Squat','Sit back on an invisible chair, then stand up tall!','Feet hip-width, bottom back, chest up, stand up. Slow and controlled.',30,'Squat down to a real chair and stand up again.','std','S',[]],
    ['strength','Wall Push-Up','Hands on the wall and push the wall away. So strong!','Hands on a wall at shoulder height, bend the elbows, push back. Body straight.',30,'Stand closer to the wall.','wall','S',[]],
    ['strength','Glute Bridge','Lie on your back and lift your hips to make a bridge!','On the back, knees bent, feet flat. Lift the hips, hold a second, lower slowly.',30,'Make a smaller bridge.','floor','S',[]],
    ['strength','Bird Dog','On hands and knees, reach one arm and the opposite leg long.','Reach the right arm and left leg, return, then switch. Slow and steady.',30,'Reach only one arm, then one leg.','floor','S',['balance']],
    ['strength','Standing Calf Raises','Rise up on your tiptoes like a tall giraffe, then come down.','Lift the heels, pause, lower slowly. Hold a wall if needed.',30,'Hold a wall or chair with both hands.','std','S',['warmup']],
    ['strength','Knee Plank','Make your body strong and straight like a bridge, on your knees.','Forearms and knees on the floor, back flat, breathe normally. Short hold.',20,'Hold for a shorter time on hands and knees.','floor','S',[]],
    ['strength','Superman Reach','Lie on your tummy and fly like a superhero!','Face down, lift arms and legs a little, hold briefly, relax. Look at the floor.',20,'Lift only the arms, or only the legs.','floor','S',[]],
    ['strength','Seated Knee Lifts','Sit tall on the floor and lift your knees toward you.','Seated, hands beside the hips, lift both knees a little, lower slowly.',30,'Lift one knee at a time.','floor','S',[]],
    ['strength','Standing Side Leg Raises','Stand tall and lift one leg out to the side, then the other.','Hold a wall, lift the leg sideways, keep the body tall. Switch sides.',30,'Make smaller leg lifts holding a chair.','bal','S',['balance']],
    ['strength','Wall Sit','Lean on the wall and sit on an invisible chair!','Back against a wall, slide down a little (knees above ankles). Short hold.',20,'Only bend your knees a tiny bit.','wall','S',[]],
    // 4 — BALANCE & COORDINATION
    ['balance','Heel-to-Toe Walk','Walk on a pretend tightrope: heel touches toe!','Walk in a straight line, placing the heel right in front of the toes. Arms out.',30,'Walk with small normal steps along a line.','bal','L',['balance']],
    ['balance','Cross-Body Knee Taps','Tap your knee with the opposite hand. Right, left!','Lift a knee and touch it with the opposite hand. Alternate at an easy pace.',30,'Do it sitting on a chair.','std','S',['warmup']],
    ['balance','Airplane Balance','Arms out wide and fly like an airplane on one leg!','Lean forward slightly on one leg, the other leg back, arms out. Switch halfway.',20,'Keep both feet on the floor and lean like a plane.','bal','M',['balance']],
    ['balance','Toe-to-Heel Rocks','Rock up on your toes, then back on your heels.','Rock slowly forward onto the toes and back onto the heels.',30,'Hold a chair while you rock.','bal','S',['balance','warmup']],
    ['balance','Clock Reach','Stand on one leg and point to the numbers on a clock!','On one leg, reach the free foot to 12, 3 and 6 o’clock. Switch legs.',30,'Keep your hand on a wall.','bal','S',['balance']],
    ['balance','Side-to-Side Balance','Shift your weight side to side like a wobbly boat.','Feet apart, slowly shift weight to one foot, pause, then the other.',30,'Make smaller, slower shifts.','bal','S',['balance','warmup']],
    ['balance','Backward Steps','Walk backward slowly and carefully, like a careful crab.','Slow steps backward on a clear path. An adult watches the path.',30,'Take three steps back and three forward.','bal','L',['balance']],
    ['balance','Hand-Clap Coordination','Clap in front, clap behind, clap up high. Can you follow?','Clap patterns: front, behind, overhead. Speed up slowly.',30,'Clap only in front, slow and steady.','std','S',['warmup']],
    ['balance','Figure Eight Walk','Walk around in a big number 8!','Walk around two objects (like cushions) in a figure-eight path.',30,'Walk a big circle instead.','std','L',['balance']],
    ['balance','Opposite Arm and Leg March','March and lift the opposite arm with each knee!','Right knee with left arm, left knee with right arm. Keep it rhythmic.',30,'March slowly and count out loud.','std','S',['warmup']],
    // 5 — STRETCH & RELAX
    ['stretch','Reach for the Sky','Reach your hands up high to touch the clouds!','Stand tall, reach up, stretch fingers. Slowly lower. Breathe in and out.',20,'Reach one arm at a time.','calm','S',['calm','cooldown','warmup']],
    ['stretch','Standing Side Stretch','Lean to the side like a bending tree in the wind.','One arm overhead, lean gently to the side. Switch sides.',20,'Keep both hands on your hips.','calm','S',['calm','cooldown','warmup']],
    ['stretch','Child’s Pose','Kneel and rest forward like a little sleeping mouse.','Kneel, sit back on the heels, stretch the arms forward, rest the forehead.',30,'Put a cushion under your tummy.','calm','S',['calm','cooldown']],
    ['stretch','Shoulder Rolls','Roll your shoulders back in big slow circles.','Slow shoulder circles backward, then forward.',20,'Roll one shoulder at a time.','calm','S',['calm','warmup','cooldown']],
    ['stretch','Gentle Seated Twist','Sit tall and gently twist to look behind you.','Seated cross-legged, turn the chest gently to one side, then the other.',20,'Just turn your head and shoulders a little.','calm','S',['calm','cooldown']],
    ['stretch','Seated Forward Reach','Sit with legs long and reach toward your toes.','Legs straight in front, reach forward gently. Knees may bend. No bouncing.',20,'Bend your knees as much as you like.','calm','S',['calm','cooldown']],
    ['stretch','Wrist Circles','Draw little circles in the air with your wrists.','Slow wrist circles in both directions.',20,'Do one wrist at a time.','calm','S',['calm','warmup']],
    ['stretch','Ankle Circles','Draw circles with your toes, one foot then the other.','Seated or holding a wall, circle each ankle both ways.',20,'Sit down to do it.','calm','S',['calm','warmup','cooldown']],
    ['stretch','Balloon Breathing','Breathe in to fill your tummy balloon… and slowly let it out.','Hands on the belly, slow breath in through the nose, long breath out.',30,'Do three slow breaths, lying down.','calm','S',['calm','cooldown']],
    ['stretch','Rainbow Stretch','Paint a big rainbow over your head with your arms!','Arms trace a slow arc overhead from one side to the other, leaning gently.',20,'Paint a small rainbow in front of you.','calm','S',['calm','cooldown','warmup']],
    // 6 — FAMILY CHALLENGES
    ['family','Mirror Game','Face your grown-up and copy every move, like a mirror!','Stand face to face. One person moves slowly, the other mirrors. Swap roles.',60,'Copy only arm movements.','fam','S',['family']],
    ['family','Simon Says','Only move when you hear “Simon says”!','Give simple movement commands. Keep it playful: no one is “out”, just laugh and continue.',60,'Use only 3 easy moves.','fam','M',['family']],
    ['family','Follow the Leader','Follow the leader around the room and copy the moves!','Take turns leading a short movement walk around the room.',60,'Lead with slow walking moves.','fam','L',['family']],
    ['family','Family Dance Challenge','Make up a dance move and teach it to your family!','Each person invents one move; combine them into a family dance.',60,'Copy one move from your grown-up.','fam','M',['family','dance']],
    ['family','Partner High-Five','Squat down, stand up and give a big high-five!','Face each other: both squat, stand up and high-five. Gentle high-fives.',45,'Stand and high-five with alternate hands.','fam','S',['family']],
    ['family','Animal Guessing Game','Move like a secret animal. Can they guess it?','Take turns acting out an animal with movement only. Others guess.',60,'Pick from frog, bear or penguin.','fam','M',['family']],
    ['family','Copy My Movement','Do a move, then your grown-up adds one more. Remember them all!','A memory chain: each person adds a move to the sequence.',60,'Keep the chain to 3 moves.','fam','S',['family']],
    ['family','Family Balance Challenge','Who can balance on one foot while saying the alphabet?','Everyone balances on one foot together. Laugh, wobble, try again.',45,'Hold hands with your partner while balancing.','fam','S',['family','balance']],
    ['family','Clap the Rhythm','Listen to the clapping rhythm and clap it back!','Clap a short rhythm, the child repeats it. Add stomps or knee pats.',45,'Use only 3 claps.','fam','S',['family']],
    ['family','Statue Challenge','Strike a funny statue pose and hold it. No laughing!','Everyone freezes in a pose. The first to giggle picks the next pose.',45,'Hold the statue sitting down.','fam','S',['family','balance']]
  ];

  function slugify(s) {
    return s.toLowerCase().replace(/’/g, '').replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
  }

  var counters = {};
  K.ACTIVITIES = RAW.map(function (r, i) {
    var cat = K.CATEGORIES.filter(function (c) { return c.key === r[0]; })[0];
    counters[cat.key] = (counters[cat.key] || 0) + 1;
    var num = i + 1;
    var nn = (num < 10 ? '0' : '') + num;
    return {
      id: cat.code + '-' + (counters[cat.key] < 10 ? '0' : '') + counters[cat.key], // e.g. AA-01 (matches the photo workflow)
      num: num,
      name: r[1],
      category: cat.key,
      file: nn + '_' + slugify(r[1]),        // e.g. 01_frog_jump
      instructions: r[2],
      parent: r[3],
      duration: r[4],
      rest: 20,
      stars: 10,
      easier: r[5],
      supervision: SUP[r[6]],
      spaceCode: r[7],
      space: SPACE[r[7]],
      tags: r[8]
    };
  });

  K.activityById = {};
  K.ACTIVITIES.forEach(function (a) { K.activityById[a.id] = a; });
  K.categoryByKey = {};
  K.CATEGORIES.forEach(function (c) { K.categoryByKey[c.key] = c; });
})(window.K3L = window.K3L || {});
