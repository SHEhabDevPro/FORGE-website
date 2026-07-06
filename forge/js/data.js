/* ============================================================
   FORGE — Central Data Store
   All catalog content lives here so every page (grids, detail
   pages, search) reads from one source of truth.
============================================================ */

const EQUIPMENT = [
  { id:"barbell", name:"Barbell", category:"Free Weights", price:249,
    img:"https://loremflickr.com/900/700/barbell,gym",
    tagline:"The main tool for heavy compound strength work — everything else is built around it.",
    muscles:["Full Body","Back","Legs","Chest"],
    howTo:["Load plates evenly on both sides and secure them with collars.","Grip just outside shoulder width for most pressing and pulling lifts.","Keep the bar path close to your body through squats, deadlifts, and rows.","Set it down with control — don't let it bounce on the floor under heavy load."],
    whatYouCanDo:["Back squat, front squat, and deadlift","Bench press and overhead press","Bent-over rows and hip thrusts","Olympic lifts (clean, snatch) with a bumper-rated bar"],
    tips:["Use collars every single set — a shifting plate mid-lift is a real injury risk.","Chalk your hands on pulling days to keep grip from becoming the limiting factor.","A dedicated deadlift or Olympic bar has more whip; a stiff power bar is better for pure strength work."],
    supplementIds:["creatine-forge","pre-ignite"]
  },
  { id:"olympic-plates", name:"Olympic Weight Plates", category:"Free Weights", price:399,
    img:"https://loremflickr.com/900/700/weight-plates,gym",
    tagline:"The resistance that turns a barbell or machine into an actual workout.",
    muscles:["Full Body"],
    howTo:["Slide plates onto the sleeve heaviest to lightest, closest to the collar first.","Match plates on both sides exactly — an uneven load throws off bar balance.","Lock every plate with a collar before lifting.","Load and unload from the top down to keep the bar stable."],
    whatYouCanDo:["Add resistance to any barbell lift","Load plate-loaded machines (leg press, hack squat, rows)","Use as standalone resistance for floor presses, farmer carries, or Zercher holds"],
    tips:["Bumper plates are worth it if you're dropping the bar from overhead (Olympic lifts).","Keep a pair of small 1.25–2.5kg 'micro' plates around for slow, steady progression.","Store plates on a vertical rack — leaving them on the floor is how bars get tripped over."],
    supplementIds:["creatine-forge"]
  },
  { id:"adjustable-bench", name:"Adjustable Bench", category:"Free Weights", price:329,
    img:"https://loremflickr.com/900/700/weight-bench,gym",
    tagline:"Flat, incline, or decline — one bench covers your whole pressing program.",
    muscles:["Chest","Shoulders","Back"],
    howTo:["Pick your angle: flat for raw pressing strength, incline for upper chest, decline for lower chest.","Plant both feet flat on the floor for stability before unracking any weight.","Keep your shoulder blades pulled back and pinned to the pad throughout the set.","Lock the adjustment pin fully before loading — check it every time you change angles."],
    whatYouCanDo:["Flat, incline, and decline dumbbell or barbell press","Seated shoulder press and lateral raises","Bulgarian split squats and step-ups","Dumbbell rows braced against the bench"],
    tips:["A 15–30° incline hits the upper chest without turning the movement into a shoulder press.","Always confirm the adjustment pin is seated before adding heavy dumbbells.","Wipe the pad down after sweaty sessions — vinyl cracks faster when salt sits on it."],
    supplementIds:["whey-forge","pre-ignite"]
  },
  { id:"dumbbells", name:"Dumbbells", category:"Free Weights", price:899,
    img:"https://loremflickr.com/900/700/dumbbells,gym",
    tagline:"Unilateral training that closes the strength gap between your left and right side.",
    muscles:["Full Body"],
    howTo:["Choose a weight where your last 2 reps of a set are genuinely difficult with good form.","Move each arm independently — don't let the stronger side compensate for the weaker one.","Control the eccentric (lowering) portion instead of dropping into the bottom position.","Re-rack both dumbbells to the stand, don't leave them on the floor."],
    whatYouCanDo:["Dumbbell press, rows, and curls","Single-arm overhead press for core stability","Lunges, step-ups, and Bulgarian split squats","Lateral raises and rear-delt flyes"],
    tips:["Train single-arm exercises unilaterally when you notice a strength imbalance developing.","A slightly lighter weight with a full range of motion beats a heavier weight with a partial one.","Use a neutral (palms-facing) grip on presses if your shoulders feel cranky in a pronated grip."],
    supplementIds:["whey-forge","bcaa-charge"]
  },
  { id:"squat-rack", name:"Squat Rack", category:"Racks & Machines", price:1099,
    img:"https://loremflickr.com/900/700/squat-rack,gym",
    tagline:"A safe, adjustable frame built specifically around barbell squats.",
    muscles:["Legs","Glutes","Core"],
    howTo:["Set the J-hooks to just below shoulder height so you can unrack without rising onto your toes.","Set safety bars at your squat's bottom depth, or slightly below.","Step back only two short steps before beginning your set.","Re-rack by walking the bar forward, not by backing further into the frame."],
    whatYouCanDo:["Back and front squats","Standing overhead press","Rack pulls from pins","Barbell hip thrusts with the bar racked at the base"],
    tips:["Set safety bars every session — treat it as a rule, not an optional step.","Keep the J-hooks and pins free of chalk buildup so plates seat properly.","If it's not bolted down, load the base to add stability on heavy sets."],
    supplementIds:["creatine-forge","electro-fuel"]
  },
  { id:"power-rack", name:"Power Rack", category:"Racks & Machines", price:1899,
    img:"https://loremflickr.com/900/700/power-rack,weightlifting",
    tagline:"A fully enclosed cage that lets you train alone, safely, at real weights.",
    muscles:["Full Body","Legs","Back","Chest"],
    howTo:["Set safety pins two inches below your lowest rep depth.","Load the barbell evenly, chalk your palms, and brace your core before unracking.","Perform your squat, bench, or press inside the frame — the safety arms catch failed reps.","Re-rack with control; never drop weight onto the safeties from height."],
    whatYouCanDo:["Barbell back and front squats","Bench press with built-in spotting","Standing overhead press","Pull-up and muscle-up work off the top bar"],
    tips:["Set safeties snug, not loose — a two-inch drop is plenty of catch distance.","Bolt the rack to the floor or add plates to the base feet if it's freestanding.","Wipe the knurling down monthly — chalk buildup is rough on your palms over time."],
    supplementIds:["creatine-forge","pre-ignite"]
  },
  { id:"smith-machine", name:"Smith Machine", category:"Racks & Machines", price:2499,
    img:"https://loremflickr.com/900/700/smith-machine,gym",
    tagline:"A fixed vertical bar path for controlled, spotter-free lifting.",
    muscles:["Legs","Chest","Shoulders"],
    howTo:["Position yourself so the bar path lines up naturally with the lift you're doing.","Twist to unlock the bar from its hooks, then twist back in to lock it at any point.","Move through a full range of motion — the fixed path doesn't mean a partial rep.","Lock the bar back onto the hooks fully before stepping away."],
    whatYouCanDo:["Smith machine squats with training-wheel-style safety","Bench press without needing a spotter","Standing calf raises off the foot plate","Inverted rows using the bar at a low setting"],
    tips:["It's a great tool for training close to failure safely and alone.","It's not a full replacement for free-weight squats — the fixed path removes some stabilizer demand.","Use it for high-fatigue accessory sets late in a workout when your balance is compromised anyway."],
    supplementIds:["whey-forge","creatine-forge"]
  },
  { id:"cable-machine", name:"Cable Machine", category:"Racks & Machines", price:2199,
    img:"https://loremflickr.com/900/700/cable-machine,gym",
    tagline:"Two towers, endless angles — constant tension through the whole rep.",
    muscles:["Chest","Back","Shoulders","Arms"],
    howTo:["Set the pulley height to match your exercise — high for flyes, low for curls.","Choose an attachment: handles, rope, straight bar, or ankle cuff.","Step away from the tower to remove slack before starting the rep.","Keep tension on the cable through the full range — don't let the stack rest between reps."],
    whatYouCanDo:["Standing cable flyes and crossovers","Tricep pushdowns and cable curls","Cable woodchops for rotational core work","Single-arm presses and rows"],
    tips:["Constant tension exercises build more time-under-tension than free weights of the same load.","Small pulley height changes shift the muscle emphasis more than people expect — experiment.","Great finisher for any pressing day since cables don't need a spotter near failure."],
    supplementIds:["whey-forge","bcaa-charge"]
  },
  { id:"lat-pulldown", name:"Lat Pulldown Machine", category:"Machines", price:1499,
    img:"https://loremflickr.com/900/700/lat-pulldown,gym",
    tagline:"Builds the lats and upper back with a controlled, seated pull.",
    muscles:["Back","Biceps"],
    howTo:["Adjust the thigh pad so your legs are locked in place, feet flat.","Grip the bar wider than shoulder width for a lat-focused pull.","Pull the bar to your upper chest, driving your elbows down and back.","Let the bar rise under control — don't let the stack yank your arms up."],
    whatYouCanDo:["Wide-grip pulldowns for lat width","Close neutral-grip pulldowns for mid-back thickness","Single-arm pulldowns to fix side-to-side imbalances"],
    tips:["Lead with your elbows, not your hands — this keeps the lats doing the work.","Avoid leaning back excessively to move more weight; it turns the row into a cheat rep.","A slight rearward lean is fine, but your torso shouldn't be doing the pulling."],
    supplementIds:["whey-forge","recovery-blend"]
  },
  { id:"seated-cable-row", name:"Seated Cable Row", category:"Machines", price:1599,
    img:"https://loremflickr.com/900/700/rowing-machine,gym",
    tagline:"Strengthens the middle back and rear shoulders with a seated horizontal pull.",
    muscles:["Back","Rear Delts","Biceps"],
    howTo:["Sit with knees slightly bent, feet braced on the platform.","Grab the handle and sit up tall before initiating the pull.","Drive elbows straight back, squeezing the shoulder blades together at the finish.","Return to a controlled stretch forward without rounding your lower back."],
    whatYouCanDo:["Wide and narrow grip seated rows","Single-arm rows for unilateral back work","Straight-arm pulldowns using the same station for lats"],
    tips:["Keep your torso still — the pull should come from your back, not from rocking forward and back.","Pause briefly at full contraction to maximize the squeeze.","Pair with face pulls if you spend a lot of time at a desk — it counteracts rounded shoulders."],
    supplementIds:["whey-forge","creatine-forge"]
  },
  { id:"chest-press-machine", name:"Chest Press Machine", category:"Machines", price:1799,
    img:"https://loremflickr.com/900/700/chest-press-machine,gym",
    tagline:"Isolates and builds the chest without needing a spotter.",
    muscles:["Chest","Triceps","Shoulders"],
    howTo:["Set the seat height so the handles line up with mid-chest.","Press the handles forward until your arms are extended but not locked out.","Control the return until you feel a stretch across the chest.","Reset your shoulder blades against the pad between reps — don't let them roll forward."],
    whatYouCanDo:["Flat chest press for overall chest development","Single-arm presses to fix imbalances","Slow-eccentric sets for extra hypertrophy work"],
    tips:["Fixed machines let you push closer to true failure safely — use that on your last set of the day.","Don't flare elbows past 75–80° from your torso; it stresses the shoulder joint unnecessarily.","Pair it with a free-weight press elsewhere in the week for full stabilizer development."],
    supplementIds:["whey-forge","creatine-forge"]
  },
  { id:"pec-deck", name:"Pec Deck Machine", category:"Machines", price:1699,
    img:"https://loremflickr.com/900/700/pec-deck,gym",
    tagline:"Pure chest isolation with a squeeze you can't cheat.",
    muscles:["Chest"],
    howTo:["Adjust the seat so the handles sit level with your chest.","Bring your arms together in a wide arc, leading with your elbows.","Squeeze hard at the point where your hands (or forearms) meet in front of your chest.","Return slowly until you feel a full stretch across the chest."],
    whatYouCanDo:["Standard pec deck flyes for chest isolation","Slow-tempo reps to increase time under tension","High-rep finishers at the end of a push day"],
    tips:["This is an isolation move — leave the ego at the door and focus on the squeeze, not the weight.","A one-second pause at full contraction adds real hypertrophy benefit.","Great pre-exhaust move before a compound press to increase chest recruitment."],
    supplementIds:["whey-forge"]
  },
  { id:"shoulder-press-machine", name:"Shoulder Press Machine", category:"Machines", price:1899,
    img:"https://loremflickr.com/900/700/shoulder-press-machine,gym",
    tagline:"Targets the shoulders with a stable, guided pressing path.",
    muscles:["Shoulders","Triceps"],
    howTo:["Set the seat so the handles start level with your shoulders.","Press straight overhead without arching your lower back off the pad.","Lower under control back to the starting position.","Keep your core braced throughout to protect your spine."],
    whatYouCanDo:["Seated overhead pressing for shoulder size and strength","Single-arm pressing for imbalance correction","High-rep burnout sets after free-weight pressing"],
    tips:["Keep your back flat against the pad — arching turns it into a partial-range cheat rep.","This machine is a great option on days your lower back needs a break from standing presses.","Don't lock your elbows out hard at the top; keep a soft bend to protect the joint."],
    supplementIds:["whey-forge","creatine-forge"]
  },
  { id:"leg-press-machine", name:"Leg Press Machine", category:"Machines", price:3299,
    img:"https://loremflickr.com/900/700/leg-press,gym",
    tagline:"Builds serious leg strength without heavily loading the spine.",
    muscles:["Quads","Glutes","Hamstrings"],
    howTo:["Sit back fully, feet shoulder-width on the platform.","Release the safety catches only once your feet are set.","Lower until your knees reach roughly 90°, keeping your lower back flat on the pad.","Press through your heels, stopping just short of locking your knees out hard."],
    whatYouCanDo:["Heavy compound quad and glute loading","High-foot placement for hamstring and glute bias","Single-leg presses for imbalance correction"],
    tips:["Never fully lock your knees under heavy load — keep a soft bend at the top.","Reset the safety catches after every set; it takes two seconds and prevents accidents.","Foot placement changes the emphasis more than most people realize — try a few positions."],
    supplementIds:["creatine-forge","recovery-blend"]
  },
  { id:"hack-squat-machine", name:"Hack Squat Machine", category:"Machines", price:2899,
    img:"https://loremflickr.com/900/700/hack-squat,gym",
    tagline:"A guided squat pattern that shifts emphasis heavily onto the quads.",
    muscles:["Quads","Glutes"],
    howTo:["Set your shoulders and back flush against the pads before unlatching the safety.","Place feet slightly forward of your hips on the platform.","Lower until your thighs are roughly parallel with the platform.","Drive through your whole foot to return to the top, without locking knees out hard."],
    whatYouCanDo:["Quad-dominant squatting without spinal loading","Narrow-stance work for outer quad emphasis","High-rep burnout sets after free squats"],
    tips:["A narrower foot stance biases the quads even more; a wider stance shifts some load to glutes.","Keep your heels flat — rising onto your toes shifts stress onto the knees.","Great option on weeks your lower back needs a break from barbell squatting."],
    supplementIds:["creatine-forge","recovery-blend"]
  },
  { id:"leg-extension", name:"Leg Extension Machine", category:"Machines", price:1499,
    img:"https://loremflickr.com/900/700/leg-extension-machine,gym",
    tagline:"Isolates the quadriceps with a simple, controlled arc.",
    muscles:["Quads"],
    howTo:["Set the pad to rest just above your ankles, aligned with the machine's pivot point.","Extend your legs until nearly straight without slamming your knees at lockout.","Pause briefly at the top for peak contraction.","Lower slowly — the negative is where a lot of the muscle-building work happens."],
    whatYouCanDo:["Quad isolation work at the end of a leg day","Pre-exhaust sets before squats or leg press","Single-leg extensions for imbalance correction"],
    tips:["This is a joint-isolated move — go lighter than your ego wants and control the tempo.","Avoid a hard lockout at the top if you have any knee sensitivity.","Pair with leg curls in the same session to keep the knee joint balanced front and back."],
    supplementIds:["whey-forge","recovery-blend"]
  },
  { id:"leg-curl-machine", name:"Leg Curl Machine", category:"Machines", price:1499,
    img:"https://loremflickr.com/900/700/leg-curl-machine,gym",
    tagline:"Direct hamstring work most lower-body days skip entirely.",
    muscles:["Hamstrings"],
    howTo:["Lie face down (or sit, depending on the machine style) with the pad resting above your heels.","Curl your legs toward your glutes without lifting your hips off the pad.","Squeeze at the top of the movement for a full second.","Lower slowly under control back to a full stretch."],
    whatYouCanDo:["Lying or seated hamstring curls","Single-leg curls to fix left-right imbalances","Slow-eccentric sets for hamstring hypertrophy"],
    tips:["Hamstrings respond well to slower eccentrics — don't rush the lowering phase.","Keep hips pinned to the pad; lifting them turns the rep into a lower-back movement.","Balance this against your quad volume — a common injury pattern is overdeveloped quads, underdeveloped hamstrings."],
    supplementIds:["whey-forge","recovery-blend"]
  },
  { id:"hip-thrust-machine", name:"Hip Thrust Machine", category:"Machines", price:1999,
    img:"https://loremflickr.com/900/700/hip-thrust,gym",
    tagline:"The most efficient machine in the building for pure glute strength.",
    muscles:["Glutes","Hamstrings"],
    howTo:["Position your upper back against the pad with the load bar over your hips.","Drive through your heels, extending your hips until your torso is in line with your thighs.","Squeeze the glutes hard at the top for a full second.","Lower under control until your hips are just short of the floor/start position."],
    whatYouCanDo:["Heavy hip thrusts for glute strength and size","Single-leg hip thrusts for unilateral glute work","Pause reps at the top for extra time under tension"],
    tips:["Tuck your chin slightly and keep your gaze neutral — hyperextending your neck strains it under load.","Drive through your heels, not your toes, to keep the emphasis on the glutes.","This is one of the few machines where going heavy and slow both pay off — don't rush the rep."],
    supplementIds:["creatine-forge","whey-forge"]
  },
  { id:"calf-raise-machine", name:"Calf Raise Machine", category:"Machines", price:1299,
    img:"https://loremflickr.com/900/700/calf-raise-machine,gym",
    tagline:"Builds calf size and strength with a full stretch-to-contraction range.",
    muscles:["Calves"],
    howTo:["Position the balls of your feet on the platform edge, heels hanging off.","Lower your heels for a full stretch at the bottom.","Rise as high onto your toes as possible, pausing for a squeeze.","Control the descent — don't just drop back down."],
    whatYouCanDo:["Standing calf raises for the gastrocnemius","Seated calf raise variation (if available) for the soleus","High-rep, slow-tempo sets for calf hypertrophy"],
    tips:["Calves respond well to higher rep ranges (12-20+) and a full stretch at the bottom.","Both a straight-knee and bent-knee variation matter — they hit different calf muscles.","Consistency matters more than heavy loading here — train them at least twice a week."],
    supplementIds:["whey-forge","electro-fuel"]
  },
  { id:"assisted-pullup-dip", name:"Assisted Pull-Up / Dip Machine", category:"Machines", price:2199,
    img:"https://loremflickr.com/900/700/assisted-pullup-machine,gym",
    tagline:"Builds toward a full bodyweight pull-up or dip with adjustable support.",
    muscles:["Back","Chest","Triceps","Biceps"],
    howTo:["Select an assistance weight — more weight on the stack means more help, less means harder.","Kneel or stand on the platform and grip the handles for your chosen exercise.","Perform full pull-ups or dips through a complete range of motion.","Reduce the assistance weight gradually over weeks as you get stronger."],
    whatYouCanDo:["Assisted pull-ups building toward an unassisted rep","Assisted chin-ups and neutral-grip pull-ups","Assisted dips for chest and triceps"],
    tips:["Progress by reducing assistance in small increments, not large jumps — consistency beats big leaps.","Full range of motion with more assistance beats partial reps with less.","Once you can do 8–10 unassisted reps, this machine has done its job — move to bodyweight."],
    supplementIds:["whey-forge","creatine-forge"]
  },
  { id:"pullup-bar", name:"Pull-Up Bar", category:"Bodyweight & Bars", price:179,
    img:"https://loremflickr.com/900/700/pull-up-bar,gym",
    tagline:"Simple, brutal, and effective upper-body pulling strength.",
    muscles:["Back","Biceps","Grip"],
    howTo:["Grip the bar slightly wider than shoulder width, palms facing away for a standard pull-up.","Start from a dead hang with arms fully extended.","Pull your chin above the bar, leading with your chest.","Lower fully under control — don't bounce at the bottom."],
    whatYouCanDo:["Standard pull-ups and chin-ups","Wide-grip and neutral-grip variations","Dead hangs for grip and shoulder health","Hanging leg raises for core work"],
    tips:["If you can't do a full rep yet, use a resistance band looped over the bar for assistance.","Dead hangs alone, held for time, build real grip and shoulder-health benefits.","Vary your grip week to week — wide, close, and neutral all shift the emphasis slightly."],
    supplementIds:["whey-forge"]
  },
  { id:"dip-station", name:"Dip Station", category:"Bodyweight & Bars", price:299,
    img:"https://loremflickr.com/900/700/dip-station,gym",
    tagline:"Builds the chest, shoulders, and triceps with pure bodyweight loading.",
    muscles:["Chest","Shoulders","Triceps"],
    howTo:["Grip the parallel bars and support your body with arms extended.","Lean forward slightly for more chest emphasis, or stay upright for more triceps focus.","Lower until your shoulders dip just below your elbows.","Press back up to full extension without locking your elbows out hard."],
    whatYouCanDo:["Chest-focused dips (forward lean)","Triceps-focused dips (upright torso)","Weighted dips using a belt once bodyweight gets easy"],
    tips:["Stop the descent if you feel shoulder strain — going too deep is the most common dip injury cause.","Add weight via a dip belt once bodyweight reps exceed 12–15 for continued progress.","A slight forward lean shifts real emphasis onto the chest — try both angles."],
    supplementIds:["whey-forge","creatine-forge"]
  },
  { id:"ez-curl-bar", name:"EZ Curl Bar", category:"Bodyweight & Bars", price:89,
    img:"https://loremflickr.com/900/700/ez-curl-bar,gym",
    tagline:"An angled bar that takes wrist strain out of arm training.",
    muscles:["Biceps","Triceps","Forearms"],
    howTo:["Grip the angled sections of the bar — the bend naturally rotates your wrist into a more comfortable position.","Curl with elbows pinned to your sides, avoiding swinging momentum.","Squeeze at the top of the curl for a full second.","Lower slowly through a full range of motion."],
    whatYouCanDo:["Standing EZ bar curls","Skull crushers for triceps","Reverse-grip curls for forearms"],
    tips:["The angled grip is easier on the wrists than a straight bar — use it if straight-bar curls bother your joints.","Keep elbows still throughout; swinging turns the exercise into a shoulder movement.","Great option for supersetting biceps and triceps back-to-back."],
    supplementIds:["whey-forge","bcaa-charge"]
  },
  { id:"kettlebells", name:"Kettlebells", category:"Functional Training", price:459,
    img:"https://loremflickr.com/900/700/kettlebell,gym",
    tagline:"Built for power, conditioning, and functional full-body strength.",
    muscles:["Full Body","Cardio"],
    howTo:["Hinge at the hips, not the knees, to pick a kettlebell up off the floor.","Keep the bell close to your body during swings and cleans.","Drive power from your hips, not your arms, on ballistic movements like swings.","Set the bell down with control between sets, especially on heavier loads."],
    whatYouCanDo:["Kettlebell swings for hip power and conditioning","Goblet squats for a front-loaded squat pattern","Turkish get-ups for full-body stability","Cleans and snatches for explosive power"],
    tips:["Learn the hip hinge pattern with a light bell before progressing to heavy swings.","The kettlebell swing is a hip-power move, not a shoulder-raise — keep arms relatively passive.","Chalk helps a lot here since kettlebells shift and rotate in the hand more than dumbbells."],
    supplementIds:["electro-fuel","bcaa-charge"]
  },
  { id:"medicine-ball", name:"Medicine Ball", category:"Functional Training", price:69,
    img:"https://loremflickr.com/900/700/medicine-ball,gym",
    tagline:"Built for explosive power and rotational core training.",
    muscles:["Core","Full Body"],
    howTo:["Choose a weight light enough to move explosively — this is a power tool, not a max-strength tool.","Brace your core before every throw or slam.","Use your legs and hips to generate force, not just your arms.","Catch or retrieve the ball with control, resetting your stance before the next rep."],
    whatYouCanDo:["Overhead slams for explosive power","Rotational throws against a wall for core power","Chest passes for upper-body explosiveness","Weighted sit-ups holding the ball"],
    tips:["Explosiveness is the goal — moving fast with a lighter ball beats moving slow with a heavy one.","Slam balls (non-bounce) and bounce medicine balls serve different purposes — check which you have.","Great tool for finishing a session with something athletic rather than another straight set."],
    supplementIds:["pre-ignite","electro-fuel"]
  },
  { id:"battle-ropes", name:"Battle Ropes", category:"Functional Training", price:219,
    img:"https://loremflickr.com/900/700/battle-ropes,gym",
    tagline:"Brutal upper-body conditioning that also torches your grip.",
    muscles:["Shoulders","Arms","Cardio"],
    howTo:["Anchor the ropes securely to a fixed point before starting.","Take an athletic stance — knees bent, core braced.","Wave, slam, or circle the ropes with alternating or simultaneous arm movement.","Work in short, intense intervals rather than long steady sets."],
    whatYouCanDo:["Alternating waves for shoulder and cardio conditioning","Double slams for full-body power output","Lateral waves for rotational core engagement"],
    tips:["This is a conditioning tool, not a strength-building one — use short, hard intervals (20-30s).","Keep your knees soft and core tight throughout; most of the fatigue should hit your shoulders and lungs, not your lower back.","Great finisher paired with the Assault Bike or Sled Track."],
    supplementIds:["electro-fuel","pre-ignite"]
  },
  { id:"resistance-bands", name:"Resistance Bands", category:"Functional Training", price:39,
    img:"https://loremflickr.com/900/700/resistance-bands,gym",
    tagline:"Cheap, portable, and genuinely useful for both strength and mobility.",
    muscles:["Full Body"],
    howTo:["Anchor the band securely under a fixed point or door anchor for most exercises.","Choose a band tension that challenges you through the full range, not just at the stretch point.","Control both the stretch and the return — bands snapping back uncontrolled reduces the benefit.","Loop lighter bands around a barbell for assisted pull-ups or accommodating resistance."],
    whatYouCanDo:["Band-resisted pull-ups and dips","Face pulls and lateral band walks","Accommodating resistance on squats and bench press","Mobility and warm-up stretching"],
    tips:["Bands add resistance that increases through the range — great for the lockout portion of presses and squats.","Use light bands for warming up rotator cuffs and hips before heavy lifting.","Inspect bands for small tears regularly — a snapped band under tension can genuinely hurt."],
    supplementIds:["bcaa-charge"]
  },
  { id:"trx-trainer", name:"Suspension Trainer (TRX)", category:"Functional Training", price:189,
    img:"https://loremflickr.com/900/700/suspension-trainer,gym",
    tagline:"Bodyweight training that scales resistance just by changing your angle.",
    muscles:["Full Body","Core"],
    howTo:["Anchor the straps securely overhead before putting any weight into them.","Adjust strap length for your exercise — shorter for rows, longer for presses or squats.","Change your body angle relative to the anchor point to increase or decrease difficulty.","Keep your core braced throughout — most TRX movements are also core exercises."],
    whatYouCanDo:["Suspended rows for back strength","TRX chest press for a stability challenge","Pistol squat progressions using the straps for balance","Plank and fallout variations for core work"],
    tips:["A more horizontal body position makes every exercise harder — use angle, not just reps, to progress.","Check the anchor point's weight rating before going all-in on inverted rows.","Great option for hotel-room or travel workouts since it packs down small."],
    supplementIds:["bcaa-charge","electro-fuel"]
  },
  { id:"plyo-box", name:"Adjustable Plyometric Box", category:"Functional Training", price:229,
    img:"https://loremflickr.com/900/700/plyo-box,gym",
    tagline:"Built for jumps, step-ups, and explosive lower-body training.",
    muscles:["Legs","Glutes","Cardio"],
    howTo:["Start with a height you can land on with your whole foot flat and knees soft.","Swing your arms and use your hips to generate jump power, not just your knees.","Land quietly with bent knees to absorb impact — a loud landing means too much stiffness.","Step down between reps rather than jumping backward off the box."],
    whatYouCanDo:["Box jumps for explosive lower-body power","Step-ups for unilateral leg strength","Box squats to practice consistent squat depth","Lateral box step-overs for conditioning"],
    tips:["Step down, don't jump down — landing from a jump-down is where most box injuries happen.","Increase height gradually; a box jump should feel controlled, not like a maximal effort scramble.","Box squats (sitting back to lightly touch the box) are a great way to groove consistent squat depth."],
    supplementIds:["pre-ignite","electro-fuel"]
  },
  { id:"foam-roller", name:"Foam Roller", category:"Recovery", price:34,
    img:"https://loremflickr.com/900/700/foam-roller,fitness",
    tagline:"Simple self-massage tool that helps recovery and mobility between sessions.",
    muscles:["Full Body Recovery"],
    howTo:["Position the roller under the muscle group you're targeting, supporting your bodyweight with your limbs.","Roll slowly, pausing for 20–30 seconds on any particularly tight or tender spot.","Breathe normally — tensing up against the discomfort reduces the benefit.","Avoid rolling directly over joints or bony areas."],
    whatYouCanDo:["Rolling out quads, hamstrings, and calves post-workout","Upper back and lat rolling to improve overhead mobility","Pre-workout rolling as part of a warm-up routine"],
    tips:["Use it before training to improve range of motion, and after training to aid recovery.","Spend extra time on any spot that feels unusually tight, but back off if you feel sharp pain.","A daily 5–10 minute routine does more for long-term mobility than one long session a week."],
    supplementIds:["recovery-blend"]
  }
];


const SUPPLEMENTS = [
  {
    id: "whey-forge",
    name: "Forge Whey Isolate",
    category: "Protein",
    price: 54.99,
    img: "https://loremflickr.com/700/700/protein-powder,supplement",
    tagline: "25g fast-absorbing protein per scoop, under 2g of sugar.",
    servingSize: "1 scoop (32g) with 250ml water or milk",
    howTo: [
      "Shake or blend one scoop with 250–300ml of cold water or milk.",
      "Drink within 30–60 minutes after training for fastest uptake.",
      "Can also be used as a between-meal protein top-up on rest days."
    ],
    benefits: [
      "Supports muscle repair and growth after resistance training",
      "Low lactose — gentler on digestion than concentrate blends",
      "Fast-digesting whey isolate reaches muscle tissue quickly"
    ],
    tips: [
      "Pair with 3–5g of creatine post-workout for a stacked recovery shake.",
      "Don't rely on shakes alone — whole-food protein should still make up most of your daily intake.",
      "Store in a cool, dry place; humidity clumps the powder faster than anything else."
    ]
  },
  {
    id: "creatine-forge",
    name: "Forge Creatine Monohydrate",
    category: "Performance",
    price: 24.99,
    img: "https://loremflickr.com/700/700/creatine,supplement",
    tagline: "The single most researched strength supplement, unflavored.",
    servingSize: "5g daily, any time of day",
    howTo: [
      "Mix 5g into water, juice, or your protein shake — it dissolves best in warm liquid.",
      "Take it consistently every day, not just on training days.",
      "No loading phase required — a steady 5g/day saturates muscle stores within about a month."
    ],
    benefits: [
      "Increases power output on short, high-intensity efforts",
      "Supports strength and lean mass gains over a training block",
      "Well-tolerated with decades of safety research behind it"
    ],
    tips: [
      "Consistency matters more than timing — same dose, every day, is the whole strategy.",
      "Drink extra water through the day; creatine pulls water into muscle cells.",
      "Skip the loading phase unless a coach has a specific reason for it — it's not necessary for results."
    ]
  },
  {
    id: "pre-ignite",
    name: "Ignite Pre-Workout",
    category: "Pre-Workout",
    price: 39.99,
    img: "https://loremflickr.com/700/700/preworkout,supplement",
    tagline: "Clean caffeine and beta-alanine, no jittery crash.",
    servingSize: "1 scoop (10g) with 200ml water, 20–30 min pre-training",
    howTo: [
      "Mix one scoop with 200ml cold water.",
      "Drink 20–30 minutes before your session for peak effect.",
      "Start with a half-scoop if you're sensitive to caffeine or training late in the day."
    ],
    benefits: [
      "150mg caffeine per scoop for focus and energy",
      "Beta-alanine to help push through high-rep sets",
      "Citrulline malate to support blood flow and pump"
    ],
    tips: [
      "The tingling from beta-alanine is normal (paraesthesia) — it fades within 30–60 minutes.",
      "Avoid taking it within 6 hours of bedtime; caffeine has a long half-life.",
      "Cycle off for a week every 6–8 weeks to keep your caffeine tolerance in check."
    ]
  },
  {
    id: "bcaa-charge",
    name: "Charge BCAA + EAA",
    category: "Amino Acids",
    price: 34.99,
    img: "https://loremflickr.com/700/700/amino-acid,supplement",
    tagline: "Sip it through your session to keep muscles fed mid-set.",
    servingSize: "1 scoop (12g) in 500ml water, sipped during training",
    howTo: [
      "Mix one scoop into a 500ml shaker of water.",
      "Sip throughout your training session rather than downing it at once.",
      "Great alongside fasted morning training to blunt muscle breakdown."
    ],
    benefits: [
      "Full essential amino acid profile, not just the branched-chain three",
      "Useful during long or fasted training sessions",
      "Refreshing flavor makes it easy to hit daily hydration too"
    ],
    tips: [
      "If your total daily protein is already high, BCAAs are a nice-to-have, not a must-have.",
      "Great option for fasted cardio to help preserve lean mass.",
      "Keep a shaker at your desk — sipping through the day helps hit hydration goals too."
    ]
  },
  {
    id: "recovery-blend",
    name: "Forge Recovery Blend",
    category: "Recovery",
    price: 44.99,
    img: "https://loremflickr.com/700/700/supplement,capsules",
    tagline: "Tart cherry, magnesium, and ZMA for the night after leg day.",
    servingSize: "1 scoop before bed",
    howTo: [
      "Mix one scoop with water 30–60 minutes before sleep.",
      "Best used on your hardest training days or during a heavy block.",
      "Keep a consistent bedtime routine alongside it — supplements support sleep, they don't replace it."
    ],
    benefits: [
      "Magnesium supports muscle relaxation and sleep quality",
      "Tart cherry extract is linked to reduced exercise-induced soreness",
      "Zinc supports normal recovery and immune function"
    ],
    tips: [
      "This isn't a sedative — think of it as filling nutrient gaps, not knocking you out.",
      "Pair with a cool, dark room and a consistent wind-down for the biggest sleep benefit.",
      "Avoid taking with dairy — calcium can interfere with zinc absorption."
    ]
  },
  {
    id: "electro-fuel",
    name: "Electro Fuel Hydration",
    category: "Hydration",
    price: 29.99,
    img: "https://loremflickr.com/700/700/sports-drink,hydration",
    tagline: "Real electrolyte ratios for sessions that make you sweat.",
    servingSize: "1 packet per 500–750ml water",
    howTo: [
      "Empty one packet into 500–750ml of cold water and stir or shake.",
      "Drink during or after long, sweaty sessions — conditioning days, hot climates, or two-a-days.",
      "Not necessary for short, low-sweat sessions; plain water is fine there."
    ],
    benefits: [
      "Sodium, potassium, and magnesium in ratios that mirror sweat loss",
      "Helps maintain performance in long or hot-weather sessions",
      "Zero added sugar, unlike most sports drinks"
    ],
    tips: [
      "Save it for sessions over 60 minutes or heavy-sweat conditions — daily use isn't necessary for most people.",
      "Weigh yourself before and after a hard session; a big drop means you need more fluid, not just electrolytes.",
      "Great next to the Assault Bike or Sled Track for conditioning finishers."
    ]
  }
];

const ARTICLES = [
  {
    id: "progressive-overload-basics",
    title: "Progressive Overload: The Only Rule That Actually Matters",
    category: "Training",
    author: "Coach Marisol Reyes",
    date: "2026-05-14",
    readTime: "6 min read",
    img: "https://loremflickr.com/1000/600/deadlift,gym",
    excerpt: "Every program works if you keep adding stress the body has to adapt to. Here's how to apply overload without wrecking your joints.",
    body: [
      "Progressive overload is the principle that your muscles only grow or get stronger when you consistently ask them to do more than they're used to. That can mean more weight, more reps, more sets, less rest, or better range of motion — but something has to move forward.",
      "The mistake most lifters make isn't picking the wrong exercises. It's staying at the same weight for the same reps, month after month, and wondering why nothing changes. Your body is efficient — it stops adapting the moment the stimulus stops increasing.",
      "A simple way to apply this: pick a lift, log your weight and reps every session, and aim to beat last week's number by any margin — even one more rep at the same weight counts. Small, consistent wins compound over a training year far more than chasing a heavy single every few weeks.",
      "Overload also has a ceiling per session. Adding five things at once — more weight, less rest, and more reps — usually backfires as form breaks down. Change one variable at a time and let the others hold steady so you can actually tell what's working.",
      "Deload every 4–6 weeks by dropping volume or intensity for a week. This isn't losing progress — it's what lets your joints and nervous system catch up so the next block of overload actually sticks."
    ]
  },
  {
    id: "protein-timing-myths",
    title: "Protein Timing: What Actually Matters (and What's Just Marketing)",
    category: "Nutrition",
    author: "Dr. Amina Osei, RD",
    date: "2026-04-02",
    readTime: "5 min read",
    img: "https://loremflickr.com/1000/600/protein-shake",
    excerpt: "The '30-minute anabolic window' isn't the emergency it's marketed as. Here's what the research actually supports.",
    body: [
      "For years, the fitness industry sold the idea of a narrow 30-minute post-workout window where you had to get protein in or lose your gains. More recent research paints a calmer picture: what matters most is your total daily protein intake, spread reasonably across the day.",
      "That doesn't mean timing is irrelevant — eating protein within a few hours of training is still a sensible habit, especially if you train fasted. But the difference between eating a shake at minute 5 versus minute 90 after a workout is, for almost everyone, too small to matter.",
      "A more useful target: aim for roughly 1.6–2.2g of protein per kilogram of bodyweight daily, split across 3–5 meals. This does more for muscle growth than obsessing over minute-by-minute timing ever will.",
      "Where timing does matter more: very long fasted training sessions, or elderly lifters, where muscle protein synthesis responds more slowly and an earlier feeding may help. For most gym-goers eating regular meals, relax about the clock and focus on hitting your daily total."
    ]
  },
  {
    id: "delts-that-dont-quit",
    title: "Building Shoulders That Don't Quit on You",
    category: "Training",
    author: "Coach Marisol Reyes",
    date: "2026-03-20",
    readTime: "7 min read",
    img: "https://loremflickr.com/1000/600/shoulder-workout,gym",
    excerpt: "Most shoulder pain in the gym comes from ignoring two of the three deltoid heads. Here's how to train all three properly.",
    body: [
      "The deltoid has three heads — front, side, and rear — and most gym programs train only the front one, thanks to how much pressing dominates upper body day. That imbalance is one of the most common causes of nagging shoulder pain.",
      "The side delt is what actually creates shoulder width, and it responds best to lighter, higher-rep lateral raises done with strict form rather than heavy swinging reps.",
      "The rear delt is the most neglected of the three and the most protective for joint health. Face pulls, rear delt flyes, and rowing variations with a wide elbow path all target it directly.",
      "A balanced week gives each head direct attention: pressing for the front delt (which usually gets plenty of indirect work from chest day anyway), lateral raises for the side, and pulling work for the rear. Aim for a rough 1:2:2 emphasis — less direct front delt work, more side and rear."
    ]
  },
  {
    id: "sleep-and-strength",
    title: "Why Your Sleep Matters More Than Your Split",
    category: "Recovery",
    author: "Dr. Amina Osei, RD",
    date: "2026-02-11",
    readTime: "5 min read",
    img: "https://loremflickr.com/1000/600/sleep,rest",
    excerpt: "You can have a perfect program and still stall out — because recovery, not just training, is where growth happens.",
    body: [
      "Training is the stimulus; sleep is where the actual adaptation happens. During deep sleep, growth hormone release peaks and the body repairs the muscle tissue you broke down in the gym.",
      "Chronic short sleep (under 6 hours) is consistently linked to lower training performance, worse recovery, and higher perceived exertion at the same workload — meaning the same workout simply feels harder.",
      "A few practical levers: keep a consistent sleep and wake time, even on weekends. Get bright light exposure early in the day. Keep your last caffeine dose at least 8 hours before bed.",
      "If you're stuck on a plateau despite a solid program, look at your sleep log before you touch your training split. It's often the higher-leverage fix."
    ]
  },
  {
    id: "creatine-explained",
    title: "Creatine, Explained Without the Hype",
    category: "Supplements",
    author: "Dr. Amina Osei, RD",
    date: "2026-01-18",
    readTime: "4 min read",
    img: "https://loremflickr.com/1000/600/creatine,supplement",
    excerpt: "It's cheap, it's boring, and it's one of the few supplements with genuinely strong evidence behind it. Here's the honest rundown.",
    body: [
      "Creatine monohydrate helps regenerate ATP — the energy your muscles use for short, powerful efforts like a heavy squat rep or a sprint. More available ATP means slightly more reps or slightly more weight, session after session.",
      "It is not a magic muscle builder on its own. What it does is let you train marginally harder, and that marginal edge compounds into real strength and size gains over months of consistent training.",
      "Common myths worth retiring: it does not damage healthy kidneys in people without pre-existing kidney disease, it does not require a loading phase, and it does not need to be 'cycled' off periodically.",
      "The only side effect with real evidence behind it is water retention inside muscle cells — which is part of how it works, not a warning sign."
    ]
  },
  {
    id: "beginner-first-90-days",
    title: "Your First 90 Days in the Gym: A No-Nonsense Roadmap",
    category: "Training",
    author: "Coach Marisol Reyes",
    date: "2025-12-05",
    readTime: "8 min read",
    img: "https://loremflickr.com/1000/600/beginner,gym",
    excerpt: "New lifters overcomplicate everything. Here's the simple version that actually builds a base.",
    body: [
      "The first 90 days aren't about finding the 'perfect' program — they're about building the habit and learning to move well under load. A simple full-body routine, trained 3 times a week, beats an elaborate split you can't recover from or stick to.",
      "Focus on five movement patterns: a squat, a hinge, a push, a pull, and a carry or core movement. Master the bodyweight or light-load version before adding significant weight.",
      "Expect rapid early progress — this is 'newbie gains,' driven mostly by your nervous system learning the movement, not muscle growth yet. Don't mistake this fast start for your long-term rate of progress.",
      "By day 90, you should have a program you can describe in one sentence, a logbook with actual numbers in it, and a realistic sense of your recovery — that foundation is worth more than any advanced technique."
    ]
  }
];

const NUTRITIONISTS = [
  {
    id: "amina-osei",
    name: "Dr. Amina Osei",
    title: "Registered Dietitian, Sports Nutrition",
    price: 89,
    unit: "per session",
    img: "https://i.pravatar.cc/400?img=47",
    specialties: ["Muscle Gain", "Contest Prep", "PCOS-Friendly Nutrition"],
    bio: "Amina spent six years working with collegiate strength athletes before moving into private practice. She builds plans around real food and real schedules — no rigid meal plans that fall apart the first time life gets busy. Clients come to her for sustainable body recomposition and for help navigating nutrition around training blocks.",
    credentials: ["Registered Dietitian (RD)", "MSc Sports Nutrition", "CISSN Certified"],
    rating: 4.9,
    reviews: 214
  },
  {
    id: "marisol-reyes",
    name: "Coach Marisol Reyes",
    title: "Strength Coach & Nutrition Consultant",
    price: 69,
    unit: "per session",
    img: "https://i.pravatar.cc/400?img=32",
    specialties: ["Strength Athletes", "Weight Cutting", "Beginner Coaching"],
    bio: "Marisol coaches both nutrition and training together, which means your plate and your program are never fighting each other. A former competitive powerlifter, she specializes in helping strength athletes hit weight-class targets without losing bar speed.",
    credentials: ["Precision Nutrition Level 2", "USAW Sports Performance Coach"],
    rating: 4.8,
    reviews: 168
  },
  {
    id: "daniel-cho",
    name: "Daniel Cho",
    title: "Clinical Nutritionist",
    price: 99,
    unit: "per session",
    img: "https://i.pravatar.cc/400?img=13",
    specialties: ["Metabolic Health", "Diabetes-Friendly Plans", "Fat Loss"],
    bio: "Daniel works at the intersection of gym performance and metabolic health, a good fit for clients managing blood sugar, cholesterol, or blood pressure alongside a serious training goal. He's known for clear, judgment-free explanations of the 'why' behind every recommendation.",
    credentials: ["Clinical Nutritionist (CNS)", "BSc Biochemistry"],
    rating: 5.0,
    reviews: 97
  },
  {
    id: "priya-nandakumar",
    name: "Priya Nandakumar",
    title: "Plant-Based Performance Dietitian",
    price: 79,
    unit: "per session",
    img: "https://i.pravatar.cc/400?img=45",
    specialties: ["Vegan/Vegetarian Athletes", "Endurance Nutrition", "Recovery"],
    bio: "Priya proves plant-based and high-performance aren't a contradiction. She works with endurance athletes and lifters who want to train hard on a fully plant-based diet, with a focus on hitting protein and micronutrient targets without the guesswork.",
    credentials: ["Registered Dietitian (RD)", "Certified LEAP Therapist"],
    rating: 4.9,
    reviews: 152
  }
];

/* Simple slug -> object lookups, used across pages */
function findById(arr, id) { return arr.find(x => x.id === id); }
