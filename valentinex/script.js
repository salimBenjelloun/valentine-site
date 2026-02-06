const yesBtn = document.getElementById('yesButton');
const noBtn = document.getElementById('noButton');
const mainContainer = document.querySelector('.container');
const successMessage = document.getElementById('successMessage');
const questionText = document.getElementById('question');
const catImg = document.querySelector('.gif-container img');

const noTexts = [
    "No",
    "Are you sure?",
    "Really sure?",
    "Think again!",
    "Last chance!",
    "Surely not?",
    "You might regret this!",
    "Give it another thought!",
    "Are you absolutely certain?",
    "This could be a mistake!",
    "Have a heart!",
    "Don't be so cold!",
    "Change of heart?",
    "Wouldn't you reconsider?",
    "Is that your final answer?",
    "You're breaking my heart ;(",
    "Plsss? :( You're breaking my heart"
];

let noClickCount = 0;
let yesFontSize = 1.5; // Initial font size in rem
let yesPadding = 15;   // Initial padding in px

noBtn.addEventListener('click', () => {
    noClickCount++;

    // Change "No" button text
    if (noClickCount < noTexts.length) {
        noBtn.innerText = noTexts[noClickCount];
    } else {
        noBtn.innerText = noTexts[noTexts.length - 1];
    }

    // Make "Yes" button larger
    yesFontSize += 0.5;
    const currentPadding = parseFloat(window.getComputedStyle(yesBtn).paddingTop);
    const newPadding = currentPadding + 10;

    yesBtn.style.fontSize = `${yesFontSize}rem`;
    yesBtn.style.padding = `${newPadding}px ${newPadding * 2}px`;

    // Optional: Move "No" button slightly to make it chaotic (fun effect)
    // const randomX = Math.random() * 50 - 25;
    // const randomY = Math.random() * 50 - 25;
    // noBtn.style.transform = `translate(${randomX}px, ${randomY}px)`;
});

yesBtn.addEventListener('click', () => {
    // Hide buttons and question
    document.querySelector('.buttons').style.display = 'none';
    questionText.style.display = 'none';

    // Change image to happy cat
    // Assuming assets are in the assets folder
    catImg.src = "assets/happy_bear.svg";

    // Show success message
    mainContainer.innerHTML = ''; // clear everything
    mainContainer.appendChild(catImg); // add happy cat back

    const successText = document.createElement('div');
    successText.innerHTML = "Yaaay I knew it, I love you! ❤️";
    successText.classList.add('header_text');
    successText.style.marginTop = "20px";

    mainContainer.appendChild(successText);
});
