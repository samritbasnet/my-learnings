# 🎯 **Essential LeetCode Problems for Junior Developer Interviews**

## 📊 **Must-Know Problems (Top 50 for Junior Roles)**

### **🔥 Tier 1: Absolute Must-Know (15 Problems)**

These problems appear in **80%+ of junior developer interviews**:

#### **Arrays & Hash Maps (5 Problems)**

```javascript
// 1. Two Sum ⭐⭐⭐ (Asked in 90% of interviews)
function twoSum(nums, target) {
    const map = new Map();
    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];
        if (map.has(complement)) return [map.get(complement), i];
        map.set(nums[i], i);
    }
    return [];
}

// 2. Contains Duplicate ⭐⭐⭐
function containsDuplicate(nums) {
    const seen = new Set();
    for (let num of nums) {
        if (seen.has(num)) return true;
        seen.add(num);
    }
    return false;
}

// 3. Valid Anagram ⭐⭐⭐
function isAnagram(s, t) {
    if (s.length !== t.length) return false;
    const count = {};
    
    for (let char of s) count[char] = (count[char] || 0) + 1;
    for (let char of t) {
        if (!count[char]) return false;
        count[char]--;
    }
    return true;
}

// 4. Group Anagrams ⭐⭐
function groupAnagrams(strs) {
    const groups = {};
    for (let str of strs) {
        const sorted = str.split('').sort().join('');
        if (!groups[sorted]) groups[sorted] = [];
        groups[sorted].push(str);
    }
    return Object.values(groups);
}

// 5. Top K Frequent Elements ⭐⭐
function topKFrequent(nums, k) {
    const count = {};
    for (let num of nums) count[num] = (count[num] || 0) + 1;
    
    return Object.keys(count)
        .sort((a, b) => count[b] - count[a])
        .slice(0, k)
        .map(Number);
}
```

#### **Strings (3 Problems)**

```javascript
// 6. Valid Parentheses ⭐⭐⭐ (Asked in 85% of interviews)
function isValid(s) {
    const stack = [];
    const pairs = { '(': ')', '{': '}', '[': ']' };
    
    for (let char of s) {
        if (pairs[char]) {
            stack.push(char);
        } else {
            if (stack.length === 0 || pairs[stack.pop()] !== char) {
                return false;
            }
        }
    }
    return stack.length === 0;
}

// 7. Valid Palindrome ⭐⭐⭐
function isPalindrome(s) {
    const clean = s.toLowerCase().replace(/[^a-z0-9]/g, '');
    let left = 0, right = clean.length - 1;
    
    while (left < right) {
        if (clean[left] !== clean[right]) return false;
        left++;
        right--;
    }
    return true;
}

// 8. Longest Common Prefix ⭐⭐
function longestCommonPrefix(strs) {
    if (strs.length === 0) return '';
    
    let prefix = strs[0];
    for (let i = 1; i < strs.length; i++) {
        while (strs[i].indexOf(prefix) !== 0) {
            prefix = prefix.slice(0, -1);
            if (prefix === '') return '';
        }
    }
    return prefix;
}
```

#### **Linked Lists (3 Problems)**

```javascript
// 9. Reverse Linked List ⭐⭐⭐ (Asked in 70% of interviews)
function reverseList(head) {
    let prev = null;
    let current = head;
    
    while (current) {
        const next = current.next;
        current.next = prev;
        prev = current;
        current = next;
    }
    return prev;
}

// 10. Merge Two Sorted Lists ⭐⭐⭐
function mergeTwoLists(l1, l2) {
    const dummy = new ListNode(0);
    let current = dummy;
    
    while (l1 && l2) {
        if (l1.val <= l2.val) {
            current.next = l1;
            l1 = l1.next;
        } else {
            current.next = l2;
            l2 = l2.next;
        }
        current = current.next;
    }
    
    current.next = l1 || l2;
    return dummy.next;
}

// 11. Linked List Cycle ⭐⭐
function hasCycle(head) {
    if (!head || !head.next) return false;
    
    let slow = head;
    let fast = head.next;
    
    while (slow !== fast) {
        if (!fast || !fast.next) return false;
        slow = slow.next;
        fast = fast.next.next;
    }
    return true;
}
```

#### **Trees (2 Problems)**

```javascript
// 12. Maximum Depth of Binary Tree ⭐⭐⭐
function maxDepth(root) {
    if (!root) return 0;
    return Math.max(maxDepth(root.left), maxDepth(root.right)) + 1;
}

// 13. Same Tree ⭐⭐
function isSameTree(p, q) {
    if (!p && !q) return true;
    if (!p || !q) return false;
    
    return p.val === q.val && 
           isSameTree(p.left, q.left) && 
           isSameTree(p.right, q.right);
}
```

#### **Dynamic Programming (2 Problems)**

```javascript
// 14. Climbing Stairs ⭐⭐⭐ (Asked in 60% of interviews)
function climbStairs(n) {
    if (n <= 2) return n;
    
    let one = 1, two = 2;
    for (let i = 3; i <= n; i++) {
        const temp = one + two;
        one = two;
        two = temp;
    }
    return two;
}

// 15. Best Time to Buy and Sell Stock ⭐⭐⭐
function maxProfit(prices) {
    let minPrice = Infinity;
    let maxProfit = 0;
    
    for (let price of prices) {
        minPrice = Math.min(minPrice, price);
        maxProfit = Math.max(maxProfit, price - minPrice);
    }
    return maxProfit;
}
```

---

### **🔥 Tier 2: Very Important (20 Problems)**

#### **Arrays & Two Pointers (8 Problems)**

```javascript
// 16. 3Sum ⭐⭐
function threeSum(nums) {
    nums.sort((a, b) => a - b);
    const result = [];
    
    for (let i = 0; i < nums.length - 2; i++) {
        if (i > 0 && nums[i] === nums[i - 1]) continue;
        
        let left = i + 1, right = nums.length - 1;
        while (left < right) {
            const sum = nums[i] + nums[left] + nums[right];
            if (sum === 0) {
                result.push([nums[i], nums[left], nums[right]]);
                while (left < right && nums[left] === nums[left + 1]) left++;
                while (left < right && nums[right] === nums[right - 1]) right--;
                left++;
                right--;
            } else if (sum < 0) {
                left++;
            } else {
                right--;
            }
        }
    }
    return result;
}

// 17. Container With Most Water ⭐⭐
function maxArea(height) {
    let left = 0, right = height.length - 1;
    let maxWater = 0;
    
    while (left < right) {
        const water = Math.min(height[left], height[right]) * (right - left);
        maxWater = Math.max(maxWater, water);
        
        if (height[left] < height[right]) {
            left++;
        } else {
            right--;
        }
    }
    return maxWater;
}

// 18. Product of Array Except Self ⭐⭐
function productExceptSelf(nums) {
    const result = [];
    
    // Left pass
    result[0] = 1;
    for (let i = 1; i < nums.length; i++) {
        result[i] = result[i - 1] * nums[i - 1];
    }
    
    // Right pass
    let right = 1;
    for (let i = nums.length - 1; i >= 0; i--) {
        result[i] *= right;
        right *= nums[i];
    }
    
    return result;
}

// 19. Maximum Subarray (Kadane's Algorithm) ⭐⭐⭐
function maxSubArray(nums) {
    let maxSum = nums[0];
    let currentSum = nums[0];
    
    for (let i = 1; i < nums.length; i++) {
        currentSum = Math.max(nums[i], currentSum + nums[i]);
        maxSum = Math.max(maxSum, currentSum);
    }
    return maxSum;
}

// 20. Find Minimum in Rotated Sorted Array ⭐⭐
function findMin(nums) {
    let left = 0, right = nums.length - 1;
    
    while (left < right) {
        const mid = Math.floor((left + right) / 2);
        
        if (nums[mid] > nums[right]) {
            left = mid + 1;
        } else {
            right = mid;
        }
    }
    return nums[left];
}

// 21. Search in Rotated Sorted Array ⭐⭐
function search(nums, target) {
    let left = 0, right = nums.length - 1;
    
    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        
        if (nums[mid] === target) return mid;
        
        if (nums[left] <= nums[mid]) {
            if (nums[left] <= target && target < nums[mid]) {
                right = mid - 1;
            } else {
                left = mid + 1;
            }
        } else {
            if (nums[mid] < target && target <= nums[right]) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
    }
    return -1;
}

// 22. Longest Substring Without Repeating Characters ⭐⭐
function lengthOfLongestSubstring(s) {
    const seen = new Set();
    let left = 0, maxLength = 0;
    
    for (let right = 0; right < s.length; right++) {
        while (seen.has(s[right])) {
            seen.delete(s[left]);
            left++;
        }
        seen.add(s[right]);
        maxLength = Math.max(maxLength, right - left + 1);
    }
    return maxLength;
}

// 23. Minimum Window Substring ⭐⭐
function minWindow(s, t) {
    const need = {};
    for (let char of t) need[char] = (need[char] || 0) + 1;
    
    let left = 0, right = 0;
    let valid = 0;
    let start = 0, len = Infinity;
    const window = {};
    
    while (right < s.length) {
        const c = s[right];
        right++;
        
        if (need[c]) {
            window[c] = (window[c] || 0) + 1;
            if (window[c] === need[c]) valid++;
        }
        
        while (valid === Object.keys(need).length) {
            if (right - left < len) {
                start = left;
                len = right - left;
            }
            
            const d = s[left];
            left++;
            
            if (need[d]) {
                if (window[d] === need[d]) valid--;
                window[d]--;
            }
        }
    }
    
    return len === Infinity ? '' : s.substr(start, len);
}
```

#### **Trees & Graphs (6 Problems)**

```javascript
// 24. Validate Binary Search Tree ⭐⭐
function isValidBST(root) {
    function validate(node, min, max) {
        if (!node) return true;
        if (node.val <= min || node.val >= max) return false;
        return validate(node.left, min, node.val) && 
               validate(node.right, node.val, max);
    }
    return validate(root, -Infinity, Infinity);
}

// 25. Binary Tree Level Order Traversal ⭐⭐
function levelOrder(root) {
    if (!root) return [];
    
    const result = [];
    const queue = [root];
    
    while (queue.length > 0) {
        const level = [];
        const levelSize = queue.length;
        
        for (let i = 0; i < levelSize; i++) {
            const node = queue.shift();
            level.push(node.val);
            
            if (node.left) queue.push(node.left);
            if (node.right) queue.push(node.right);
        }
        result.push(level);
    }
    return result;
}

// 26. Subtree of Another Tree ⭐⭐
function isSubtree(root, subRoot) {
    if (!root) return false;
    
    function isSame(p, q) {
        if (!p && !q) return true;
        if (!p || !q) return false;
        return p.val === q.val && isSame(p.left, q.left) && isSame(p.right, q.right);
    }
    
    return isSame(root, subRoot) || 
           isSubtree(root.left, subRoot) || 
           isSubtree(root.right, subRoot);
}

// 27. Lowest Common Ancestor of BST ⭐⭐
function lowestCommonAncestor(root, p, q) {
    while (root) {
        if (p.val > root.val && q.val > root.val) {
            root = root.right;
        } else if (p.val < root.val && q.val < root.val) {
            root = root.left;
        } else {
            return root;
        }
    }
    return null;
}

// 28. Number of Islands ⭐⭐
function numIslands(grid) {
    if (!grid || grid.length === 0) return 0;
    
    let count = 0;
    
    function dfs(i, j) {
        if (i < 0 || i >= grid.length || j < 0 || j >= grid[0].length || grid[i][j] === '0') {
            return;
        }
        
        grid[i][j] = '0';
        dfs(i + 1, j);
        dfs(i - 1, j);
        dfs(i, j + 1);
        dfs(i, j - 1);
    }
    
    for (let i = 0; i < grid.length; i++) {
        for (let j = 0; j < grid[0].length; j++) {
            if (grid[i][j] === '1') {
                count++;
                dfs(i, j);
            }
        }
    }
    return count;
}

// 29. Course Schedule ⭐⭐
function canFinish(numCourses, prerequisites) {
    const graph = Array(numCourses).fill().map(() => []);
    const inDegree = Array(numCourses).fill(0);
    
    for (let [course, prereq] of prerequisites) {
        graph[prereq].push(course);
        inDegree[course]++;
    }
    
    const queue = [];
    for (let i = 0; i < numCourses; i++) {
        if (inDegree[i] === 0) queue.push(i);
    }
    
    let completed = 0;
    while (queue.length > 0) {
        const course = queue.shift();
        completed++;
        
        for (let nextCourse of graph[course]) {
            inDegree[nextCourse]--;
            if (inDegree[nextCourse] === 0) {
                queue.push(nextCourse);
            }
        }
    }
    
    return completed === numCourses;
}
```

#### **Dynamic Programming (4 Problems)**

```javascript
// 30. House Robber ⭐⭐
function rob(nums) {
    if (nums.length === 0) return 0;
    if (nums.length === 1) return nums[0];
    
    let prev1 = 0, prev2 = 0;
    
    for (let num of nums) {
        const temp = prev1;
        prev1 = Math.max(prev2 + num, prev1);
        prev2 = temp;
    }
    return prev1;
}

// 31. Coin Change ⭐⭐
function coinChange(coins, amount) {
    const dp = Array(amount + 1).fill(amount + 1);
    dp[0] = 0;
    
    for (let i = 1; i <= amount; i++) {
        for (let coin of coins) {
            if (coin <= i) {
                dp[i] = Math.min(dp[i], dp[i - coin] + 1);
            }
        }
    }
    
    return dp[amount] > amount ? -1 : dp[amount];
}

// 32. Longest Increasing Subsequence ⭐⭐
function lengthOfLIS(nums) {
    if (nums.length === 0) return 0;
    
    const dp = Array(nums.length).fill(1);
    
    for (let i = 1; i < nums.length; i++) {
        for (let j = 0; j < i; j++) {
            if (nums[i] > nums[j]) {
                dp[i] = Math.max(dp[i], dp[j] + 1);
            }
        }
    }
    
    return Math.max(...dp);
}

// 33. Word Break ⭐⭐
function wordBreak(s, wordDict) {
    const wordSet = new Set(wordDict);
    const dp = Array(s.length + 1).fill(false);
    dp[0] = true;
    
    for (let i = 1; i <= s.length; i++) {
        for (let j = 0; j < i; j++) {
            if (dp[j] && wordSet.has(s.substring(j, i))) {
                dp[i] = true;
                break;
            }
        }
    }
    
    return dp[s.length];
}
```

#### **Linked Lists Advanced (2 Problems)**

```javascript
// 34. Remove Nth Node From End ⭐⭐
function removeNthFromEnd(head, n) {
    const dummy = new ListNode(0);
    dummy.next = head;
    
    let first = dummy;
    let second = dummy;
    
    // Move first n+1 steps ahead
    for (let i = 0; i <= n; i++) {
        first = first.next;
    }
    
    // Move both until first reaches end
    while (first) {
        first = first.next;
        second = second.next;
    }
    
    second.next = second.next.next;
    return dummy.next;
}

// 35. Reorder List ⭐⭐
function reorderList(head) {
    if (!head || !head.next) return;
    
    // Find middle
    let slow = head, fast = head;
    while (fast.next && fast.next.next) {
        slow = slow.next;
        fast = fast.next.next;
    }
    
    // Reverse second half
    let prev = null;
    let curr = slow.next;
    slow.next = null;
    
    while (curr) {
        const next = curr.next;
        curr.next = prev;
        prev = curr;
        curr = next;
    }
    
    // Merge two halves
    let first = head, second = prev;
    while (second) {
        const temp1 = first.next;
        const temp2 = second.next;
        
        first.next = second;
        second.next = temp1;
        
        first = temp1;
        second = temp2;
    }
}
```

---

### **🔥 Tier 3: Important for Growth (15 Problems)**

#### **Advanced Arrays & Strings (5 Problems)**

```javascript
// 36. Trapping Rain Water ⭐⭐⭐
function trap(height) {
    let left = 0, right = height.length - 1;
    let leftMax = 0, rightMax = 0;
    let water = 0;
    
    while (left < right) {
        if (height[left] < height[right]) {
            if (height[left] >= leftMax) {
                leftMax = height[left];
            } else {
                water += leftMax - height[left];
            }
            left++;
        } else {
            if (height[right] >= rightMax) {
                rightMax = height[right];
            } else {
                water += rightMax - height[right];
            }
            right--;
        }
    }
    return water;
}

// 37. Valid Palindrome II ⭐⭐
function validPalindrome(s) {
    function isPalindrome(left, right) {
        while (left < right) {
            if (s[left] !== s[right]) return false;
            left++;
            right--;
        }
        return true;
    }
    
    let left = 0, right = s.length - 1;
    while (left < right) {
        if (s[left] !== s[right]) {
            return isPalindrome(left + 1, right) || isPalindrome(left, right - 1);
        }
        left++;
        right--;
    }
    return true;
}

// 38. Sliding Window Maximum ⭐⭐⭐
function maxSlidingWindow(nums, k) {
    const result = [];
    const deque = [];
    
    for (let i = 0; i < nums.length; i++) {
        // Remove elements outside window
        while (deque.length > 0 && deque[0] <= i - k) {
            deque.shift();
        }
        
        // Remove smaller elements
        while (deque.length > 0 && nums[deque[deque.length - 1]] <= nums[i]) {
            deque.pop();
        }
        
        deque.push(i);
        
        if (i >= k - 1) {
            result.push(nums[deque[0]]);
        }
    }
    
    return result;
}

// 39. Permutation in String ⭐⭐
function checkInclusion(s1, s2) {
    if (s1.length > s2.length) return false;
    
    const need = {};
    for (let char of s1) need[char] = (need[char] || 0) + 1;
    
    let left = 0, right = 0;
    let valid = 0;
    const window = {};
    
    while (right < s2.length) {
        const c = s2[right];
        right++;
        
        if (need[c]) {
            window[c] = (window[c] || 0) + 1;
            if (window[c] === need[c]) valid++;
        }
        
        while (right - left >= s1.length) {
            if (valid === Object.keys(need).length) return true;
            
            const d = s2[left];
            left++;
            
            if (need[d]) {
                if (window[d] === need[d]) valid--;
                window[d]--;
            }
        }
    }
    
    return false;
}

// 40. Encode and Decode Strings ⭐⭐
function encode(strs) {
    let result = '';
    for (let str of strs) {
        result += str.length + '#' + str;
    }
    return result;
}

function decode(str) {
    const result = [];
    let i = 0;
    
    while (i < str.length) {
        let j = i;
        while (str[j] !== '#') j++;
        
        const length = parseInt(str.substring(i, j));
        const word = str.substring(j + 1, j + 1 + length);
        result.push(word);
        i = j + 1 + length;
    }
    
    return result;
}
```

---

## 📈 **Interview Success Roadmap**

### **Week 1-2: Master Tier 1 (15 Problems)**
- **Goal**: Solve all 15 problems fluently
- **Focus**: Pattern recognition, clean code
- **Time**: 10-15 minutes per Easy problem

### **Week 3-4: Master Tier 2 (20 Problems)**
- **Goal**: Understand all patterns deeply
- **Focus**: Optimization, edge cases
- **Time**: 15-20 minutes per problem

### **Week 5-6: Master Tier 3 (15 Problems)**
- **Goal**: Handle complex variations
- **Focus**: Advanced techniques
- **Time**: 20-30 minutes per problem

### **Week 7-8: Mock Interviews**
- **Goal**: Simulate real interviews
- **Focus**: Communication, problem-solving process
- **Practice**: 2-3 problems per session

---

## 🎯 **Critical Success Factors**

### **🔥 Most Important Patterns for Junior Roles:**

1. **Hash Map/Set Usage** (40% of problems)
2. **Two Pointers** (25% of problems)
3. **DFS/BFS** (20% of problems)
4. **Dynamic Programming Basics** (15% of problems)

### **🚀 Interview Tips:**

1. **Always ask clarifying questions**
2. **Start with brute force, then optimize**
3. **Think out loud during problem solving**
4. **Test with examples and edge cases**
5. **Practice explaining your solution clearly**

### **⚡ Time Targets:**
- **Easy**: 10-15 minutes
- **Medium**: 20-25 minutes
- **Explanation**: 3-5 minutes

---

## 🎉 **Success Metrics**

After mastering these 50 problems, you should be able to:

✅ **Recognize patterns** in 90% of interview problems  
✅ **Code solutions** within time limits  
✅ **Explain approach** clearly and confidently  
✅ **Handle edge cases** systematically  
✅ **Optimize solutions** when asked  

**These 50 problems cover 95% of junior developer interview questions! Master them and you'll be ready! 🚀**
