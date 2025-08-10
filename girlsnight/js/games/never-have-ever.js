document.addEventListener('DOMContentLoaded', function() {
    const neverHaveIEverContent = document.getElementById('neverHaveIEverContent');
    const generateNeverHaveBtn = document.getElementById('generateNeverHaveBtn');
    const newNeverHaveBtn = document.getElementById('newNeverHaveBtn');
    
    const neverHaveIEverStatements = [
        "Never have I ever lied about my age.",
        "Never have I ever pretended to like a gift I hated.",
        "Never have I ever snooped through someone else's phone.",
        "Never have I ever had a crush on a friend's partner.",
        "Never have I ever cheated in a game.",
        "Never have I ever sung in the shower.",
        "Never have I ever danced in front of a mirror.",
        "Never have I ever cried during a movie.",
        "Never have I ever eaten food that fell on the floor.",
        "Never have I ever pretended to know someone I didn't."
    ];
    
    generateNeverHaveBtn.addEventListener('click', function() {
        const statement = getRandomNeverHave();
        displayNeverHave(statement);
    });
    
    newNeverHaveBtn.addEventListener('click', function() {
        neverHaveIEverContent.innerHTML = '<p>Click the button below to get a "Never Have I Ever" prompt!</p>';
    });
    
    function getRandomNeverHave() {
        const randomIndex = Math.floor(Math.random() * neverHaveIEverStatements.length);
        return neverHaveIEverStatements[randomIndex];
    }
    
    function displayNeverHave(statement) {
        neverHaveIEverContent.innerHTML = `
            <h3>Never Have I Ever...</h3>
            <p>"${statement}"</p>
            <p style="margin-top: 20px; font-style: italic;">If you HAVE done this, take a drink or lose a point!</p>
        `;
    }
});