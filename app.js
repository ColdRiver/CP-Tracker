// ===================== LOCAL STORAGE MANAGEMENT =====================

const STORAGE_KEYS = {
    USER: 'iitd_oa_user',
    ATTEMPTED: 'iitd_oa_attempted',
    ROTATION: 'iitd_oa_rotation',
    CACHE_LC_SOLVED: 'cache_lc_solved',
    CACHE_CF_SOLVED: 'cache_cf_solved',
    LAST_ROTATION: 'last_rotation_date'
};

// Load user data from localStorage
function loadUserData() {
    const user = localStorage.getItem(STORAGE_KEYS.USER);
    if (user) {
        const userData = JSON.parse(user);
        document.getElementById('lcHandle') ? 
            document.getElementById('lcHandle').value = userData.leetcodeHandle || '' : null;
        document.getElementById('cfHandle') ? 
            document.getElementById('cfHandle').value = userData.codeforcesHandle || '' : null;
        displayUserInfo(userData);
    }
}

// Save user handles and fetch solved problems
async function saveUserData() {
    const lcHandle = document.getElementById('lcHandle')?.value;
    const cfHandle = document.getElementById('cfHandle')?.value;

    if (!lcHandle && !cfHandle) {
        alert('Please enter at least one handle');
        return;
    }

    const userData = {
        leetcodeHandle: lcHandle || '',
        codeforcesHandle: cfHandle || '',
        savedAt: new Date().toISOString()
    };

    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(userData));
    
    // Fetch solved problems in background
    if (lcHandle) {
        console.log('Fetching LeetCode data for:', lcHandle);
        fetchLeetCodeSolvedProblems(lcHandle);
    }
    if (cfHandle) {
        console.log('Fetching Codeforces data for:', cfHandle);
        fetchCodeforcesSolvedProblems(cfHandle);
    }

    displayUserInfo(userData);
    alert('Handles saved! Fetching your solved problems...');
    updateDashboard();
}

// Display user info in the account menu
function displayUserInfo(userData) {
    const userInfoDiv = document.getElementById('userInfo');
    if (!userInfoDiv) return;

    let infoHTML = '<strong>Saved Accounts:</strong>';
    if (userData.leetcodeHandle) {
        infoHTML += `<p>📖 LeetCode: ${userData.leetcodeHandle}</p>`;
    }
    if (userData.codeforcesHandle) {
        infoHTML += `<p>⚡ Codeforces: ${userData.codeforcesHandle}</p>`;
    }
    userInfoDiv.innerHTML = infoHTML;
}

// ===================== LEETCODE API INTEGRATION =====================

// Fetch solved problems from LeetCode using GraphQL
async function fetchLeetCodeSolvedProblems(handle) {
    try {
        const query = `
            query getUserProfile($username: String!) {
                allQuestionsCount {
                    difficulty
                    count
                }
                matchedUser(username: $username) {
                    username
                    submitStatsGlobal {
                        acSubmissionNum {
                            difficulty
                            count
                        }
                    }
                    problemsSolvedBeatsStats {
                        difficulty
                        percentage
                    }
                }
            }
        `;

        const response = await fetch('https://leetcode.com/graphql/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                query: query,
                variables: { username: handle }
            })
        });

        const data = await response.json();
        
        if (data.errors) {
            console.error('LeetCode API Error:', data.errors);
            alert('Could not fetch LeetCode data. Check your handle and try again.');
            return;
        }

        if (data.data && data.data.matchedUser) {
            const solved = data.data.matchedUser.submitStatsGlobal.acSubmissionNum;
            const userData = JSON.parse(localStorage.getItem(STORAGE_KEYS.USER) || '{}');
            userData.lcStats = solved;
            localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(userData));
            console.log('LeetCode stats cached:', solved);
        }
    } catch (error) {
        console.error('Error fetching LeetCode data:', error);
    }
}

// ===================== CODEFORCES API INTEGRATION =====================

// Fetch solved problems from Codeforces
async function fetchCodeforcesSolvedProblems(handle) {
    try {
        const response = await fetch(`https://codeforces.com/api/user.info?handles=${handle}`);
        const data = await response.json();

        if (data.status !== 'OK') {
            console.error('Codeforces API Error:', data);
            alert('Could not fetch Codeforces data. Check your handle and try again.');
            return;
        }

        // Fetch submissions
        const submissionsResponse = await fetch(
            `https://codeforces.com/api/user.submissions?handle=${handle}&from=1&count=100000`
        );
        const submissionsData = await submissionsResponse.json();

        if (submissionsData.status === 'OK') {
            const solvedProblems = new Set();
            submissionsData.result.forEach(submission => {
                if (submission.verdict === 'OK') {
                    solvedProblems.add(`${submission.problem.contestId}_${submission.problem.index}`);
                }
            });

            const userData = JSON.parse(localStorage.getItem(STORAGE_KEYS.USER) || '{}');
            userData.cfStats = {
                rating: data.result[0].rating || 0,
                solvedCount: solvedProblems.size,
                solvedProblems: Array.from(solvedProblems)
            };
            localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(userData));
            console.log('Codeforces stats cached:', userData.cfStats);
        }
    } catch (error) {
        console.error('Error fetching Codeforces data:', error);
    }
}

// ===================== PROGRESS TRACKING =====================

// Get all attempted problems
function getAttemptedProblems() {
    const attempted = localStorage.getItem(STORAGE_KEYS.ATTEMPTED);
    return attempted ? JSON.parse(attempted) : {};
}

// Mark problem as attempted
function markAttempted(problemId, platform) {
    const attempted = getAttemptedProblems();
    if (!attempted[platform]) {
        attempted[platform] = {};
    }
    attempted[platform][problemId] = {
        status: 'attempted',
        timestamp: new Date().toISOString()
    };
    localStorage.setItem(STORAGE_KEYS.ATTEMPTED, JSON.stringify(attempted));
}

// Mark problem as solved
function markSolved(problemId, platform) {
    const attempted = getAttemptedProblems();
    if (!attempted[platform]) {
        attempted[platform] = {};
    }
    attempted[platform][problemId] = {
        status: 'solved',
        timestamp: new Date().toISOString()
    };
    localStorage.setItem(STORAGE_KEYS.ATTEMPTED, JSON.stringify(attempted));
}

// Get solved problems from APIs
function getSolvedProblems() {
    const userData = JSON.parse(localStorage.getItem(STORAGE_KEYS.USER) || '{}');
    return {
        leetcode: userData.lcStats || {},
        codeforces: userData.cfStats?.solvedProblems || []
    };
}

// ===================== DASHBOARD UPDATES =====================

// Update dashboard with stats
function updateDashboard() {
    const userData = JSON.parse(localStorage.getItem(STORAGE_KEYS.USER) || '{}');
    
    // For now, display basic stats
    const lcStats = userData.lcStats || {};
    const cfStats = userData.cfStats || {};

    // Calculate totals from the API stats
    let totalLCProblems = 0;
    if (lcStats && Array.isArray(lcStats)) {
        totalLCProblems = lcStats.reduce((sum, item) => sum + item.count, 0);
    }

    const totalCFProblems = cfStats.solvedCount || 0;

    // Update HTML
    if (document.getElementById('lcCount')) {
        document.getElementById('lcCount').textContent = totalLCProblems;
    }
    if (document.getElementById('cfCount')) {
        document.getElementById('cfCount').textContent = totalCFProblems;
    }
    if (document.getElementById('totalCount')) {
        document.getElementById('totalCount').textContent = totalLCProblems + totalCFProblems;
    }

    // Update progress bars (estimated 650 LC medium, 200 LC hard, 1200 CF problems total)
    const lcTotal = 650 + 200; // Medium + Hard
    const cfTotal = 1200;
    const totalTarget = lcTotal + cfTotal;

    const lcPercent = totalLCProblems > 0 ? Math.min((totalLCProblems / lcTotal) * 100, 100) : 0;
    const cfPercent = totalCFProblems > 0 ? Math.min((totalCFProblems / cfTotal) * 100, 100) : 0;
    const totalPercent = (totalLCProblems + totalCFProblems) > 0 ? 
        Math.min(((totalLCProblems + totalCFProblems) / totalTarget) * 100, 100) : 0;

    if (document.getElementById('lcProgress')) {
        document.getElementById('lcProgress').style.width = lcPercent + '%';
        document.getElementById('lcPercentage').textContent = Math.round(lcPercent) + '% Complete';
    }
    if (document.getElementById('cfProgress')) {
        document.getElementById('cfProgress').style.width = cfPercent + '%';
        document.getElementById('cfPercentage').textContent = Math.round(cfPercent) + '% Complete';
    }
    if (document.getElementById('totalProgress')) {
        document.getElementById('totalProgress').style.width = totalPercent + '%';
        document.getElementById('totalPercentage').textContent = Math.round(totalPercent) + '% Complete';
    }
}

// ===================== DAILY ROTATION =====================

// Load today's rotation
function loadTodaysRotation() {
    const today = new Date().toDateString();
    const lastRotation = localStorage.getItem(STORAGE_KEYS.LAST_ROTATION);

    if (lastRotation !== today) {
        generateDailyRotation();
        localStorage.setItem(STORAGE_KEYS.LAST_ROTATION, today);
    }

    const rotation = localStorage.getItem(STORAGE_KEYS.ROTATION);
    displayRotation(rotation ? JSON.parse(rotation) : []);
}

// Generate daily rotation based on least recently used
function generateDailyRotation() {
    const userData = JSON.parse(localStorage.getItem(STORAGE_KEYS.USER) || '{}');
    
    // Create categories list with last used times
    const categoriesWithStats = [];

    // This will be populated by actual category access tracking
    // For now, create a randomized selection
    const allCategories = [
        'lc_med_dp_linear', 'lc_med_dp_2d', 'lc_med_greedy',
        'lc_med_graph_bfs_dfs', 'lc_med_graph_shortest', 'lc_med_tree',
        'lc_hard_dp', 'lc_hard_graph', 'lc_hard_tree',
        'cf_1400_impl', 'cf_1400_dp', 'cf_1400_graph',
        'cf_1600_dp', 'cf_1600_graph', 'cf_1600_combinatorics',
        'cf_1900_dp', 'cf_1900_graph', 'cf_1900_math'
    ];

    // Shuffle and pick top 5
    const shuffled = allCategories.sort(() => Math.random() - 0.5);
    const todaysFocus = shuffled.slice(0, 5);

    localStorage.setItem(STORAGE_KEYS.ROTATION, JSON.stringify(todaysFocus));
}

// Display today's rotation
function displayRotation(categories) {
    const focusDiv = document.getElementById('todaysFocus');
    if (!focusDiv) return;

    if (categories.length === 0) {
        focusDiv.innerHTML = '<p class="loading">Load your account to see personalized rotation</p>';
        return;
    }

    let html = '';
    categories.forEach(categoryId => {
        const categoryName = getCategoryNameFromId(categoryId);
        html += `
            <div class="focus-item">
                <h4>📌 ${categoryName}</h4>
                <p>Practice this category today to maintain balanced progress</p>
                <span class="focus-badge">Today's Focus</span>
            </div>
        `;
    });

    focusDiv.innerHTML = html;
}

// Helper function to get category name from ID
function getCategoryNameFromId(categoryId) {
    const names = {
        'lc_med_dp_linear': 'DP - Linear & 1D',
        'lc_med_dp_2d': 'DP - 2D & Grid',
        'lc_med_greedy': 'Greedy Algorithms',
        'lc_med_graph_bfs_dfs': 'Graph - BFS/DFS',
        'lc_med_graph_shortest': 'Graph - Shortest Path',
        'lc_med_tree': 'Binary Tree & BST',
        'lc_hard_dp': 'DP - Advanced (Hard)',
        'lc_hard_graph': 'Graph - Advanced (Hard)',
        'lc_hard_tree': 'Tree - Advanced (Hard)',
        'cf_1400_impl': 'Implementation & Simulation',
        'cf_1400_dp': 'DP - Basic Patterns',
        'cf_1400_graph': 'Graphs - BFS/DFS',
        'cf_1600_dp': 'DP - Advanced Patterns',
        'cf_1600_graph': 'Graphs - Advanced',
        'cf_1600_combinatorics': 'Combinatorics & Math',
        'cf_1900_dp': 'DP - Master Patterns',
        'cf_1900_graph': 'Graphs - Master Level',
        'cf_1900_math': 'Math & Theory'
    };
    return names[categoryId] || categoryId;
}

// ===================== UTILITY FUNCTIONS =====================

// Toggle user menu visibility
function toggleUserMenu() {
    const menu = document.getElementById('userMenu');
    if (menu) {
        menu.classList.toggle('visible');
        menu.classList.toggle('hidden');
    }
}

// Navigate between pages
function navigateTo(page) {
    window.location.href = page;
}

// Export user data
function exportData() {
    const user = localStorage.getItem(STORAGE_KEYS.USER);
    const attempted = localStorage.getItem(STORAGE_KEYS.ATTEMPTED);
    
    const exportData = {
        user: JSON.parse(user || '{}'),
        attempted: JSON.parse(attempted || '{}'),
        exportedAt: new Date().toISOString()
    };

    const dataStr = JSON.stringify(exportData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `oa-prep-progress-${Date.now()}.json`;
    link.click();
}

// Clear all data
function clearAllData() {
    if (confirm('Are you sure you want to clear all data? This cannot be undone.')) {
        localStorage.clear();
        location.reload();
    }
}

// Close modal
function closeModal() {
    const modal = document.getElementById('categoryModal');
    if (modal) {
        modal.classList.remove('visible');
        modal.classList.add('hidden');
    }
}

// Click outside modal to close
window.addEventListener('click', function(event) {
    const modal = document.getElementById('categoryModal');
    if (event.target === modal) {
        closeModal();
    }
});

// Close menu when clicking outside
window.addEventListener('click', function(event) {
    const userBtn = document.getElementById('userBtn');
    const userMenu = document.getElementById('userMenu');
    if (userBtn && userMenu && 
        event.target !== userBtn && 
        !userMenu.contains(event.target)) {
        userMenu.classList.remove('visible');
        userMenu.classList.add('hidden');
    }
});
