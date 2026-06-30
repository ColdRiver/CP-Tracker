// Codeforces Categories Data organized by Tier
const CODEFORCES_CATEGORIES = {
    tier1: {
        name: 'Codeforces 1400-1600 (Intermediate)',
        description: 'Foundation building with implementation, basic DP, graph traversal, and mathematical problem-solving',
        categories: {
            cf_1400_impl: {
                name: 'Implementation & Simulation',
                description: 'Straightforward simulation, implementation-heavy, basic logic',
                tags: ['implementation'],
                ratingRange: [1400, 1600],
                filterUrl: 'https://codeforces.com/problemset?order=BY_SOLVED_DESC&minRating=1400&maxRating=1600',
                subtopics: ['simulation', 'bruteforce with optimization', 'greedy basic'],
                estimatedCount: 80,
                oaRelevance: 'HIGH'
            },
            cf_1400_dp: {
                name: 'DP - Basic Patterns',
                description: 'Knapsack, simple DP on arrays, LCS, basic optimization',
                tags: ['dp'],
                ratingRange: [1400, 1600],
                filterUrl: 'https://codeforces.com/problemset?order=BY_SOLVED_DESC&minRating=1400&maxRating=1600',
                subtopics: ['knapsack', 'lcs', 'simple optimization'],
                estimatedCount: 60,
                oaRelevance: 'HIGH'
            },
            cf_1400_graph: {
                name: 'Graphs - BFS/DFS',
                description: 'Connected components, basic graph traversal, bipartite',
                tags: ['graph', 'dfs', 'bfs'],
                ratingRange: [1400, 1600],
                filterUrl: 'https://codeforces.com/problemset?order=BY_SOLVED_DESC&minRating=1400&maxRating=1600',
                subtopics: ['connected components', 'bipartite', 'tree'],
                estimatedCount: 70,
                oaRelevance: 'HIGH'
            },
            cf_1400_math: {
                name: 'Math & Number Theory',
                description: 'GCD/LCM, modular arithmetic, basic number theory, combinatorics',
                tags: ['math', 'number theory'],
                ratingRange: [1400, 1600],
                filterUrl: 'https://codeforces.com/problemset?order=BY_SOLVED_DESC&minRating=1400&maxRating=1600',
                subtopics: ['gcd', 'modular', 'primes', 'combinatorics'],
                estimatedCount: 70,
                oaRelevance: 'HIGH'
            },
            cf_1400_sort_search: {
                name: 'Sorting & Searching',
                description: 'Binary search, sorting-based problems, two pointers',
                tags: ['binary search', 'sorting'],
                ratingRange: [1400, 1600],
                filterUrl: 'https://codeforces.com/problemset?order=BY_SOLVED_DESC&minRating=1400&maxRating=1600',
                subtopics: ['bsearch', 'sorting tricks', 'two pointer'],
                estimatedCount: 60,
                oaRelevance: 'MEDIUM'
            },
            cf_1400_greedy: {
                name: 'Greedy Algorithms',
                description: 'Greedy proofs, exchange argument, activity selection',
                tags: ['greedy'],
                ratingRange: [1400, 1600],
                filterUrl: 'https://codeforces.com/problemset?order=BY_SOLVED_DESC&minRating=1400&maxRating=1600',
                subtopics: ['exchange argument', 'interval', 'priority'],
                estimatedCount: 50,
                oaRelevance: 'MEDIUM'
            }
        }
    },
    tier2: {
        name: 'Codeforces 1600-1900 (Advanced)',
        description: 'Advanced algorithmic thinking with complex DP, advanced graphs, combinatorics, and data structures',
        categories: {
            cf_1600_dp: {
                name: 'DP - Advanced Patterns',
                description: 'Digit DP, DP on trees, advanced optimization, game theory DP',
                tags: ['dp'],
                ratingRange: [1600, 1900],
                filterUrl: 'https://codeforces.com/problemset?order=BY_SOLVED_DESC&minRating=1600&maxRating=1900',
                subtopics: ['digit dp', 'tree dp', 'game theory', 'convex hull optimization'],
                estimatedCount: 80,
                oaRelevance: 'VERY_HIGH'
            },
            cf_1600_graph: {
                name: 'Graphs - Advanced',
                description: 'Flow networks, strongly connected components, MST, shortest path advanced',
                tags: ['graph'],
                ratingRange: [1600, 1900],
                filterUrl: 'https://codeforces.com/problemset?order=BY_SOLVED_DESC&minRating=1600&maxRating=1900',
                subtopics: ['flow', 'scc', 'mst', 'dijkstra', 'topological'],
                estimatedCount: 90,
                oaRelevance: 'VERY_HIGH'
            },
            cf_1600_combinatorics: {
                name: 'Combinatorics & Math',
                description: 'Advanced counting, inclusion-exclusion, CRT, linear algebra mod p',
                tags: ['math', 'combinatorics'],
                ratingRange: [1600, 1900],
                filterUrl: 'https://codeforces.com/problemset?order=BY_SOLVED_DESC&minRating=1600&maxRating=1900',
                subtopics: ['counting', 'inclusion-exclusion', 'crt', 'linear algebra'],
                estimatedCount: 70,
                oaRelevance: 'HIGH'
            },
            cf_1600_ds: {
                name: 'Data Structures',
                description: 'Segment trees, Fenwick trees, DSU, square root decomposition',
                tags: ['data structures'],
                ratingRange: [1600, 1900],
                filterUrl: 'https://codeforces.com/problemset?order=BY_SOLVED_DESC&minRating=1600&maxRating=1900',
                subtopics: ['segment tree', 'fenwick', 'dsu', 'sqrt decomp'],
                estimatedCount: 70,
                oaRelevance: 'HIGH'
            },
            cf_1600_string: {
                name: 'String Algorithms',
                description: 'KMP, Z-algorithm, hashing, Manacher, suffix structures',
                tags: ['string'],
                ratingRange: [1600, 1900],
                filterUrl: 'https://codeforces.com/problemset?order=BY_SOLVED_DESC&minRating=1600&maxRating=1900',
                subtopics: ['kmp', 'hashing', 'z-algo', 'manacher'],
                estimatedCount: 50,
                oaRelevance: 'MEDIUM'
            },
            cf_1600_mixed: {
                name: 'Multi-Concept Problems',
                description: 'Problems combining multiple domains, unconventional approaches',
                tags: ['mixed'],
                ratingRange: [1600, 1900],
                filterUrl: 'https://codeforces.com/problemset?order=BY_SOLVED_DESC&minRating=1600&maxRating=1900',
                subtopics: ['combined', 'unconventional'],
                estimatedCount: 60,
                oaRelevance: 'MEDIUM'
            }
        }
    },
    tier3: {
        name: 'Codeforces 1900-2100 (Master Level)',
        description: 'Elite problem solving with master-level DP optimization, advanced graph algorithms, and complex mathematics',
        categories: {
            cf_1900_dp: {
                name: 'DP - Master Patterns',
                description: 'Complex DP optimizations, broken profile DP, SOS DP, advanced game theory',
                tags: ['dp'],
                ratingRange: [1900, 2100],
                filterUrl: 'https://codeforces.com/problemset?order=BY_SOLVED_DESC&minRating=1900&maxRating=2100',
                subtopics: ['broken profile', 'sos', 'advanced game', 'matrix exponentiation'],
                estimatedCount: 60,
                oaRelevance: 'VERY_HIGH'
            },
            cf_1900_graph: {
                name: 'Graphs - Master Level',
                description: 'Advanced flow, min-cost flow, heavy-light decomposition, centroid decomposition',
                tags: ['graph'],
                ratingRange: [1900, 2100],
                filterUrl: 'https://codeforces.com/problemset?order=BY_SOLVED_DESC&minRating=1900&maxRating=2100',
                subtopics: ['min-cost flow', 'hld', 'centroid', 'link-cut'],
                estimatedCount: 50,
                oaRelevance: 'VERY_HIGH'
            },
            cf_1900_math: {
                name: 'Math & Theory',
                description: 'Polynomial hashing, FFT, advanced number theory, Gaussian elimination',
                tags: ['math'],
                ratingRange: [1900, 2100],
                filterUrl: 'https://codeforces.com/problemset?order=BY_SOLVED_DESC&minRating=1900&maxRating=2100',
                subtopics: ['fft', 'advanced nt', 'linear system'],
                estimatedCount: 40,
                oaRelevance: 'MEDIUM'
            },
            cf_1900_optimization: {
                name: 'Optimization & Advanced DS',
                description: 'Sqrt decomposition advanced, persistent data structures, Link-Cut trees',
                tags: ['data structures'],
                ratingRange: [1900, 2100],
                filterUrl: 'https://codeforces.com/problemset?order=BY_SOLVED_DESC&minRating=1900&maxRating=2100',
                subtopics: ['persistent', 'link-cut', 'sqrt hard'],
                estimatedCount: 35,
                oaRelevance: 'MEDIUM'
            },
            cf_1900_mixed: {
                name: 'Complex Multi-Concept',
                description: 'Master-level problems combining multiple advanced techniques',
                tags: ['mixed'],
                ratingRange: [1900, 2100],
                filterUrl: 'https://codeforces.com/problemset?order=BY_SOLVED_DESC&minRating=1900&maxRating=2100',
                subtopics: ['combined complex'],
                estimatedCount: 35,
                oaRelevance: 'MEDIUM'
            }
        }
    }
};

// Track currently selected tier
let currentTier = 'tier1';

// Switch tier view
function switchTier(tier) {
    currentTier = tier;

    // Update active tab
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    // Display tier info
    const tierData = CODEFORCES_CATEGORIES[tier];
    const tierInfoDiv = document.getElementById('tierInfo');
    tierInfoDiv.innerHTML = `
        <h3>${tierData.name}</h3>
        <p>${tierData.description}</p>
    `;

    // Render categories
    renderCodeforcesCategories();
}

// Render Codeforces categories grid
function renderCodeforcesCategories() {
    const container = document.getElementById('categoryContainer');
    const tierData = CODEFORCES_CATEGORIES[currentTier];
    const categories = tierData.categories;

    let html = '';
    for (const [id, category] of Object.entries(categories)) {
        const relevanceClass = `relevance-${category.oaRelevance.toLowerCase()}`;
        html += `
            <div class="category-card ${id}" onclick="showCodeforcesModal('${id}', '${currentTier}')">
                <h3>${category.name}</h3>
                <p>${category.description}</p>
                <div class="category-meta">
                    <span>📊 ~${category.estimatedCount} problems</span>
                    <span class="category-relevance ${relevanceClass}">
                        ${category.oaRelevance.replace('_', ' ')}
                    </span>
                </div>
            </div>
        `;
    }

    container.innerHTML = html;
}

// Show Codeforces category details in modal
function showCodeforcesModal(categoryId, tier) {
    const category = CODEFORCES_CATEGORIES[tier].categories[categoryId];
    const modal = document.getElementById('categoryModal');

    document.getElementById('modalTitle').textContent = category.name;
    document.getElementById('modalDescription').textContent = category.description;
    document.getElementById('modalRating').textContent = `${category.ratingRange[0]}-${category.ratingRange[1]}`;
    document.getElementById('modalCount').textContent = category.estimatedCount;
    document.getElementById('modalRelevance').textContent = category.oaRelevance.replace('_', ' ');
    document.getElementById('modalSubtopics').textContent = category.subtopics.join(', ');

    // Render tags
    const tagsContainer = document.getElementById('modalTags');
    tagsContainer.innerHTML = category.tags
        .map(tag => `<span class="tag">${tag}</span>`)
        .join('');

    // Set link
    const link = document.getElementById('modalLink');
    link.href = category.filterUrl;
    link.textContent = `View ${category.estimatedCount} Problems on Codeforces →`;

    // Show modal
    modal.classList.remove('hidden');
    modal.classList.add('visible');

    // Track category view
    trackCategoryView(categoryId, 'codeforces');
}

// Track when user views a category
function trackCategoryView(categoryId, platform) {
    const tracking = localStorage.getItem('iitd_oa_category_tracking');
    const categoryTracking = tracking ? JSON.parse(tracking) : {};

    if (!categoryTracking[categoryId]) {
        categoryTracking[categoryId] = {
            platform: platform,
            viewCount: 0,
            lastViewed: null,
            firstViewed: null
        };
    }

    categoryTracking[categoryId].viewCount++;
    categoryTracking[categoryId].lastViewed = new Date().toISOString();
    
    if (!categoryTracking[categoryId].firstViewed) {
        categoryTracking[categoryId].firstViewed = new Date().toISOString();
    }

    localStorage.setItem('iitd_oa_category_tracking', JSON.stringify(categoryTracking));
}

// Initialize on page load
window.addEventListener('DOMContentLoaded', function() {
    switchTier('tier1');
});
