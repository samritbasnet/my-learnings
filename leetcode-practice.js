// 🎯 **LeetCode Practice - Day 1**
// Date: August 22, 2025
// Goal: Solve 2 Easy problems today

// ========================================
// Problem 1: Two Sum (Easy)
// ========================================

/*
Problem Description:
Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.
You may assume that each input would have exactly one solution, and you may not use the same element twice.
You can return the answer in any order.

Example 1:
Input: nums = [2,7,11,15], target = 9
Output: [0,1]
Explanation: Because nums[0] + nums[1] == 9, we return [0, 1].

Example 2:
Input: nums = [3,2,4], target = 6
Output: [1,2]

Example 3:
Input: nums = [3,3], target = 6
Output: [0,1]
*/

// Solution 1: Brute Force Approach (O(n²))
function twoSumBruteForce(nums, target) {
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] + nums[j] === target) {
        return [i, j];
      }
    }
  }
  return [-1, -1]; // No solution found
}

// Solution 2: Hash Map Approach (O(n)) - OPTIMAL
function twoSum(nums, target) {
  const map = new Map();

  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];

    if (map.has(complement)) {
      return [map.get(complement), i];
    }

    map.set(nums[i], i);
  }

  return [-1, -1]; // No solution found
}

// Test cases
console.log("=== Two Sum Problem ===");
console.log("Test 1:", twoSum([2, 7, 11, 15], 9)); // Expected: [0, 1]
console.log("Test 2:", twoSum([3, 2, 4], 6)); // Expected: [1, 2]
console.log("Test 3:", twoSum([3, 3], 6)); // Expected: [0, 1]
console.log("Test 4:", twoSum([1, 2, 3, 4], 7)); // Expected: [2, 3]

// ========================================
// Problem 2: Valid Parentheses (Easy)
// ========================================

/*
Problem Description:
Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.
An input string is valid if:
1. Open brackets must be closed by the same type of brackets.
2. Open brackets must be closed in the correct order.
3. Every close bracket has a corresponding open bracket of the same type.

Example 1:
Input: s = "()"
Output: true

Example 2:
Input: s = "()[]{}"
Output: true

Example 3:
Input: s = "(]"
Output: false
*/

function isValid(s) {
  const stack = [];
  const pairs = {
    "(": ")",
    "{": "}",
    "[": "]",
  };

  for (let char of s) {
    // If it's an opening bracket, push to stack
    if (pairs[char]) {
      stack.push(char);
    } else {
      // If it's a closing bracket
      const lastOpen = stack.pop();
      if (pairs[lastOpen] !== char) {
        return false;
      }
    }
  }

  // Stack should be empty if all brackets are properly closed
  return stack.length === 0;
}

// Test cases
console.log("\n=== Valid Parentheses Problem ===");
console.log("Test 1:", isValid("()")); // Expected: true
console.log("Test 2:", isValid("()[]{}")); // Expected: true
console.log("Test 3:", isValid("(]")); // Expected: false
console.log("Test 4:", isValid("([)]")); // Expected: false
console.log("Test 5:", isValid("{[]}")); // Expected: true

// ========================================
// Learning Notes
// ========================================

/*
What I learned today:

1. Two Sum Problem:
   - Brute force: Check every pair (O(n²))
   - Optimal: Use hash map to store complements (O(n))
   - Key insight: For each number, check if its complement exists

2. Valid Parentheses Problem:
   - Use stack data structure
   - Push opening brackets, pop when closing bracket matches
   - Stack should be empty at the end

3. JavaScript Concepts Used:
   - Map data structure
   - Array methods (push, pop)
   - For loops (for...of)
   - Object literals
   - Function declarations

4. Problem-Solving Framework:
   - Understand the problem
   - Plan approach (brute force first, then optimize)
   - Implement solution
   - Test with examples
   - Analyze time/space complexity

Tomorrow's Goals:
- Solve 2 more Easy problems
- Start building calculator project
- Learn more JavaScript fundamentals
*/

console.log("\n=== Learning Progress ===");
console.log("✅ Completed: 2 Easy problems");
console.log("📚 Next: JavaScript fundamentals");
console.log("🚀 Next: Calculator project");
