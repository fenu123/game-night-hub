document.addEventListener('DOMContentLoaded', function() {
    const quizContent = document.getElementById('quizContent');
    const startQuizBtn = document.getElementById('startQuizBtn');
    const resetQuizBtn = document.getElementById('resetQuizBtn');
    
    const quizQuestions = [
        {
            question: "Which actor played Jack in Titanic?",
            options: ["Brad Pitt", "Leonardo DiCaprio", "Tom Cruise", "Johnny Depp"],
            answer: 1
        },
        {
            question: "What is the highest-grossing film of all time?",
            options: ["Avatar", "Avengers: Endgame", "Titanic", "Star Wars: The Force Awakens"],
            answer: 1
        },
        {
            question: "Which singer is known as the 'Queen of Pop'?",
            options: ["Beyoncé", "Madonna", "Lady Gaga", "Taylor Swift"],
            answer: 1
        },
        {
            question: "What was the first video played on MTV?",
            options: ["Thriller - Michael Jackson", "Video Killed the Radio Star - The Buggles", "Like a Virgin - Madonna", "Billie Jean - Michael Jackson"],
            answer: 1
        },
        {
            question: "Which TV show features the characters Ross, Rachel, and Chandler?",
            options: ["The Office", "How I Met Your Mother", "Friends", "Seinfeld"],
            answer: 2
        }
    ];
    
    let quizState = {
        currentQuestion: 0,
        score: 0,
        selectedOption: null
    };
    
    startQuizBtn.addEventListener('click', function() {
        displayQuizQuestion(quizQuestions[quizState.currentQuestion]);
        startQuizBtn.style.display = 'none';
    });
    
    resetQuizBtn.addEventListener('click', resetQuiz);
    
    function displayQuizQuestion(questionObj) {
        quizContent.innerHTML = `
            <div class="quiz-progress">Question ${quizState.currentQuestion + 1} of ${quizQuestions.length}</div>
            <h3>${questionObj.question}</h3>
            <div class="quiz-options">
                ${questionObj.options.map((option, index) => `
                    <div class="quiz-option" data-index="${index}">${option}</div>
                `).join('')}
            </div>
        `;
        
        // Add event listeners to options
        document.querySelectorAll('.quiz-option').forEach(option => {
            option.addEventListener('click', function() {
                if (!this.classList.contains('selected')) {
                    // Remove selection from other options
                    document.querySelectorAll('.quiz-option').forEach(opt => {
                        opt.classList.remove('selected');
                    });
                    
                    // Select this option
                    this.classList.add('selected');
                    quizState.selectedOption = parseInt(this.getAttribute('data-index'));
                    
                    // Check answer after a delay
                    setTimeout(checkQuizAnswer, 500);
                }
            });
        });
    }
    
    function checkQuizAnswer() {
        const currentQ = quizQuestions[quizState.currentQuestion];
        const options = document.querySelectorAll('.quiz-option');
        
        // Disable all options
        options.forEach(opt => {
            opt.style.pointerEvents = 'none';
        });
        
        // Mark correct and incorrect
        if (quizState.selectedOption === currentQ.answer) {
            options[quizState.selectedOption].classList.add('correct');
            quizState.score++;
        } else {
            options[quizState.selectedOption].classList.add('incorrect');
            options[currentQ.answer].classList.add('correct');
        }
        
        // Move to next question or show results
        setTimeout(() => {
            quizState.currentQuestion++;
            quizState.selectedOption = null;
            
            if (quizState.currentQuestion < quizQuestions.length) {
                displayQuizQuestion(quizQuestions[quizState.currentQuestion]);
            } else {
                showQuizResults();
            }
        }, 1500);
    }
    
    function showQuizResults() {
        // Update user score
        const currentUser = JSON.parse(localStorage.getItem('currentUser'));
        if (currentUser) {
            currentUser.scores.quiz = Math.max(currentUser.scores.quiz, quizState.score);
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
        }
        
        quizContent.innerHTML = `
            <div class="quiz-score">Your Score: ${quizState.score}/${quizQuestions.length}</div>
            <p>${quizState.score === quizQuestions.length ? 'Perfect! You\'re an entertainment expert!' : 
               quizState.score >= quizQuestions.length / 2 ? 'Good job! You know your pop culture.' : 
               'Keep practicing! You\'ll get better.'}</p>
        `;
        resetQuizBtn.style.display = 'block';
    }
    
    function resetQuiz() {
        quizState = {
            currentQuestion: 0,
            score: 0,
            selectedOption: null
        };
        quizContent.innerHTML = '<p>Click start to begin the quiz!</p>';
        startQuizBtn.style.display = 'block';
        resetQuizBtn.style.display = 'none';
    }
});