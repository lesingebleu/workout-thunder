// =================================================================================
// SECTION 1: DATABASE AND STATE MANAGEMENT
// =================================================================================

// Exercise Database
// Exercise Database
const exerciseDB = {
  arms: [{
    name: "Bicep Curls",
    equipment: ["dumbbells", "kettlebells"],
    difficulty: 1,
    reps: 12,
    media: [{ type: "video", url: "https://lyftaweb.s3.us-east-2.amazonaws.com/GymvisualMP4/02941201.mp4" }]
  }, {
    name: "Dumbbell Press (Close Grip)",
    equipment: ["dumbbells", "mat"],
    difficulty: 2,
    reps: 12,
    media: [{ type: "video", url: "https://lyftaweb.s3.us-east-2.amazonaws.com/GymvisualMP4/17311201.mp4" }]
  }, {
    name: "Dumbbell Rotational Bench Press",
    equipment: ["dumbbells", "mat"],
    difficulty: 3,
    reps: 10,
    media: [{ type: "gif", url: "exercise-gifs/dumbbell-rotational-bench-press.gif" }]
  }, {
    name: "Dumbbell Tricep Extension",
    equipment: ["dumbbells", "plate"],
    difficulty: 2,
    reps: 12,
    media: [{ type: "video", url: "https://lyftaweb.s3.us-east-2.amazonaws.com/GymvisualMP4/04301201.mp4" }]
  }, {
    name: "Hammer Curls",
    equipment: ["dumbbells"],
    difficulty: 1,
    reps: 12,
    media: [{ type: "gif", url: "exercise-gifs/hammer-curls.gif" }]
  }, {
    name: "Kettlebell Sumo High Pull",
    equipment: ["kettlebells"],
    difficulty: 2,
    reps: 12,
    media: [{ type: "video", url: "https://lyftaweb.s3.us-east-2.amazonaws.com/GymvisualMP4/05481201.mp4" }]
  }, {
    name: "Overhead Press",
    equipment: ["dumbbells", "kettlebells", "plate"],
    difficulty: 2,
    reps: 10,
    media: [{ type: "video", url: "https://lyftaweb.s3.us-east-2.amazonaws.com/GymvisualMP4/04261201.mp4" }]
  }, {
    name: "Push-ups",
    equipment: ["bodyweight"],
    difficulty: 2,
    reps: 15,
    media: [{ type: "gif", url: "exercise-gifs/push-ups.gif" }]
  }, {
    name: "Tricep Dips",
    equipment: ["bodyweight"],
    difficulty: 2,
    reps: 12,
    media: [{ type: "gif", url: "exercise-gifs/tricep-dips.gif" }]
  }, {
    name: "Tricep Push-up",
    equipment: ["bodyweight"],
    difficulty: 2,
    reps: 12,
    media: [{ type: "gif", url: "exercise-gifs/tricep-push-up.gif" }]
  }, {
    name: "Weight Plate Front Raise",
    equipment: ["plate"],
    difficulty: 2,
    reps: 12,
    media: [{ type: "video", url: "https://lyftaweb.s3.us-east-2.amazonaws.com/GymvisualMP4/08341201.mp4" }]
  }, {
    name: "Weight Plate Hand Squeeze",
    equipment: ["plate"],
    difficulty: 1,
    reps: 15,
    media: [{ type: "gif", url: "exercise-gifs/weight-plate-hand-squeeze.gif" }]
  }, {
    name: "Weight Plate Reverse Curl",
    equipment: ["plate"],
    difficulty: 1,
    reps: 15,
    media: [{ type: "image", url: "https://weighttraining.guide/wp-content/uploads/2016/11/weight-plate-reverse-curl-resized-768x512.png" }]
  }, ],
  chest: [{
    name: "Close Push-ups",
    equipment: ["bodyweight"],
    difficulty: 3,
    reps: 12,
    media: [{ type: "gif", url: "exercise-gifs/close-push-ups.gif" }]
  }, {
    name: "Decline Push-ups",
    equipment: ["bodyweight"],
    difficulty: 3,
    reps: 15,
    media: [{ type: "gif", url: "exercise-gifs/decline-push-ups.gif" }]
  }, {
    name: "Deficit Push-ups",
    equipment: ["plate"],
    difficulty: 2,
    reps: 15
  }, {
    name: "Dumbbell Bench Press",
    equipment: ["dumbbells", "mat"],
    difficulty: 2,
    reps: 12,
    media: [{ type: "video", url: "https://lyftaweb.s3.us-east-2.amazonaws.com/GymvisualMP4/02891201.mp4" }]
  }, {
    name: "Dumbbell Bench Press (Palms in)",
    equipment: ["dumbbells", "mat"],
    difficulty: 2,
    reps: 12,
    media: [{ type: "gif", url: "https://cdn.jefit.com/assets/img/exercises/gifs/1064.gif" }]
  }, {
    name: "Dumbbell Fly",
    equipment: ["dumbbells", "mat"],
    difficulty: 2,
    reps: 12,
    media: [{ type: "video", url: "https://lyftaweb.s3.us-east-2.amazonaws.com/GymvisualMP4/03081201.mp4" }]
  }, {
    name: "Dumbbell Lying on Floor Chest Press",
    equipment: ["dumbbells", "mat"],
    difficulty: 2,
    reps: 12,
    media: [{ type: "video", url: "https://lyftaweb.s3.us-east-2.amazonaws.com/GymvisualMP4/36681201.mp4" }]
  }, {
    name: "Dumbbell Squeeze Bench Press",
    equipment: ["dumbbells", "mat"],
    difficulty: 3,
    reps: 10,
    media: [{ type: "video", url: "https://lyftaweb.s3.us-east-2.amazonaws.com/GymvisualMP4/36811201.mp4" }]
  }, {
    name: "Incline Push-ups",
    equipment: ["bodyweight"],
    difficulty: 2,
    reps: 15,
    media: [{ type: "gif", url: "exercise-gifs/incline-push-ups.gif" }]
  }, {
    name: "Kettlebell Lying on Floor Chest Press",
    equipment: ["kettlebells", "mat"],
    difficulty: 2,
    reps: 12,
    media: [{ type: "gif", url: "exercise-gifs/kettlebell-lying-on-floor-chest-press.gif" }]
  }, {
    name: "Lying Hammer Press",
    equipment: ["dumbbells", "mat"],
    difficulty: 2,
    reps: 12,
    media: [{ type: "video", url: "https://lyftaweb.s3.us-east-2.amazonaws.com/GymvisualMP4/11771201.mp4" }]
  }, {
    name: "Plate Lying on Floor Chest Press",
    equipment: ["plate", "mat"],
    difficulty: 2,
    reps: 15
  }, {
    name: "Plate Pinch Press",
    equipment: ["plate"],
    difficulty: 2,
    reps: 15
  }, {
    name: "Push-ups",
    equipment: ["bodyweight"],
    difficulty: 2,
    reps: 15,
    media: [{ type: "gif", url: "exercise-gifs/push-ups.gif" }]
  }, {
    name: "Single-leg Push-ups",
    equipment: ["bodyweight"],
    difficulty: 3,
    reps: 10
  }, {
    name: "Spider Push-ups",
    equipment: ["bodyweight"],
    difficulty: 2,
    reps: 12,
    media: [{ type: "gif", url: "exercise-gifs/spider-push-ups.gif" }]
  }, {
    name: "Wide Push-ups",
    equipment: ["bodyweight"],
    difficulty: 1,
    reps: 20,
    media: [{ type: "gif", url: "exercise-gifs/wide-push-ups.gif" }]
  }, ],
  back: [{
    name: "Bent Over Rows",
    equipment: ["dumbbells", "kettlebells"],
    difficulty: 2,
    reps: 12,
    media: [
      { type: "video", url: "https://lyftaweb.s3.us-east-2.amazonaws.com/GymvisualMP4/24821201.mp4" },
      { type: "video", url: "https://lyftaweb.s3.us-east-2.amazonaws.com/GymvisualMP4/38601201.mp4" }
    ]
  }, {
    name: "Dumbbell Bent-Over Row (Palms in)",
    equipment: ["dumbbells"],
    difficulty: 2,
    reps: 12,
    media: [{ type: "gif", url: "exercise-gifs/dumbbell-bent-over-row-palms-in.gif" }]
  }, {
    name: "Dumbbell Deadlift",
    equipment: ["dumbbells"],
    difficulty: 3,
    reps: 10,
    media: [{ type: "video", url: "https://lyftaweb.s3.us-east-2.amazonaws.com/GymvisualMP4/03001201.mp4" }]
  }, {
    name: "Reverse Flyes",
    equipment: ["dumbbells"],
    difficulty: 2,
    reps: 15,
    media: [{ type: "gif", url: "exercise-gifs/reverse-flyes.gif" }]
  }, {
    name: "Superman",
    equipment: ["bodyweight"],
    difficulty: 1,
    reps: 15,
    media: [{ type: "image", url: "exercise-gifs/superman-1.jpg" }, { type: "image", url: "exercise-gifs/superman-2.jpg" }]
  }, {
    name: "Weighted Plate Shrug",
    equipment: ["plate"],
    difficulty: 1,
    reps: 15,
    media: [{ type: "gif", url: "exercise-gifs/weighted-plate-shrug.gif" }]
  }, ],
  abs: [{
    name: "Alternating Heel Touch",
    equipment: ["bodyweight"],
    difficulty: 1,
    reps: 20,
    media: [{ type: "gif", url: "exercise-gifs/alternating-heel-touch.gif" }]
  }, {
    name: "Bicycle Crunches",
    equipment: ["bodyweight"],
    difficulty: 2,
    reps: 20,
    media: [{ type: "image", url: "exercise-gifs/air-bike-1.jpg" }, { type: "image", url: "exercise-gifs/air-bike-2.jpg" }]
  }, {
    name: "Cross Body Crunch",
    equipment: ["bodyweight"],
    difficulty: 2,
    reps: 20,
    media: [{ type: "gif", url: "exercise-gifs/cross-body-crunch.gif" }]
  }, {
    name: "Crunch Reach Through the Leg",
    equipment: ["bodyweight"],
    difficulty: 2,
    reps: 15
  }, {
    name: "Crunches",
    equipment: ["bodyweight", "plate"],
    difficulty: 1,
    reps: 25,
    media: [{ type: "gif", url: "exercise-gifs/crunches.gif" }]
  }, {
    name: "Crucifix",
    equipment: ["bodyweight"],
    difficulty: 3,
    reps: 15
  }, {
    name: "Flutter Kicks",
    equipment: ["bodyweight"],
    difficulty: 2,
    reps: 30,
    media: [{ type: "gif", url: "exercise-gifs/flutter-kicks.gif" }]
  }, {
    name: "Frog Sit-Up",
    equipment: ["bodyweight"],
    difficulty: 2,
    reps: 15,
    media: [{ type: "gif", url: "exercise-gifs/frog-sit-up.gif" }]
  }, {
    name: "High to Low Plank",
    equipment: ["bodyweight"],
    difficulty: 2,
    reps: 12,
    media: [{ type: "image", url: "https://runningdownadream23.com/wp-content/uploads/2013/06/screen-shot-2013-06-23-at-12-01-13-pm.png" }]
  }, {
    name: "Knee to Elbow Plank",
    equipment: ["bodyweight"],
    difficulty: 2,
    reps: 20
  }, {
    name: "Laying Hip Raises",
    equipment: ["bodyweight"],
    difficulty: 2,
    reps: 15,
    media: [{ type: "gif", url: "exercise-gifs/laying-hip-raises.gif" }]
  }, {
    name: "Leg Flutters",
    equipment: ["bodyweight"],
    difficulty: 1,
    reps: 30,
    media: [{ type: "video", url: "https://lyftaweb.s3.us-east-2.amazonaws.com/GymvisualMP4/12441201.mp4" }]
  }, {
    name: "Leg Raises",
    equipment: ["bodyweight"],
    difficulty: 2,
    reps: 15,
    media: [{ type: "gif", url: "exercise-gifs/leg-raises.gif" }]
  }, {
    name: "Plank",
    equipment: ["bodyweight"],
    difficulty: 1,
    reps: 60,
    media: [{ type: "image", url: "exercise-gifs/plank-1.jpg" }, { type: "image", url: "exercise-gifs/plank-2.jpg" }]
  }, {
    name: "Reach Up",
    equipment: ["bodyweight"],
    difficulty: 1,
    reps: 20
  }, {
    name: "Reverse Crunch",
    equipment: ["bodyweight"],
    difficulty: 2,
    reps: 15,
    media: [{ type: "gif", url: "exercise-gifs/reverse-crunch.gif" }]
  }, {
    name: "Russian Twists",
    equipment: ["bodyweight", "plate", "kettlebell", "dumbbell"],
    difficulty: 2,
    reps: 20,
    media: [{ type: "gif", url: "exercise-gifs/russian-twists.gif" }]
  }, {
    name: "Seated In & Outs",
    equipment: ["bodyweight"],
    difficulty: 2,
    reps: 20,
    media: [{ type: "image", url: "exercise-gifs/seated-leg-tucks-1.jpg" }, { type: "image", url: "exercise-gifs/seated-leg-tucks-2.jpg" }]
  }, {
    name: "Side Bend",
    equipment: ["plate", "dumbbell", "kettlebell"],
    difficulty: 1,
    reps: 15,
    media: [{ type: "gif", url: "exercise-gifs/side-bend.gif" }]
  }, {
    name: "Side Bridge (L)",
    equipment: ["bodyweight"],
    difficulty: 2,
    reps: 15,
    media: [{ type: "gif", url: "exercise-gifs/side-bridge.gif" }]
  }, {
    name: "Side Bridge (R)",
    equipment: ["bodyweight"],
    difficulty: 2,
    reps: 15,
    media: [{ type: "gif", url: "exercise-gifs/side-bridge.gif" }]
  }, {
    name: "Side Plank (L)",
    equipment: ["bodyweight"],
    difficulty: 2,
    reps: 45,
    media: [{ type: "image", url: "exercise-gifs/side-bridge-1.jpg" }, { type: "image", url: "exercise-gifs/side-bridge-2.jpg" }]
  }, {
    name: "Side Plank (R)",
    equipment: ["bodyweight"],
    difficulty: 2,
    reps: 45,
    media: [{ type: "image", url: "exercise-gifs/side-bridge-1.jpg" }, { type: "image", url: "exercise-gifs/side-bridge-2.jpg" }]
  }, {
    name: "Side Plank Reach Through (L)",
    equipment: ["bodyweight"],
    difficulty: 3,
    reps: 12
  }, {
    name: "Side Plank Reach Through (R)",
    equipment: ["bodyweight"],
    difficulty: 3,
    reps: 12
  }, {
    name: "Sit-up",
    equipment: ["bodyweight"],
    difficulty: 1,
    reps: 20,
    media: [{ type: "gif", url: "exercise-gifs/sit-up.gif" }]
  }, {
    name: "Weighted Crunches",
    equipment: ["kettlebells", "plate", "dumbbell"],
    difficulty: 2,
    reps: 15,
    media: [{ type: "gif", url: "exercise-gifs/weighted-crunches.gif" }]
  }, {
    name: "Weighted Russian Twists",
    equipment: ["plate", "kettlebell", "dumbbell"],
    difficulty: 3,
    reps: 20,
    media: [{ type: "gif", url: "exercise-gifs/weighted-russian-twists.gif" }]
  }, ],
  legs: [{
    name: "Calf Raises",
    equipment: ["bodyweight", "dumbbells", "plate"],
    difficulty: 1,
    reps: 25,
    media: [{ type: "gif", url: "exercise-gifs/calf-raises.gif" }]
  }, {
    name: "Dumbbell Calf Raise (L)",
    equipment: ["dumbbells"],
    difficulty: 1,
    reps: 15,
    media: [{ type: "gif", url: "exercise-gifs/dumbbell-calf-raise.gif" }]
  }, {
    name: "Dumbbell Calf Raise (R)",
    equipment: ["dumbbells"],
    difficulty: 1,
    reps: 15,
    media: [{ type: "gif", url: "exercise-gifs/dumbbell-calf-raise.gif" }]
  }, {
    name: "Dumbbell Lunge (L)",
    equipment: ["dumbbells"],
    difficulty: 2,
    reps: 12,
    media: [{ type: "gif", url: "exercise-gifs/dumbbell-lunge.gif" }]
  }, {
    name: "Dumbbell Lunge (R)",
    equipment: ["dumbbells"],
    difficulty: 2,
    reps: 12,
    media: [{ type: "gif", url: "exercise-gifs/dumbbell-lunge.gif" }]
  }, {
    name: "Dumbbell Plie Squat",
    equipment: ["dumbbells"],
    difficulty: 2,
    reps: 15,
    media: [{ type: "image", url: "exercise-gifs/plie-dumbbell-squat-1.jpg" }, { type: "image", url: "exercise-gifs/plie-dumbbell-squat-2.jpg" }]
  }, {
    name: "Dumbbell Reverse Lunge (L)",
    equipment: ["dumbbells"],
    difficulty: 2,
    reps: 12,
    media: [{ type: "gif", url: "exercise-gifs/dumbbell-reverse-lunge.gif" }]
  }, {
    name: "Dumbbell Reverse Lunge (R)",
    equipment: ["dumbbells"],
    difficulty: 2,
    reps: 12,
    media: [{ type: "gif", url: "exercise-gifs/dumbbell-reverse-lunge.gif" }]
  }, {
    name: "Dumbbell Squat",
    equipment: ["dumbbells"],
    difficulty: 2,
    reps: 15,
    media: [{ type: "gif", url: "exercise-gifs/dumbbell-squat.gif" }]
  }, {
    name: "Dumbbell Squat to Shoulder Press",
    equipment: ["dumbbells"],
    difficulty: 3,
    reps: 12,
    media: [{ type: "image", url: "exercise-gifs/kettlebell-thruster-1.jpg" }, { type: "image", url: "exercise-gifs/kettlebell-thruster-2.jpg" }]
  }, {
    name: "Glute Bridge March",
    equipment: ["bodyweight"],
    difficulty: 1,
    reps: 20,
    media: [{ type: "gif", url: "exercise-gifs/glute-bridge-march.gif" }]
  }, {
    name: "Glute Bridges",
    equipment: ["bodyweight", "plate"],
    difficulty: 1,
    reps: 20,
    media: [{ type: "gif", url: "exercise-gifs/glute-bridges.gif" }]
  }, {
    name: "Kettlebell Goblet Squat",
    equipment: ["kettlebells"],
    difficulty: 2,
    reps: 15,
    media: [{ type: "gif", url: "exercise-gifs/kettlebell-goblet-squat.gif" }]
  }, {
    name: "Kettlebell Swings",
    equipment: ["kettlebells"],
    difficulty: 3,
    reps: 15,
    media: [{ type: "gif", url: "exercise-gifs/kettlebell-swings.gif" }]
  }, {
    name: "Lunges (L)",
    equipment: ["bodyweight", "dumbbells", "kettlebells", "plate"],
    difficulty: 2,
    reps: 12,
    media: [{ type: "gif", url: "exercise-gifs/lunges.gif" }]
  }, {
    name: "Lunges (R)",
    equipment: ["bodyweight", "dumbbells", "kettlebells", "plate"],
    difficulty: 2,
    reps: 12,
    media: [{ type: "gif", url: "exercise-gifs/lunges.gif" }]
  }, {
    name: "Single-leg Calf Raises (L)",
    equipment: ["bodyweight"],
    difficulty: 2,
    reps: 15,
    media: [{ type: "gif", url: "exercise-gifs/single-leg-calf-raises.gif" }]
  }, {
    name: "Single-leg Calf Raises (R)",
    equipment: ["bodyweight"],
    difficulty: 2,
    reps: 15,
    media: [{ type: "gif", url: "exercise-gifs/single-leg-calf-raises.gif" }]
  }, {
    name: "Squats",
    equipment: ["bodyweight", "kettlebells", "dumbbells"],
    difficulty: 2,
    reps: 20,
    media: [{ type: "image", url: "exercise-gifs/bodyweight-squat-1.jpg" }, { type: "image", url: "exercise-gifs/bodyweight-squat-2.jpg" }]
  }, ],
};

const displayOrder = ["arms", "chest", "back", "abs", "legs"];

// Background Image System
const bgImages = {
  air: {
    a: [],
    ag: [],
  },
  ground: {
    g: [],
    gg: [],
  },
  displayedImages: {
    air: new Set(),
    ground: new Set(),
  },
};

let selectedImages = {
  airImage: null,
  groundImage: null,
  defaultImage: null,
};

// User State
const userState = {
  equipment: JSON.parse(localStorage.getItem("userEquipment")) || ["bodyweight"],
  battleType: "air",
  currentWorkout: JSON.parse(localStorage.getItem("currentWorkout")) || {
    exercises: {
      arms: [],
      chest: [],
      back: [],
      abs: [],
      legs: []
    }
  },
  weakMode: JSON.parse(localStorage.getItem("weakMode")) || {},
  lastTotalAssignedCount: 0,
  currentMuscleIndex: parseInt(localStorage.getItem("currentMuscleIndex")) || 0,
  completedWorkout: JSON.parse(localStorage.getItem("completedWorkout")) || false,
  lastCompletedCycleIndex: parseInt(localStorage.getItem("lastCompletedCycleIndex")) || 0,
  phraseMode: JSON.parse(localStorage.getItem("phraseMode")) || {
    air: "default",
    ground: "default"
  },
  collapsedGroups: JSON.parse(localStorage.getItem("collapsedGroups")) || {},
  indexBeforeLastAddition: parseInt(localStorage.getItem("indexBeforeLastAddition")) || 0,
  exerciseIndexes: JSON.parse(localStorage.getItem("exerciseIndexes")) || {
    arms: 0,
    chest: 0,
    back: 0,
    abs: 0,
    legs: 0
  },
};


// =================================================================================
// SECTION 2: DOM ELEMENT SELECTORS
// =================================================================================

const phraseToggleBtn = document.getElementById("phraseToggleBtn");
const deathCountInput = document.getElementById("deathCount");
const generateBtn = document.getElementById("generateBtn");
const addOneBtn = document.getElementById("addOneBtn");
const exercisesListEl = document.getElementById("exercisesList");
const deathTextEl = document.getElementById("deathText");
const deathTextEndEl = document.getElementById("deathTextEnd");
const airBattlesCheckbox = document.getElementById("airBattles");
const groundBattlesCheckbox = document.getElementById("groundBattles");
const workDoneBtn = document.getElementById("workDoneBtn");
const workoutDisplay = document.getElementById("workoutDisplay");
const toggleAllBtn = document.getElementById("toggleAllBtn");
const clearWorkoutBtn = document.getElementById("clearWorkoutBtn");
const completeAllBtn = document.getElementById("completeAllBtn");
const sessionSummaryContentEl = document.getElementById("sessionSummaryContent");
const spamWarningEl = document.querySelector(".spam-warning");
const numberWarningEl = document.querySelector(".number-warning");
const equipmentCheckboxes = document.querySelectorAll('.equipment-options input[type="checkbox"]');
const clearCacheLink = document.getElementById("clearCacheLink");
const customConfirmModal = document.getElementById('customConfirmModal');
const customConfirmMessage = document.getElementById('customConfirmMessage');
const customConfirmOkBtn = document.getElementById('customConfirmOkBtn');
const customConfirmCancelBtn = document.getElementById('customConfirmCancelBtn');
const wtToggle = document.getElementById("wtBackgroundToggle");
const backToTopBtn = document.getElementById("backToTopBtn");

let confirmModalOnOk = null;
let confirmModalOnCancel = null;
let lastGenerateClick = 0;


// =================================================================================
// SECTION 3: UTILITY AND CORE FUNCTIONS
// =================================================================================

// --- Background Image Functions ---

// Background images by type and country. Files live in ./images/<type>/<country>/
// To add an image: upload it to the right folder and add its filename here.
const bgManifest = {
  air: {
    britain: ["a1.png", "a11.png"],
    china: ["a13.png"],
    france: ["a7.png", "a12.png"],
    general: ["ag1.png", "ag3.png", "ag5.png", "ag6.png"],
    germany: ["a9.png"],
    italy: ["a15.png", "a17.png"],
    japan: ["a5.png", "a10.png"],
    sweden: ["a6.png"],
    usa: ["a2.png", "a4.png", "a8.png", "a14.png", "a19.png"],
    "ussr-russia": ["a3.png", "a16.png", "a18.png", "a20.png", "ag2.png", "ag4.png"],
  },
  ground: {
    britain: ["g4.jpg", "g16.png"],
    china: ["g11.png"],
    france: ["g8.png", "g13.png"],
    general: ["gg2.png"],
    germany: ["g3.png", "g7.png", "g19.png"],
    italy: ["g17.png"],
    japan: ["g2.png", "g14.png"],
    sweden: ["g5.png"],
    usa: ["g6.png", "g10.png"],
    "ussr-russia": ["g1.png", "g9.png", "g12.png", "g15.png", "gg1.png"],
  },
};

const bgCountryNames = {
  "britain": "Britain",
  "china": "China",
  "france": "France",
  "general": "General",
  "germany": "Germany",
  "italy": "Italy",
  "japan": "Japan",
  "sweden": "Sweden",
  "usa": "USA",
  "ussr-russia": "USSR / Russia"
};

const bgCountryFlags = {
  britain: "gb", china: "cn", france: "fr", germany: "de", italy: "it",
  japan: "jp", sweden: "se", usa: "us", "ussr-russia": "su",
};

const bgIconRandom = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/></svg>';
const bgIconGeneral = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/></svg>';

function setBgCountry(country) {
  userState.bgCountry = country;
  localStorage.setItem("bgCountry", country);
  document.querySelectorAll("#countryGrid .country-btn").forEach((btn) => {
    btn.classList.toggle("selected", btn.dataset.country === country);
  });
}

function initBackgrounds() {
  const grid = document.getElementById("countryGrid");
  if (!grid) return;
  const countries = new Set();
  Object.values(bgManifest).forEach((byCountry) => Object.keys(byCountry).forEach((c) => countries.add(c)));
  const items = [{ id: "all", label: "Random", icon: bgIconRandom }];
  if (countries.has("general")) items.push({ id: "general", label: "General", icon: bgIconGeneral });
  [...countries].filter((c) => c !== "general").sort((x, y) => (bgCountryNames[x] || x).localeCompare(bgCountryNames[y] || y)).forEach((c) => {
    items.push({ id: c, label: bgCountryNames[c] || c, icon: `<img src="./images/others/flags/${bgCountryFlags[c] || "un"}.svg" alt="">` });
  });
  grid.innerHTML = items.map((it) =>
    `<button type="button" class="country-btn" data-country="${it.id}"><span class="country-icon">${it.icon}</span><span class="country-label">${it.label}</span></button>`
  ).join("");
  const saved = localStorage.getItem("bgCountry") || "all";
  setBgCountry(items.some((it) => it.id === saved) ? saved : "all");
  grid.addEventListener("click", (e) => {
    const btn = e.target.closest(".country-btn");
    if (!btn) return;
    setBgCountry(btn.dataset.country);
    selectedImages.airImage = null;
    selectedImages.groundImage = null;
    updateBackground();
  });
}

function getBackgroundPool(type) {
  const groups = bgManifest[type] || {};
  const country = userState.bgCountry || "all";
  const list = country !== "all" && groups[country] ? [country] : Object.keys(groups);
  return list.flatMap((c) => groups[c].map((f) => `./images/${type}/${c}/${f}`));
}

function selectRandomImage(images, type) {
  const selected = images[Math.floor(Math.random() * images.length)];
  bgImages.displayedImages[type].add(selected);
  return selected;
}

function getRandomBackground(type) {
  try {
    const pool = getBackgroundPool(type);
    if (pool.length === 0) return "./images/others/default.jpg";
    let fresh = pool.filter((img) => !bgImages.displayedImages[type].has(img));
    if (fresh.length === 0) {
      bgImages.displayedImages[type].clear();
      fresh = pool;
    }
    return selectRandomImage(fresh, type);
  } catch (error) {
    console.error("Error selecting " + type + " image:", error);
    return "./images/others/default.jpg";
  }
}

function getRandomAirImage() { return getRandomBackground("air"); }
function getRandomGroundImage() { return getRandomBackground("ground"); }

function selectInitialBackgrounds() {
  try {
    if (!selectedImages.airImage) {
      selectedImages.airImage = getRandomAirImage();
    }
    if (!selectedImages.groundImage) {
      selectedImages.groundImage = getRandomGroundImage();
    }
    if (!selectedImages.defaultImage) {
      const defaultImages = ["./images/non-wt/img1.jpg", "./images/non-wt/img2.jpg", "./images/non-wt/img3.jpg", ];
      selectedImages.defaultImage = defaultImages[Math.floor(Math.random() * defaultImages.length)];
    }
    return selectedImages;
  } catch (error) {
    console.error("Error selecting initial backgrounds:", error);
    return {
      airImage: "./images/others/default.jpg",
      groundImage: "./images/others/default.jpg",
      defaultImage: "./images/others/default.jpg"
    };
  }
}

function updateBackground(specificImage = null) {
  try {
    const bgImage = document.getElementById("bgImage");
    const footerOptions = document.querySelector(".footer-options");
    if (!bgImage || !footerOptions) {
      console.error("Background image or footer options element not found");
      return;
    }

    userState.useWTBackgrounds = userState.useWTBackgrounds ?? JSON.parse(localStorage.getItem("useWTBackgrounds")) ?? false;
    userState.battleType = userState.battleType ?? localStorage.getItem("battleType") ?? "air";
    const {
      airImage,
      groundImage,
      defaultImage
    } = selectInitialBackgrounds();
    let imagePath;

    if (specificImage) {
      imagePath = specificImage;
    } else if (!userState.useWTBackgrounds) {
      imagePath = defaultImage;
      footerOptions.classList.remove("light-footer");
    } else {
      imagePath = userState.battleType === "air" ? airImage : groundImage;
      footerOptions.classList.add("light-footer");
    }

    if (!imagePath) {
      imagePath = defaultImage || "./images/others/default.jpg";
    }

    const img = new Image();
    img.onload = () => {
      bgImage.src = imagePath;
    };
    img.onerror = () => {
      console.error(`Failed to load image: ${imagePath}`);
      bgImage.src = "./images/others/default.jpg";
    };
    img.src = imagePath;
  } catch (error) {
    console.error("Error updating background:", error);
    const bgImage = document.getElementById("bgImage");
    if (bgImage) {
      bgImage.src = "./images/others/default.jpg";
    }
  }
}

// --- General Utility Functions ---

function generateUniqueId() {
  return `ex-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
}

function getTotalAssignedExercises() {
  let count = 0;
  if (userState.currentWorkout && userState.currentWorkout.exercises) {
    for (const muscle of displayOrder) {
      count += userState.currentWorkout.exercises[muscle]?.length || 0;
    }
  }
  return count;
}

function updateDeathText() {
  const battleType = userState.battleType;
  const phraseMode = userState.phraseMode[battleType] || "default";

  if (battleType === "air") {
    deathTextEl.textContent = phraseMode === "default" ? "I died" : "I lost";
    deathTextEndEl.textContent = phraseMode === "default" ? "times without getting any kills." : "matches.";
  } else {
    deathTextEl.textContent = phraseMode === "default" ? "I lost" : "I died";
    deathTextEndEl.textContent = phraseMode === "default" ? "matches." : "times.";
  }
}

function showCustomConfirm(message, onOkCallback, onCancelCallback) {
  customConfirmMessage.textContent = message;
  confirmModalOnOk = onOkCallback;
  confirmModalOnCancel = onCancelCallback;
  customConfirmModal.classList.add('visible');
}

// --- Core Application Logic ---

function clearAllWorkouts() {
  // Reverte o ponteiro da rotação PRINCIPAL para o estado antes da última adição
  userState.currentMuscleIndex = userState.indexBeforeLastAddition;
  localStorage.setItem("currentMuscleIndex", userState.currentMuscleIndex.toString());

  // Limpa a lista de exercícios e outros estados da sessão
  userState.currentWorkout = {
    exercises: {
      arms: [],
      chest: [],
      back: [],
      abs: [],
      legs: []
    },
  };
  userState.lastTotalAssignedCount = 0;
  userState.weakMode = {};
  userState.collapsedGroups = {};
  userState.completedWorkout = false;

  // Reinicia a rotação INTERNA de cada músculo para a próxima vez
  userState.exerciseIndexes = {
    arms: 0,
    chest: 0,
    back: 0,
    abs: 0,
    legs: 0
  };

  // Reseta o valor do input na tela
  deathCountInput.value = "1";

  // Salva as alterações
  localStorage.setItem("currentWorkout", JSON.stringify(userState.currentWorkout));
  localStorage.removeItem("weakMode");
  localStorage.removeItem("collapsedGroups");
  localStorage.removeItem("completedWorkout");
  localStorage.removeItem("exerciseIndexes");

  // Limpa a interface gráfica
  sessionSummaryContentEl.style.display = "none";
  workoutDisplay.classList.remove("showing-summary");
  workoutDisplay.style.display = "none";
  exercisesListEl.innerHTML = "";
  workDoneBtn.disabled = true;
  workDoneBtn.classList.remove("completed");

  if (toggleAllBtn) {
    toggleAllBtn.textContent = "Collapse All";
  }
  updateProgressBar();
}

function generateAdditionalExercises(countToAdd) {
  if (countToAdd <= 0) return;

  if (!userState.currentWorkout.exercises) {
    userState.currentWorkout.exercises = {
      arms: [],
      chest: [],
      back: [],
      abs: [],
      legs: []
    };
  }

  let mainCycleIndex = userState.currentMuscleIndex;
  let addedCount = 0;

  while (addedCount < countToAdd) {
    const muscle = displayOrder[mainCycleIndex % displayOrder.length];
    const availableExercises = (exerciseDB[muscle] || []).filter((ex) =>
      ex.equipment.some((e) => userState.equipment.includes(e))
    );

    if (availableExercises.length > 0) {
      let exercisePointer = userState.exerciseIndexes[muscle] || 0;
      const data = availableExercises[exercisePointer % availableExercises.length];

      if (!userState.currentWorkout.exercises[muscle]) {
        userState.currentWorkout.exercises[muscle] = [];
      }
      userState.currentWorkout.exercises[muscle].push({
        ...data,
        id: generateUniqueId(),
        reps: data.reps || 12,
        completed: false,
      });

      userState.exerciseIndexes[muscle] = exercisePointer + 1;
      addedCount++;
    } else {
      console.warn(`No available exercises for ${muscle} with current equipment. Skipping this cycle.`);
    }
    mainCycleIndex++;
  }

  userState.currentMuscleIndex = mainCycleIndex;
  userState.lastTotalAssignedCount = getTotalAssignedExercises();
  userState.completedWorkout = false;

  localStorage.setItem("currentWorkout", JSON.stringify(userState.currentWorkout));
  localStorage.setItem("currentMuscleIndex", userState.currentMuscleIndex.toString());
  localStorage.setItem("exerciseIndexes", JSON.stringify(userState.exerciseIndexes));
  localStorage.setItem("completedWorkout", "false");

  renderExercises();
}

function removeExcessExercises(countToRemove) {
  if (countToRemove <= 0 || !userState.currentWorkout.exercises) return;

  let removedCount = 0;
  let currentTotal = getTotalAssignedExercises();
  let cycleIndex = userState.currentMuscleIndex - 1;

  while (removedCount < countToRemove && currentTotal > 0) {
    const muscleIndex = ((cycleIndex % displayOrder.length) + displayOrder.length) % displayOrder.length;
    const muscle = displayOrder[muscleIndex];
    const exercises = userState.currentWorkout.exercises[muscle];

    if (exercises && exercises.length > 0) {
      let removedFromThisMuscle = false;
      for (let i = exercises.length - 1; i >= 0; i--) {
        if (!exercises[i].completed) {
          const removedEx = exercises.splice(i, 1)[0];
          if (userState.weakMode[removedEx.id]) {
            delete userState.weakMode[removedEx.id];
          }
          removedFromThisMuscle = true;
          break;
        }
      }
      if (!removedFromThisMuscle) {
        const removedEx = exercises.pop();
        if (userState.weakMode[removedEx.id]) {
          delete userState.weakMode[removedEx.id];
        }
      }

      if (userState.exerciseIndexes[muscle] > 0) {
        userState.exerciseIndexes[muscle]--;
      }

      removedCount++;
      currentTotal--;
    }
    cycleIndex--;
  }

  userState.currentMuscleIndex = Math.max(0, userState.currentMuscleIndex - removedCount);
  userState.lastTotalAssignedCount = currentTotal;
  localStorage.setItem("currentWorkout", JSON.stringify(userState.currentWorkout));
  localStorage.setItem("currentMuscleIndex", userState.currentMuscleIndex.toString());
  localStorage.setItem("exerciseIndexes", JSON.stringify(userState.exerciseIndexes));

  if (Object.keys(userState.weakMode).length > 0) {
    localStorage.setItem("weakMode", JSON.stringify(userState.weakMode));
  } else {
    localStorage.removeItem("weakMode");
  }
  renderExercises();
}

function generateWorkout() {
  // Guarda o estado ANTES de qualquer alteração
  if( (parseInt(deathCountInput.value) || 0) > userState.lastTotalAssignedCount ) {
    userState.indexBeforeLastAddition = userState.currentMuscleIndex;
    localStorage.setItem("indexBeforeLastAddition", userState.indexBeforeLastAddition.toString());
  }

  numberWarningEl.style.display = "none";
  spamWarningEl.style.display = "none";
  const deathCountValue = deathCountInput.value;

  if (deathCountValue === "" || deathCountValue === "0") {
    numberWarningEl.style.display = "block";
    setTimeout(() => (numberWarningEl.style.display = "none"), 2000);
    return;
  }
  const targetDeaths = parseInt(deathCountValue);
  if (isNaN(targetDeaths) || targetDeaths < 0) {
    numberWarningEl.style.display = "block";
    setTimeout(() => (numberWarningEl.style.display = "none"), 2000);
    return;
  }

  const currentCount = userState.lastTotalAssignedCount;
  if (targetDeaths < currentCount) {
    removeExcessExercises(currentCount - targetDeaths);
  } else if (targetDeaths > currentCount) {
    generateAdditionalExercises(targetDeaths - currentCount);
  } else {
    console.log("Generate called but count hasn't changed.");
    if (spamWarningEl.style.display !== "block") {
      spamWarningEl.style.display = "block";
      setTimeout(() => (spamWarningEl.style.display = "none"), 2000);
    }
  }
  if (targetDeaths !== currentCount) {
    userState.completedWorkout = false;
    localStorage.setItem("completedWorkout", "false");
  }
}

// userState.weakMode[id] holds the mode of an exercise: true/"weak" = I'm weak, "demon" = Demon mode.
function getExerciseMode(exerciseId) {
  const v = userState.weakMode[exerciseId];
  return v === "demon" ? "demon" : v ? "weak" : null;
}

function getModifiedReps(baseReps, exerciseId) {
  const mode = getExerciseMode(exerciseId);
  if (mode === "weak") return Math.max(1, Math.floor(baseReps / 2));
  if (mode === "demon") return baseReps + 10;
  return baseReps;
}

function setExerciseMode(exerciseId, mode, enabled) {
  userState.weakMode[exerciseId] = enabled ? mode : false;
  localStorage.setItem("weakMode", JSON.stringify(userState.weakMode));
  const exerciseEl = document.getElementById(exerciseId);
  if (exerciseEl) {
    const current = getExerciseMode(exerciseId);
    const weakInput = exerciseEl.querySelector(".weak-toggle:not(.demon-toggle) input");
    const demonInput = exerciseEl.querySelector(".demon-toggle input");
    if (weakInput) weakInput.checked = current === "weak";
    if (demonInput) demonInput.checked = current === "demon";
  }
  updateExerciseDisplay(exerciseId);
}

function swapExercise(exerciseIdToSwap) {
  if (!userState.currentWorkout || !userState.currentWorkout.exercises) return;

  let oldExercise = null,
    muscleGroup = null,
    exerciseIndex = -1;

  for (const muscle of displayOrder) {
    if (!userState.currentWorkout.exercises[muscle]) continue;
    const index = userState.currentWorkout.exercises[muscle].findIndex((ex) => ex.id === exerciseIdToSwap);
    if (index !== -1) {
      oldExercise = userState.currentWorkout.exercises[muscle][index];
      muscleGroup = muscle;
      exerciseIndex = index;
      break;
    }
  }

  if (!oldExercise || oldExercise.completed) return;

  const counterpart = oldExercise.name.includes('(L)')
    ? oldExercise.name.replace('(L)', '(R)')
    : oldExercise.name.includes('(R)')
    ? oldExercise.name.replace('(R)', '(L)')
    : null;

  const potentialReplacements = (exerciseDB[muscleGroup] || []).filter(
    (ex) => ex.name !== oldExercise.name && ex.name !== counterpart && ex.equipment.some((e) => userState.equipment.includes(e))
  );
  const currentNames = userState.currentWorkout.exercises[muscleGroup].map((ex) => ex.name);
  let availableReplacements = potentialReplacements.filter((ex) => !currentNames.includes(ex.name));

  if (availableReplacements.length === 0) {
    availableReplacements = potentialReplacements;
  }

  if (availableReplacements.length === 0) {
    const swapBtn = document.getElementById(exerciseIdToSwap)?.querySelector(".swap-exercise-btn");
    if (swapBtn) {
      swapBtn.disabled = true;
      swapBtn.textContent = "No Swaps";
      setTimeout(() => {
        const currentEx = userState.currentWorkout.exercises[muscleGroup]?.find((ex) => ex.id === exerciseIdToSwap);
        if (currentEx && !currentEx.completed && swapBtn) {
          swapBtn.disabled = false;
          swapBtn.innerHTML = "↻ Swap";
        }
      }, 1500);
    }
    console.log(`No valid swap found for ${oldExercise.name}. Removing.`);
    userState.currentWorkout.exercises[muscleGroup].splice(exerciseIndex, 1);
    if (userState.weakMode[exerciseIdToSwap]) {
      delete userState.weakMode[exerciseIdToSwap];
    }
    localStorage.setItem("currentWorkout", JSON.stringify(userState.currentWorkout));
    localStorage.setItem("weakMode", JSON.stringify(userState.weakMode));
    renderExercises();
    return;
  }

  const newExerciseData = availableReplacements[Math.floor(Math.random() * availableReplacements.length)];
  const newExercise = {
    ...newExerciseData,
    id: generateUniqueId(),
    reps: newExerciseData.reps || 12,
    completed: false,
  };
  userState.currentWorkout.exercises[muscleGroup].splice(exerciseIndex, 1, newExercise);
  if (userState.weakMode[exerciseIdToSwap]) {
    delete userState.weakMode[exerciseIdToSwap];
  }
  localStorage.setItem("currentWorkout", JSON.stringify(userState.currentWorkout));
  localStorage.setItem("weakMode", JSON.stringify(userState.weakMode));
  renderExercises();
}

function completeExercise(exerciseId) {
  const exerciseEl = document.getElementById(exerciseId);
  if (!exerciseEl) return;

  exerciseEl.classList.add("completed");
  const completeBtn = exerciseEl.querySelector(".complete-btn");
  const swapBtn = exerciseEl.querySelector(".swap-exercise-btn");
  const weakToggleCheckboxes = exerciseEl.querySelectorAll(".weak-toggle input");

  if (completeBtn) {
    completeBtn.textContent = "✓ Done";
    completeBtn.classList.add("completed");
    completeBtn.disabled = true;
  }
  if (swapBtn) {
    swapBtn.classList.add("disabled");
    swapBtn.disabled = true;
  }
  weakToggleCheckboxes.forEach((cb) => {
    cb.disabled = true;
  });

  if (userState.currentWorkout && userState.currentWorkout.exercises) {
    for (const muscle of displayOrder) {
      if (!userState.currentWorkout.exercises[muscle]) continue;
      const exercise = userState.currentWorkout.exercises[muscle].find((ex) => ex.id === exerciseId);
      if (exercise) {
        exercise.completed = true;
        localStorage.setItem("currentWorkout", JSON.stringify(userState.currentWorkout));
        break;
      }
    }
  }
  
  const progressBarEl = document.getElementById('progressBar');
  if (progressBarEl) {
    // Adiciona a nova classe que ativa a animação de reflexo
    progressBarEl.classList.add('is-reflecting');
    
    // Remove a classe após a animação terminar (700ms)
    setTimeout(() => {
      progressBarEl.classList.remove('is-reflecting');
    }, 700);
  }
  
  collapseCompletedGroup(exerciseId);
  checkAllCompleted();
  updateProgressBar();
}

function completeAllExercises() {
  let changed = false;
  if (!userState.currentWorkout?.exercises) return;

  for (const muscle of displayOrder) {
    if (!userState.currentWorkout.exercises[muscle]) continue;
    userState.currentWorkout.exercises[muscle].forEach((ex) => {
      if (!ex.completed) {
        ex.completed = true;
        changed = true;
        const el = document.getElementById(ex.id);
        if (el) {
          completeExercise(ex.id);
        }
      }
    });
  }

  if (changed) {
    localStorage.setItem("currentWorkout", JSON.stringify(userState.currentWorkout));
    const groups = exercisesListEl.querySelectorAll(".exercise-group");
    groups.forEach((group) => {
      toggleExerciseGroup(group, false);
    });
	
	const allGroupCompleteButtons = document.querySelectorAll('.complete-group-btn');
    allGroupCompleteButtons.forEach(btn => {
      btn.disabled = true;
    });
	
    updateToggleAllButtonState();
  }
  checkAllCompleted();
}

function completeAllExercisesInGroup(muscleGroup, buttonElement, groupElement) {
  if (!userState.currentWorkout?.exercises || !userState.currentWorkout.exercises[muscleGroup]) {
    if (buttonElement) buttonElement.disabled = true;
    return;
  }

  const exercisesToComplete = userState.currentWorkout.exercises[muscleGroup];
  if (exercisesToComplete.length === 0) {
    if (buttonElement) buttonElement.disabled = true;
    return;
  }

  let anyActualCompletionsMade = false;
  exercisesToComplete.forEach((ex) => {
    if (!ex.completed) {
      completeExercise(ex.id);
      anyActualCompletionsMade = true;
    }
  });

  const allNowCompletedInGroup = exercisesToComplete.every(e => e.completed);

  if (buttonElement) {
    buttonElement.disabled = allNowCompletedInGroup;
  }

  if (groupElement && allNowCompletedInGroup) {
    const container = groupElement.querySelector(".exercises-container");
    if (container && container.style.display !== "none") {
      toggleExerciseGroup(groupElement, false);
    }
  }

  if (anyActualCompletionsMade) {
    updateToggleAllButtonState();
  }
}

function collapseCompletedGroup(exerciseId) {
  const exerciseEl = document.getElementById(exerciseId);
  if (!exerciseEl) return;
  const groupEl = exerciseEl.closest(".exercise-group");
  if (!groupEl) return;
  const muscle = groupEl.querySelector(".group-title span")?.textContent.toLowerCase();

  if (!muscle || !userState.currentWorkout.exercises[muscle]) return;

  const exercises = userState.currentWorkout.exercises[muscle];
  if (exercises.every((ex) => ex.completed)) {
	  
	  const groupCompleteBtn = groupEl.querySelector('.complete-group-btn');
    if (groupCompleteBtn) {
      groupCompleteBtn.disabled = true;
    }
	
    toggleExerciseGroup(groupEl, false);
  }
}

function checkAllCompleted() {
  if (!userState.currentWorkout?.exercises) {
    workDoneBtn.disabled = true;
    workDoneBtn.classList.remove("completed");
    return;
  }

  let allCompleted = true;
  const totalExercises = getTotalAssignedExercises();

  if (totalExercises === 0) {
    allCompleted = false;
  } else {
    for (const muscle of displayOrder) {
      if (!userState.currentWorkout.exercises[muscle]) continue;
      if (!userState.currentWorkout.exercises[muscle].every(ex => ex.completed)) {
        allCompleted = false;
        break;
      }
    }
  }

  const enableButton = totalExercises > 0 && allCompleted;
  workDoneBtn.disabled = !enableButton;
  workDoneBtn.classList.toggle("completed", enableButton);
	if (completeAllBtn) {
    completeAllBtn.disabled = enableButton;
  }
}

function toggleExerciseGroup(groupEl, forceExpand = null) {
  if (!groupEl) return;
  const container = groupEl.querySelector(".exercises-container");
  const toggle = groupEl.querySelector(".group-toggle");
  if (!container || !toggle) return;

  let expand;
  if (forceExpand !== null) {
    expand = forceExpand;
  } else {
    expand = container.style.display === "none";
  }

  container.style.display = expand ? "block" : "none";
  toggle.textContent = expand ? "🔺" : "🔻";

  if (!workoutDisplay.classList.contains("showing-summary")) {
    try {
      const muscleName = groupEl.querySelector('.group-title span')?.textContent.toLowerCase();
      if (muscleName) {
        userState.collapsedGroups[muscleName] = !expand;
        localStorage.setItem('collapsedGroups', JSON.stringify(userState.collapsedGroups));
      }
    } catch (error) {
      console.error("Failed to save group collapse state:", error);
    }
    updateToggleAllButtonState();
  }
}

function toggleAllGroups(contextElement = exercisesListEl, buttonElement = toggleAllBtn) {
  const groups = contextElement.querySelectorAll(".exercise-group");
  if (groups.length === 0) return;

  const firstGroupContainer = groups[0]?.querySelector(".exercises-container");
  const shouldExpand = !firstGroupContainer || firstGroupContainer.style.display === "none";

  groups.forEach((group) => {
    toggleExerciseGroup(group, shouldExpand);
  });
  buttonElement.textContent = shouldExpand ? "Collapse All" : "Expand All";
}

function updateToggleAllButtonState() {
  const allGroups = exercisesListEl.querySelectorAll(".exercise-group");
  let allCollapsed = true;

  if (allGroups.length > 0) {
    allGroups.forEach((g) => {
      const c = g.querySelector(".exercises-container");
      if (c && c.style.display !== "none") {
        allCollapsed = false;
      }
    });
    toggleAllBtn.textContent = allCollapsed ? "Expand All" : "Collapse All";
  } else {
    toggleAllBtn.textContent = "Collapse All";
  }
}

function formatWorkoutForSummary(workoutData) {
  const formatted = {
    total: 0,
    totalReps: 0, // NOVO: para o total geral de reps
    exercises: {}
  };
  if (!workoutData || !workoutData.exercises) return formatted;

  displayOrder.forEach((muscle) => {
    if (workoutData.exercises[muscle] && workoutData.exercises[muscle].length > 0) {
      const completedInGroup = [];
      let totalRepsInGroup = 0; // NOVO: para o total de reps do grupo

      workoutData.exercises[muscle].forEach((ex) => {
        if (ex.completed) {
          const baseReps = ex.reps || 12;
          const actualReps = getModifiedReps(baseReps, ex.id);
          const repsLabel = ex.name.toLowerCase().includes("plank") ? "sec" : "reps";

          completedInGroup.push({
            name: ex.name,
            reps: actualReps,
            label: repsLabel,
          });

          // Soma os reps, ignorando os segundos do exercício "Plank"
          if (repsLabel === "reps") {
            formatted.totalReps += actualReps;
            totalRepsInGroup += actualReps;
          }
          formatted.total++;
        }
      });

      if (completedInGroup.length > 0) {
        // Agora guardamos um objeto com os exercícios E o total de reps do grupo
        formatted.exercises[muscle] = {
          exerciseList: completedInGroup,
          groupReps: totalRepsInGroup
        };
      }
    }
  });
  return formatted;
}

function renderSummaryView(summaryData) {
  const summaryHtml = `
    <h2>Session Complete! (${summaryData.total} Exercises Done; ${summaryData.totalReps} reps)</h2>
    <img src="./images/others/Dale-Cooper_Thumbs_Up.gif" alt="Thumbs Up">
    <div class="summary-toggle-container">
         <button id="summaryToggleAllBtn" class="toggle-all-btn">Expand All</button>
     </div>
    <div class="summary-exercises-list">
        ${displayOrder
          .map((muscle) => {
            const muscleData = summaryData.exercises[muscle];
            if (muscleData && muscleData.exerciseList.length > 0) {
              return `
                    <div class="exercise-group">
                        <div class="group-header">
                            <div class="group-title">
                                <span>
                                    ${muscle}
                                    <span class="summary-group-reps">(${muscleData.groupReps} reps)</span>
                                </span>
                            </div>
                            <div class="group-toggle">🔻</div>
                        </div>
                        <div class="exercises-container" style="display: none;">
                            ${muscleData.exerciseList
                              .map((ex) => `
                                <div class="summary-exercise-item">
                                    <span class="exercise-name-text">
                                        ♦ ${ex.name}
                                        <span class="exercise-reps">(${ex.reps} ${ex.label})</span>
                                    </span>
                                </div>`)
                              .join("")}
                        </div>
                    </div>`;
            }
            return "";
          })
          .join("")}
    </div>
    <div class="summary-done-container">
        <button id="summaryDoneBtn" class="summary-done-btn">DONE</button>
    </div>`;

  sessionSummaryContentEl.innerHTML = summaryHtml;
  sessionSummaryContentEl.style.display = "block";
  workoutDisplay.style.display = "block";
  workoutDisplay.classList.add("showing-summary");

  sessionSummaryContentEl.querySelectorAll(".group-header").forEach((header) => {
    header.addEventListener("click", () => {
      const group = header.closest(".exercise-group");
      if (group) {
        toggleExerciseGroup(group);
      }
    });
  });

  const summaryDoneBtn = sessionSummaryContentEl.querySelector("#summaryDoneBtn");
  if (summaryDoneBtn) {
    summaryDoneBtn.addEventListener("click", clearAllWorkouts);
  }

  const summaryToggleBtn = sessionSummaryContentEl.querySelector("#summaryToggleAllBtn");
  if (summaryToggleBtn) {
    summaryToggleBtn.addEventListener("click", () => toggleAllGroups(sessionSummaryContentEl, summaryToggleBtn));
  }
}

function showSuccessMessage() {
  const summaryData = formatWorkoutForSummary(userState.currentWorkout);
  if (summaryData.total === 0) {
    console.log("No completed exercises.");
    return;
  }

  userState.lastCompletedCycleIndex = userState.currentMuscleIndex;
  localStorage.setItem("lastCompletedCycleIndex", userState.lastCompletedCycleIndex.toString());
  userState.completedWorkout = true;
  localStorage.setItem("completedWorkout", "true");

  renderSummaryView(summaryData);
}

function updateProgressBar() {
  const progressBarEl = document.getElementById('progressBar');
  if (!progressBarEl) return;

  const totalExercises = getTotalAssignedExercises();
  
  if (totalExercises === 0) {
    progressBarEl.style.width = '0%';
    return;
  }

  let completedCount = 0;
  for (const muscle in userState.currentWorkout.exercises) {
    userState.currentWorkout.exercises[muscle].forEach(ex => {
      if (ex.completed) {
        completedCount++;
      }
    });
  }

  const progressPercentage = (completedCount / totalExercises) * 100;
  progressBarEl.style.width = `${progressPercentage}%`;
}

function toggleBattleTypeVisibility() {
  // Encontra os elementos da interface
  const battleToggleEl = document.querySelector('.battle-toggle');
  const wtToggleCheckbox = document.getElementById('wtBackgroundToggle');

  if (battleToggleEl && wtToggleCheckbox) {
    // Se a checkbox estiver marcada, mostra o seletor. Se não, esconde.
    if (wtToggleCheckbox.checked) {
      battleToggleEl.style.display = 'flex';
    } else {
      battleToggleEl.style.display = 'none';
    }
  }
}

// =================================================================================
// SECTION 4: DOM MANIPULATION AND RENDERING
// =================================================================================

function updateExerciseDisplay(exerciseId) {
  const exerciseEl = document.getElementById(exerciseId);
  if (!exerciseEl) return;

  const repsElement = exerciseEl.querySelector(".exercise-reps");
  const exerciseNameElement = exerciseEl.querySelector(".exercise-name-text");
  const nameLabelEl = exerciseEl.querySelector(".exercise-name-label");
  const exerciseText = (nameLabelEl ? nameLabelEl.textContent : (exerciseNameElement?.firstChild?.textContent || "")).trim().toLowerCase();

  if (repsElement) {
    const baseReps = parseInt(repsElement.dataset.baseReps);
    const currentReps = getModifiedReps(baseReps, exerciseId);
    const repsLabel = exerciseText.includes("plank") ? "sec" : "reps";
    repsElement.textContent = `(${currentReps} ${repsLabel})`;
  }
}

function renderExercises() {
  sessionSummaryContentEl.style.display = "none";
  workoutDisplay.classList.remove("showing-summary");
  exercisesListEl.innerHTML = "";
  if (!userState.currentWorkout?.exercises) return;

  let hasAnyVisibleExercises = false;

  displayOrder.forEach((muscle) => {
    const allExercisesInMuscleGroup = userState.currentWorkout.exercises[muscle];

    if (allExercisesInMuscleGroup && allExercisesInMuscleGroup.length > 0) {
      const visibleExercisesInGroup = allExercisesInMuscleGroup.filter(ex => {
        if (ex.completed) return true;
        if (!ex.equipment || ex.equipment.length === 0) return true;
        return ex.equipment.some(eq => userState.equipment.includes(eq));
      });

      if (visibleExercisesInGroup.length > 0) {
        hasAnyVisibleExercises = true;
        const groupEl = document.createElement("div");
        groupEl.className = "exercise-group";

        const headerWrapperEl = document.createElement("div");
        headerWrapperEl.className = "group-header-wrapper";

        const completeGroupBtn = document.createElement("button");
        completeGroupBtn.className = "complete-group-btn";
        completeGroupBtn.innerHTML = "✓✓";
        completeGroupBtn.title = `Complete all ${muscle} exercises`;
        
        const exercisesForThisGroupInState = allExercisesInMuscleGroup || [];
        const allInGroupStateCompleted = exercisesForThisGroupInState.length > 0 && exercisesForThisGroupInState.every(ex => ex.completed);
        if (allInGroupStateCompleted || exercisesForThisGroupInState.length === 0) {
          completeGroupBtn.disabled = true;
        }

        const headerEl = document.createElement("div");
        headerEl.className = "group-header";
        
        const titleEl = document.createElement("div");
        titleEl.className = "group-title";

        const muscleNameSpan = document.createElement("span");
        muscleNameSpan.textContent = muscle.charAt(0).toUpperCase() + muscle.slice(1);
        titleEl.appendChild(muscleNameSpan);

        const toggleEl = document.createElement("div");
        toggleEl.className = "group-toggle";
        headerEl.append(titleEl, toggleEl);

        headerWrapperEl.appendChild(completeGroupBtn);
        headerWrapperEl.appendChild(headerEl);
        groupEl.appendChild(headerWrapperEl);

        const exercisesContainerEl = document.createElement("div");
        exercisesContainerEl.className = "exercises-container";

        let isSavedAsCollapsed = userState.collapsedGroups[muscle] === true;
        let shouldThisGroupBeExpanded = !isSavedAsCollapsed;
        const allVisibleInGroupCompleted = visibleExercisesInGroup.every(ex => ex.completed);
        if (allVisibleInGroupCompleted && visibleExercisesInGroup.length > 0) {
          shouldThisGroupBeExpanded = false;
        }

        exercisesContainerEl.style.display = shouldThisGroupBeExpanded ? "block" : "none";
        const toggleVisualEl = groupEl.querySelector('.group-toggle');
        if (toggleVisualEl) {
          toggleVisualEl.textContent = shouldThisGroupBeExpanded ? "🔺" : "🔻";
        }

        visibleExercisesInGroup.forEach((ex) => {
          const el = document.createElement("div");
          el.className = `exercise ${ex.completed ? "completed" : ""}`;
          el.id = ex.id;
          const baseReps = ex.reps || 12,
            mode = getExerciseMode(ex.id);
          const reps = getModifiedReps(baseReps, ex.id);
          const diffStars = "★".repeat(ex.difficulty || 1);
          const repsTxt = ex.name.toLowerCase().includes("plank") ? `${reps} sec` : `${reps} reps`;

          const hasMedia = ex.media && ex.media.length > 0;
          el.innerHTML = `
            <div class="exercise-top-row">
                <span class="exercise-name-text">
                    <span class="exercise-name-label${hasMedia ? ' has-media' : ''}" ${hasMedia ? `data-media='${JSON.stringify(ex.media)}'` : ''}>${ex.name}</span> <span class="exercise-reps" data-base-reps="${baseReps}">(${repsTxt})</span>
                </span>
                <span class="exercise-difficulty">${diffStars}</span>
            </div>
            <div class="exercise-bottom-row">
                <div class="exercise-action-buttons">
                    <button class="complete-btn ${ex.completed ? "completed" : ""}" ${ex.completed ? "disabled" : ""}>${ex.completed ? "✓ Done" : "Complete"}</button>
                    <button class="swap-exercise-btn ${ex.completed ? "disabled" : ""}" title="Swap Exercise" ${ex.completed ? "disabled" : ""}>↻ Swap</button>
                </div>
                <div class="exercise-toggles">
                    <label class="checkbox-option weak-toggle">
                        <input type="checkbox" id="weak-${ex.id}" data-mode="weak" ${mode === "weak" ? "checked" : ""} ${ex.completed ? "disabled" : ""}>
                        <span class="weak-toggle-text">I'm weak</span>
                        <span class="help-icon">?</span>
                    </label>
                    <label class="checkbox-option weak-toggle demon-toggle">
                        <input type="checkbox" id="demon-${ex.id}" data-mode="demon" ${mode === "demon" ? "checked" : ""} ${ex.completed ? "disabled" : ""}>
                        <span class="weak-toggle-text demon-toggle-text">Demon mode</span>
                        <span class="help-icon">?</span>
                    </label>
                </div>
            </div>`;
          exercisesContainerEl.appendChild(el);
        });

        groupEl.appendChild(exercisesContainerEl);
        exercisesListEl.appendChild(groupEl);
      }
    }
  });

  workoutDisplay.style.display = hasAnyVisibleExercises || sessionSummaryContentEl.style.display === "block" ? "block" : "none";
  updateToggleAllButtonState();
  checkAllCompleted();
  updateProgressBar();
}


// =================================================================================
// SECTION 5: EVENT HANDLERS
// =================================================================================

function handlePhraseToggle() {
  const battleType = userState.battleType;
  userState.phraseMode[battleType] = userState.phraseMode[battleType] === "default" ? "alternate" : "default";
  localStorage.setItem("phraseMode", JSON.stringify(userState.phraseMode));
  updateDeathText();
}

function handleGenerateClick() {
  const now = Date.now();
  numberWarningEl.style.display = "none";
  spamWarningEl.style.display = "none";
  const targetDeathsValue = deathCountInput.value;
  const targetDeaths = parseInt(targetDeathsValue);

  if (now - lastGenerateClick < 300) {
    console.log("Generate button clicked too quickly.");
    if (targetDeathsValue === "" || targetDeathsValue === "0" || isNaN(targetDeaths) || targetDeaths < 0) {
      if (numberWarningEl.style.display !== "block") {
        numberWarningEl.style.display = "block";
        setTimeout(() => (numberWarningEl.style.display = "none"), 1500);
      }
    } else if (targetDeaths > 0 && targetDeaths === userState.lastTotalAssignedCount) {
      if (spamWarningEl.style.display !== "block") {
        spamWarningEl.style.display = "block";
        setTimeout(() => (spamWarningEl.style.display = "none"), 1500);
      }
    }
    return;
  }
  lastGenerateClick = now;
  sessionSummaryContentEl.style.display = "none";
  workoutDisplay.classList.remove("showing-summary");

  if (userState.completedWorkout) {
    userState.completedWorkout = false;
    localStorage.setItem("completedWorkout", "false");
  }
  generateWorkout();
}

function handleEquipmentChange(event) {
  const checkbox = event.target;
  const equipmentType = checkbox.dataset.equipment;
  if (!equipmentType) return;

  if (checkbox.checked) {
    if (!userState.equipment.includes(equipmentType)) {
      userState.equipment.push(equipmentType);
    }
  } else {
    const index = userState.equipment.indexOf(equipmentType);
    if (index > -1) {
      userState.equipment.splice(index, 1);
    }
    if (userState.equipment.length === 0) {
      console.warn("Cannot uncheck the last piece of equipment. Re-checking.");
      checkbox.checked = true;
      userState.equipment.push(equipmentType);
      return;
    }
  }
  localStorage.setItem("userEquipment", JSON.stringify(userState.equipment));
  console.log("Updated equipment:", userState.equipment);
  renderExercises();
}

function handleAddOneClick() {
  // Guarda o estado atual antes de adicionar
  userState.indexBeforeLastAddition = userState.currentMuscleIndex;
  localStorage.setItem("indexBeforeLastAddition", userState.indexBeforeLastAddition.toString());

  numberWarningEl.style.display = "none";
  spamWarningEl.style.display = "none";
  let currentVal = parseInt(deathCountInput.value);

  if (isNaN(currentVal) || currentVal < 0) {
    currentVal = 0;
  }
  const newVal = currentVal + 1;
  deathCountInput.value = newVal;
  generateAdditionalExercises(1);
}

function handleBattleTypeToggle() {
  userState.battleType = airBattlesCheckbox.checked ? "air" : "ground";
  localStorage.setItem("battleType", userState.battleType);
  updateDeathText();
  updateBackground();
}


// =================================================================================
// SECTION 6: INITIALIZATION AND EVENT LISTENERS
// =================================================================================

// --- Event Listeners ---
generateBtn.addEventListener('click', handleGenerateClick);
addOneBtn.addEventListener('click', handleAddOneClick);
airBattlesCheckbox.addEventListener('change', handleBattleTypeToggle);
groundBattlesCheckbox.addEventListener('change', handleBattleTypeToggle);
workDoneBtn.addEventListener('click', showSuccessMessage);
toggleAllBtn.addEventListener('click', () => toggleAllGroups(exercisesListEl, toggleAllBtn));
completeAllBtn.addEventListener('click', completeAllExercises);
phraseToggleBtn.addEventListener("click", handlePhraseToggle);

customConfirmOkBtn.addEventListener('click', () => {
  if (typeof confirmModalOnOk === 'function') {
    confirmModalOnOk();
  }
  customConfirmModal.classList.remove('visible');
  confirmModalOnOk = null;
  confirmModalOnCancel = null;
});

customConfirmCancelBtn.addEventListener('click', () => {
  if (typeof confirmModalOnCancel === 'function') {
    confirmModalOnCancel();
  }
  customConfirmModal.classList.remove('visible');
  confirmModalOnOk = null;
  confirmModalOnCancel = null;
});

clearWorkoutBtn.addEventListener('click', () => {
  showCustomConfirm("This will delete all exercises. Do you want to proceed?", clearAllWorkouts);
});

clearCacheLink.addEventListener('click', () => {
  showCustomConfirm("Are you sure you want to clear all saved data (workout, equipment, etc)?", () => {
    localStorage.clear();
    location.reload();
  });
});

wtToggle.addEventListener("change", function() {
  try {
    userState.useWTBackgrounds = this.checked;
    localStorage.setItem("useWTBackgrounds", this.checked);
    updateBackground();
	toggleBattleTypeVisibility();
  } catch (error) {
    console.error("Error handling WT background toggle:", error);
  }
});

equipmentCheckboxes.forEach((checkbox) => {
  checkbox.addEventListener("change", handleEquipmentChange);
});

exercisesListEl.addEventListener('click', (event) => {
  const target = event.target; // O elemento exato que foi clicado

  // --- Caso 1: Botão "Complete Group" ('	) clicado ---
  if (target.matches('.complete-group-btn')) {
    event.stopPropagation(); // Impede que o clique também feche/abra a aba
    const groupEl = target.closest('.exercise-group');
    if (groupEl) {
      const muscle = groupEl.querySelector('.group-title span')?.textContent.toLowerCase();
      if (muscle) {
        completeAllExercisesInGroup(muscle, target, groupEl);
      }
    }
    return; // Ação tratada, termina aqui
  }

  // --- Caso 2: Cabeçalho do Grupo clicado para abrir/fechar ---
  const headerEl = target.closest('.group-header');
  if (headerEl) {
    const groupEl = headerEl.closest('.exercise-group');
    if (groupEl) {
      toggleExerciseGroup(groupEl);
    }
    return; // Ação tratada, termina aqui
  }
  
  // --- Caso 3: Botões dentro de um exercício individual ---
  const exerciseEl = target.closest('.exercise');
  if (exerciseEl) {
    const exerciseId = exerciseEl.id;
    if (target.matches('.complete-btn') && !target.disabled) {
      completeExercise(exerciseId);
    } else if (target.matches('.swap-exercise-btn') && !target.disabled) {
      swapExercise(exerciseId);
    }
  }
});

// Listener separado para o evento 'change' da checkbox "I'm weak"
exercisesListEl.addEventListener('change', (event) => {
  const target = event.target;
  if (target.matches('.weak-toggle input')) {
    const exerciseEl = target.closest('.exercise');
    if (exerciseEl) {
      setExerciseMode(exerciseEl.id, target.dataset.mode || "weak", target.checked);
    }
  }
});

// --- Initial Page Load Setup ---
document.addEventListener("DOMContentLoaded", () => {
  initBackgrounds();

  const savedBattleType = localStorage.getItem("battleType");
  if (savedBattleType) {
    userState.battleType = savedBattleType;
    airBattlesCheckbox.checked = savedBattleType === "air";
    groundBattlesCheckbox.checked = savedBattleType === "ground";
  } else {
    airBattlesCheckbox.checked = true;
    localStorage.setItem("battleType", "air");
  }

  wtToggle.checked = JSON.parse(localStorage.getItem("useWTBackgrounds")) || false;
  updateBackground();
  updateDeathText();
  toggleBattleTypeVisibility();

  equipmentCheckboxes.forEach((checkbox) => {
    const equipmentType = checkbox.dataset.equipment;
    checkbox.checked = userState.equipment.includes(equipmentType);
  });

  if (userState.currentWorkout?.exercises && typeof userState.currentWorkout.exercises === "object") {
    displayOrder.forEach((m) => {
      if (!Array.isArray(userState.currentWorkout.exercises[m]))
        userState.currentWorkout.exercises[m] = [];
    });

    userState.lastTotalAssignedCount = getTotalAssignedExercises();
    deathCountInput.value = userState.lastTotalAssignedCount > 0 ? userState.lastTotalAssignedCount : "1";

    if (userState.lastTotalAssignedCount > 0) {
      if (userState.completedWorkout) {
        const lastSummary = formatWorkoutForSummary(userState.currentWorkout);
		if (lastSummary.total > 0) {
			renderSummaryView(lastSummary);
		} else {
			renderExercises();
		}
      } else {
        renderExercises();
      }
    }
  } else {
    clearAllWorkouts();
  }
  
  // Lógica para o botão "Voltar ao Topo"
window.addEventListener('scroll', () => {
  // Se o utilizador descer mais de 300 pixels na página
  if (window.scrollY > 300) {
    // Adiciona a classe .visible para mostrar o botão
    backToTopBtn.classList.add('visible');
  } else {
    // Remove a classe para esconder o botão
    backToTopBtn.classList.remove('visible');
  }
});

backToTopBtn.addEventListener('click', () => {
  // Ao clicar, leva o utilizador de volta ao topo da página com uma animação suave
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});
});
// =================================================================================
// SECTION 7: MEDIA TOOLTIP
// =================================================================================

(function () {
  const tooltip = document.getElementById('mediaTooltip');
  const slots = document.getElementById('mediaTooltipSlots');
  if (!tooltip || !slots) return;
  // keep the tooltip directly under <body> so position: fixed always means the viewport
  document.body.appendChild(tooltip);

  let hideTimer = null;
  let current = null;

  function pauseVideos() {
    slots.querySelectorAll('video').forEach(v => v.pause());
  }

  function hide() {
    clearTimeout(hideTimer);
    tooltip.style.display = 'none';
    pauseVideos();
    current = null;
  }

  function scheduleHide() {
    clearTimeout(hideTimer);
    hideTimer = setTimeout(hide, 150);
  }

  // viewport coordinates, because the tooltip is position: fixed
  function position(el) {
    const r = el.getBoundingClientRect();
    const tw = tooltip.offsetWidth;
    const th = tooltip.offsetHeight;
    let left = Math.min(Math.max(8, r.left), window.innerWidth - tw - 8);
    let top = r.bottom + 6;
    if (top + th > window.innerHeight - 8) top = Math.max(8, r.top - th - 6);
    tooltip.style.left = left + 'px';
    tooltip.style.top = top + 'px';
  }

  function buildSlots(el, mediaArr) {
    slots.innerHTML = '';
    const slotW = mediaArr.length === 1 ? 200 : mediaArr.length === 2 ? 180 : 150;
    mediaArr.forEach(item => {
      const div = document.createElement('div');
      div.className = 'media-slot';
      div.style.width = slotW + 'px';
      // a file that fails to load is dropped; if none load, the name goes back to plain text
      const fail = () => {
        div.remove();
        if (!slots.children.length) {
          el.classList.remove('has-media');
          hide();
        } else if (current === el) {
          position(el);
        }
      };
      let node;
      if (item.type === 'video') {
        node = document.createElement('video');
        node.autoplay = true;
        node.loop = true;
        node.muted = true;
        node.playsInline = true;
      } else {
        node = document.createElement('img');
        node.alt = '';
      }
      node.addEventListener('error', fail);
      node.src = item.url;
      div.appendChild(node);
      slots.appendChild(div);
    });
  }

  function show(el) {
    clearTimeout(hideTimer);
    let media;
    try { media = JSON.parse(el.dataset.media); } catch (e) { return; }
    if (!Array.isArray(media) || !media.length) return;
    current = el;
    buildSlots(el, media);
    tooltip.style.display = 'block';
    position(el);
    slots.querySelectorAll('video').forEach(v => v.play().catch(() => {}));
  }

  document.addEventListener('mouseover', e => {
    const el = e.target.closest('.exercise-name-label.has-media');
    if (!el) return;
    if (el === current) clearTimeout(hideTimer);
    else show(el);
  });

  document.addEventListener('mouseout', e => {
    if (e.target.closest('.exercise-name-label.has-media')) scheduleHide();
  });

  tooltip.addEventListener('mouseenter', () => clearTimeout(hideTimer));
  tooltip.addEventListener('mouseleave', scheduleHide);
  window.addEventListener('scroll', hide, { passive: true });
  document.addEventListener('click', hide);
})();
