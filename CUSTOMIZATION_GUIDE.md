# 💕 How to Customize Your Birthday Surprise App

## 🎨 Customizing Quiz Questions

### Step 1: Open the Mock File
Navigate to: `/app/frontend/src/mock.js`

### Step 2: Edit Quiz Questions
Look for the `quizGameData` section and customize each question:

```javascript
export const quizGameData = {
  questions: [
    {
      question: "What's our favorite memory together?",
      options: ["Our first date", "Late night calls", "Watching movies", "All of them"],
      correct: 3, // Index starts from 0, so 3 = "All of them"
      explanation: "Every moment with you is precious! 💕"
    },
    {
      question: "What do I love most about you?",
      options: ["Your smile", "Your laugh", "Your heart", "Everything"],
      correct: 3,
      explanation: "You're perfect in every way! ✨"
    }
    // Add more questions here...
  ]
};
```

### Step 3: Customize Word Completion Game
Find the `wordGameData` section:

```javascript
export const wordGameData = {
  sentences: [
    {
      text: "You are my ____",
      options: ["sunshine", "everything", "world", "all of the above"],
      correct: 3
    },
    {
      text: "I can't wait to ____",
      options: ["see you again", "hold you", "be together", "all of the above"],
      correct: 3
    }
  ]
};
```

## 🎵 Adding Background Music
1. Click "Add Music" button (top-right corner)
2. Upload any MP3 file
3. Music plays automatically during the experience
4. Click the volume button to pause/play

## 📱 Mobile Optimized Features
- Touch-friendly card interactions
- Responsive design for all phone sizes
- Optimized game controls for mobile
- Smooth animations on touch devices

## 💡 Pro Tips
- Make questions personal to your relationship
- Use inside jokes or special memories
- Test on mobile before sharing with her
- Upload her favorite romantic song

---
Save this file after making changes and the app will automatically update!