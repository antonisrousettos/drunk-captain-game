//Declaration of different variables and lists
let player, ground, obstacles, platforms, gameState, collectibles, NextLevelItems,PreviousLevelIems, LeftWall, RightWall; 
let pirateFont;
let bgX = 0; 
let score = 0;
let currentLevel = 0;
let backgroundMusic;
const GRAVITY = 0.8;
const JUMP_FORCE = -15;
let playerSprite, backgroundSprite, groundSprite, platformSprite, obstacleSprite, collectibleSprite, nextLevelItemSprite, previousLevelItemSprite,jumpSound,hitSound,collectSound;
let playerSprites = {
  idle: [],
  running: [],
  jumping: [],
};
let currentFrame = 0;
let animationSpeed = 6; 
let animationSpeed2 = 0.1;
let playerState = "idle"; 
let lastClickTime = 0; 
const clickCooldown = 300; 
const drunkennessModes = ["Sober", "Tipsy", "Buzzed", "Wasted"];
let currentMode = drunkennessModes[0]; 
let tiltAngle = 0; 
let animatedScores = [0, 0, 0]; 
let animationCompleted = [false, false, false]; 
let skullSize = 80; 
let skullSizeOffset = 0; 
let skullAnimationSpeed = 0.05; 
const levelScores = [0, 0,0];

// Asset paths 
const ASSETS = {
  player: 'assets/run.png',
  background: 'assets/sea.png',
  ground: 'assets/ground.jpg', 
  platform: 'assets/box.png', 
  obstacle: 'assets/hazzard.png',
  collectible: 'assets/rum.png', 
  nextLevelItem: 'assets/door.png', 
  previousLevelItem: 'assets/door.png', 
  jumpSound: 'assets/jump.mp3',
  hitSound: 'assets/hit.mp3',
  collectSound: 'assets/collect.mp3'
};

// Initial setup
function setup() {
  createCanvas(1500, 400);
  resetGame();      
  gameState = 'entry'; 
}

// Animation reset
function resetAnimations() {
  animatedScores = [0, 0, 0];
  animationCompleted = [false, false, false];
}

//Button Draw Funtion
function drawButton(label, x, y, callback) {
  const buttonWidth = 300;
  const buttonHeight = 60;
  const isHovered = mouseX > x - buttonWidth / 2 &&
                    mouseX < x + buttonWidth / 2 &&
                    mouseY > y - buttonHeight / 2 &&
                    mouseY < y + buttonHeight / 2;

  push();

  fill(isHovered ? 200 : 160, 130, 80);
  stroke(100, 60, 20); 
  strokeWeight(3);
  rectMode(CENTER);
  rect(x, y, buttonWidth, buttonHeight, 10); 

  textFont(pirateFont);
  textSize(25);
  fill(30); 
  noStroke();
  textAlign(CENTER, CENTER);
  text(label, x, y);

  pop();

  if (isHovered && mouseIsPressed) {
    const currentTime = millis();
    if (currentTime - lastClickTime > clickCooldown) {
      lastClickTime = currentTime; 
      callback(); 
    }
  }
}

//Level Select Function
function selectLevel(level) {
  currentLevel = level;
  resetGame();
  gameState = 'playing';
}

//Level Select Draw Function 
function drawLevelSelectScreen() {
  background(20, 25, 50); 
  textFont(pirateFont);

  // Title
  fill(255, 223, 128); 
  textSize(50);
  textAlign(CENTER, CENTER);
  text("Select Your Level", width / 2, 50); 

  // Button properties
  const buttonWidth = 300; 
  const buttonSpacing = 400; 
  const buttonY = 200; 
  const firstButtonX = width / 2 - buttonSpacing; 
 
  drawButton("Level 1", firstButtonX, buttonY, () => {
    backgroundMusic.loop(); 
    selectLevel(0);
  });

  drawButton("Level 2", firstButtonX + buttonSpacing, buttonY, () => {
    backgroundMusic.loop(); 
    selectLevel(1);
  });

  drawButton("Level 3", firstButtonX + buttonSpacing * 2, buttonY, () => {
    backgroundMusic.loop(); 
    selectLevel(2);
  });

  drawButton("Back to Menu", width / 2, height - 50, () => {
    backgroundMusic.stop(); 
    gameState = "entry";
  });
}

//Creators Page Draw Function 
function drawCreatorsPage() {
  background(20, 25, 50); 
  textFont(pirateFont);

  // Title
  fill(255, 223, 128); 
  textSize(50);
  textAlign(CENTER, CENTER);
  text("Created by:", width / 2, 50); 

  
  textSize(30);
  fill(255, 255, 255); 
  text("Captain Giorgos Katsis 3200070", width / 2, 150); 
  text("Captain Antonis Rousettos 3200167", width / 2, 200);
  text("Captain Nikos Marios Fountas 3200245", width / 2, 250); 

  // Back to Menu Button
  drawButton("Back to Menu", width / 2, height - 50, () => {
    gameState = "entry";
  });
}

// Main Game Draw Function
function draw() {
  if (gameState === 'entry') {
      drawEntryScreen();
    } else if (gameState === 'creatorpage') {
      drawCreatorsPage();
  } else if (gameState === 'levelSelect') {
      drawLevelSelectScreen();
  } else if (gameState === 'playing') {
      if (currentMode === "Tipsy") {
          applyTipsyEffects(); 
      } else if (currentMode === "Buzzed") {
          applyBuzzedEffects(); 
      } else if (currentMode === "Wasted") {
          applyWastedEffects(); 
      }
      updateGame();
      drawGame();
  } else if (gameState === 'gameOver') {
      drawGameOverScreen();
  } else if (gameState === 'win') {
      drawWinScreen();
  }
}

// Reset Game Function
function resetGame() {
  player = { x:200, y: 300, size: 40, vy: 0, onGround: false };
  ground = { y: 350, height: 50 };
  bgX = 0;
  score = 0;

   // Clear arrays to avoid shared data across levels
   obstacles = [];
   platforms = [];
   collectibles = [];
   NextLevelItems = []; 
   PreviousLevelIems = []; 

  // Level-specific setup
  if (currentLevel === 0) {
    setupLevel1();
  } else if (currentLevel === 1) {
    setupLevel2();
  } else if (currentLevel === 2) {
    setupLevel3();
  }
}

// Level 1 setup
function setupLevel1() {
  obstacles = [
    { x: 850, y: 300, width: 50, height: 50 },
    { x: 900, y: 300, width: 50, height: 50 },
    { x: 950, y: 300, width: 50, height: 50 },
    { x: 1000, y: 300, width: 50, height: 50 },

    { x: 1300, y: 310, width: 100, height: 40 },
    { x: 1400, y: 310, width: 100, height: 40 },
    { x: 1500, y: 310, width: 100, height: 40 },
    { x: 1600, y: 310, width: 100, height: 40 },
    { x: 1700, y: 310, width: 100, height: 40 },
    { x: 1800, y: 310, width: 100, height: 40 },
    { x: 1900, y: 310, width: 100, height: 40 },
    { x: 2000, y: 310, width: 100, height: 40 },
    { x: 2100, y: 310, width: 100, height: 40 },
    { x: 2200, y: 310, width: 100, height: 40 },

    { x: 2500, y: 270, width: 50, height: 20, flipped: true},
    { x: 2550, y: 270, width: 50, height: 20, flipped: true},
    { x: 2600, y: 270, width: 50, height: 20, flipped: true},
    { x: 2650, y: 270, width: 50, height: 20, flipped: true},
    { x: 2700, y: 270, width: 50, height: 20, flipped: true},
    { x: 2750, y: 270, width: 50, height: 20, flipped: true},
    { x: 2800, y: 270, width: 50, height: 20, flipped: true},
    { x: 2850, y: 270, width: 50, height: 20, flipped: true},
    { x: 2900, y: 270, width: 50, height: 20, flipped: true},
    { x: 2950, y: 270, width: 50, height: 20, flipped: true},

    { x: 2500, y: 0, width: 50, height: 50 ,rotateRight: true },
    { x: 2500, y: 50, width: 50, height: 50 ,rotateRight: true },
    { x: 2500, y: 100, width: 50, height: 50 ,rotateRight: true },
    { x: 2500, y: 150, width: 50, height: 50 ,rotateRight: true },
    { x: 2500, y: 200, width: 50, height: 50 ,rotateRight: true },

    { x: 3030, y: 330, width: 100, height: 20},
    { x: 3130, y: 310, width: 100, height: 40},
    { x: 3230, y: 310, width: 100, height: 40},
    { x: 3330, y: 310, width: 100, height: 40},
    { x: 3430, y: 310, width: 100, height: 40},
    { x: 3530, y: 310, width: 100, height: 40},
    { x: 3630, y: 310, width: 100, height: 40},
    { x: 3730, y: 310, width: 100, height: 40},

    { x: 3800, y: 100, width: 40, height: 50 ,rotateRight: true },
    { x: 3800, y: 150, width: 40, height: 50 ,rotateRight: true },
    { x: 3800, y: 200, width: 40, height: 50 ,rotateRight: true },
    { x: 3800, y: 250, width: 40, height: 50 ,rotateRight: true },
    { x: 3800, y: 300, width: 40, height: 50 ,rotateRight: true },

    { x: 4000, y: 100, width: 40, height: 50 ,rotateLeft: true },
    { x: 4000, y: 150, width: 40, height: 50 ,rotateLeft: true },
    { x: 4000, y: 200, width: 40, height: 50 ,rotateLeft: true },
    { x: 4000, y: 250, width: 40, height: 50 ,rotateLeft: true },

    { x: 4480, y: 0, width: 40, height: 50 ,rotateRight: true },
    { x: 4480, y: 50, width: 40, height: 50 ,rotateRight: true },
    { x: 4480, y: 100, width: 40, height: 50 ,rotateRight: true },
    { x: 4480, y: 150, width: 40, height: 50 ,rotateRight: true },
    { x: 4480, y: 100, width: 40, height: 50 ,rotateRight: true },
    { x: 4480, y: 200, width: 40, height: 50 ,rotateRight: true },
    { x: 4480, y: 250, width: 40, height: 50 ,rotateRight: true },

    { x: 4800, y: 0, width: 40, height: 50 ,rotateRight: true },
    { x: 4800, y: 50, width: 40, height: 50 ,rotateRight: true },
    { x: 4800, y: 100, width: 40, height: 50 ,rotateRight: true },
    { x: 4800, y: 150, width: 40, height: 50 ,rotateRight: true },
    { x: 4800, y: 100, width: 40, height: 50 ,rotateRight: true },
    { x: 4800, y: 200, width: 40, height: 50 ,rotateRight: true },

    { x: 4700, y: 0, width: 40, height: 50 ,rotateLeft: true },
    { x: 4700, y: 50, width: 40, height: 50 ,rotateLeft: true },
    { x: 4700, y: 100, width: 40, height: 50 ,rotateLeft: true },
    { x: 4700, y: 150, width: 40, height: 50 ,rotateLeft: true },
    { x: 4700, y: 100, width: 40, height: 50 ,rotateLeft: true },
    { x: 4700, y: 200, width: 40, height: 50 ,rotateLeft: true },

    { x: 4980, y: 0, width: 40, height: 50 ,rotateLeft: true },
    { x: 4980, y: 50, width: 40, height: 50 ,rotateLeft: true },
    { x: 4980, y: 100, width: 40, height: 50 ,rotateLeft: true },
    { x: 4980, y: 150, width: 40, height: 50 ,rotateLeft: true },
    { x: 4980, y: 100, width: 40, height: 50 ,rotateLeft: true },
    { x: 4980, y: 200, width: 40, height: 50 ,rotateLeft: true },
    { x: 4980, y: 250, width: 40, height: 50 ,rotateLeft: true },


    
  ];
  LeftWall = [
    { x: 100, y: 0, width: 50, height: 50 },
    { x: 100, y: 50, width: 50, height: 50 },
    { x: 100, y: 100, width: 50, height: 50 },
    { x: 100, y: 150, width: 50, height: 50 },
    { x: 100, y: 200, width: 50, height: 50 },
    { x: 100, y: 250, width: 50, height: 50 },
    { x: 100, y: 300, width: 50, height: 50 },
  ];
  RightWall = [
    { x: 5700, y: 0, width: 50, height: 50 },
    { x: 5700, y: 50, width: 50, height: 50 },
    { x: 5700, y: 100, width: 50, height: 50 },
    { x: 5700, y: 150, width: 50, height: 50 },
    { x: 5700, y: 200, width: 50, height: 50 },
    { x: 5700, y: 250, width: 50, height: 50 },
    { x: 5700, y: 300, width: 50, height: 50 },
  ];
  platforms = [
    { x: 600, y: 300, width: 50, height: 50 },
    { x: 650, y: 300, width: 50, height: 50 },
    { x: 700, y: 300, width: 50, height: 50 },
    { x: 750, y: 300, width: 50, height: 50 },
    { x: 800, y: 300, width: 50, height: 50 },
    { x: 650, y: 250, width: 50, height: 50 },
    { x: 700, y: 250, width: 50, height: 50 },
    { x: 750, y: 250, width: 50, height: 50 },
    { x: 800, y: 250, width: 50, height: 50 },
    { x: 700, y: 200, width: 50, height: 50 },
    { x: 750, y: 200, width: 50, height: 50 },
    { x: 800, y: 200, width: 50, height: 50 },
    { x: 750, y: 150, width: 50, height: 50 },
    { x: 800, y: 150, width: 50, height: 50 },
    { x: 800, y: 100, width: 50, height: 50 },

    { x: 1050, y: 300, width: 50, height: 50 },
    { x: 1100, y: 300, width: 50, height: 50 },
    { x: 1150, y: 300, width: 50, height: 50 },
    { x: 1200, y: 300, width: 50, height: 50 },
    { x: 1250, y: 300, width: 50, height: 50 },
    { x: 1050, y: 250, width: 50, height: 50 },
    { x: 1100, y: 250, width: 50, height: 50 },
    { x: 1150, y: 250, width: 50, height: 50 },
    { x: 1200, y: 250, width: 50, height: 50 },
    { x: 1050, y: 200, width: 50, height: 50 },
    { x: 1100, y: 200, width: 50, height: 50 },
    { x: 1150, y: 200, width: 50, height: 50 },
    { x: 1050, y: 150, width: 50, height: 50 },
    { x: 1100, y: 150, width: 50, height: 50 },
    { x: 1050, y: 100, width: 50, height: 50 },

    { x: 1500, y: 300, width: 100, height: 30 },
    { x: 1750, y: 200, width: 100, height: 30 },
    { x: 2000, y: 100, width: 100, height: 30 },


    { x: 2300, y: 330, width: 730, height: 20 },
    { x: 2520, y: 250, width: 480, height: 20 },

    { x: 3200, y: 250, width: 100, height: 20 },
    { x: 3400, y: 200, width: 100, height: 20 },
    { x: 3600, y: 150, width: 100, height: 20 },

    { x: 4500, y: 50, width: 100, height: 20 },
    { x: 4500, y: 150, width: 100, height: 20 },
    { x: 4500, y: 250, width: 100, height: 20 },
    { x: 4900, y: 50, width: 100, height: 20 },
    { x: 4900, y: 150, width: 100, height: 20 },
    { x: 4900, y: 250, width: 100, height: 20 },

    { x: 5500, y: 300, width: 50, height: 50 },
    { x: 5550, y: 300, width: 50, height: 50 },
    { x: 5600, y: 300, width: 50, height: 50 },
    { x: 5650, y: 300, width: 50, height: 50 },
    { x: 5450, y: 300, width: 50, height: 50 },
    { x: 5500, y: 250, width: 50, height: 50 },
    { x: 5550, y: 250, width: 50, height: 50 },
    { x: 5600, y: 250, width: 50, height: 50 },
    { x: 5650, y: 250, width: 50, height: 50 },
    { x: 5550, y: 200, width: 50, height: 50 },
    { x: 5600, y: 200, width: 50, height: 50 },
    { x: 5650, y: 200, width: 50, height: 50 },
    { x: 5600, y: 150, width: 50, height: 50 },
    { x: 5650, y: 150, width: 50, height: 50 },
    { x: 5650, y: 100, width: 50, height: 50 },
  ];
  collectibles = [
      { x: 975, y: 50, size: 45 },
      { x: 925, y: 50, size: 45 },

      { x: 1550, y: 250, size: 45 },
      { x: 1800, y: 150, size: 45 },
      { x: 2050, y: 50, size: 45},

      { x: 2480, y: 310, size: 45 },
      { x: 2660, y: 310, size: 45 },
      { x: 2840, y: 310, size: 45 },

      { x: 3250, y: 200, size: 45 },
      { x: 3450, y: 150, size: 45 },
      { x: 3650, y: 100, size: 45 },

      { x: 3910, y: 200, size: 45 },
      { x: 3910, y: 150, size: 45 },
      { x: 3910, y: 100, size: 45 },

      { x: 4550, y: 20, size: 45 },
      { x: 4550, y: 120, size: 45 },
      { x: 4550, y: 220, size: 45 },
      { x: 4950, y: 20, size: 45},
      { x: 4950, y: 120, size: 45 },
      { x: 4950, y: 220, size: 45 },
      
  ];
  NextLevelItems = [
    { x: 5675, y: 80, size: 50 },
     
  ];
  PreviousLevelIems = [
    { x: 2600, y: 210, size: 80 },
    { x: 4250, y: 320, size: 60 },
  ];
}

// Level 2 setup
function setupLevel2() {
  obstacles = [

    { x: 850, y: 300, width: 100, height: 50 },
    { x: 950, y: 300, width: 100, height: 50 },
    { x: 1050, y: 300, width: 100, height: 50 },
    { x: 1150, y: 300, width: 100, height: 50 },
    { x: 1250, y: 300, width: 100, height: 50 },
    { x: 1350, y: 300, width: 100, height: 50 },
    { x: 1450, y: 300, width: 100, height: 50 },
    { x: 1550, y: 300, width: 100, height: 50 },
    { x: 1650, y: 300, width: 100, height: 50 },
    { x: 1750, y: 300, width: 100, height: 50 },
    { x: 1850, y: 300, width: 100, height: 50 },
    { x: 1950, y: 300, width: 100, height: 50 },
    { x: 2050, y: 300, width: 100, height: 50 },
    { x: 2150, y: 300, width: 100, height: 50 },
  

    { x: 2450, y: 200, width: 50, height: 50 },
    { x: 2500, y: 200, width: 50, height: 50 },
    { x: 2550, y: 200, width: 50, height: 50 },
    { x: 2600, y: 200, width: 50, height: 50 },
    { x: 2650, y: 200, width: 50, height: 50 },
    { x: 2700, y: 200, width: 50, height: 50 },
    { x: 2750, y: 200, width: 50, height: 50 },
    { x: 2800, y: 200, width: 50, height: 50 },

    { x: 2950, y: 300, width: 100, height: 50 },
    { x: 3050, y: 300, width: 100, height: 50 },
    { x: 3150, y: 300, width: 100, height: 50 },
    { x: 3250, y: 300, width: 100, height: 50 },
    { x: 3350, y: 300, width: 100, height: 50 },
    { x: 3450, y: 300, width: 100, height: 50 },
    { x: 3550, y: 300, width: 100, height: 50 },
    { x: 3650, y: 300, width: 100, height: 50 },
    { x: 3750, y: 300, width: 100, height: 50 },
    { x: 3850, y: 300, width: 100, height: 50 },
    { x: 3950, y: 300, width: 100, height: 50 },
    { x: 4050, y: 300, width: 100, height: 50 },
    { x: 4150, y: 300, width: 100, height: 50 },
    { x: 4250, y: 300, width: 100, height: 50 },
    { x: 4350, y: 300, width: 100, height: 50 },
    { x: 4450, y: 300, width: 100, height: 50 },
    
    { x: 3675, y: 0, width: 50, height: 50,rotateLeft: true },
    { x: 3675, y: 30, width: 50, height: 50,rotateLeft: true },
    { x: 3675, y: 70, width: 50, height: 50,rotateLeft: true },
  ];
  LeftWall = [
    { x: 100, y: 0, width: 50, height: 50 },
    { x: 100, y: 50, width: 50, height: 50 },
    { x: 100, y: 100, width: 50, height: 50 },
    { x: 100, y: 150, width: 50, height: 50 },
    { x: 100, y: 200, width: 50, height: 50 },
    { x: 100, y: 250, width: 50, height: 50 },
    { x: 100, y: 300, width: 50, height: 50 },
  ];
  RightWall = [
    { x: 4700, y: 0, width: 50, height: 50 },
    { x: 4700, y: 50, width: 50, height: 50 },
    { x: 4700, y: 100, width: 50, height: 50 },
    { x: 4700, y: 150, width: 50, height: 50 },
    { x: 4700, y: 200, width: 50, height: 50 },
    { x: 4700, y: 250, width: 50, height: 50 },
    { x: 4700, y: 300, width: 50, height: 50 },
  ];
  platforms = [

    { x: 600, y: 300, width: 50, height: 50 },
    { x: 650, y: 300, width: 50, height: 50 },
    { x: 700, y: 300, width: 50, height: 50 },
    { x: 750, y: 300, width: 50, height: 50 },
    { x: 800, y: 300, width: 50, height: 50 },
    { x: 650, y: 250, width: 50, height: 50 },
    { x: 700, y: 250, width: 50, height: 50 },
    { x: 750, y: 250, width: 50, height: 50 },
    { x: 800, y: 250, width: 50, height: 50 },
    { x: 700, y: 200, width: 50, height: 50 },
    { x: 750, y: 200, width: 50, height: 50 },
    { x: 800, y: 200, width: 50, height: 50 },
    { x: 750, y: 150, width: 50, height: 50 },
    { x: 800, y: 150, width: 50, height: 50 },
    { x: 800, y: 100, width: 50, height: 50 },
    
    
    { x: 950, y: 220, width: 100, height: 20 },
    { x: 1200, y: 170, width: 150, height: 20 },
    { x: 1450, y: 260, width: 100, height: 20 },

    { x: 1700, y: 130, width: 100, height: 20 },
    { x: 1800, y: 130, width: 100, height: 20 },
    { x: 1900, y: 130, width: 100, height: 20 },
    { x: 2000, y: 130, width: 100, height: 20 },

    { x: 1700, y: 230, width: 100, height: 20 },
    { x: 1800, y: 230, width: 100, height: 20 },
    { x: 1900, y: 230, width: 100, height: 20 },
    { x: 2000, y: 230, width: 100, height: 20 },

    { x: 2450, y: 250, width: 100, height: 20 },
    { x: 2550, y: 250, width: 100, height: 20 },
    { x: 2650, y: 250, width: 100, height: 20 },
    { x: 2750, y: 250, width: 100, height: 20 },

    { x: 2950, y: 250, width: 100, height: 20 },
    
    { x: 3200, y: 50, width: 100, height: 20 },
    { x: 3200, y: 150, width: 100, height: 20 },
    { x: 3200, y: 250, width: 100, height: 20 },

    { x: 3400, y: 50, width: 100, height: 20 },

    { x: 3600, y: 50, width: 100, height: 20 },
    { x: 3600, y: 150, width: 100, height: 20 },
    { x: 3600, y: 250, width: 100, height: 20 },

    { x: 3900, y: 250, width: 100, height: 20 },

    { x: 4180, y: 200, width: 100, height: 20 },

    { x: 4500, y: 300, width: 50, height: 50 },
    { x: 4550, y: 300, width: 50, height: 50 },
    { x: 4600, y: 300, width: 50, height: 50 },
    { x: 4650, y: 300, width: 50, height: 50 },
    { x: 4450, y: 300, width: 50, height: 50 },
    { x: 4500, y: 250, width: 50, height: 50 },
    { x: 4550, y: 250, width: 50, height: 50 },
    { x: 4600, y: 250, width: 50, height: 50 },
    { x: 4650, y: 250, width: 50, height: 50 },
    { x: 4550, y: 200, width: 50, height: 50 },
    { x: 4600, y: 200, width: 50, height: 50 },
    { x: 4650, y: 200, width: 50, height: 50 },
    { x: 4600, y: 150, width: 50, height: 50 },
    { x: 4650, y: 150, width: 50, height: 50 },
    { x: 4650, y: 100, width: 50, height: 50 },
  ];
  collectibles = [
    { x: 825, y: 50, size: 45 },
    { x: 1000, y: 200, size: 45 },
    { x: 1275, y: 150, size: 45 },
    { x: 1500, y: 240, size: 45 },

    { x: 1800, y: 110, size: 45 },
    { x: 2000, y: 110, size: 45 },

    { x: 1800, y: 210, size: 45 },
    { x: 1900, y: 210, size: 45 },
    { x: 2000, y: 210, size: 45 },

    { x: 2550, y: 310, size: 45 },
    { x: 2650, y: 310, size: 45 },
    { x: 2750, y: 310, size: 45 },

    { x: 3000, y: 210, size: 45 },

    { x: 3250, y: 10, size: 45 },
    { x: 3250, y: 110, size: 45 },
    { x: 3250, y: 210, size: 45 },

    { x: 3450, y: 10, size: 45 },

    { x: 3650, y: 10, size: 45 },
    { x: 3650, y: 110, size: 45 },
    { x: 3650, y: 210, size: 45 },

    { x: 3950, y: 210, size: 45 },

    { x: 4250, y: 160, size: 45 },

  ];
  NextLevelItems = [
    { x: 4670, y: 80, size: 60 },
  ];
  PreviousLevelIems = [
    { x: 1900, y: 100, size: 60 },
  ];

  
}

// Level 3 setup
function setupLevel3() {
  obstacles = [
    
    { x: 450, y: 300, width: 100, height: 50 }, 
    { x: 550, y: 300, width: 100, height: 50 }, 
    { x: 650, y: 300, width: 100, height: 50 }, 
    { x: 750, y: 300, width: 100, height: 50 }, 
    { x: 850, y: 300, width: 100, height: 50 }, 
    { x: 950, y: 300, width: 100, height: 50 }, 
    { x: 1050, y: 300, width: 100, height: 50 }, 
    { x: 1150, y: 300, width: 100, height: 50 }, 
    { x: 1250, y: 300, width: 100, height: 50 }, 
    { x: 1350, y: 300, width: 100, height: 50 }, 
    { x: 1450, y: 300, width: 100, height: 50 }, 
    { x: 1550, y: 300, width: 100, height: 50 },
    { x: 1650, y: 300, width: 100, height: 50 },
    { x: 1750, y: 300, width: 100, height: 50 },
    { x: 1850, y: 300, width: 100, height: 50 },
    { x: 1950, y: 300, width: 100, height: 50 },
    { x: 2050, y: 300, width: 100, height: 50 },
    { x: 2150, y: 300, width: 100, height: 50 },
    { x: 2250, y: 300, width: 100, height: 50 },
    { x: 2350, y: 300, width: 100, height: 50 },
    { x: 2450, y: 300, width: 100, height: 50 },
    { x: 2550, y: 300, width: 100, height: 50 },
    { x: 2650, y: 300, width: 100, height: 50 },
    { x: 2750, y: 300, width: 100, height: 50 },
    { x: 2850, y: 300, width: 100, height: 50 },
    { x: 2950, y: 300, width: 100, height: 50 },
    { x: 3050, y: 300, width: 100, height: 50 },
    { x: 3150, y: 300, width: 100, height: 50 },
    { x: 3250, y: 300, width: 100, height: 50 },
    { x: 3350, y: 300, width: 100, height: 50 },
    { x: 3450, y: 300, width: 100, height: 50 },
    { x: 3550, y: 300, width: 100, height: 50 },
    { x: 3650, y: 300, width: 100, height: 50 },
    { x: 3750, y: 300, width: 100, height: 50 },
    { x: 3850, y: 300, width: 100, height: 50 },
    { x: 3950, y: 300, width: 100, height: 50 },
    { x: 4050, y: 300, width: 100, height: 50 },
    { x: 4150, y: 300, width: 100, height: 50 },
    { x: 4250, y: 300, width: 100, height: 50 },
    { x: 4350, y: 300, width: 100, height: 50 },
    { x: 4450, y: 300, width: 100, height: 50 },
    { x: 4550, y: 300, width: 100, height: 50 },
    { x: 4650, y: 300, width: 100, height: 50 },
    { x: 4750, y: 300, width: 100, height: 50 },
    { x: 4850, y: 300, width: 100, height: 50 },
    { x: 4950, y: 300, width: 100, height: 50 },
    { x: 5050, y: 300, width: 100, height: 50 },
    { x: 5150, y: 300, width: 100, height: 50 },
    { x: 5250, y: 300, width: 100, height: 50 },
    { x: 5350, y: 300, width: 100, height: 50 },
    { x: 5450, y: 300, width: 100, height: 50 },
    { x: 5550, y: 300, width: 100, height: 50 },
  ];

  platforms = [
    { x: 400, y: 260, width: 150, height: 20 },
    { x: 700, y: 200, width: 100, height: 20, moving: true, speed: 2, minX: 700, maxX: 900 },
    { x: 1000, y: 150, width: 150, height: 20 },
    { x: 1300, y: 100, width: 150, height: 20, moving: true, speed: 2, minY: 100, maxY: 200 },
    { x: 1600, y: 50, width: 150, height: 20 },
    { x: 1900, y: 200, width: 100, height: 20, moving: true, speed: 3, minX: 1900, maxX: 2100 },
    { x: 2200, y: 150, width: 150, height: 20, dangerous: true, dangerLevel: 0, maxDanger: 255, reset: false },
    { x: 2500, y: 100, width: 100, height: 20, moving: true, speed: 4, minX: 2400, maxX: 2700 , dangerous: true, dangerLevel: 0, maxDanger: 255, reset: false},
    { x: 2800, y: 50, width: 120, height: 20, dangerous: true, dangerLevel: 0, maxDanger: 255, reset: false },
    { x: 3100, y: 200, width: 150, height: 20 , moving: true, speed: 3, minX: 3100, maxX: 3300},
    { x: 3550, y: 150, width: 120, height: 20, dangerous: true, dangerLevel: 0, maxDanger: 255, reset: false },
    { x: 3800, y: 100, width: 150, height: 20 , moving: true, speed: 4, minY: 50, maxY: 150},
    { x: 4100, y: 200, width: 150, height: 20 , moving: true, speed: 4, minX: 4100, maxX: 4250},
    { x: 4350, y: 100, width: 100, height: 20, moving: true, speed: 4, minX: 4350, maxX: 4600 , dangerous: true, dangerLevel: 0, maxDanger: 255, reset: false},
    { x: 4700, y: 250, width: 120, height: 20, dangerous: true, dangerLevel: 0, maxDanger: 255, reset: false },
    { x: 4920, y: 280, width: 120, height: 20, dangerous: true, dangerLevel: 0, maxDanger: 255, reset: false },
    { x: 5140, y: 100, width: 150, height: 20 , moving: true, speed: 4, minY: 50, maxY: 200},
    { x: 5400, y: 150, width: 250, height: 20 },
  ];
  LeftWall = [
    { x: 100, y: 0, width: 50, height: 50 },
    { x: 100, y: 50, width: 50, height: 50 },
    { x: 100, y: 100, width: 50, height: 50 },
    { x: 100, y: 150, width: 50, height: 50 },
    { x: 100, y: 200, width: 50, height: 50 },
    { x: 100, y: 250, width: 50, height: 50 },
    { x: 100, y: 300, width: 50, height: 50 },
  ];
  RightWall = [
    { x: 5650, y: 0, width: 50, height: 50 },
    { x: 5650, y: 50, width: 50, height: 50 },
    { x: 5650, y: 100, width: 50, height: 50 },
    { x: 5650, y: 150, width: 50, height: 50 },
    { x: 5650, y: 200, width: 50, height: 50 },
    { x: 5650, y: 250, width: 50, height: 50 },
    { x: 5650, y: 300, width: 50, height: 50 },
  ];
  collectibles = [
    { x: 475, y: 240, size: 45 },
    { x: 750, y: 180, size: 45 },
    { x: 1075, y: 130, size: 45 },
    { x: 1375, y: 80, size: 45 },
    { x: 1675, y: 30, size: 45 },
    { x: 1950, y: 180, size: 45 },
    { x: 2275, y: 130, size: 45 },
    { x: 2550, y: 80, size: 45 },
    { x: 2860, y: 30, size: 45 },
    { x: 3175, y: 180, size: 45 },
    { x: 3625, y: 130, size: 45 },
    { x: 3850, y: 80, size: 45 },
    { x: 4175, y: 180, size: 45 },
    { x: 4400, y: 80, size: 45 },
    { x: 4760, y: 230, size: 45 },
    { x: 4980, y: 250, size: 45 },
    { x: 5190, y: 130, size: 45 },
  ];
  
  NextLevelItems = [
    { x: 5620, y: 110, size: 70 }
  ];
}

//Entry Level Draw Function 
function drawEntryScreen() {
  background(20, 25, 50); 

  // Title
  textFont(pirateFont);
  fill(255, 223, 128);
  textSize(60); 
  textAlign(CENTER, CENTER);
  text("Drunk Captain", width / 2, 50);

  const buttonSpacing = 90; 
  const firstButtonY = 150; 

  // Buttons
  drawButton("Story Mode", width / 2, firstButtonY, () => {
    selectLevel(0); 
    backgroundMusic.loop();});
  drawButton("Freeplay", width / 2, firstButtonY + buttonSpacing, () => {
    gameState = "levelSelect";
  });
  drawButton("Creators Page", width / 2, firstButtonY + 2 * buttonSpacing, () => {
    gameState = "creatorpage";
  });

  if (frameCount % 150 < 100) {
    sprites = playerSprites.running; 
  } else {
    sprites = playerSprites.jumping; 
  }

  let frameIndex = Math.floor(frameCount / 5) % sprites.length; 
  let currentSprite = sprites[frameIndex];

  image(currentSprite, 300, height / 2 - 100, 200, 200); 
}


// Update Game Logic
function updateGame() {
  updateDrunkenness();
  // Apply gravity
  player.vy += GRAVITY;
  player.y += player.vy;

  // Reset player onGround state
  player.onGround = false;

  // Collision with the ground
  if (player.y + player.size / 2 >= ground.y) {
    player.y = ground.y - player.size / 2;
    player.vy = 0;
    player.onGround = true;
  }

   // Update moving platforms and dangerous platforms
   updateMovingPlatforms();
   updateDangerousPlatforms();

  // Collision with platforms
  for (let platform of platforms) {
    if (
      collideRectRect(
        player.x - player.size / 2,
        player.y,
        player.size,
        player.vy > 0 ? player.size : 0,
        platform.x + bgX,
        platform.y,
        platform.width,
        platform.height
      )
    ) {
      player.y = platform.y - player.size / 2; 
      player.vy = 0;
      player.onGround = true;

      
      if (platform.moving && platform.minX !== undefined && platform.maxX !== undefined) {
        bgX -= platform.speed; 
      }

      
      if (platform.moving && platform.minY !== undefined && platform.maxY !== undefined) {
        player.y = platform.y - player.size / 2; 
      }

      // Handle dangerous platforms
      if (platform.dangerous) {
        platform.reset = false;
        platform.dangerLevel += 5; 
        if (platform.dangerLevel >= platform.maxDanger) {
          gameState = 'gameOver'; 
        }
      }
    } else if (platform.dangerous) {
      platform.reset = true; 
    }
  }

  // Reset dangerous platforms if no player on them
  for (let platform of platforms) {
    if (platform.dangerous && platform.reset) {
      platform.dangerLevel = 0; 
      platform.reset = false;
    }
  }

   //Collision with Walls
   for (let wall of LeftWall) {
    if (
      collideRectRect(
        player.x - player.size / 2,
        player.y - player.size / 2,
        player.size,
        player.size,
        wall.x + bgX,
        wall.y,
        wall.width,
        wall.height
      )
    ) {
        bgX -= 5;
    }
  }

  for (let wall1 of RightWall) {
    if (
      collideRectRect(
        player.x - player.size / 2,
        player.y - player.size / 2,
        player.size,
        player.size,
        wall1.x + bgX,
        wall1.y,
        wall1.width,
        wall1.height
      )
    ) {
        bgX += 5;
    }
  }

  // Move background
  if (keyIsDown(LEFT_ARROW)) {
    bgX += 5;
  }
  if (keyIsDown(RIGHT_ARROW)) {
    bgX -= 5;
  }

  // Jumping
  if (keyIsDown(UP_ARROW) && player.onGround) {
    player.vy = JUMP_FORCE;
    jumpSound.play();
  }

  // Check for collisions with obstacles
  for (let obstacle of obstacles) {
    if (
      collideRectRect(
        player.x - player.size / 2,
        player.y - player.size / 2,
        player.size,
        player.size,
        obstacle.x + bgX,
        obstacle.y,
        obstacle.width,
        obstacle.height
      )
    ) {
      hitSound.play();
      gameState = 'gameOver';
    }
  }

  // Handle collectibles
  collectibles = collectibles.filter((collectible) => {
    let d = dist(player.x, player.y, collectible.x + bgX, collectible.y);
    let collisionRange = (collectible.size / 2) + (player.size / 2);
    if (d <= collisionRange) {
      collectSound.play();
      score++;
      return false; // Remove collectible
    }
    return true;
  });

  // Handle level change items
  for (let levelChangeItem of NextLevelItems) {
    let dLC = dist(player.x, player.y, levelChangeItem.x + bgX, levelChangeItem.y);
    let collisionRangeLC = (levelChangeItem.size / 2) + (player.size / 2);
    if (dLC <= collisionRangeLC) {
      levelChangeItem.collected = true;
      levelScores[currentLevel] = score;
       if (currentLevel === 2) {
        gameState = 'win';
      } else {
        nextLevel();
      }
    }
  }

  for (let levelChangeItem1 of PreviousLevelIems) {
    let dLC = dist(player.x, player.y, levelChangeItem1.x + bgX, levelChangeItem1.y);
    let collisionRangeLC = (levelChangeItem1.size / 2) + (player.size / 2);
    if (dLC <= collisionRangeLC) {
      levelChangeItem1.collected = true;
      previousLevel();
      
    }
  }

  

}

// Update moving platforms
function updateMovingPlatforms() {
  for (let platform of platforms) {
    if (platform.moving) {
      if (platform.minX !== undefined && platform.maxX !== undefined) {
        platform.x += platform.speed;
        if (platform.x > platform.maxX || platform.x < platform.minX) {
          platform.speed *= -1; 
        }
      }

      if (platform.minY !== undefined && platform.maxY !== undefined) {
        platform.y += platform.speed;
        if (platform.y > platform.maxY || platform.y < platform.minY) {
          platform.speed *= -1; 
        }
      }
    }
  }
}

// Update dangerous platforms
function updateDangerousPlatforms() {
  for (let platform of platforms) {
    if (platform.dangerous && platform.reset) {
      platform.dangerLevel = 0;
    }
  }
}

// Draw game elements
function drawGame() {
  image(backgroundSprite, bgX, 0, width, height); 
  image(backgroundSprite, bgX + width, 0, width, height); 
  image(backgroundSprite, bgX + 2*width, 0, width, height);
  image(backgroundSprite, bgX + 3*width, 0, width, height);
  image(backgroundSprite, bgX + 4*width, 0, width, height);

  // Draw ground
  image(groundSprite, bgX, ground.y, width, ground.height);
  image(groundSprite, bgX + width, ground.y, width, ground.height);
  image(groundSprite, bgX + 2*width, ground.y, width, ground.height);
  image(groundSprite, bgX + 3*width, ground.y, width, ground.height);
  image(groundSprite, bgX + 4*width, ground.y, width, ground.height);
  image(groundSprite, bgX + 5*width, ground.y, width, ground.height);

  // Draw player
  if (!player.onGround) {
    player.state = "jumping";
  } else if (keyIsDown(LEFT_ARROW) || keyIsDown(RIGHT_ARROW)) {
    player.state = "running";
  } else {
    player.state = "idle";
  }
  
  updatePlayerState();
  drawPlayer();
  // Draw obstacles
  for (let obstacle of obstacles) {
    push(); 

    translate(obstacle.x + bgX + obstacle.width / 2, obstacle.y + obstacle.height / 2);

    if (obstacle.rotateRight) {
      rotate(HALF_PI); 
      image(obstacleSprite, -obstacle.height / 2, -obstacle.width / 2, obstacle.height, obstacle.width);
    } else if (obstacle.rotateLeft) {
      rotate(-HALF_PI); 
      image(obstacleSprite, -obstacle.height / 2, -obstacle.width / 2, obstacle.height, obstacle.width);
    } else if (obstacle.flipped) {
      scale(1, -1); 
      image(obstacleSprite, -obstacle.width / 2, -obstacle.height / 2, obstacle.width, obstacle.height);
    } else {
      image(obstacleSprite, -obstacle.width / 2, -obstacle.height / 2, obstacle.width, obstacle.height);
    }

    pop(); 
  }

  // Draw platforms
  for (let platform of platforms) {
    image(platformSprite, platform.x + bgX, platform.y, platform.width, platform.height);
  }
  for (let platform of platforms) {
    if (platform.dangerous) {
      tint(255, platform.maxDanger - platform.dangerLevel, platform.maxDanger - platform.dangerLevel);
    } else {
      noTint(); 
    }

    image(platformSprite, platform.x + bgX, platform.y, platform.width, platform.height);
  }

  // Reset tint after drawing platforms
  noTint();

  // Draw collectibles
  for (let collectible of collectibles) {
    image(collectibleSprite, collectible.x + bgX - collectible.size / 2, collectible.y - collectible.size / 2, collectible.size, collectible.size);
  }

  // Draw level-change items
  for (let levelChangeItem of NextLevelItems) {
    image(nextLevelItemSprite, levelChangeItem.x + bgX - levelChangeItem.size / 2, levelChangeItem.y - levelChangeItem.size / 2, levelChangeItem.size, levelChangeItem.size);
  }

  for (let levelChangeItem1 of PreviousLevelIems) {
    image(previousLevelItemSprite, levelChangeItem1.x + bgX - levelChangeItem1.size / 2, levelChangeItem1.y - levelChangeItem1.size / 2, levelChangeItem1.size, levelChangeItem1.size);
  }

  // Draw score and level
  fill(0);
  textSize(20);
  textFont(pirateFont);
  textAlign(LEFT, TOP);
  text(`Score: ${score}`, 10, 10);
  textAlign(RIGHT, TOP);
  text(`Level: ${currentLevel + 1}`, width - 10, 10);
  textAlign(CENTER, TOP);
  text(`Mode: ${currentMode}`, width / 2, 10);
}

// Transition to the next level
function nextLevel() {
  if (currentLevel < 2) {
    currentLevel++;
    resetGame();
    gameState = 'playing';
  } else {
    gameState = 'win';
  }
}

// Transition to the previous level
function previousLevel() {
  if (currentLevel > 0) {
    currentLevel--;
    resetGame();
    gameState = 'playing';
  } else {
    resetGame();
    gameState = 'playing';
  }
}

// Game over screen
function drawGameOverScreen() {
  background(20, 25, 50); 
  textFont(pirateFont);

  // Title
  fill(255, 69, 0); 
  textSize(80); 
  textAlign(CENTER, CENTER);
  text("Game Over!", width / 2, 50); 

  // Subtext
  textSize(40);
  fill(255, 223, 128); 
  text("The seas have claimed you!", width / 2, 120); 

  // Skull with zoom animation
  skullSizeOffset = sin(frameCount * skullAnimationSpeed) * 20; 
  let currentSkullSize = skullSize + skullSizeOffset;

  
  textSize(currentSkullSize); // Apply animated size
  fill(255, 255, 255); 
  text("Drink Responsibly!!", width / 2, 200);

  textSize(40);
  fill(255, 223, 128);
  text("Press Enter to Restart!", width/2, 280)

  // Back to Menu Button
  textFont(pirateFont);
  drawButton("Back to Menu", width / 2, 350, () => {
    backgroundMusic.stop();
    gameState = "entry";
  });
}

//Draw Win Screen
function drawWinScreen() {
  background(20, 25, 50); 
  textFont(pirateFont);

  // Title
  fill(255, 223, 128); 
  textSize(50);
  textAlign(CENTER, CENTER);
  text("Game Completed!", width / 2, 40); 

  // Display scores for each level
  const scoreSpacing = 80; 
  const startY = 120; 

  for (let i = 0; i < animatedScores.length; i++) {
    // Animate the score
    if (!animationCompleted[i]) {
      animatedScores[i] += animationSpeed2;
      if (animatedScores[i] >= levelScores[i]) {
        animatedScores[i] = levelScores[i];
        animationCompleted[i] = true;
      }
    }

    // Zoom effect
    let size = map(animatedScores[i], 0, levelScores[i], 30, 50);

    // Draw score
    fill(255, 223, 128);
    textSize(size); 
    textAlign(CENTER, CENTER);
    text(`Level ${i + 1}: ${Math.floor(animatedScores[i])}`, width / 2, startY + i * scoreSpacing);
  }

  // Back to Menu Button
  drawButton("Back to Menu", width / 2, height - 50, () => {
    backgroundMusic.stop();
    gameState = "entry";
    resetAnimations(); 
  });
}

// Handle keyboard input
function keyPressed() {
  if (keyCode === ENTER) {
    if (gameState === 'entry') {
      gameState = 'playing';
    } else if (gameState === 'gameOver' || gameState === 'win') {
      resetGame();
      gameState = 'playing';
    }
  }
}

// Collision detection helper function
function collideRectRect(x1, y1, w1, h1, x2, y2, w2, h2) {
  return (
    x1 < x2 + w2 &&
    x1 + w1 > x2 &&
    y1 < y2 + h2 &&
    y1 + h1 > y2
  );
}

//Prelaod Assets
function preload() {
  console.log("Loading assets...");
  backgroundMusic = loadSound('assets/background-music.mp3');
  playerSprite = loadImage(ASSETS.player);
  backgroundSprite = loadImage(ASSETS.background);
  groundSprite = loadImage(ASSETS.ground);
  platformSprite = loadImage(ASSETS.platform);
  obstacleSprite = loadImage(ASSETS.obstacle);
  collectibleSprite = loadImage(ASSETS.collectible);
  nextLevelItemSprite = loadImage(ASSETS.nextLevelItem);
  previousLevelItemSprite = loadImage(ASSETS.previousLevelItem);
  jumpSound = loadSound(ASSETS.jumpSound);
  hitSound = loadSound(ASSETS.hitSound);
  collectSound = loadSound(ASSETS.collectSound);
  pirateFont = loadFont('assets/font.ttf');

  for (let i = 0; i <= 9; i++) {
    playerSprites.idle.push(loadImage(`assets/Idle__00${i}.png`));
  }

  // Load running sprites
  for (let i = 0; i <= 9; i++) {
    playerSprites.running.push(loadImage(`assets/Run__00${i}.png`));
  }

  // Load jumping sprites
  for (let i = 0; i <= 6; i++) {
    playerSprites.jumping.push(loadImage(`assets/Jump__00${i}.png`));
  }
}

// Drunk Effect Functions
function applyTipsyEffects() {
  tiltAngle += 0.05; 
  if (tiltAngle > 360) tiltAngle = 0;

  translate(width / 2, height / 2); 
  rotate(radians(sin(tiltAngle) * 2)); 
  translate(-width / 2, -height / 2); 
}

function applyBuzzedEffects() {
  // Increment tilt angle to create continuous rotation
  tiltAngle += 0.1; 
  if (tiltAngle > 360) tiltAngle = 0;

  translate(width / 2, height / 2); 
  rotate(radians(sin(tiltAngle) * 5)); 
  translate(-width / 2, -height / 2); 
}

function applyWastedEffects() {
  // Increment tilt angle to create continuous rotation
  tiltAngle += 0.15; 
  if (tiltAngle > 360) tiltAngle = 0; 

  translate(width / 2, height / 2); 
  rotate(radians(sin(tiltAngle) * 8)); 
  translate(-width / 2, -height / 2); 
}

//Update Drunk Effects
function updateDrunkenness() {
  if (score >= 6 && score < 10) {
      currentMode = drunkennessModes[1]; 
  } else if (score >= 10 && score < 14) {
      currentMode = drunkennessModes[2]; 
  } else if (score >= 14) {
      currentMode = drunkennessModes[3]; 
  } else {
      currentMode = drunkennessModes[0]; 
  }
}

//Draw PLayer Function
function drawPlayer() {
  let sprites = playerSprites[player.state] || playerSprites.idle; // Fallback to "idle" sprites
  let frameIndex = Math.floor(currentFrame / animationSpeed) % sprites.length;
  let currentSprite = sprites[frameIndex]; 

  // Draw the current frame
  image(currentSprite, player.x - player.size / 2, player.y - player.size / 2, player.size, player.size);

  // Increment frame counter
  currentFrame++;

  // Reset frame counter for jumping animation if back on ground
  if (player.state === "jumping" && player.y + player.size / 2 >= ground.y) {
    currentFrame = 0;
  }
}

//Player State Update Function
function updatePlayerState() {
  if (player.isDead) {
    playerState = "dying";
  } else if (player.isJumping) {
    playerState = "jumping";
  } else if (player.isMoving) {
    playerState = "running";
  } else {
    playerState = "idle";
  }
}


