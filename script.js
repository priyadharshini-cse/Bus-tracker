// Global variables
let currentScreen = 'login';
let map = null;
let busMarker = null;
let otpTimer = null;
let searchResults = null;

// Mock data for demonstration
const mockBuses = {
    '123': {
        id: '123',
        route: 'Downtown to Airport',
        currentLocation: { lat: 40.7128, lng: -74.0060 },
        nextStop: 'Central Station',
        availableSeats: 15,
        totalSeats: 50,
        status: 'available',
        driver: 'John Smith',
        lastUpdate: new Date()
    },
    '456': {
        id: '456',
        route: 'University to Mall',
        currentLocation: { lat: 40.7589, lng: -73.9851 },
        nextStop: 'Times Square',
        availableSeats: 2,
        totalSeats: 45,
        status: 'overloaded',
        driver: 'Sarah Johnson',
        lastUpdate: new Date()
    },
    '789': {
        id: '789',
        route: 'Suburb to City Center',
        currentLocation: { lat: 40.7505, lng: -73.9934 },
        nextStop: 'Grand Central',
        availableSeats: 0,
        totalSeats: 40,
        status: 'overloaded',
        driver: 'Mike Wilson',
        lastUpdate: new Date()
    }
};

const mockRoutes = {
    'downtown to airport': ['123'],
    'university to mall': ['456'],
    'suburb to city center': ['789']
};

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Check if user is already logged in
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (isLoggedIn === 'true') {
        showScreen('busSearch');
    } else {
        showScreen('login');
    }

    // Set up event listeners
    setupEventListeners();
}

function setupEventListeners() {
    // Login form submission
    document.getElementById('loginForm').addEventListener('submit', handleLoginSubmit);
    
    // Logout button
    document.getElementById('logoutBtn').addEventListener('click', handleLogout);
    
    // Search functionality
    document.getElementById('searchBtn').addEventListener('click', handleSearch);
    
    // Tab switching
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', handleTabSwitch);
    });
    
    // Popular route buttons
    document.querySelectorAll('.route-btn').forEach(btn => {
        btn.addEventListener('click', handlePopularRoute);
    });
}

// Screen management
function showScreen(screenName) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    
    document.getElementById(screenName + 'Screen').classList.add('active');
    currentScreen = screenName;
    
    if (screenName === 'main') {
        initializeMap();
    }
}

// Login submission
function handleLoginSubmit(e) {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    if (!email) {
        showNotification('Please enter your email address', 'error');
        return;
    }
    
    if (!password) {
        showNotification('Please enter your password', 'error');
        return;
    }
    
    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    if (password.length < 6) {
        showNotification('Password must be at least 6 characters long', 'error');
        return;
    }
    
    showLoading(true);
    
    // Simulate API call
    setTimeout(() => {
        showLoading(false);
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('userEmail', email);
        showScreen('busSearch');
        showNotification('Login successful! Welcome to Bus Tracker', 'success');
    }, 1500);
}


// Logout functionality
function handleLogout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userEmail');
    showScreen('login');
    
    // Clear form data
    document.getElementById('email').value = '';
    document.getElementById('password').value = '';
    
    showNotification('Logged out successfully', 'success');
}

// Tab switching
function handleTabSwitch(e) {
    const tabName = e.target.dataset.tab;
    
    // Update tab buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    e.target.classList.add('active');
    
    // Update tab content
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    document.getElementById(tabName + 'Tab').classList.add('active');
}

// Popular route selection
function handlePopularRoute(e) {
    const route = e.target.dataset.route;
    
    // Switch to route tab
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector('[data-tab="route"]').classList.add('active');
    
    // Update tab content
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    document.getElementById('routeTab').classList.add('active');
    
    // Fill the route input
    document.getElementById('routeInput').value = route;
    
    showNotification(`Selected route: ${route}`, 'success');
}

// Search functionality
function handleSearch() {
    const activeTab = document.querySelector('.tab-btn.active').dataset.tab;
    let searchTerm = '';
    
    if (activeTab === 'busNumber') {
        searchTerm = document.getElementById('busNumberInput').value.trim();
    } else {
        searchTerm = document.getElementById('routeInput').value.trim().toLowerCase();
    }
    
    if (!searchTerm) {
        showNotification('Please enter search criteria', 'error');
        return;
    }
    
    showLoading(true);
    
    // Simulate search
    setTimeout(() => {
        let results = null;
        
        if (activeTab === 'busNumber') {
            results = mockBuses[searchTerm];
        } else {
            const busIds = mockRoutes[searchTerm];
            if (busIds && busIds.length > 0) {
                results = mockBuses[busIds[0]];
            }
        }
        
        showLoading(false);
        
        if (results) {
            searchResults = results;
            displaySearchResults(results);
            showNotification('Bus found!', 'success');
        } else {
            showNotification('No bus found with the given criteria', 'error');
        }
    }, 1500);
}

function displaySearchResults(bus) {
    const resultsSection = document.getElementById('resultsSection');
    resultsSection.style.display = 'block';
    
    // Update bus information
    document.getElementById('busTitle').textContent = `Bus ${bus.id} - ${bus.route}`;
    document.getElementById('availableSeats').textContent = bus.availableSeats;
    document.getElementById('nextStop').textContent = bus.nextStop;
    document.getElementById('currentLocation').textContent = `${bus.currentLocation.lat.toFixed(4)}, ${bus.currentLocation.lng.toFixed(4)}`;
    
    // Update status
    const statusIndicator = document.getElementById('busStatus');
    const statusText = document.getElementById('statusText');
    
    statusIndicator.className = 'status-indicator';
    
    if (bus.availableSeats > 10) {
        statusIndicator.classList.add('available');
        statusText.textContent = 'Available';
    } else if (bus.availableSeats > 0) {
        statusIndicator.classList.add('maintenance');
        statusText.textContent = 'Limited Seats';
    } else {
        statusIndicator.classList.add('overloaded');
        statusText.textContent = 'Overloaded';
    }
    
    // Update map
    updateMap(bus);
    
    // Scroll to results
    resultsSection.scrollIntoView({ behavior: 'smooth' });
}

function updateMap(bus) {
    if (!map) {
        initializeMap();
    }
    
    // Clear existing markers
    if (busMarker) {
        map.removeLayer(busMarker);
    }
    
    // Add bus marker
    const busIcon = L.divIcon({
        className: 'bus-marker',
        html: `<div class="bus-icon ${bus.status}">
            <i class="fas fa-bus"></i>
        </div>`,
        iconSize: [30, 30],
        iconAnchor: [15, 15]
    });
    
    busMarker = L.marker([bus.currentLocation.lat, bus.currentLocation.lng], {
        icon: busIcon
    }).addTo(map);
    
    // Add popup with bus info
    busMarker.bindPopup(`
        <div class="bus-popup">
            <h4>Bus ${bus.id}</h4>
            <p><strong>Route:</strong> ${bus.route}</p>
            <p><strong>Available Seats:</strong> ${bus.availableSeats}/${bus.totalSeats}</p>
            <p><strong>Next Stop:</strong> ${bus.nextStop}</p>
            <p><strong>Status:</strong> ${bus.status}</p>
        </div>
    `);
    
    // Center map on bus location
    map.setView([bus.currentLocation.lat, bus.currentLocation.lng], 15);
}

function initializeMap() {
    if (map) return;
    
    // Initialize map centered on New York City
    map = L.map('map').setView([40.7128, -74.0060], 13);
    
    // Add tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(map);
}

// Utility functions
function showLoading(show) {
    const overlay = document.getElementById('loadingOverlay');
    if (show) {
        overlay.classList.add('active');
    } else {
        overlay.classList.remove('active');
    }
}

function showNotification(message, type = 'success') {
    const notification = document.getElementById('notification');
    const text = document.getElementById('notificationText');
    
    text.textContent = message;
    notification.className = `notification ${type}`;
    notification.style.display = 'flex';
    
    setTimeout(() => {
        notification.style.display = 'none';
    }, 3000);
}

// Simulate real-time updates
function simulateRealTimeUpdates() {
    if (!searchResults) return;
    
    // Simulate bus movement
    const latVariation = (Math.random() - 0.5) * 0.001;
    const lngVariation = (Math.random() - 0.5) * 0.001;
    
    searchResults.currentLocation.lat += latVariation;
    searchResults.currentLocation.lng += lngVariation;
    
    // Simulate seat changes
    if (Math.random() < 0.3) {
        const seatChange = Math.random() < 0.5 ? 1 : -1;
        searchResults.availableSeats = Math.max(0, Math.min(searchResults.totalSeats, searchResults.availableSeats + seatChange));
        
        // Update status based on seat availability
        if (searchResults.availableSeats > 10) {
            searchResults.status = 'available';
        } else if (searchResults.availableSeats > 0) {
            searchResults.status = 'limited';
        } else {
            searchResults.status = 'overloaded';
        }
    }
    
    // Update display if results are shown
    if (document.getElementById('resultsSection').style.display !== 'none') {
        displaySearchResults(searchResults);
    }
}

// Start real-time simulation
setInterval(simulateRealTimeUpdates, 5000);

// Add CSS for bus marker
const style = document.createElement('style');
style.textContent = `
    .bus-marker {
        background: none !important;
        border: none !important;
    }
    
    .bus-icon {
        width: 30px;
        height: 30px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-size: 14px;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
    }
    
    .bus-icon.available {
        background: #27ae60;
    }
    
    .bus-icon.overloaded {
        background: #e74c3c;
    }
    
    .bus-icon.maintenance {
        background: #f39c12;
    }
    
    .bus-popup {
        min-width: 200px;
    }
    
    .bus-popup h4 {
        margin: 0 0 10px 0;
        color: #333;
    }
    
    .bus-popup p {
        margin: 5px 0;
        font-size: 14px;
    }
`;
document.head.appendChild(style);
