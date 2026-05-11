const regForm = document.getElementById('regForm');
const regPage = document.getElementById('registration-page');
const quotePage = document.getElementById('quotes-page');
const quoteDisplay = document.getElementById('quote-display');
const authorDisplay = document.getElementById('author-display');
const getQuoteBtn = document.getElementById('get-quote-btn');

function fetchNewQuote() {
    fetch('https://dummyjson.com/quotes/random')
        .then(res => res.json())
        .then(data => {
            quoteDisplay.innerText = `"${data.quote}"`;
            authorDisplay.innerText = `- ${data.author}`;
        })
        .catch(err => {
            quoteDisplay.innerText = "Failed to load quote. Try again.";
        });
}

// Handle transition from Form to Quotes
regForm.addEventListener('submit', (e) => {
    e.preventDefault();
    regPage.classList.add('hidden');
    quotePage.classList.remove('hidden');
    
    // Load the first quote immediately
    fetchNewQuote();
});

// Load another quote on button click
getQuoteBtn.addEventListener('click', fetchNewQuote);
