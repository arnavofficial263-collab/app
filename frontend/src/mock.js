export const mockReasons = [
  {
    id: 1,
    title: "Your Beautiful Smile",
    description: "Every time you smile, my world lights up. Your smile is like sunshine breaking through the clouds, making everything better.",
    icon: "Heart",
    type: "message"
  },
  {
    id: 2,
    title: "Your Kind Heart",
    description: "The way you care for others and show compassion to everyone around you makes me fall in love with you more every day.",
    icon: "Heart",
    type: "message"
  },
  {
    id: 3,
    title: "Memory Game",
    description: "Let's play our favorite matching game! Find all the pairs that remind me of us 💕",
    icon: "Gamepad2",
    type: "memory-game"
  },
  {
    id: 4,
    title: "Your Dreams",
    description: "I love how passionate you are about your dreams and goals. Your determination inspires me to be better every day.",
    icon: "Star",
    type: "message"
  },
  {
    id: 5,
    title: "Your Voice",
    description: "Whether we're talking for hours or you're singing along to your favorite song, your voice is music to my ears.",
    icon: "Music",
    type: "message"
  },
  {
    id: 6,
    title: "Love Quiz Time!",
    description: "How well do you know how much I love you? Let's find out! 😊",
    icon: "HelpCircle",
    type: "quiz-game"
  },
  {
    id: 7,
    title: "Your Intelligence",
    description: "You're so smart and thoughtful. I love our deep conversations and how you see the world in your own unique way.",
    icon: "Brain",
    type: "message"
  },
  {
    id: 8,
    title: "Your Strength",
    description: "You're stronger than you know. The way you handle challenges and keep going amazes me every single day.",
    icon: "Zap",
    type: "message"
  },
  {
    id: 9,
    title: "Draw Our Love",
    description: "Draw something that represents our love! Use your finger to create art 🎨",
    icon: "Brush",
    type: "drawing-game"
  },
  {
    id: 10,
    title: "Your Creativity",
    description: "The way you express yourself creatively is amazing. You see beauty everywhere and create magic out of ordinary moments.",
    icon: "Palette",
    type: "message"
  },
  {
    id: 11,
    title: "Your Support",
    description: "You believe in me even when I don't believe in myself. Your support gives me strength to chase my dreams.",
    icon: "Shield",
    type: "message"
  },
  {
    id: 12,
    title: "Complete My Heart",
    description: "Help me complete these sentences about our love! 💖",
    icon: "PenTool",
    type: "word-game"
  },
  {
    id: 13,
    title: "Your Patience",
    description: "Thank you for being so patient with our long-distance relationship. Your understanding means everything to me.",
    icon: "Clock",
    type: "message"
  },
  {
    id: 14,
    title: "Your Dancing",
    description: "I love watching you dance, even through video calls. Your joy and energy when you move to music is infectious.",
    icon: "Music2",
    type: "message"
  },
  {
    id: 15,
    title: "Puzzle of Us",
    description: "Put together this heart puzzle that shows our journey together! 🧩",
    icon: "Puzzle",
    type: "puzzle-game"
  },
  {
    id: 16,
    title: "Simply Being You",
    description: "Most of all, I love you for exactly who you are. You're perfect just the way you are, and I wouldn't change a thing.",
    icon: "Sparkles",
    type: "message"
  }
];

// Game data
export const memoryGameData = {
  cards: [
    { id: 1, icon: "Heart", matched: false },
    { id: 2, icon: "Heart", matched: false },
    { id: 3, icon: "Star", matched: false },
    { id: 4, icon: "Star", matched: false },
    { id: 5, icon: "Music", matched: false },
    { id: 6, icon: "Music", matched: false },
    { id: 7, icon: "Gift", matched: false },
    { id: 8, icon: "Gift", matched: false }
  ]
};

// HOW TO CUSTOMIZE QUIZ QUESTIONS:
// 1. Edit the questions below
// 2. Change the question text
// 3. Update the 4 answer options 
// 4. Set 'correct' to the index of the right answer (0, 1, 2, or 3)
// 5. Write a sweet explanation for each question
export const quizGameData = {
  questions: [
    {
      question: "When did I first know I was falling for you?",
      options: ["The first text", "Your first photo", "Our first video call", "All of the above"],
      correct: 3, // "All of the above" is option 3 (counting from 0)
      explanation: "It was everything about you - every moment made me fall deeper! 💕"
    },
    {
      question: "What's my favorite thing about our relationship?",
      options: ["Your laugh", "How you understand me", "Our late-night talks", "Everything"],
      correct: 3, // "Everything" is option 3
      explanation: "I love absolutely everything about us! 😊"
    },
    {
      question: "How do I feel when I see your name on my phone?",
      options: ["Happy", "Excited", "Like my day is perfect", "All of the above"],
      correct: 3, // "All of the above" is option 3
      explanation: "You literally make my world brighter every single time! ✨"
    },
    // ADD MORE QUESTIONS HERE:
    // {
    //   question: "YOUR CUSTOM QUESTION HERE?",
    //   options: ["Option 1", "Option 2", "Option 3", "Option 4"],
    //   correct: 2, // Change this to 0, 1, 2, or 3 for the correct answer
    //   explanation: "Your sweet explanation here! 💖"
    // }
  ]
};

// HOW TO CUSTOMIZE WORD COMPLETION GAME:
// 1. Edit the sentences below
// 2. Use ____ where you want the blank to be filled
// 3. Provide 4 options
// 4. Set 'correct' to the index of the best answer
export const wordGameData = {
  sentences: [
    {
      text: "You make my heart ____",
      options: ["skip beats", "sing", "flutter", "all of the above"],
      correct: 3
    },
    {
      text: "Distance means nothing because ____",
      options: ["love conquers all", "you're worth waiting for", "our hearts are connected", "all of the above"],
      correct: 3
    },
    {
      text: "My favorite part of each day is ____",
      options: ["talking to you", "seeing your messages", "thinking about you", "all of the above"],
      correct: 3
    }
    // ADD MORE SENTENCES HERE:
    // {
    //   text: "Your custom sentence with ____",
    //   options: ["Option 1", "Option 2", "Option 3", "Option 4"],
    //   correct: 1 // Set to 0, 1, 2, or 3
    // }
  ]
};

export const birthdayMessage = {
  title: "Happy 16th Birthday, My Love!",
  message: "Today marks another year of your amazing journey, and I'm so grateful to be part of it, even from far away. These 16 reasons are just the beginning of why I love you so much. Distance means nothing when someone means everything. Here's to celebrating you today and every day. I love you more than words can express! 💕",
  date: new Date().toLocaleDateString()
};