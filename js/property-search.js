// Property Search Handler
class PropertySearch {
    constructor() {
        this.init();
        this.properties = []; // Will be populated from API or data source
        this.filteredProperties = [];
        this.currentFilters = {};
    }
    
    init() {
        this.bindEvents();
        this.loadProperties();
        this.setupFilterAnimations();
    }
    
    bindEvents() {
        const searchForm = document.getElementById('propertySearchForm');
        if (searchForm) {
            searchForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.performSearch();
            });
        }
        
        // Real-time search as user types
        const searchInput = document.getElementById('searchLocation');
        if (searchInput) {
            searchInput.addEventListener('input', this.debounce(() => {
                this.performSearch();
            }, 500));
        }
        
        // Filter change handlers
        const filterSelects = searchForm?.querySelectorAll('select');
        filterSelects?.forEach(select => {
            select.addEventListener('change', () => {
                this.performSearch();
            });
        });
    }
    
    loadProperties() {
        // In a real application, this would fetch from an API
        // For now, using sample data
        this.properties = this.getSampleProperties();
        this.filteredProperties = [...this.properties];
        
        // If we're on a dedicated search results page, display them
        if (window.location.pathname.includes('search') || 
            window.location.pathname.includes('buyers') ||
            window.location.pathname.includes('sellers')) {
            this.displayProperties();
        }
    }
    
    getSampleProperties() {
        return [
            {
                id: 1,
                title: "Luxury Waterfront Home",
                price: 1250000,
                beds: 4,
                baths: 3,
                sqft: 3200,
                location: "Marina District, San Francisco",
                type: "home",
                image: "https://www.brucejay.com/wp-content/uploads/2018/03/slider1.png",
                description: "Stunning waterfront property with panoramic bay views"
            },
            {
                id: 2,
                title: "Modern Downtown Condo",
                price: 850000,
                beds: 2,
                baths: 2,
                sqft: 1400,
                location: "Downtown, San Francisco",
                type: "condo",
                image: "https://www.brucejay.com/wp-content/uploads/2018/03/slider2.png",
                description: "Contemporary condo in the heart of the city"
            },
            {
                id: 3,
                title: "Investment Property",
                price: 2200000,
                beds: 6,
                baths: 4,
                sqft: 4500,
                location: "Sunset District, San Francisco",
                type: "investment",
                image: "https://www.brucejay.com/wp-content/uploads/2018/03/slider3.png",
                description: "Multi-unit investment opportunity with excellent returns"
            },
            {
                id: 4,
                title: "Commercial Office Building",
                price: 3500000,
                beds: 0,
                baths: 8,
                sqft: 12000,
                location: "Financial District, San Francisco",
                type: "commercial",
                image: "https://www.brucejay.com/wp-content/uploads/2018/03/slider4.png",
                description: "Prime commercial property in financial district"
            },
            {
                id: 5,
                title: "Family Home with Garden",
                price: 975000,
                beds: 3,
                baths: 2,
                sqft: 2200,
                location: "Richmond District, San Francisco",
                type: "home",
                image: "https://www.brucejay.com/wp-content/uploads/2018/03/slider5.png",
                description: "Charming family home with beautiful garden"
            },
            {
                id: 6,
                title: "Luxury Penthouse",
                price: 4200000,
                beds: 3,
                baths: 3,
                sqft: 2800,
                location: "Pacific Heights, San Francisco",
                type: "condo",
                image: "https://www.brucejay.com/wp-content/uploads/2018/03/slider6.png",
                description: "Exclusive penthouse with city views"
            }
        ];
    }
    
    performSearch() {
        const form = document.getElementById('propertySearchForm');
        if (!form) return;
        
        // Collect filter values
        const filters = {
            location: document.getElementById('searchLocation')?.value.toLowerCase() || '',
            priceMin: parseInt(document.getElementById('priceMin')?.value) || 0,
            priceMax: parseInt(document.getElementById('priceMax')?.value) || Infinity,
            beds: parseInt(document.getElementById('beds')?.value) || 0,
            baths: parseInt(document.getElementById('baths')?.value) || 0
        };
        
        this.currentFilters = filters;
        
        // Filter properties
        this.filteredProperties = this.properties.filter(property => {
            return this.matchesFilters(property, filters);
        });
        
        // Add search animation
        this.animateSearch();
        
        // Display results if on appropriate page
        if (this.shouldDisplayResults()) {
            this.displayProperties();
        } else {
            // Redirect to search results page
            this.redirectToResults();
        }
    }
    
    matchesFilters(property, filters) {
        // Location filter
        if (filters.location && 
            !property.location.toLowerCase().includes(filters.location) &&
            !property.title.toLowerCase().includes(filters.location)) {
            return false;
        }
        
        // Price filters
        if (property.price < filters.priceMin || property.price > filters.priceMax) {
            return false;
        }
        
        // Beds filter
        if (filters.beds > 0 && property.beds < filters.beds) {
            return false;
        }
        
        // Baths filter
        if (filters.baths > 0 && property.baths < filters.baths) {
            return false;
        }
        
        return true;
    }
    
    shouldDisplayResults() {
        const path = window.location.pathname;
        return path.includes('search') || 
               path.includes('buyers') || 
               path.includes('sellers') ||
               path.includes('rentals');
    }
    
    redirectToResults() {
        const params = new URLSearchParams();
        Object.entries(this.currentFilters).forEach(([key, value]) => {
            if (value && value !== 0 && value !== Infinity) {
                params.append(key, value);
            }
        });
        
        // Store results in sessionStorage for the results page
        sessionStorage.setItem('searchResults', JSON.stringify(this.filteredProperties));
        sessionStorage.setItem('searchFilters', JSON.stringify(this.currentFilters));
        
        // Redirect to buyers page with search results
        window.location.href = `buyers.html?${params.toString()}`;
    }
    
    displayProperties() {
        let container = document.getElementById('searchResults');
        
        // Create container if it doesn't exist
        if (!container) {
            container = this.createResultsContainer();
        }
        
        // Clear existing results
        container.innerHTML = '';
        
        if (this.filteredProperties.length === 0) {
            this.displayNoResults(container);
            return;
        }
        
        // Display results count
        const resultsCount = document.createElement('div');
        resultsCount.className = 'results-count-3d';
        resultsCount.innerHTML = `
            <h3>Found ${this.filteredProperties.length} Properties</h3>
            <p>Matching your search criteria</p>
        `;
        container.appendChild(resultsCount);
        
        // Create results grid
        const resultsGrid = document.createElement('div');
        resultsGrid.className = 'results-grid-3d';
        
        this.filteredProperties.forEach((property, index) => {
            const card = this.createPropertyCard(property, index);
            resultsGrid.appendChild(card);
        });
        
        container.appendChild(resultsGrid);
        
        // Animate results appearance
        this.animateResults();
    }
    
    createResultsContainer() {
        const container = document.createElement('section');
        container.id = 'searchResults';
        container.className = 'search-results-section-3d';
        
        // Insert after search section or at beginning of main content
        const searchSection = document.querySelector('.search-section-3d');
        if (searchSection) {
            searchSection.parentNode.insertBefore(container, searchSection.nextSibling);
        } else {
            const main = document.querySelector('main') || document.body;
            main.appendChild(container);
        }
        
        return container;
    }
    
    createPropertyCard(property, index) {
        const card = document.createElement('div');
        card.className = 'property-card-3d animate-child';
        card.style.animationDelay = `${index * 0.1}s`;
        
        card.innerHTML = `
            <div class="property-image-container">
                <img src="${property.image}" alt="${property.title}" class="property-image">
                <div class="property-type-badge">${property.type}</div>
            </div>
            <div class="property-info">
                <div class="property-price">$${property.price.toLocaleString()}</div>
                <h3 class="property-title">${property.title}</h3>
                <div class="property-details">
                    ${property.beds > 0 ? `<span><i class="fas fa-bed"></i> ${property.beds} beds</span>` : ''}
                    ${property.baths > 0 ? `<span><i class="fas fa-bath"></i> ${property.baths} baths</span>` : ''}
                    ${property.sqft > 0 ? `<span><i class="fas fa-expand-arrows-alt"></i> ${property.sqft.toLocaleString()} sq ft</span>` : ''}
                </div>
                <div class="property-location">
                    <i class="fas fa-map-marker-alt"></i> ${property.location}
                </div>
                <p class="property-description">${property.description}</p>
                <div class="property-actions">
                    <button class="btn view-details-btn" data-property-id="${property.id}">
                        <i class="fas fa-eye"></i> View Details
                    </button>
                    <button class="btn contact-btn" data-property-id="${property.id}">
                        <i class="fas fa-phone"></i> Contact
                    </button>
                </div>
            </div>
        `;
        
        // Add click handlers
        const viewDetailsBtn = card.querySelector('.view-details-btn');
        const contactBtn = card.querySelector('.contact-btn');
        
        viewDetailsBtn.addEventListener('click', () => {
            this.showPropertyDetails(property);
        });
        
        contactBtn.addEventListener('click', () => {
            this.initiateContact(property);
        });
        
        return card;
    }
    
    displayNoResults(container) {
        container.innerHTML = `
            <div class="no-results-3d">
                <i class="fas fa-search fa-3x"></i>
                <h3>No Properties Found</h3>
                <p>We couldn't find any properties matching your criteria.</p>
                <p>Try adjusting your search filters or contact us for more options.</p>
                <button class="btn reset-search-btn">Reset Search</button>
            </div>
        `;
        
        const resetBtn = container.querySelector('.reset-search-btn');
        resetBtn.addEventListener('click', () => {
            this.resetSearch();
        });
    }
    
    resetSearch() {
        const form = document.getElementById('propertySearchForm');
        if (form) {
            form.reset();
            this.currentFilters = {};
            this.filteredProperties = [...this.properties];
            this.displayProperties();
        }
    }
    
    showPropertyDetails(property) {
        // Create modal or navigate to detail page
        const modal = this.createPropertyModal(property);
        document.body.appendChild(modal);
        
        // Add 3D entrance animation
        setTimeout(() => {
            modal.classList.add('active');
        }, 100);
    }
    
    createPropertyModal(property) {
        const modal = document.createElement('div');
        modal.className = 'property-modal-3d';
        
        modal.innerHTML = `
            <div class="modal-backdrop" onclick="this.parentNode.remove()"></div>
            <div class="modal-content-3d">
                <button class="modal-close" onclick="this.parentNode.parentNode.remove()">
                    <i class="fas fa-times"></i>
                </button>
                <div class="modal-image">
                    <img src="${property.image}" alt="${property.title}">
                </div>
                <div class="modal-info">
                    <div class="property-price">$${property.price.toLocaleString()}</div>
                    <h2>${property.title}</h2>
                    <div class="property-details">
                        ${property.beds > 0 ? `<span><i class="fas fa-bed"></i> ${property.beds} beds</span>` : ''}
                        ${property.baths > 0 ? `<span><i class="fas fa-bath"></i> ${property.baths} baths</span>` : ''}
                        ${property.sqft > 0 ? `<span><i class="fas fa-expand-arrows-alt"></i> ${property.sqft.toLocaleString()} sq ft</span>` : ''}
                    </div>
                    <div class="property-location">
                        <i class="fas fa-map-marker-alt"></i> ${property.location}
                    </div>
                    <p>${property.description}</p>
                    <div class="modal-actions">
                        <button class="btn primary-btn">Schedule Viewing</button>
                        <button class="btn secondary-btn">Request Info</button>
                    </div>
                </div>
            </div>
        `;
        
        return modal;
    }
    
    initiateContact(property) {
        // Scroll to contact form and pre-fill with property info
        const contactForm = document.getElementById('contactForm');
        if (contactForm) {
            const commentsField = contactForm.querySelector('#comments');
            if (commentsField) {
                commentsField.value = `I'm interested in the property: ${property.title} (${property.location}) - $${property.price.toLocaleString()}`;
            }
            
            contactForm.scrollIntoView({ behavior: 'smooth' });
            
            // Highlight the form
            contactForm.parentElement.style.background = 'linear-gradient(135deg, #e3f2fd, #f8f9fa)';
            setTimeout(() => {
                contactForm.parentElement.style.background = '';
            }, 3000);
        }
    }
    
    animateSearch() {
        const searchBtn = document.querySelector('.search-btn-3d');
        if (searchBtn) {
            searchBtn.classList.add('searching');
            searchBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Searching...';
            
            setTimeout(() => {
                searchBtn.classList.remove('searching');
                searchBtn.innerHTML = '<i class="fas fa-search"></i> Search';
            }, 1000);
        }
    }
    
    animateResults() {
        const cards = document.querySelectorAll('.property-card-3d.animate-child');
        cards.forEach((card, index) => {
            setTimeout(() => {
                card.classList.add('animate-in');
            }, index * 100);
        });
    }
    
    setupFilterAnimations() {
        const filterElements = document.querySelectorAll('.search-field-3d');
        
        filterElements.forEach(field => {
            const input = field.querySelector('input, select');
            if (input) {
                input.addEventListener('focus', () => {
                    field.style.transform = 'translateZ(25px) scale(1.02)';
                });
                
                input.addEventListener('blur', () => {
                    field.style.transform = 'translateZ(10px) scale(1)';
                });
            }
        });
    }
    
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
}

// Initialize property search
document.addEventListener('DOMContentLoaded', () => {
    new PropertySearch();
});

// Load saved search results if coming from redirect
window.addEventListener('load', () => {
    const savedResults = sessionStorage.getItem('searchResults');
    const savedFilters = sessionStorage.getItem('searchFilters');
    
    if (savedResults && savedFilters) {
        const propertySearch = new PropertySearch();
        propertySearch.filteredProperties = JSON.parse(savedResults);
        propertySearch.currentFilters = JSON.parse(savedFilters);
        propertySearch.displayProperties();
        
        // Clear saved data
        sessionStorage.removeItem('searchResults');
        sessionStorage.removeItem('searchFilters');
    }
});

// Add CSS for property search components
const searchStyles = `
    .results-grid-3d {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
        gap: 30px;
        margin-top: 30px;
        perspective: 1000px;
    }
    
    .results-count-3d {
        text-align: center;
        padding: 20px;
        background: linear-gradient(135deg, #f8f9fa, #e9ecef);
        border-radius: 15px;
        margin-bottom: 20px;
        transform: translateZ(20px);
    }
    
    .property-type-badge {
        position: absolute;
        top: 15px;
        right: 15px;
        background: linear-gradient(135deg, #007bff, #0056b3);
        color: white;
        padding: 5px 15px;
        border-radius: 15px;
        font-size: 0.8rem;
        font-weight: 600;
        text-transform: capitalize;
        z-index: 2;
    }
    
    .property-image-container {
        position: relative;
        overflow: hidden;
        border-radius: 15px 15px 0 0;
    }
    
    .property-actions {
        display: flex;
        gap: 10px;
        margin-top: 15px;
    }
    
    .property-actions .btn {
        flex: 1;
        padding: 10px;
        font-size: 0.9rem;
    }
    
    .no-results-3d {
        text-align: center;
        padding: 60px 20px;
        color: #666;
        transform: translateZ(20px);
    }
    
    .no-results-3d i {
        margin-bottom: 20px;
        opacity: 0.5;
    }
    
    .property-modal-3d {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
        opacity: 0;
        transition: all 0.3s ease;
    }
    
    .property-modal-3d.active {
        opacity: 1;
    }
    
    .modal-backdrop {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.8);
        backdrop-filter: blur(5px);
    }
    
    .modal-content-3d {
        position: relative;
        background: white;
        border-radius: 20px;
        max-width: 800px;
        max-height: 90vh;
        overflow-y: auto;
        margin: 20px;
        transform: translateZ(50px) scale(0.9);
        transition: all 0.3s ease;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
    }
    
    .property-modal-3d.active .modal-content-3d {
        transform: translateZ(50px) scale(1);
    }
    
    .modal-close {
        position: absolute;
        top: 20px;
        right: 20px;
        width: 40px;
        height: 40px;
        border: none;
        background: rgba(0, 0, 0, 0.5);
        color: white;
        border-radius: 50%;
        cursor: pointer;
        z-index: 10;
        transition: all 0.3s ease;
    }
    
    .modal-close:hover {
        background: rgba(0, 0, 0, 0.8);
        transform: scale(1.1);
    }
    
    .modal-image {
        height: 300px;
        overflow: hidden;
        border-radius: 20px 20px 0 0;
    }
    
    .modal-image img {
        width: 100%;
        height: 100%;
        object-fit: cover;
    }
    
    .modal-info {
        padding: 30px;
    }
    
    .modal-actions {
        display: flex;
        gap: 15px;
        margin-top: 30px;
    }
    
    .modal-actions .btn {
        flex: 1;
        padding: 15px;
        font-size: 1rem;
    }
    
    .primary-btn {
        background: linear-gradient(135deg, #007bff, #0056b3);
        color: white;
    }
    
    .secondary-btn {
        background: white;
        color: #007bff;
        border: 2px solid #007bff;
    }
    
    .search-results-section-3d {
        padding: 60px 0;
        background: #fff;
    }
    
    @media (max-width: 768px) {
        .results-grid-3d {
            grid-template-columns: 1fr;
            gap: 20px;
        }
        
        .property-actions {
            flex-direction: column;
        }
        
        .modal-content-3d {
            margin: 10px;
            max-height: 95vh;
        }
        
        .modal-info {
            padding: 20px;
        }
        
        .modal-actions {
            flex-direction: column;
        }
    }
`;

// Inject search styles
const searchStyleElement = document.createElement('style');
searchStyleElement.textContent = searchStyles;
document.head.appendChild(searchStyleElement);
