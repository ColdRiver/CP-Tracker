// ===================== UTILITY FUNCTIONS =====================

// Format date to readable format
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
    });
}

// Calculate days between two dates
function daysBetween(date1, date2) {
    const d1 = new Date(date1);
    const d2 = new Date(date2);
    const diffTime = Math.abs(d2 - d1);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
}

// Get priority score for rotation
function calculatePriority(categoryId) {
    const tracking = JSON.parse(localStorage.getItem('iitd_oa_category_tracking') || '{}');
    const catData = tracking[categoryId];

    if (!catData || !catData.lastViewed) {
        // Never visited, highest priority
        return Infinity;
    }

    const lastVisited = new Date(catData.lastViewed);
    const now = new Date();
    const daysSinceVisit = daysBetween(lastVisited, now);

    // Completion rate estimate (0 to 1)
    const viewCount = catData.viewCount || 0;
    const estimatedCompletion = Math.min(viewCount * 0.1, 1);

    // Priority = days since visit / (1 + completion rate)
    // Higher value = higher priority
    return daysSinceVisit / (1 + estimatedCompletion);
}

// Get categories sorted by priority (for rotation)
function getCategoriesByPriority() {
    const allCategoryIds = [];

    // Collect all LeetCode categories
    for (const difficulty of Object.keys(LEETCODE_CATEGORIES)) {
        allCategoryIds.push(...Object.keys(LEETCODE_CATEGORIES[difficulty]));
    }

    // Collect all Codeforces categories
    for (const tier of Object.keys(CODEFORCES_CATEGORIES)) {
        allCategoryIds.push(...Object.keys(CODEFORCES_CATEGORIES[tier].categories));
    }

    // Sort by priority (highest first)
    return allCategoryIds.sort((a, b) => {
        return calculatePriority(b) - calculatePriority(a);
    });
}

// Generate optimal rotation for the day
function generateOptimalRotation() {
    const prioritized = getCategoriesByPriority();
    
    // Select top 5-7 categories based on priority
    const rotationSize = Math.min(6, Math.ceil(prioritized.length / 4));
    
    // Include mix of high and medium priority
    const rotation = [];
    const selected = new Set();
    
    // Add top 2 highest priority
    for (let i = 0; i < Math.min(2, prioritized.length); i++) {
        rotation.push(prioritized[i]);
        selected.add(prioritized[i]);
    }

    // Add some random from remaining
    const remaining = prioritized.filter((_, idx) => idx >= 2 && !selected.has(prioritized[idx]));
    const randomIndices = new Set();
    while (rotation.length < rotationSize && remaining.length > 0) {
        const randomIdx = Math.floor(Math.random() * remaining.length);
        rotation.push(remaining[randomIdx]);
        selected.add(remaining[randomIdx]);
        remaining.splice(randomIdx, 1);
    }

    return rotation;
}

// ===================== PROGRESS CALCULATION =====================

// Calculate overall progress percentage
function calculateProgress() {
    const userData = JSON.parse(localStorage.getItem('iitd_oa_user') || '{}');
    
    const lcStats = userData.lcStats || [];
    const cfStats = userData.cfStats || {};

    // LeetCode: assuming ~650 medium + 200 hard = 850 problems
    // Codeforces: ~1200 problems
    // Total: ~2050 problems

    let lcCount = 0;
    if (Array.isArray(lcStats)) {
        lcStats.forEach(stat => {
            if (stat.difficulty === 'MEDIUM' || stat.difficulty === 'HARD') {
                lcCount += stat.count;
            }
        });
    }

    const cfCount = cfStats.solvedCount || 0;
    const totalSolved = lcCount + cfCount;

    const LC_TARGET = 850;
    const CF_TARGET = 1200;
    const TOTAL_TARGET = LC_TARGET + CF_TARGET;

    return {
        leetcode: {
            solved: lcCount,
            target: LC_TARGET,
            percentage: Math.min((lcCount / LC_TARGET) * 100, 100)
        },
        codeforces: {
            solved: cfCount,
            target: CF_TARGET,
            percentage: Math.min((cfCount / CF_TARGET) * 100, 100)
        },
        total: {
            solved: totalSolved,
            target: TOTAL_TARGET,
            percentage: Math.min((totalSolved / TOTAL_TARGET) * 100, 100)
        }
    };
}

// ===================== DATA VALIDATION =====================

// Validate LeetCode handle format
function isValidLeetcodeHandle(handle) {
    return handle && handle.length > 0 && handle.length < 50 && /^[a-zA-Z0-9_-]+$/.test(handle);
}

// Validate Codeforces handle format
function isValidCodeforcesHandle(handle) {
    return handle && handle.length > 0 && handle.length < 50 && /^[a-zA-Z0-9_]+$/.test(handle);
}

// ===================== LOCAL STORAGE HELPERS =====================

// Get all user data
function getAllUserData() {
    return {
        user: JSON.parse(localStorage.getItem('iitd_oa_user') || '{}'),
        attempted: JSON.parse(localStorage.getItem('iitd_oa_attempted') || '{}'),
        tracking: JSON.parse(localStorage.getItem('iitd_oa_category_tracking') || '{}'),
        rotation: JSON.parse(localStorage.getItem('iitd_oa_rotation') || [])
    };
}

// Check if user has linked any accounts
function hasUserAccounts() {
    const user = JSON.parse(localStorage.getItem('iitd_oa_user') || '{}');
    return user.leetcodeHandle || user.codeforcesHandle;
}

// Get estimated problems in category
function getEstimatedProblems(categoryId) {
    // Search in LeetCode categories
    for (const difficulty of Object.keys(LEETCODE_CATEGORIES)) {
        if (LEETCODE_CATEGORIES[difficulty][categoryId]) {
            return LEETCODE_CATEGORIES[difficulty][categoryId].estimatedCount;
        }
    }

    // Search in Codeforces categories
    for (const tier of Object.keys(CODEFORCES_CATEGORIES)) {
        if (CODEFORCES_CATEGORIES[tier].categories[categoryId]) {
            return CODEFORCES_CATEGORIES[tier].categories[categoryId].estimatedCount;
        }
    }

    return 0;
}

// Get category info
function getCategoryInfo(categoryId) {
    // Search in LeetCode
    for (const difficulty of Object.keys(LEETCODE_CATEGORIES)) {
        if (LEETCODE_CATEGORIES[difficulty][categoryId]) {
            return {
                ...LEETCODE_CATEGORIES[difficulty][categoryId],
                platform: 'leetcode',
                difficulty: difficulty
            };
        }
    }

    // Search in Codeforces
    for (const tier of Object.keys(CODEFORCES_CATEGORIES)) {
        if (CODEFORCES_CATEGORIES[tier].categories[categoryId]) {
            return {
                ...CODEFORCES_CATEGORIES[tier].categories[categoryId],
                platform: 'codeforces',
                tier: tier
            };
        }
    }

    return null;
}

// ===================== STATISTICS =====================

// Get comprehensive statistics
function getStatistics() {
    const userData = JSON.parse(localStorage.getItem('iitd_oa_user') || '{}');
    const tracking = JSON.parse(localStorage.getItem('iitd_oa_category_tracking') || '{}');
    const attempted = JSON.parse(localStorage.getItem('iitd_oa_attempted') || '{}');

    const progress = calculateProgress();
    
    // Most viewed categories
    const categoryViews = Object.entries(tracking)
        .map(([id, data]) => ({
            id,
            ...data,
            info: getCategoryInfo(id)
        }))
        .sort((a, b) => b.viewCount - a.viewCount);

    // Categories not yet viewed
    const allCategoryIds = [];
    for (const difficulty of Object.keys(LEETCODE_CATEGORIES)) {
        allCategoryIds.push(...Object.keys(LEETCODE_CATEGORIES[difficulty]));
    }
    for (const tier of Object.keys(CODEFORCES_CATEGORIES)) {
        allCategoryIds.push(...Object.keys(CODEFORCES_CATEGORIES[tier].categories));
    }

    const unvisitedCategories = allCategoryIds.filter(id => !tracking[id]);

    return {
        progress,
        categoryViews,
        unvisitedCategories,
        totalCategories: allCategoryIds.length,
        viewedCategories: Object.keys(tracking).length,
        accounts: {
            hasLeetcode: !!userData.leetcodeHandle,
            hasCodeforces: !!userData.codeforcesHandle
        }
    };
}

// ===================== TIME-BASED HELPERS =====================

// Check if it's a new day for rotation
function isNewDay() {
    const lastRotation = localStorage.getItem('iitd_oa_last_rotation');
    if (!lastRotation) return true;

    const lastDate = new Date(lastRotation);
    const today = new Date();

    return lastDate.toDateString() !== today.toDateString();
}

// Get time until next rotation
function getTimeUntilRotation() {
    const now = new Date();
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(0, 0, 0, 0);

    const timeLeft = tomorrow - now;
    const hours = Math.floor(timeLeft / (1000 * 60 * 60));
    const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));

    return {
        hours,
        minutes,
        formatted: `${hours}h ${minutes}m`
    };
}

// ===================== EXPORT/IMPORT =====================

// Create backup data structure
function createBackup() {
    return {
        version: '1.0',
        exportedAt: new Date().toISOString(),
        data: getAllUserData()
    };
}

// Export data to JSON file
function downloadBackup() {
    const backup = createBackup();
    const dataStr = JSON.stringify(backup, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `oa-prep-backup-${Date.now()}.json`;
    link.click();
    URL.revokeObjectURL(url);
}

// Import data from JSON file
function importBackup(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        
        reader.onload = function(e) {
            try {
                const backup = JSON.parse(e.target.result);
                if (backup.version && backup.data) {
                    localStorage.setItem('iitd_oa_user', JSON.stringify(backup.data.user));
                    localStorage.setItem('iitd_oa_attempted', JSON.stringify(backup.data.attempted));
                    localStorage.setItem('iitd_oa_category_tracking', JSON.stringify(backup.data.tracking));
                    localStorage.setItem('iitd_oa_rotation', JSON.stringify(backup.data.rotation));
                    resolve('Import successful!');
                } else {
                    reject('Invalid backup file format');
                }
            } catch (error) {
                reject('Error parsing backup file: ' + error.message);
            }
        };

        reader.onerror = function() {
            reject('Error reading file');
        };

        reader.readAsText(file);
    });
}

// ===================== DEBUGGING =====================

// Log all local storage
function debugLogStorage() {
    console.log('=== IITD OA PREP - LOCAL STORAGE DEBUG ===');
    console.log('User Data:', getAllUserData());
    console.log('Progress:', calculateProgress());
    console.log('Category Priorities:', getCategoriesByPriority());
    console.log('Statistics:', getStatistics());
    console.log('==========================================');
}

// Clear all data (use with caution!)
function clearAllLocalStorage() {
    const keys = [
        'iitd_oa_user',
        'iitd_oa_attempted',
        'iitd_oa_rotation',
        'iitd_oa_category_tracking',
        'iitd_oa_last_rotation',
        'cache_lc_solved',
        'cache_cf_solved'
    ];
    
    keys.forEach(key => {
        localStorage.removeItem(key);
    });

    console.log('All data cleared');
}
