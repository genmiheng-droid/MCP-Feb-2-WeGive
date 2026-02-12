import SiteHeader from './site-header.js';

customElements.define('site-header', SiteHeader);

// Centralized state for donations
let donations = [];
let nextDonationId = 0;

document.addEventListener('DOMContentLoaded', () => {
    // --- DOM Elements ---
    const learnMoreBtn = document.getElementById('learn-more-btn');
    const donationCategories = document.getElementById('donation-categories');
    const latestDonations = document.getElementById('latest-donations');
    const donationListings = document.getElementById('donation-listings');

    // Corporate Registration Modal
    const registrationModal = document.getElementById('registration-modal');
    const registerBtn = document.getElementById('register-btn');
    const registrationForm = document.getElementById('registration-form');
    const itemList = document.getElementById('item-list');
    const addItemBtn = document.getElementById('add-item-btn');

    // NGO Browsing Modal
    const ngoModal = document.getElementById('ngo-modal');
    const browseDonationsBtn = document.getElementById('browse-donations-btn');
    const ngoClaimForm = document.getElementById('ngo-claim-form');
    const ngoDonationListings = document.getElementById('ngo-donation-listings');

    // --- Modals Show/Hide Logic ---
    const showModal = (modal) => modal.classList.remove('hidden');
    const hideModal = (modal) => modal.classList.add('hidden');

    // --- Event Listeners ---

    // Show Corporate Registration Modal
    if (registerBtn) {
        registerBtn.addEventListener('click', (e) => {
            e.preventDefault();
            showModal(registrationModal);
        });
    }

    // Show NGO Browsing Modal
    if (browseDonationsBtn) {
        browseDonationsBtn.addEventListener('click', (e) => {
            e.preventDefault();
            populateNgoDonationList();
            showModal(ngoModal);
        });
    }

    // Universal Close Buttons & Backdrop Click
    document.querySelectorAll('.modal .close-button, .modal').forEach(el => {
        el.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal') || e.target.classList.contains('close-button')) {
                e.currentTarget.closest('.modal').classList.add('hidden');
            }
        });
    });

    // "Learn More" Button
    if (learnMoreBtn && donationCategories) {
        learnMoreBtn.addEventListener('click', (e) => {
            e.preventDefault();
            donationCategories.classList.remove('hidden');
            donationCategories.scrollIntoView({ behavior: 'smooth' });
        });
    }

    // Add item in Corporate Form
    if (addItemBtn) {
        addItemBtn.addEventListener('click', () => {
            const newItemEntry = document.createElement('div');
            newItemEntry.classList.add('item-entry');
            newItemEntry.innerHTML = `
                <select name="itemCategory[]" required>
                    <option value="" disabled selected>Select a Category</option>
                    <option value="office-furniture">Office Furniture</option>
                    <option value="electronics">Electronics</option>
                    <option value="clothing">Clothing</option>
                    <option value="non-perishable-food">Non-Perishable Food</option>
                </select>
                <textarea name="itemDescription[]" placeholder="Item Description" required></textarea>
                <input type="number" name="itemQuantity[]" placeholder="Quantity" min="1" required>
                <input type="file" name="itemImage[]" accept="image/*">
            `;
            itemList.appendChild(newItemEntry);
        });
    }

    // Corporate Registration Form Submission
    if (registrationForm) {
        registrationForm.addEventListener('submit', handleCorporateFormSubmit);
    }

    // NGO Claim Form Submission
    if (ngoClaimForm) {
        ngoClaimForm.addEventListener('submit', handleNgoFormSubmit);
    }

    // --- Core Functions ---

    function handleCorporateFormSubmit(e) {
        e.preventDefault();
        const formData = new FormData(registrationForm);
        const corporationName = formData.get('corporationName');
        const itemCategories = formData.getAll('itemCategory[]');
        const itemDescriptions = formData.getAll('itemDescription[]');
        const itemQuantities = formData.getAll('itemQuantity[]');
        const itemImages = formData.getAll('itemImage[]');

        const promises = itemImages.map(file => {
            return new Promise((resolve) => {
                if (file && file.size > 0) {
                    const reader = new FileReader();
                    reader.onload = (event) => resolve(event.target.result);
                    reader.readAsDataURL(file);
                } else {
                    resolve(null); // Resolve with null if no image
                }
            });
        });

        Promise.all(promises).then(images => {
            images.forEach((imageData, index) => {
                const newDonation = {
                    id: nextDonationId++,
                    corporation: corporationName,
                    category: itemCategories[index],
                    description: itemDescriptions[index],
                    quantity: parseInt(itemQuantities[index], 10),
                    image: imageData,
                };
                donations.push(newDonation);
            });

            renderPublicDonations();

            alert('Thank you for your donation!');
            registrationForm.reset();
            while (itemList.children.length > 1) {
                itemList.removeChild(itemList.lastChild);
            }
            hideModal(registrationModal);
            if (donations.length > 0) {
                latestDonations.classList.remove('hidden');
                latestDonations.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    function handleNgoFormSubmit(e) {
        e.preventDefault();
        const formData = new FormData(ngoClaimForm);
        const claimedItems = formData.getAll('donationId');

        claimedItems.forEach(donationId => {
            const id = parseInt(donationId, 10);
            const quantityToClaim = parseInt(formData.get(`quantity_${id}`), 10);
            const donation = donations.find(d => d.id === id);

            if (donation && quantityToClaim > 0) {
                donation.quantity -= quantityToClaim;
            }
        });

        renderPublicDonations();
        alert('Your request has been submitted!');
        hideModal(ngoModal);
    }

    function renderPublicDonations() {
        donationListings.innerHTML = '';
        const availableDonations = donations.filter(d => d.quantity > 0);
        
        if (availableDonations.length > 0) {
            latestDonations.classList.remove('hidden');
        } else {
            latestDonations.classList.add('hidden');
        }

        availableDonations.forEach(donation => {
            const donationCard = document.createElement('div');
            donationCard.classList.add('donation-card');

            const categoryName = donation.category.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
            const imageHtml = donation.image ? `<img src="${donation.image}" alt="${donation.description}">` : '';

            donationCard.innerHTML = `
                ${imageHtml}
                <div class="donation-card-content">
                    <h3>${categoryName}</h3>
                    <p>From: <strong>${donation.corporation}</strong></p>
                    <p class="description">${donation.description}</p>
                    <p>Available Quantity: <strong>${donation.quantity}</strong></p>
                </div>
            `;
            donationListings.appendChild(donationCard);
        });
    }

    function populateNgoDonationList() {
        ngoDonationListings.innerHTML = '';
        const availableDonations = donations.filter(d => d.quantity > 0);

        if (availableDonations.length === 0) {
            ngoDonationListings.innerHTML = '<p>No donations are currently available. Please check back later.</p>';
            ngoClaimForm.querySelector('button[type="submit"]').style.display = 'none';
            return;
        }

        ngoClaimForm.querySelector('button[type="submit"]').style.display = 'block';

        availableDonations.forEach(donation => {
            const item = document.createElement('div');
            item.classList.add('ngo-donation-item');

            const categoryName = donation.category.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
            const imageHtml = donation.image ? `<img src="${donation.image}" alt="${donation.description}">` : '';

            item.innerHTML = `
                ${imageHtml}
                <div class="ngo-donation-details">
                    <h3>${categoryName}</h3>
                    <p>${donation.description}</p>
                    <p>Available: ${donation.quantity}</p>
                </div>
                <div class="ngo-donation-claim">
                    <input type="checkbox" name="donationId" value="${donation.id}" onchange="toggleQuantityInput(this, ${donation.id}, ${donation.quantity})">
                     <div id="quantity-controls-${donation.id}" class="quantity-controls hidden">
                        <label for="quantity_${donation.id}">Claim:</label>
                        <input type="number" name="quantity_${donation.id}" min="1" max="${donation.quantity}" value="1">
                    </div>
                </div>
            `;
            ngoDonationListings.appendChild(item);
        });
    }
});

// Make this function global so inline onchange can call it
window.toggleQuantityInput = (checkbox, id, maxQuantity) => {
    const quantityControls = document.getElementById(`quantity-controls-${id}`);
    const quantityInput = quantityControls.querySelector('input');

    if (checkbox.checked) {
        quantityControls.classList.remove('hidden');
        quantityInput.max = maxQuantity;
    } else {
        quantityControls.classList.add('hidden');
        quantityInput.value = 1; // Reset on uncheck
    }
};
