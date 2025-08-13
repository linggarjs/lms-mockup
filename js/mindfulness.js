document.addEventListener('DOMContentLoaded', function() {
  // Mindfulness breathing exercise functionality
  const breathingExercise = document.getElementById('breathing-exercise');
  const startButton = document.getElementById('start-breathing');
  const breathingTimer = document.getElementById('breathing-timer');
  const timeDisplay = document.getElementById('time-display');
  const instruction = document.getElementById('breathing-instruction');
  
  let timerInterval;
  let secondsRemaining = 300; // 5 minutes
  
  startButton.addEventListener('click', function() {
    // Hide start button, show timer
    startButton.classList.add('d-none');
    breathingTimer.classList.remove('d-none');
    
    // Start breathing animation
    breathingExercise.classList.add('breathing-in');
    instruction.textContent = "Tarik nafas dalam-dalam...";
    
    // Start timer
    timerInterval = setInterval(function() {
      secondsRemaining--;
      
      // Update display
      const minutes = Math.floor(secondsRemaining / 60);
      const seconds = secondsRemaining % 60;
      timeDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
      
      // Toggle breathing animation every 5 seconds
      if (secondsRemaining % 5 === 0) {
        if (breathingExercise.classList.contains('breathing-in')) {
          breathingExercise.classList.remove('breathing-in');
          breathingExercise.classList.add('breathing-out');
          instruction.textContent = "Hembuskan nafas perlahan...";
        } else {
          breathingExercise.classList.remove('breathing-out');
          breathingExercise.classList.add('breathing-in');
          instruction.textContent = "Tarik nafas dalam-dalam...";
        }
      }
      
      // End session when time is up
      if (secondsRemaining <= 0) {
        clearInterval(timerInterval);
        breathingExercise.classList.remove('breathing-in', 'breathing-out');
        instruction.textContent = "Sesi selesai! Bagaimana perasaan Anda?";
        startButton.textContent = "Mulai Lagi";
        startButton.classList.remove('d-none');
        secondsRemaining = 300; // Reset timer
      }
    }, 1000);
  });
  
  // Reset timer when modal is closed
  const mindfulnessModal = document.getElementById('mindfulnessModal');
  mindfulnessModal.addEventListener('hidden.bs.modal', function() {
    clearInterval(timerInterval);
    breathingExercise.classList.remove('breathing-in', 'breathing-out');
    startButton.textContent = "Mulai";
    startButton.classList.remove('d-none');
    breathingTimer.classList.add('d-none');
    instruction.textContent = "Tarik nafas dalam-dalam...";
    secondsRemaining = 300;
    timeDisplay.textContent = "05:00";
  });
});