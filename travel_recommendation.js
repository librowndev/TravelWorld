



/**
 * Travel Recommendation System
 * Handles search, results display, and contact form interactions for the TravelWorld website.
 */

// Global variables to store DOM element references
let searchInput;
let btnSearch;
let btnClear;
let resultsContainer;

/**
 * Initializes the application once the DOM is fully loaded.
 * Sets up event listeners for search and clear buttons.
 */
document.addEventListener('DOMContentLoaded', () => {
    searchInput = document.getElementById('search-inputs');
    btnSearch = document.getElementById('search-btn');
    btnClear = document.getElementById('clear-btn');
    resultsContainer = document.getElementById('results-container');

    if (btnSearch) {
        btnSearch.addEventListener('click', (event) => {
            event.preventDefault();
            getSearchValue();
        });
    }
    
    if (btnClear) {
        btnClear.addEventListener('click', (event) => {
            event.preventDefault();
            clearSearch();
        });
    }
});

/**
 * Reads the value from the search input, fetches travel recommendation data,
 * and filters results based on keywords (beach, temple, country).
 * @returns {Promise|void} A promise for the fetch operation or nothing if input is invalid.
 */
function getSearchValue() {
    if (!searchInput) return;
    const searchValue = searchInput.value.toLowerCase().trim();
    if (searchValue === "") {
        if (resultsContainer) resultsContainer.innerHTML = '';
        return;
    }

    return fetch(`travel_recommendation_api.json`)
        .then(response => response.json())
        .then(data => {
            let results = [];
            if (searchValue === 'beach' || searchValue === 'beaches') {
                results = (data.beaches || []).map(b => ({ ...b, category: 'Beach' }));
            } else if (searchValue === 'temple' || searchValue === 'temples') {
                results = (data.temples || []).map(t => ({ ...t, category: 'Temple' }));
            } else if (searchValue === 'country' || searchValue === 'countries') {
                if (data.countries) {
                    data.countries.forEach(country => {
                        const cities = country.cities || [];
                        cities.forEach(city => {
                            city.countryName = country.name;
                            results.push(city);
                        });
                    });
                }
                } else if (data.countries) {
        const country = data.countries.find(c => c.name.toLowerCase() === searchValue);
        if (country && country.cities) {
            results = country.cities.map(city => ({
                ...city,
                countryName: country.name
            }));
        }
    }

            displayResults(results);
        })
        .catch(error => {
            console.error('Error fetching data:', error);
        });
}

/**
 * Dynamically creates and injects HTML elements into the results container
 * based on the provided search results array.
 * @param {Array<Object>} results - The list of travel destination objects to display.
 */
function displayResults(results) {
    if (!resultsContainer) return;
    
    resultsContainer.innerHTML = '';
    resultsContainer.style.display = 'flex';

    if (results.length > 0) {
        const clearBtn = document.createElement('button');
        clearBtn.id = 'clear-results-btn';
        clearBtn.className = 'clear-results-btn';
        clearBtn.innerText = 'Clear Results';
        resultsContainer.appendChild(clearBtn);
        
        clearBtn.addEventListener('click', (event) => {
            event.preventDefault();
            clearSearch();
        });
    }

    if (results.length === 0) {
        resultsContainer.innerHTML = '<div class="result-card"><div class="result-card-content"><p>No results found. Please try a different keyword.</p></div></div>';
        return;
    }

    results.forEach(item => {
        const resultCard = document.createElement('div');
        resultCard.classList.add('result-card');

        resultCard.innerHTML = `
            <img src="${item.imageUrl}" alt="${item.name}">
            <div class="result-card-content">
                <h3>${item.countryName ? item.countryName + ': ' : ''}${item.category ? item.category + ': ' : ''}${item.name}</h3>
                <p>${item.description}</p>
                <button>Visit</button>
            </div>
        `;
        resultsContainer.appendChild(resultCard);
    });
}

/**
 * Resets the search input field and clears any displayed search results.
 */
function clearSearch() {
    if (searchInput) {
        searchInput.value = '';
    }
    if (resultsContainer) {
        resultsContainer.innerHTML = '';
        resultsContainer.style.display = 'none';
    }
}

/**
 * Clears the contact form fields (name, email, message) and displays
 * a confirmation popup on the Contact Us page.
 */
function contactUs() {
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const message = document.getElementById('contactbox');

    if (name) name.value = '';
    if (email) email.value = '';
    if (message) message.value = '';

    const popup = document.getElementById('popup');
    if (popup) {
        popup.style.display = 'block';
    }
}

/**
 * Shows or hides the contact form confirmation popup.
 * @param {boolean} bool - True to show the popup, false to hide it.
 */
function showPopup(bool) {
    const popup = document.getElementById('popup');
    if (popup) {
        popup.style.display = bool ? 'block' : 'none';
    }
}