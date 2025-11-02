/*!
* Power Electronics Research Hub - Content Aggregator
* Manages and displays power electronics research content
*/

// Content database
const contentDatabase = [
    // Academic Articles (Q5 Journals)
    {
        id: 1,
        title: "Advanced Control Strategies for Grid-Connected Inverters in Renewable Energy Systems",
        description: "This paper presents novel control strategies for improving the efficiency and stability of grid-connected inverters used in solar and wind power systems.",
        category: "article",
        source: "IEEE Transactions on Power Electronics",
        link: "https://ieeexplore.ieee.org/",
        date: "2024-10-15",
        tags: ["inverters", "renewable energy", "control systems"]
    },
    {
        id: 2,
        title: "Wide Bandgap Semiconductors: GaN and SiC Applications in Power Conversion",
        description: "Comprehensive review of gallium nitride (GaN) and silicon carbide (SiC) devices in modern power electronic converters, highlighting efficiency improvements.",
        category: "article",
        source: "Journal of Power Electronics",
        link: "https://link.springer.com/journal/43236",
        date: "2024-09-22",
        tags: ["GaN", "SiC", "semiconductors", "power conversion"]
    },
    {
        id: 3,
        title: "Modular Multilevel Converters for HVDC Transmission Systems",
        description: "Analysis of modular multilevel converter (MMC) topologies for high-voltage direct current transmission applications.",
        category: "article",
        source: "Electric Power Systems Research",
        link: "https://www.sciencedirect.com/journal/electric-power-systems-research",
        date: "2024-08-10",
        tags: ["HVDC", "MMC", "transmission systems"]
    },
    
    // Web Articles
    {
        id: 4,
        title: "The Future of Electric Vehicle Charging: Power Electronics Innovations",
        description: "Exploring the latest developments in EV charging infrastructure, including ultra-fast charging and bidirectional power flow technologies.",
        category: "web-article",
        source: "Power Electronics News",
        link: "https://www.powerelectronicsnews.com/",
        date: "2024-10-28",
        tags: ["electric vehicles", "charging", "innovation"]
    },
    {
        id: 5,
        title: "Understanding Switched-Mode Power Supplies: A Beginner's Guide",
        description: "Comprehensive introduction to SMPS design principles, topologies, and practical applications in consumer electronics.",
        category: "web-article",
        source: "Electronics Tutorials",
        link: "https://www.electronics-tutorials.ws/",
        date: "2024-10-20",
        tags: ["SMPS", "power supplies", "tutorial"]
    },
    {
        id: 6,
        title: "Digital Control in Power Electronics: Trends and Challenges",
        description: "Overview of digital control techniques replacing analog methods in modern power electronic systems.",
        category: "web-article",
        source: "EDN Network",
        link: "https://www.edn.com/",
        date: "2024-09-15",
        tags: ["digital control", "DSP", "microcontrollers"]
    },
    
    // Student Projects
    {
        id: 7,
        title: "DIY Solar MPPT Charge Controller with Arduino",
        description: "Open-source maximum power point tracking charge controller for solar panels using Arduino microcontroller. Includes circuit diagrams and code.",
        category: "project",
        source: "GitHub - Student Project",
        link: "https://github.com/",
        date: "2024-10-05",
        tags: ["solar", "MPPT", "Arduino", "DIY"]
    },
    {
        id: 8,
        title: "Three-Phase Inverter Design for Motor Control Applications",
        description: "Senior design project featuring a 3-phase inverter with space vector modulation for AC motor control. Complete documentation and test results.",
        category: "project",
        source: "University Project Repository",
        link: "https://github.com/",
        date: "2024-09-18",
        tags: ["inverter", "motor control", "SVM"]
    },
    {
        id: 9,
        title: "Wireless Power Transfer System Using Resonant Inductive Coupling",
        description: "Master's thesis project implementing a wireless charging system with efficiency optimization algorithms.",
        category: "project",
        source: "Academic Repository",
        link: "https://github.com/",
        date: "2024-08-25",
        tags: ["wireless power", "inductive coupling", "WPT"]
    },
    {
        id: 10,
        title: "Buck-Boost Converter with Digital PID Control",
        description: "Implementation of a bidirectional DC-DC converter with digital PID control using STM32 microcontroller.",
        category: "project",
        source: "Hackaday.io",
        link: "https://hackaday.io/",
        date: "2024-07-30",
        tags: ["buck-boost", "PID control", "STM32"]
    },
    
    // Educational Resources
    {
        id: 11,
        title: "MIT OpenCourseWare: Power Electronics",
        description: "Free online course covering fundamentals of power electronics including converter topologies, control techniques, and design methodologies.",
        category: "education",
        source: "MIT OCW",
        link: "https://ocw.mit.edu/",
        date: "2024-01-01",
        tags: ["course", "fundamentals", "free"]
    },
    {
        id: 12,
        title: "Power Electronics Simulation with PLECS",
        description: "Comprehensive tutorial series on using PLECS software for power electronics circuit simulation and analysis.",
        category: "education",
        source: "PLECS Official",
        link: "https://www.plexim.com/",
        date: "2024-06-15",
        tags: ["simulation", "PLECS", "tutorial"]
    },
    {
        id: 13,
        title: "Coursera: Introduction to Power Electronics Specialization",
        description: "Multi-course specialization covering DC-DC converters, AC-DC rectifiers, and DC-AC inverters with hands-on projects.",
        category: "education",
        source: "Coursera",
        link: "https://www.coursera.org/",
        date: "2024-05-20",
        tags: ["online course", "specialization", "certification"]
    },
    {
        id: 14,
        title: "Texas Instruments Power Management Design Resources",
        description: "Collection of application notes, design tools, and reference designs for power management ICs and systems.",
        category: "education",
        source: "Texas Instruments",
        link: "https://www.ti.com/power-management/overview.html",
        date: "2024-03-10",
        tags: ["design resources", "application notes", "TI"]
    },
    
    // Internships
    {
        id: 15,
        title: "Power Electronics Engineering Intern - Tesla",
        description: "Summer internship opportunity working on next-generation power electronics for electric vehicle powertrains and charging systems.",
        category: "internship",
        source: "Tesla Careers",
        link: "https://www.tesla.com/careers",
        date: "2024-10-30",
        tags: ["Tesla", "EV", "summer internship"]
    },
    {
        id: 16,
        title: "Graduate Intern - Power Conversion Systems at Siemens",
        description: "12-month internship focusing on industrial power converter design and testing for renewable energy applications.",
        category: "internship",
        source: "Siemens Careers",
        link: "https://www.siemens.com/careers",
        date: "2024-10-25",
        tags: ["Siemens", "industrial", "renewable energy"]
    },
    {
        id: 17,
        title: "Power Electronics Research Intern - National Renewable Energy Laboratory",
        description: "Research internship at NREL working on advanced power electronics for grid integration of renewable energy sources.",
        category: "internship",
        source: "NREL Careers",
        link: "https://www.nrel.gov/careers/",
        date: "2024-10-18",
        tags: ["NREL", "research", "grid integration"]
    },
    {
        id: 18,
        title: "Power Management IC Design Intern - Analog Devices",
        description: "Internship opportunity in IC design team developing next-generation power management solutions for IoT and automotive applications.",
        category: "internship",
        source: "Analog Devices Careers",
        link: "https://www.analog.com/en/about-adi/careers.html",
        date: "2024-10-12",
        tags: ["Analog Devices", "IC design", "automotive"]
    }
];

// Category configuration
const categories = {
    all: { name: "All Content", icon: "fa-globe" },
    article: { name: "Academic Articles", icon: "fa-graduation-cap" },
    "web-article": { name: "Web Articles", icon: "fa-newspaper" },
    project: { name: "Student Projects", icon: "fa-code" },
    education: { name: "Educational Resources", icon: "fa-book" },
    internship: { name: "Internships", icon: "fa-briefcase" }
};

// State management
let currentFilter = 'all';
let searchQuery = '';

// Initialize the content aggregator
function initContentAggregator() {
    renderCategoryFilters();
    renderContent();
    setupEventListeners();
}

// Render category filter buttons
function renderCategoryFilters() {
    const filterContainer = document.getElementById('categoryFilters');
    if (!filterContainer) return;
    
    let filtersHTML = '';
    for (const [key, value] of Object.entries(categories)) {
        const activeClass = key === currentFilter ? 'active' : '';
        filtersHTML += `
            <button class="btn btn-outline-primary category-filter ${activeClass}" 
                    data-category="${key}">
                <i class="fas ${value.icon} me-2"></i>${value.name}
            </button>
        `;
    }
    filterContainer.innerHTML = filtersHTML;
}

// Filter content based on category and search query
function filterContent() {
    let filtered = contentDatabase;
    
    // Filter by category
    if (currentFilter !== 'all') {
        filtered = filtered.filter(item => item.category === currentFilter);
    }
    
    // Filter by search query
    if (searchQuery) {
        const query = searchQuery.toLowerCase();
        filtered = filtered.filter(item => 
            item.title.toLowerCase().includes(query) ||
            item.description.toLowerCase().includes(query) ||
            item.tags.some(tag => tag.toLowerCase().includes(query))
        );
    }
    
    return filtered;
}

// Render content cards
function renderContent() {
    const contentContainer = document.getElementById('contentGrid');
    if (!contentContainer) return;
    
    const filteredContent = filterContent();
    
    if (filteredContent.length === 0) {
        contentContainer.innerHTML = `
            <div class="col-12 text-center py-5">
                <i class="fas fa-search fa-3x text-muted mb-3"></i>
                <h4 class="text-muted">No content found</h4>
                <p class="text-muted">Try adjusting your filters or search query</p>
            </div>
        `;
        return;
    }
    
    let contentHTML = '';
    filteredContent.forEach(item => {
        const categoryInfo = categories[item.category];
        const formattedDate = new Date(item.date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
        
        contentHTML += `
            <div class="col-md-6 col-lg-4 mb-4">
                <div class="content-card h-100">
                    <div class="content-card-header">
                        <span class="category-badge category-${item.category}">
                            <i class="fas ${categoryInfo.icon} me-1"></i>
                            ${categoryInfo.name}
                        </span>
                        <span class="content-date">
                            <i class="far fa-calendar me-1"></i>${formattedDate}
                        </span>
                    </div>
                    <div class="content-card-body">
                        <h5 class="content-title">${item.title}</h5>
                        <p class="content-description">${item.description}</p>
                        <div class="content-tags">
                            ${item.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                        </div>
                    </div>
                    <div class="content-card-footer">
                        <small class="text-muted">
                            <i class="fas fa-external-link-alt me-1"></i>${item.source}
                        </small>
                        <a href="${item.link}" target="_blank" class="btn btn-sm btn-primary">
                            View <i class="fas fa-arrow-right ms-1"></i>
                        </a>
                    </div>
                </div>
            </div>
        `;
    });
    
    contentContainer.innerHTML = contentHTML;
    
    // Update results count
    updateResultsCount(filteredContent.length);
}

// Update results count display
function updateResultsCount(count) {
    const countElement = document.getElementById('resultsCount');
    if (countElement) {
        countElement.textContent = `Showing ${count} result${count !== 1 ? 's' : ''}`;
    }
}

// Setup event listeners
function setupEventListeners() {
    // Category filter buttons
    document.addEventListener('click', (e) => {
        if (e.target.closest('.category-filter')) {
            const button = e.target.closest('.category-filter');
            const category = button.dataset.category;
            
            // Update active state
            document.querySelectorAll('.category-filter').forEach(btn => {
                btn.classList.remove('active');
            });
            button.classList.add('active');
            
            // Update filter and render
            currentFilter = category;
            renderContent();
        }
    });
    
    // Search input
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value;
            renderContent();
        });
    }
    
    // Clear search button
    const clearSearchBtn = document.getElementById('clearSearch');
    if (clearSearchBtn) {
        clearSearchBtn.addEventListener('click', () => {
            searchQuery = '';
            document.getElementById('searchInput').value = '';
            renderContent();
        });
    }
}

// Initialize when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initContentAggregator);
} else {
    initContentAggregator();
}
