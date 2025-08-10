document.addEventListener('DOMContentLoaded', function() {
    const truthOrDareContent = document.getElementById('truthOrDareContent');
    const truthBtn = document.getElementById('truthBtn');
    const dareBtn = document.getElementById('dareBtn');
    const newTruthOrDareBtn = document.getElementById('newTruthOrDareBtn');
    
    const truthStatements = [
        "What's the most embarrassing thing you've ever done?",
        "Have you ever cheated on a test?",
        "What's your biggest fear?",
        "Have you ever stolen something?",
        "What's the weirdest thing you've ever eaten?",
        "Have you ever lied to get out of trouble?",
        "What's your most embarrassing childhood memory?",
        "Have you ever had a crush on a teacher?",
        "What's the silliest thing you've ever cried about?",
        "Have you ever pretended to be sick to get out of something?"
    ];
    
    const dareStatements = [
        "Do your best impression of a celebrity.",
        "Let the group give you a new hairstyle.",
        "Sing a song loudly in public.",
        "Dance with no music for 1 minute.",
        "Eat a spoonful of a condiment you dislike.",
        "Let someone draw on your face with a marker.",
        "Call a friend and sing 'Happy Birthday' to them.",
        "Wear your clothes inside out for the rest of the game.",
        "Do 10 pushups right now.",
        "Let the group choose an embarrassing social media post for you to make."
    ];
    
    truthBtn.addEventListener('click', function() {
        const truth = getRandomTruth();
        displayTruthOrDare('Truth', truth);
    });
    
    dareBtn.addEventListener('click', function() {
        const dare = getRandomDare();
        displayTruthOrDare('Dare', dare);
    });
    
    newTruthOrDareBtn.addEventListener('click', function() {
        truthOrDareContent.innerHTML = '<p>Ready to play? Select your option below!</p>';
    });
    
    function getRandomTruth() {
        const randomIndex = Math.floor(Math.random() * truthStatements.length);
        return truthStatements[randomIndex];
    }
    
    function getRandomDare() {
        const randomIndex = Math.floor(Math.random() * dareStatements.length);
        return dareStatements[randomIndex];
    }
    
    function displayTruthOrDare(type, statement) {
        truthOrDareContent.innerHTML = `
            <h3>${type}:</h3>
            <p>"${statement}"</p>
        `;
    }
});