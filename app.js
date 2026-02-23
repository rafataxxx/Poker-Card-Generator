window.onload = function() {

    const suits = ['heart', 'diamond', 'spade', 'club'];
    const values = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K']; 
    

    const suitIcons = {
        'heart': '♥',
        'diamond': '♦',
        'spade': '♠',
        'club': '♣'
    };


    let randomSuitIndex = Math.floor(Math.random() * 4); 

    let randomValueIndex = Math.floor(Math.random() * 13); 


    let selectedSuit = suits[randomSuitIndex];
    let selectedValue = values[randomValueIndex];


    let cardElement = document.getElementById('card');
    let topSuitElement = document.getElementById('top-suit');
    let bottomSuitElement = document.getElementById('bottom-suit');
    let numberElement = document.getElementById('card-number');

    cardElement.className = `card ${selectedSuit}`;
    
    numberElement.innerHTML = selectedValue;
    topSuitElement.innerHTML = suitIcons[selectedSuit];
    bottomSuitElement.innerHTML = suitIcons[selectedSuit];
};