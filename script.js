// Product data from CSV
const productData = [
    {
        name: "Cashmere sweater",
        price: 450,
        laborCost: 150,
        materialCost: 90.0,
        unitContribution: 210.0
    },
    {
        name: "Wool blazer",
        price: 320,
        laborCost: 140,
        materialCost: 24.75,
        unitContribution: 155.25
    },
    {
        name: "Tailored skirt",
        price: 270,
        laborCost: 120,
        materialCost: 6.75,
        unitContribution: 143.25
    },
    {
        name: "Velvet pants",
        price: 350,
        laborCost: 175,
        materialCost: 39.0,
        unitContribution: 136.0
    },
    {
        name: "Tailored wool slacks",
        price: 300,
        laborCost: 160,
        materialCost: 30.0,
        unitContribution: 110.0
    },
    {
        name: "Cotton sweater",
        price: 130,
        laborCost: 60,
        materialCost: 3.75,
        unitContribution: 66.25
    },
    {
        name: "Silk blouse",
        price: 180,
        laborCost: 100,
        materialCost: 19.5,
        unitContribution: 60.5
    },
    {
        name: "Silk camisole",
        price: 120,
        laborCost: 60,
        materialCost: 6.5,
        unitContribution: 53.5
    },
    {
        name: "Cotton miniskirt",
        price: 75,
        laborCost: 40,
        materialCost: 1.25,
        unitContribution: 33.75
    },
    {
        name: "Button-down blouse",
        price: 120,
        laborCost: 90,
        materialCost: 3.375,
        unitContribution: 26.625
    },
    {
        name: "Velvet shirt",
        price: 200,
        laborCost: 160,
        materialCost: 18.0,
        unitContribution: 22.0
    }
];

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    populateProductTable();
    createContributionChart();
    initializeScrollAnimations();
});

// Navigation functionality
function initializeNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 70; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Update navbar on scroll
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// Populate product table
function populateProductTable() {
    const tableBody = document.getElementById('productTableBody');
    if (!tableBody) return;

    // Sort products by unit contribution (descending)
    const sortedProducts = [...productData].sort((a, b) => b.unitContribution - a.unitContribution);

    sortedProducts.forEach(product => {
        const row = document.createElement('tr');
        const contributionMargin = ((product.unitContribution / product.price) * 100).toFixed(1);
        
        // Determine contribution class for styling
        let contributionClass = 'contribution-low';
        if (product.unitContribution > 100) contributionClass = 'contribution-high';
        else if (product.unitContribution > 50) contributionClass = 'contribution-medium';

        row.innerHTML = `
            <td><strong>${product.name}</strong></td>
            <td>$${product.price.toFixed(2)}</td>
            <td>$${product.laborCost.toFixed(2)}</td>
            <td>$${product.materialCost.toFixed(2)}</td>
            <td class="${contributionClass}">$${product.unitContribution.toFixed(2)}</td>
            <td>${contributionMargin}%</td>
        `;
        tableBody.appendChild(row);
    });
}

// Create contribution chart
function createContributionChart() {
    const ctx = document.getElementById('contributionChart');
    if (!ctx) return;

    // Sort products by unit contribution for better visualization
    const sortedProducts = [...productData].sort((a, b) => b.unitContribution - a.unitContribution);
    
    const labels = sortedProducts.map(product => product.name);
    const contributions = sortedProducts.map(product => product.unitContribution);
    
    // Create gradient colors
    const colors = contributions.map(contribution => {
        if (contribution > 150) return '#10b981'; // Green for high contribution
        if (contribution > 75) return '#f59e0b';  // Orange for medium contribution
        return '#ef4444'; // Red for low contribution
    });

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Unit Contribution ($)',
                data: contributions,
                backgroundColor: colors,
                borderColor: colors,
                borderWidth: 1,
                borderRadius: 8,
                borderSkipped: false,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            layout: {
                padding: {
                    top: 20,
                    bottom: 20
                }
            },
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const product = sortedProducts[context.dataIndex];
                            return [
                                `Unit Contribution: $${context.parsed.y.toFixed(2)}`,
                                `Price: $${product.price.toFixed(2)}`,
                                `Margin: ${((product.unitContribution / product.price) * 100).toFixed(1)}%`
                            ];
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 250, // Set maximum value to prevent chart from being too tall
                    title: {
                        display: true,
                        text: 'Unit Contribution ($)',
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    },
                    ticks: {
                        callback: function(value) {
                            return '$' + value.toFixed(0);
                        },
                        font: {
                            size: 12
                        }
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.1)'
                    }
                },
                x: {
                    ticks: {
                        maxRotation: 45,
                        minRotation: 45,
                        font: {
                            size: 11
                        }
                    },
                    grid: {
                        display: false
                    }
                }
            },
            animation: {
                duration: 1500,
                easing: 'easeInOutQuart'
            }
        }
    });
}

// Scroll animations
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    document.querySelectorAll('.overview-card, .problem-part, .step, .insight-card, .team-member').forEach(el => {
        observer.observe(el);
    });
}

// File download functionality
function downloadFile(filename) {
    // In a real implementation, you would serve these files from your server
    // For now, we'll show an alert
    alert(`Download ${filename} - In a real implementation, this would download the file from your server.`);
}

// Linear Programming Calculator (Basic Implementation)
class LinearProgrammingCalculator {
    constructor(products) {
        this.products = products;
    }

    // Calculate theoretical maximum profit if all products could be produced without constraints
    calculateTheoreticalMaximum() {
        const totalContribution = this.products.reduce((sum, product) => sum + product.unitContribution, 0);
        return {
            totalContribution,
            averageContribution: totalContribution / this.products.length,
            highestContributor: this.products.reduce((max, product) => 
                product.unitContribution > max.unitContribution ? product : max
            ),
            lowestContributor: this.products.reduce((min, product) => 
                product.unitContribution < min.unitContribution ? product : min
            )
        };
    }

    // Rank products by contribution margin
    rankByContributionMargin() {
        return this.products
            .map(product => ({
                ...product,
                contributionMargin: (product.unitContribution / product.price) * 100
            }))
            .sort((a, b) => b.contributionMargin - a.contributionMargin);
    }

    // Simple sensitivity analysis for velvet shirt scenario
    analyzeVelvetShirtScenario() {
        const velvetShirt = this.products.find(p => p.name === "Velvet shirt");
        if (!velvetShirt) return null;

        const originalContribution = velvetShirt.unitContribution;
        const sunkCostContribution = originalContribution + velvetShirt.materialCost; // Add back material cost
        
        return {
            originalContribution,
            sunkCostContribution,
            improvementPercent: ((sunkCostContribution - originalContribution) / originalContribution * 100).toFixed(1)
        };
    }
}

// Initialize calculator
const lpCalculator = new LinearProgrammingCalculator(productData);

// Add interactive features
document.addEventListener('DOMContentLoaded', function() {
    // Add click handlers for interactive elements
    addInteractiveFeatures();
});

function addInteractiveFeatures() {
    // Add hover effects to table rows
    const tableRows = document.querySelectorAll('#productTable tbody tr');
    tableRows.forEach(row => {
        row.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.02)';
            this.style.transition = 'transform 0.2s ease';
        });
        
        row.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });

    // Add calculation examples
    displayCalculationExamples();
}

function displayCalculationExamples() {
    const analysis = lpCalculator.calculateTheoreticalMaximum();
    const velvetAnalysis = lpCalculator.analyzeVelvetShirtScenario();
    
    console.log('TrendLines Analysis Results:');
    console.log('============================');
    console.log(`Total theoretical contribution: $${analysis.totalContribution.toFixed(2)}`);
    console.log(`Average contribution per product: $${analysis.averageContribution.toFixed(2)}`);
    console.log(`Highest contributor: ${analysis.highestContributor.name} ($${analysis.highestContributor.unitContribution})`);
    console.log(`Lowest contributor: ${analysis.lowestContributor.name} ($${analysis.lowestContributor.unitContribution})`);
    
    if (velvetAnalysis) {
        console.log('\nVelvet Shirt Scenario Analysis:');
        console.log(`Original contribution: $${velvetAnalysis.originalContribution}`);
        console.log(`Sunk cost contribution: $${velvetAnalysis.sunkCostContribution}`);
        console.log(`Improvement: ${velvetAnalysis.improvementPercent}%`);
    }
}

// Utility functions
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
}

function formatPercentage(value) {
    return new Intl.NumberFormat('en-US', {
        style: 'percent',
        minimumFractionDigits: 1,
        maximumFractionDigits: 1
    }).format(value / 100);
}

// Export data functionality (for academic use)
function exportData() {
    const dataToExport = {
        products: productData,
        analysis: lpCalculator.calculateTheoreticalMaximum(),
        rankings: lpCalculator.rankByContributionMargin(),
        velvetAnalysis: lpCalculator.analyzeVelvetShirtScenario(),
        timestamp: new Date().toISOString()
    };
    
    const dataStr = JSON.stringify(dataToExport, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = 'trendlines_analysis.json';
    link.click();
    
    URL.revokeObjectURL(url);
}

// Add CSS animations for scroll effects
const style = document.createElement('style');
style.textContent = `
    .animate-in {
        animation: slideInUp 0.6s ease-out forwards;
    }
    
    @keyframes slideInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .navbar.scrolled {
        background: rgba(255, 255, 255, 0.98);
        box-shadow: 0 2px 20px rgba(0, 0, 0, 0.1);
    }
    
    @media (max-width: 768px) {
        .nav-menu.active {
            display: flex;
            flex-direction: column;
            position: absolute;
            top: 70px;
            left: 0;
            width: 100%;
            background: white;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
            padding: 1rem 0;
        }
        
        .hamburger.active span:nth-child(1) {
            transform: rotate(-45deg) translate(-5px, 6px);
        }
        
        .hamburger.active span:nth-child(2) {
            opacity: 0;
        }
        
        .hamburger.active span:nth-child(3) {
            transform: rotate(45deg) translate(-5px, -6px);
        }
    }
`;
document.head.appendChild(style);
