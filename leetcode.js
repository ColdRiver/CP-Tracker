// LeetCode Categories Data
const LEETCODE_CATEGORIES = {
    medium: {
        lc_med_dp_linear: {
            name: 'DP - Linear & 1D',
            description: 'Linear recurrence, house robber variants, climbing stairs family',
            tags: ['Dynamic Programming'],
            difficulty: 'MEDIUM',
            filterUrl: 'https://leetcode.com/problemset/all/?difficulty=MEDIUM&tags=Dynamic%20Programming',
            subtopics: ['house robber', 'climbing stairs', 'coin change', 'partition equal subset'],
            estimatedCount: 40,
            oaRelevance: 'HIGH'
        },
        lc_med_dp_2d: {
            name: 'DP - 2D & Grid',
            description: 'Grid DP, matrix chain, longest common subsequence variants',
            tags: ['Dynamic Programming'],
            difficulty: 'MEDIUM',
            filterUrl: 'https://leetcode.com/problemset/all/?difficulty=MEDIUM&tags=Dynamic%20Programming',
            subtopics: ['grid', 'matrix', 'lcs', 'edit distance'],
            estimatedCount: 35,
            oaRelevance: 'HIGH'
        },
        lc_med_greedy: {
            name: 'Greedy Algorithms',
            description: 'Activity selection, interval scheduling, huffman coding patterns',
            tags: ['Greedy'],
            difficulty: 'MEDIUM',
            filterUrl: 'https://leetcode.com/problemset/all/?difficulty=MEDIUM&tags=Greedy',
            subtopics: ['interval', 'meeting rooms', 'jump game', 'candy'],
            estimatedCount: 30,
            oaRelevance: 'MEDIUM'
        },
        lc_med_graph_bfs_dfs: {
            name: 'Graph - BFS/DFS Basics',
            description: 'Connected components, traversal, island problems, bipartite checking',
            tags: ['Graph', 'Depth-First Search', 'Breadth-First Search'],
            difficulty: 'MEDIUM',
            filterUrl: 'https://leetcode.com/problemset/all/?difficulty=MEDIUM&tags=Graph,Depth-First%20Search,Breadth-First%20Search',
            subtopics: ['islands', 'connected components', 'cycle detection', 'bipartite'],
            estimatedCount: 45,
            oaRelevance: 'HIGH'
        },
        lc_med_graph_shortest: {
            name: 'Graph - Shortest Path & Advanced',
            description: 'Dijkstra, BFS shortest path, topological sort, MST concepts at medium level',
            tags: ['Graph', 'Shortest Path'],
            difficulty: 'MEDIUM',
            filterUrl: 'https://leetcode.com/problemset/all/?difficulty=MEDIUM&tags=Graph,Shortest%20Path',
            subtopics: ['dijkstra', 'bfs shortest', 'topological sort', 'network delay'],
            estimatedCount: 25,
            oaRelevance: 'HIGH'
        },
        lc_med_tree: {
            name: 'Binary Tree & BST',
            description: 'Tree traversal, BST properties, LCA, path sum, serialization',
            tags: ['Tree', 'Binary Search Tree'],
            difficulty: 'MEDIUM',
            filterUrl: 'https://leetcode.com/problemset/all/?difficulty=MEDIUM&tags=Tree,Binary%20Search%20Tree',
            subtopics: ['traversal', 'bst', 'lca', 'path sum', 'serialization'],
            estimatedCount: 50,
            oaRelevance: 'HIGH'
        },
        lc_med_string_array: {
            name: 'String & Array Manipulation',
            description: 'Two pointers, sliding window, string matching, rotation, partition',
            tags: ['String', 'Array', 'Two Pointers', 'Sliding Window'],
            difficulty: 'MEDIUM',
            filterUrl: 'https://leetcode.com/problemset/all/?difficulty=MEDIUM&tags=String,Array,Two%20Pointers',
            subtopics: ['two pointer', 'sliding window', 'rotation', 'partition'],
            estimatedCount: 55,
            oaRelevance: 'HIGH'
        },
        lc_med_hash_set: {
            name: 'Hash Table & Set Problems',
            description: 'Frequency counting, grouping, anagram patterns, subset problems',
            tags: ['Hash Table'],
            difficulty: 'MEDIUM',
            filterUrl: 'https://leetcode.com/problemset/all/?difficulty=MEDIUM&tags=Hash%20Table',
            subtopics: ['frequency', 'anagram', 'grouping', 'majority element'],
            estimatedCount: 35,
            oaRelevance: 'MEDIUM'
        },
        lc_med_stack_queue: {
            name: 'Stack & Queue',
            description: 'Monotonic stack, stack simulation, queue applications, deque patterns',
            tags: ['Stack', 'Queue'],
            difficulty: 'MEDIUM',
            filterUrl: 'https://leetcode.com/problemset/all/?difficulty=MEDIUM&tags=Stack,Queue',
            subtopics: ['monotonic stack', 'next greater', 'valid parentheses', 'sliding window max'],
            estimatedCount: 30,
            oaRelevance: 'MEDIUM'
        },
        lc_med_binary_search: {
            name: 'Binary Search & Math',
            description: 'Binary search on answer, sqrt variants, number theory basics',
            tags: ['Binary Search', 'Math'],
            difficulty: 'MEDIUM',
            filterUrl: 'https://leetcode.com/problemset/all/?difficulty=MEDIUM&tags=Binary%20Search,Math',
            subtopics: ['bsearch', 'sqrt', 'power', 'permutation'],
            estimatedCount: 35,
            oaRelevance: 'MEDIUM'
        },
        lc_med_backtrack: {
            name: 'Backtracking & Recursion',
            description: 'Combinations, permutations, subsets, N-queens patterns, letter combinations',
            tags: ['Backtracking'],
            difficulty: 'MEDIUM',
            filterUrl: 'https://leetcode.com/problemset/all/?difficulty=MEDIUM&tags=Backtracking',
            subtopics: ['combinations', 'permutations', 'subsets', 'word search'],
            estimatedCount: 40,
            oaRelevance: 'MEDIUM'
        },
        lc_med_design: {
            name: 'Design & Data Structures',
            description: 'LRU cache, iterator patterns, snake game, trie-based design',
            tags: ['Design'],
            difficulty: 'MEDIUM',
            filterUrl: 'https://leetcode.com/problemset/all/?difficulty=MEDIUM&tags=Design',
            subtopics: ['lru', 'iterator', 'trie', 'linked list'],
            estimatedCount: 30,
            oaRelevance: 'MEDIUM'
        }
    },
    hard: {
        lc_hard_dp: {
            name: 'DP - Advanced (Hard)',
            description: 'Matrix DP, digit DP, interval DP, game theory DP, optimization',
            tags: ['Dynamic Programming'],
            difficulty: 'HARD',
            filterUrl: 'https://leetcode.com/problemset/all/?difficulty=HARD&tags=Dynamic%20Programming',
            subtopics: ['digit dp', 'interval dp', 'game theory', 'optimization'],
            estimatedCount: 40,
            oaRelevance: 'VERY_HIGH'
        },
        lc_hard_graph: {
            name: 'Graph - Advanced (Hard)',
            description: 'Strongly connected components, min cut, Eulerian path, flow networks',
            tags: ['Graph'],
            difficulty: 'HARD',
            filterUrl: 'https://leetcode.com/problemset/all/?difficulty=HARD&tags=Graph',
            subtopics: ['scc', 'min cut', 'eulerian', 'flow', 'mst'],
            estimatedCount: 35,
            oaRelevance: 'HIGH'
        },
        lc_hard_tree: {
            name: 'Tree - Advanced (Hard)',
            description: 'Heavy-light decomposition, tree DP, binary lifting, link-cut trees',
            tags: ['Tree'],
            difficulty: 'HARD',
            filterUrl: 'https://leetcode.com/problemset/all/?difficulty=HARD&tags=Tree',
            subtopics: ['tree dp', 'binary lifting', 'lca hard', 'dfs'],
            estimatedCount: 25,
            oaRelevance: 'HIGH'
        },
        lc_hard_string: {
            name: 'String & Trie (Hard)',
            description: 'KMP, Z-algorithm, Manacher, suffix array, palindrome variants',
            tags: ['String'],
            difficulty: 'HARD',
            filterUrl: 'https://leetcode.com/problemset/all/?difficulty=HARD&tags=String',
            subtopics: ['kmp', 'manacher', 'trie', 'suffix'],
            estimatedCount: 30,
            oaRelevance: 'HIGH'
        },
        lc_hard_greedy_sort: {
            name: 'Greedy & Sorting (Hard)',
            description: 'Scheduling with constraints, meeting room variants, reconstructing sequences',
            tags: ['Greedy', 'Sorting'],
            difficulty: 'HARD',
            filterUrl: 'https://leetcode.com/problemset/all/?difficulty=HARD&tags=Greedy,Sorting',
            subtopics: ['scheduling', 'reconstruction', 'alien dictionary'],
            estimatedCount: 20,
            oaRelevance: 'MEDIUM'
        },
        lc_hard_bsearch_math: {
            name: 'Binary Search & Math (Hard)',
            description: 'Binary search on answer (hard variants), number theory, combinatorics',
            tags: ['Binary Search', 'Math'],
            difficulty: 'HARD',
            filterUrl: 'https://leetcode.com/problemset/all/?difficulty=HARD&tags=Binary%20Search,Math',
            subtopics: ['bsearch hard', 'modular arithmetic', 'combinatorics', 'number theory'],
            estimatedCount: 25,
            oaRelevance: 'MEDIUM'
        },
        lc_hard_design: {
            name: 'Design & Systems (Hard)',
            description: 'Complex data structure design, range queries, time series, streaming data',
            tags: ['Design'],
            difficulty: 'HARD',
            filterUrl: 'https://leetcode.com/problemset/all/?difficulty=HARD&tags=Design',
            subtopics: ['range query', 'segment tree', 'time series', 'streaming'],
            estimatedCount: 20,
            oaRelevance: 'MEDIUM'
        },
        lc_hard_other: {
            name: 'Hard - Mixed Topics',
            description: 'Problems combining multiple domains, unusual patterns',
            tags: ['Backtracking', 'Array', 'Hash Table'],
            difficulty: 'HARD',
            filterUrl: 'https://leetcode.com/problemset/all/?difficulty=HARD',
            subtopics: ['mixed', 'complex'],
            estimatedCount: 30,
            oaRelevance: 'MEDIUM'
        }
    }
};

// Track currently selected difficulty
let currentDifficulty = 'medium';

// Switch difficulty view
function switchDifficulty(difficulty) {
    currentDifficulty = difficulty;
    
    // Update active tab
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    // Render categories
    renderCategories();
}

// Render categories grid
function renderCategories() {
    const container = document.getElementById('categoryContainer');
    const categories = LEETCODE_CATEGORIES[currentDifficulty];

    let html = '';
    for (const [id, category] of Object.entries(categories)) {
        const relevanceClass = `relevance-${category.oaRelevance.toLowerCase()}`;
        html += `
            <div class="category-card ${id}" onclick="showCategoryModal('${id}', '${currentDifficulty}')">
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

// Show category details in modal
function showCategoryModal(categoryId, difficulty) {
    const category = LEETCODE_CATEGORIES[difficulty][categoryId];
    const modal = document.getElementById('categoryModal');

    document.getElementById('modalTitle').textContent = category.name;
    document.getElementById('modalDescription').textContent = category.description;
    document.getElementById('modalCount').textContent = category.estimatedCount;
    document.getElementById('modalRelevance').textContent = category.oaRelevance.replace('_', ' ');
    document.getElementById('modalSubtopics').textContent = category.subtopics.join(', ');

    // Render tags
    const tagsContainer = document.getElementById('modalTags');
    tagsContainer.innerHTML = category.tags
        .map(tag => `<span class="tag">${tag}</span>`)
        .join('');

    // Set link
    document.getElementById('modalLink').href = category.filterUrl;
    document.getElementById('modalLink').textContent = `View ${category.estimatedCount} Problems on LeetCode →`;

    // Show modal
    modal.classList.remove('hidden');
    modal.classList.add('visible');

    // Track category view
    trackCategoryView(categoryId, 'leetcode');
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
    renderCategories();
});
