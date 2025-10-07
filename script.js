let deals = [];

fetch('deals.json')
    .then(response => response.json())
    .then(data => {
        deals = data;
        displayDeals(deals);
    });

const findButton = document.getElementById('find-button');
const zipcodeInput = document.getElementById('zipcode-input');
const dealsContainer = document.getElementById('deals-container');

findButton.addEventListener('click', () => {
    const zip = zipcodeInput.value.trim().toLowerCase();
    const filtered = deals.filter(deal =>
        deal.city.toLowerCase().includes(zip) ||
        deal.zip.toLowerCase().includes(zip)
    );
    displayDeals(filtered);
});

function displayDeals(dealsToShow) {
    dealsContainer.innerHTML = '';
    if(dealsToShow.length === 0) {
        dealsContainer.innerHTML = '<p>No deals found for this ZIP code.</p>';
        return;
    }
    dealsToShow.forEach(deal => {
        const card = document.createElement('div');
        card.className = 'deal-card';
        card.innerHTML = `
            <h3>${deal.product_name}</h3>
            <p><strong>Store:</strong> ${deal.store_name}, ${deal.city}</p>
            <p><strong>Price:</strong> Was $${deal.old_price} → Now $${deal.new_price}</p>
            <p><strong>Category:</strong> ${deal.category}</p>
            <img src="${deal.image}" alt="${deal.product_name}">
            <a href="${deal.deal_link}" target="_blank">View Deal</a>
        `;
        dealsContainer.appendChild(card);
    });
}