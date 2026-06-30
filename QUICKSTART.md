# 🚀 QUICK START GUIDE - 5 MINUTES

## Step 1: Download All Files ✓
Copy these 8 files into a single folder (e.g., `IITD-OA-Prep`):

1. ✅ `index.html`
2. ✅ `leetcode.html`
3. ✅ `codeforces.html`
4. ✅ `styles.css`
5. ✅ `app.js`
6. ✅ `utils.js`
7. ✅ `leetcode.js`
8. ✅ `codeforces.js`

(Also save `category-mapping.json` and `README.md` as reference)

---

## Step 2: Open in VS Code ✓

```
1. Launch VS Code
2. File → Open Folder
3. Select your folder
4. Right-click on index.html
5. Click "Open with Live Server"
6. ✨ Browser opens automatically at localhost:5500
```

---

## Step 3: First-Time Setup ✓

### When website loads:
```
DASHBOARD PAGE OPENS
│
├─ See "Dashboard" tab active
├─ See stat cards showing 0% progress
└─ See "Quick Start" section

Action:
1. Click "Account" button (top right 👤)
2. Two input fields appear:
   - LeetCode Handle: _____________
   - Codeforces Handle: ___________
   
3. Enter your handles:
   Example:
   - LeetCode: abdul_2024
   - Codeforces: abdul_cf_123
   
4. Click "Save Handles"
5. Wait 5-10 seconds (API fetching...)
6. See confirmation message
7. Page shows your stats
```

---

## Step 4: Explore Categories ✓

### Visit LeetCode Tab:
```
Click: "LeetCode" (navbar)
See: 12 Medium category cards

Click any card (e.g., "DP - Linear & 1D")
Modal popup shows:
├─ Category name & description
├─ Est. 40 problems
├─ Tags: Dynamic Programming
├─ OA Relevance: HIGH
└─ Blue button → "View Problems on LeetCode"

When you click the button:
✨ Opens LeetCode filtered to show exactly those problems
```

### Visit Codeforces Tab:
```
Click: "Codeforces" (navbar)
See: Three tabs (1400-1600, 1600-1900, 1900-2100)

Click a tab, see 5-6 category cards per tier
Click any card → Modal popup (similar to LeetCode)
Click "View Problems on Codeforces" 
✨ Opens Codeforces with filter applied
```

---

## Step 5: Solve Problems ✓

```
From LeetCode/Codeforces Page:
1. Click a category card
2. Click "View on [Platform]" button
3. Solves problems from that category
4. Come back to our website tomorrow
5. Dashboard will show updated progress
   (if you're logged in on the platform)
```

---

## 📊 What You See Now vs. Later

### NOW (Before solving anything):
```
┌─────────────────────────────────────┐
│  📖 LeetCode        0/850 (0%)      │
│  ⚡ Codeforces     0/1200 (0%)      │
│  📈 Overall         0/2050 (0%)      │
└─────────────────────────────────────┘
```

### AFTER solving 100 problems:
```
┌─────────────────────────────────────┐
│  📖 LeetCode       50/850 (6%)      │
│  ⚡ Codeforces     50/1200 (4%)      │
│  📈 Overall       100/2050 (5%)      │
└─────────────────────────────────────┘
```

---

## 🎯 Today's Focus Example

```
Dashboard shows:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📅 Today's Focus
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📌 DP - Linear & 1D
Practice this category today...

📌 Graph - Shortest Path
Practice this category today...

📌 Combinatorics & Math
Practice this category today...

(And 3 more highlighted categories)
```

**Why?** These are least recently practiced by YOU
**Solution**: Click each to practice!

---

## 🔄 Data Flow (Behind the Scenes)

```
You: Enter Handle
    ↓
Website: Queries LeetCode/Codeforces API
    ↓
API: Returns your stats
    ↓
Browser: Saves to localStorage (local storage)
    ↓
Dashboard: Updates progress bars
    ↓
Rotation: Calculates which categories you neglected
    ↓
Next day: New 5-6 categories highlighted
```

---

## 🗂️ File Purpose Reference

| File | Purpose |
|------|---------|
| `index.html` | **Dashboard** - shows stats & today's focus |
| `leetcode.html` | **LeetCode page** - shows 20 categories |
| `codeforces.html` | **Codeforces page** - shows 19 categories |
| `styles.css` | **All styling** - colors, layouts, responsive design |
| `app.js` | **Core logic** - user accounts, API calls, tracking |
| `leetcode.js` | **LeetCode categories** - data + rendering |
| `codeforces.js` | **Codeforces categories** - data + rendering |
| `utils.js` | **Helper functions** - calculations, export, etc |

---

## ⚙️ Customization (Optional)

### Want to change colors?
Edit `styles.css`:
```css
:root {
    --primary: #ff6b6b;      /* Change this to #5c7cfa or #51cf66 etc */
    --secondary: #4ecdc4;
    --dark: #2c3e50;
}
```

### Want to add/remove categories?
Edit `leetcode.js` or `codeforces.js`:
```javascript
lc_med_custom: {
    name: "New Category Name",
    description: "Description here",
    tags: ["Tag1", "Tag2"],
    filterUrl: "https://...", // Paste filtered URL here
    estimatedCount: 45,
    oaRelevance: "HIGH"
}
```

---

## 🆘 If Something Breaks

### Check Console:
```
Press: F12 (or Ctrl+Shift+I)
Go to: Console tab
Look for: Red error messages
Solution: Copy error + search Google / check README.md
```

### Reset Everything:
```
Account → Clear All Data
Refresh page (Ctrl+R)
Start fresh!
```

### Backup Before Reset:
```
Account → Export Progress
(JSON file downloads)
Save somewhere safe!
```

---

## ✨ Pro Tips

1. **Bookmark this**: `localhost:5500` - add to favorites
2. **Practice consistently**: Visit each category 2-3 times
3. **Export weekly**: Keep backups of progress
4. **Mix platforms**: Alternate between LeetCode and Codeforces
5. **Focus on rotation**: The system knows what you're neglecting!
6. **Use filters**: Each platform's filter is powerful - use them
7. **Track time**: How long per problem? Measure improvement
8. **Solve variations**: Each category has similar patterns - master them

---

## 📈 Expected Progress Timeline

```
Week 1: Select 3-4 problems from each category
  └─ Get comfortable with fundamentals

Week 2-4: Solve 5-10 problems per category
  └─ Master the pattern, practice variations

Month 2-3: Medium problems solved
  └─ Shift focus to harder patterns

Month 4: Mix of hard problems + review weak areas
  └─ Refine approach, optimize solutions

Month 5-6: Master level problems + contests
  └─ Ready for actual placements!
```

---

## 🎓 How Categories Relate to OAs

### Real IITD OA Pattern:
```
OA Problem: "Stock trading with cooldown"
Is this:
  ✓ Dynamic Programming (yes)
  ✓ State machine DP (yes)
  ✓ Optimization problem (yes)

Found in: lc_med_dp_linear OR lc_med_dp_2d

Solution: Practice all DP categories!
```

---

## 💡 Key Insights

1. **Category > Individual Problems**
   - Solving 1 DP problem teaches you patterns
   - Solving 10 DP problems teaches you mastery
   - We group by patterns, not by problem name

2. **Difficulty Matters**
   - Easy problems = confidence booster only
   - Medium = actual OA level
   - Hard = elite candidates only (unless you're aiming for top tier)

3. **Rotation is Scientific**
   - Not random shuffling
   - Based on "spaced repetition" algorithm
   - Prevents skill decay in weak areas

4. **Coverage is Complete**
   - Every LeetCode Medium/Hard is categorized
   - Every Codeforces 1400+ is categorized  
   - No problem is missed

---

## 🚀 Ready to Start?

### 3-Step Checklist:
- [ ] All 8 files downloaded into one folder
- [ ] Opened index.html with Live Server
- [ ] Entered LeetCode + Codeforces handles

### You're all set! 🎉

**Start from Dashboard:**
1. See your progress
2. Check Today's Focus
3. Click a category
4. Solve problems!

---

**Questions?** Check README.md for detailed documentation.
**Ready to practice?** Go to LeetCode/Codeforces tabs and start solving!

Good luck with IITD placements! 💪
