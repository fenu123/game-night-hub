document.addEventListener('DOMContentLoaded', function() {
    const twoTruthsOneLieContent = document.getElementById('twoTruthsOneLieContent');
    const generateStatementsBtn = document.getElementById('generateStatementsBtn');
    const revealLieBtn = document.getElementById('revealLieBtn');
    
    const twoTruthsLieStatements = [
        {
            truths: ["I've been skydiving", "I can play the piano"],
            lie: "I've met the president"
        },
        {
            truths: ["I've lived in 3 different countries", "I speak 3 languages"],
            lie: "I've climbed Mount Everest"
        },
        {
            truths: ["I have a twin sibling", "I've never broken a bone"],
            lie: "I've been on a reality TV show"
        },
        {
            truths: ["I've written a book", "I've run a marathon"],
            lie: "I've been struck by lightning"
        },
        {
            truths: ["I've met a celebrity", "I've been in a car accident"],
            lie: "I've been to space"
        }
    ];
    
    let currentStatements = null;
    
    generateStatementsBtn.addEventListener('click', function() {
        currentStatements = getRandomTwoTruthsLie();
        displayTwoTruthsLie(currentStatements);
        revealLieBtn.style.display = 'inline-block';
    });
    
    revealLieBtn.addEventListener('click', function() {
        document.querySelector('.lie-reveal').style.display = 'block';
        revealLieBtn.style.display = 'none';
    });
    
    function getRandomTwoTruthsLie() {
        const randomIndex = Math.floor(Math.random() * twoTruthsLieStatements.length);
        return twoTruthsLieStatements[randomIndex];
    }
    
    function displayTwoTruthsLie(statements) {
        // Shuffle the statements
        const allStatements = [...statements.truths, statements.lie];
        const shuffled = allStatements.sort(() => 0.5 - Math.random());
        
        twoTruthsOneLieContent.innerHTML = `
            <h3>Two Truths and One Lie:</h3>
            <ol>
                <li>${shuffled[0]}</li>
                <li>${shuffled[1]}</li>
                <li>${shuffled[2]}</li>
            </ol>
            <p class="lie-reveal" style="display: none; margin-top: 20px; font-weight: bold;">The lie was: "${statements.lie}"</p>
        `;
    }
});