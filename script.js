const messages = {
    stone: ['diamond💎', 'ruby♦️', 'sapphire🔷', 'emerald❇️', 'amethyst🟣', 'topaz🔶', 'opal⚪', 'jade🟢', 'garnet🔴'],
    love: ['❤️', '❤️❤️', '❤️❤️❤️', '❤️❤️❤️❤️', '❤️❤️❤️❤️❤️'],
    luck: ['🍀', '🍀🍀', '🍀🍀🍀', '🍀🍀🍀🍀', '🍀🍀🍀🍀🍀'],
    finance: ['💰', '💰💰', '💰💰💰', '💰💰💰💰', '💰💰💰💰💰'],
    luckyNumber: [],
    encouragement: ['You can do it!', 'Keep going!', 'Believe in yourself!', 'Stay strong!', 'Never give up!'],
    ascii: [
    `
            (  )  Hmmmm... HOT CHOCOLATE!
       (  )  (     
     (   ) )      
      ) ( (       
    _______)_
 .-'---------|  
( C|/////////|
 '-./////////|
   '_________'
    '-------'
    `,    
    `
    *      *    .   *    .
     ..  *    o
   o   *  .    *
     ________
    (________)
    |    o   |
    | o    o |
    |   o    |
    | o    o |
    | o  o   |
    |      o |
    ( o      )
     \\   o  /
      \\    /
       \\  /
        ||
        ||
        ||
        ||
        ||
     ___||___
    /   ||   \\
    \\________/

    C H E E R S !!!
    `
    ,
    `
    <<< HAVE A GREAT DAY! >>>
             __
        _   /  |
       | \\  \\/_/
       \\_\\| / __              
          \\/_/__\\           .--='/~\\
   ____,__/__,_____,______)/   /{~}}}
   -,-----,--\--,-----,---,\\'-' {{~}}
           __/\\_            '--=.\\}/
          /_/ |\\
              \\/
    `
    ,
    `
    _____________DON'T WORRY______________

                 OOOOOOOOOOOO
             OOOOOOOOOOOOOOOOOOOO
          OOOOOO  OOOOOOOOOO  OOOOOO
        OOOOOO      OOOOOO      OOOOOO
      OOOOOOOO  #   OOOOOO  #   OOOOOOOO
     OOOOOOOOOO    OOOOOOOO    OOOOOOOOOO
    OOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO
    OOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO
    OOOO  OOOOOOOOOOOOOOOOOOOOOOOOOO  OOOO
     OOOO  OOOOOOOOOOOOOOOOOOOOOOO   OOOO
      OOOO   OOOOOOOOOOOOOOOOOOOO   OOOO
        OOOOO    OOOOOOOOOOOOO    OOOOO
          OOOOOO      OOO      OOOOOO
             OOOOOO         OOOOOO
                 OOOOOOOOOOOOO

    ______________BE HAPPY!______________
    `
    ],
}

function getRandomMessage(category) {
    const categoryMessages = messages[category];    
    if (!categoryMessages || categoryMessages.length === 0) {
        return 'No messages available for this category.';
    }

    const randomIndex = Math.floor(Math.random() * categoryMessages.length);   
    
    if (category === 'encouragement') {
        return 'Words of encouragement: \n*** ' + categoryMessages[randomIndex] + ' ***';
    } else {
        return `${category}: ` + categoryMessages[randomIndex];
    }
};


// Generating lucky numbers
function generateLuckyNumbers(count, min, max) {
    const luckyNumbers = new Set();
    while (luckyNumbers.size < count) {
        const number = Math.floor(Math.random() * (max - min + 1)) + min;
        luckyNumbers.add(number);
    }   
    return Array.from(luckyNumbers).sort((a, b) => a - b);
}

const terms = 'Terms and conditions apply. If you win, 50% of the winnings must be shared with me! ;)';
terms.style = 'font-style: italic; color: gray; font-size: 10px;';
messages.luckyNumber = generateLuckyNumbers(5, 1, 59);


// Add some ASCII here?
function addAscii(array) {
    // Pick a random filename from the array
    const randomIndex = Math.floor(Math.random() * array.length);
    return '\nHere is an ASCII art for you:\n' + array[randomIndex];
} 
    

// Compile all messages
const allMessages = [
    getRandomMessage('stone'),
    getRandomMessage('love'),   
    getRandomMessage('luck'),
    getRandomMessage('finance'),
    `\nYour lucky LOTTO numbers are:\n${terms}\n${messages.luckyNumber.join(', ')}\n`,
    getRandomMessage('encouragement'),
    addAscii(messages.ascii)
];

console.log('YOUR FORTUNE TELLERS:\n');
allMessages.forEach(msg => console.log(msg));

