// Get references to DOM elements
const quoteText = document.getElementById('quote-text');
const quoteAuthor = document.getElementById('quote-author');
const newQuoteBtn = document.getElementById('new-quote-btn');

// Function to get a random quote from the quotes array
function getRandomQuote() {
    // Generate a random index between 0 and the length of the quotes array
    const randomIndex = Math.floor(Math.random() * quotes.length);
    
    // Return the quote at the random index
    return quotes[randomIndex];
}

// Function to display a new random quote on the page
function displayNewQuote() {
    // Get a random quote
    const randomQuote = getRandomQuote();
    
    // Update the quote text element with the quote text
    quoteText.textContent = `"${randomQuote.text}"`;
    
    // Update the author element with the author name
    quoteAuthor.textContent = `— ${randomQuote.author}`;
}

// Add click event listener to the button
newQuoteBtn.addEventListener('click', displayNewQuote);

// Display a random quote when the page loads
window.addEventListener('load', displayNewQuote);
