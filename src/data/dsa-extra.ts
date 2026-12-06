import type { DsaProblem } from './dsa'

// Extra practice problems, kept apart from the starter set.
export const extraDsaProblems: DsaProblem[] = [
  {
    id: 'd11', title: 'Best Time to Buy and Sell Stock', difficulty: 'Easy', topic: 'Arrays',
    description: 'Prices of a stock on each day. Buy once and sell once on a later day. Return the maximum profit (0 if no profit is possible).',
    example: 'prices = [7,1,5,3,6,4] -> 5 (buy at 1, sell at 6)',
    hint: 'Track the cheapest price seen so far and the best profit.',
    solution: `function maxProfit(prices) {
  let min = Infinity, best = 0;
  for (const p of prices) {
    min = Math.min(min, p);
    best = Math.max(best, p - min);
  }
  return best;
}`,
  },
  {
    id: 'd12', title: 'Contains Duplicate', difficulty: 'Easy', topic: 'Hash Map',
    description: 'Return true if any value appears at least twice in the array.',
    example: '[1,2,3,1] -> true, [1,2,3] -> false',
    hint: 'A Set remembers what you have already seen.',
    solution: `function containsDuplicate(nums) {
  const seen = new Set();
  for (const n of nums) {
    if (seen.has(n)) return true;
    seen.add(n);
  }
  return false;
}`,
  },
  {
    id: 'd13', title: 'Move Zeroes', difficulty: 'Easy', topic: 'Arrays',
    description: 'Move all zeroes to the end while keeping the order of non-zero values. Do it in place.',
    example: '[0,1,0,3,12] -> [1,3,12,0,0]',
    hint: 'Keep an index for the next non-zero position.',
    solution: `function moveZeroes(nums) {
  let j = 0;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== 0) {
      [nums[i], nums[j]] = [nums[j], nums[i]];
      j++;
    }
  }
  return nums;
}`,
  },
  {
    id: 'd14', title: 'Binary Search', difficulty: 'Easy', topic: 'Binary Search',
    description: 'Search a target in a sorted array and return its index, or -1.',
    example: 'nums = [-1,0,3,5,9,12], target = 9 -> 4',
    hint: 'Keep low and high pointers and halve the range each step.',
    solution: `function search(nums, target) {
  let lo = 0, hi = nums.length - 1;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}`,
  },
  {
    id: 'd15', title: 'Majority Element', difficulty: 'Easy', topic: 'Arrays',
    description: 'Find the element that appears more than n/2 times.',
    example: '[2,2,1,1,1,2,2] -> 2',
    hint: 'Boyer-Moore voting: keep a candidate and a counter.',
    solution: `function majorityElement(nums) {
  let count = 0, candidate = null;
  for (const n of nums) {
    if (count === 0) candidate = n;
    count += n === candidate ? 1 : -1;
  }
  return candidate;
}`,
  },
  {
    id: 'd16', title: 'Climbing Stairs', difficulty: 'Easy', topic: 'Dynamic Programming',
    description: 'You can climb 1 or 2 steps at a time. How many ways to reach step n?',
    example: 'n = 5 -> 8',
    hint: 'Ways(n) = Ways(n-1) + Ways(n-2), like Fibonacci.',
    solution: `function climbStairs(n) {
  let a = 1, b = 1;
  for (let i = 2; i <= n; i++) [a, b] = [b, a + b];
  return b;
}`,
  },
  {
    id: 'd17', title: 'Valid Anagram', difficulty: 'Easy', topic: 'Strings',
    description: 'Two strings are anagrams if one is a rearrangement of the other.',
    example: '"listen" and "silent" -> true',
    hint: 'Count characters in a map and compare counts.',
    solution: `function isAnagram(a, b) {
  if (a.length !== b.length) return false;
  const count = {};
  for (const c of a) count[c] = (count[c] || 0) + 1;
  for (const c of b) {
    if (!count[c]) return false;
    count[c]--;
  }
  return true;
}`,
  },
  {
    id: 'd18', title: 'Reverse String', difficulty: 'Easy', topic: 'Strings',
    description: 'Reverse an array of characters in place.',
    example: '["h","e","l","l","o"] -> ["o","l","l","e","h"]',
    hint: 'Swap from both ends moving towards the middle.',
    solution: `function reverseString(s) {
  let i = 0, j = s.length - 1;
  while (i < j) {
    [s[i], s[j]] = [s[j], s[i]];
    i++; j--;
  }
  return s;
}`,
  },
  {
    id: 'd19', title: 'Single Number', difficulty: 'Easy', topic: 'Bit Manipulation',
    description: 'Every element appears twice except one. Find that one with O(1) extra space.',
    example: '[4,1,2,1,2] -> 4',
    hint: 'XOR of a number with itself is 0.',
    solution: `function singleNumber(nums) {
  return nums.reduce((acc, n) => acc ^ n, 0);
}`,
  },
  {
    id: 'd20', title: 'Merge Two Sorted Lists', difficulty: 'Easy', topic: 'Linked List',
    description: 'Merge two sorted linked lists into one sorted list.',
    example: '1->3->5 and 2->4 -> 1->2->3->4->5',
    hint: 'Use a dummy head and append the smaller node each time.',
    solution: `function mergeTwoLists(a, b) {
  const dummy = { next: null };
  let tail = dummy;
  while (a && b) {
    if (a.val <= b.val) { tail.next = a; a = a.next; }
    else { tail.next = b; b = b.next; }
    tail = tail.next;
  }
  tail.next = a || b;
  return dummy.next;
}`,
  },
  {
    id: 'd21', title: 'Group Anagrams', difficulty: 'Medium', topic: 'Hash Map',
    description: 'Group words that are anagrams of each other.',
    example: '["eat","tea","tan","ate"] -> [["eat","tea","ate"],["tan"]]',
    hint: 'Use the sorted letters of each word as the map key.',
    solution: `function groupAnagrams(words) {
  const map = new Map();
  for (const w of words) {
    const key = w.split('').sort().join('');
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(w);
  }
  return [...map.values()];
}`,
  },
  {
    id: 'd22', title: 'Product of Array Except Self', difficulty: 'Medium', topic: 'Arrays',
    description: 'For each index return the product of all other elements, without division.',
    example: '[1,2,3,4] -> [24,12,8,6]',
    hint: 'Prefix products on the left, suffix products on the right.',
    solution: `function productExceptSelf(nums) {
  const out = Array(nums.length).fill(1);
  let left = 1;
  for (let i = 0; i < nums.length; i++) { out[i] = left; left *= nums[i]; }
  let right = 1;
  for (let i = nums.length - 1; i >= 0; i--) { out[i] *= right; right *= nums[i]; }
  return out;
}`,
  },
  {
    id: 'd23', title: 'Rotate Array by K', difficulty: 'Medium', topic: 'Arrays',
    description: 'Rotate the array to the right by k steps.',
    example: '[1,2,3,4,5,6,7], k = 3 -> [5,6,7,1,2,3,4]',
    hint: 'Reverse the whole array, then reverse the first k and the rest.',
    solution: `function rotate(nums, k) {
  k %= nums.length;
  const rev = (a, i, j) => { while (i < j) { [a[i], a[j]] = [a[j], a[i]]; i++; j--; } };
  rev(nums, 0, nums.length - 1);
  rev(nums, 0, k - 1);
  rev(nums, k, nums.length - 1);
  return nums;
}`,
  },
  {
    id: 'd24', title: 'Merge Intervals', difficulty: 'Medium', topic: 'Sorting',
    description: 'Merge all overlapping intervals.',
    example: '[[1,3],[2,6],[8,10],[15,18]] -> [[1,6],[8,10],[15,18]]',
    hint: 'Sort by start, then extend the last interval when it overlaps.',
    solution: `function merge(intervals) {
  intervals.sort((a, b) => a[0] - b[0]);
  const out = [];
  for (const [s, e] of intervals) {
    const last = out[out.length - 1];
    if (last && s <= last[1]) last[1] = Math.max(last[1], e);
    else out.push([s, e]);
  }
  return out;
}`,
  },
  {
    id: 'd25', title: 'Kth Largest Element', difficulty: 'Medium', topic: 'Heap',
    description: 'Find the k-th largest element in an unsorted array.',
    example: '[3,2,1,5,6,4], k = 2 -> 5',
    hint: 'Sort descending for a simple answer; a min-heap of size k is faster.',
    solution: `function findKthLargest(nums, k) {
  const sorted = [...nums].sort((a, b) => b - a);
  return sorted[k - 1];
}`,
  },
  {
    id: 'd26', title: 'Binary Tree Level Order', difficulty: 'Medium', topic: 'Trees',
    description: 'Return node values level by level using BFS.',
    example: '[3,9,20,null,null,15,7] -> [[3],[9,20],[15,7]]',
    hint: 'Process a queue level by level and record the level size first.',
    solution: `function levelOrder(root) {
  if (!root) return [];
  const out = [], queue = [root];
  while (queue.length) {
    const level = [], size = queue.length;
    for (let i = 0; i < size; i++) {
      const node = queue.shift();
      level.push(node.val);
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
    out.push(level);
  }
  return out;
}`,
  },
  {
    id: 'd27', title: 'Number of Islands', difficulty: 'Medium', topic: 'Graphs',
    description: 'Count connected groups of "1" cells in a grid (up, down, left, right).',
    example: '[["1","1","0"],["0","1","0"],["0","0","1"]] -> 2',
    hint: 'Depth-first search from every unvisited land cell and sink it.',
    solution: `function numIslands(grid) {
  let count = 0;
  const sink = (r, c) => {
    if (r < 0 || c < 0 || r >= grid.length || c >= grid[0].length || grid[r][c] !== '1') return;
    grid[r][c] = '0';
    sink(r + 1, c); sink(r - 1, c); sink(r, c + 1); sink(r, c - 1);
  };
  for (let r = 0; r < grid.length; r++)
    for (let c = 0; c < grid[0].length; c++)
      if (grid[r][c] === '1') { count++; sink(r, c); }
  return count;
}`,
  },
  {
    id: 'd28', title: 'Word Break', difficulty: 'Medium', topic: 'Dynamic Programming',
    description: 'Can the string be split into words from the dictionary?',
    example: 's = "applepenapple", dict = ["apple","pen"] -> true',
    hint: 'dp[i] is true when s[0..i) can be split into dictionary words.',
    solution: `function wordBreak(s, words) {
  const set = new Set(words);
  const dp = Array(s.length + 1).fill(false);
  dp[0] = true;
  for (let i = 1; i <= s.length; i++)
    for (let j = 0; j < i; j++)
      if (dp[j] && set.has(s.slice(j, i))) { dp[i] = true; break; }
  return dp[s.length];
}`,
  },
  {
    id: 'd29', title: 'Generate Parentheses', difficulty: 'Medium', topic: 'Recursion',
    description: 'Generate all well-formed strings of n pairs of parentheses.',
    example: 'n = 3 -> ["((()))","(()())","(())()","()(())","()()()"]',
    hint: 'Backtrack adding "(" while open < n and ")" while close < open.',
    solution: `function generateParenthesis(n) {
  const out = [];
  const walk = (cur, open, close) => {
    if (cur.length === n * 2) { out.push(cur); return; }
    if (open < n) walk(cur + '(', open + 1, close);
    if (close < open) walk(cur + ')', open, close + 1);
  };
  walk('', 0, 0);
  return out;
}`,
  },
  {
    id: 'd30', title: 'Trapping Rain Water', difficulty: 'Hard', topic: 'Two Pointers',
    description: 'How much water can the bars trap after raining?',
    example: '[0,1,0,2,1,0,1,3,2,1,2,1] -> 6',
    hint: 'Two pointers with running max heights from both sides.',
    solution: `function trap(height) {
  let i = 0, j = height.length - 1, leftMax = 0, rightMax = 0, water = 0;
  while (i < j) {
    if (height[i] < height[j]) {
      leftMax = Math.max(leftMax, height[i]);
      water += leftMax - height[i];
      i++;
    } else {
      rightMax = Math.max(rightMax, height[j]);
      water += rightMax - height[j];
      j--;
    }
  }
  return water;
}`,
  },
  {
    id: 'd31', title: 'Linked List Cycle', difficulty: 'Easy', topic: 'Linked List',
    description: 'Detect whether a linked list has a cycle.',
    example: '3->2->0->-4 and back to 2 -> true',
    hint: 'Floyd’s tortoise and hare: slow moves 1, fast moves 2.',
    solution: `function hasCycle(head) {
  let slow = head, fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) return true;
  }
  return false;
}`,
  },
  {
    id: 'd32', title: 'Longest Common Prefix', difficulty: 'Easy', topic: 'Strings',
    description: 'Find the longest common prefix string among an array of strings.',
    example: '["flower","flow","flight"] -> "fl"',
    hint: 'Compare characters column by column using the first word.',
    solution: `function longestCommonPrefix(words) {
  if (!words.length) return '';
  for (let i = 0; i < words[0].length; i++) {
    const ch = words[0][i];
    for (const w of words) if (w[i] !== ch) return words[0].slice(0, i);
  }
  return words[0];
}`,
  },
]
