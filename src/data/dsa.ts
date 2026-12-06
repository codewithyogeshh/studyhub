import { extraDsaProblems } from './dsa-extra'
import { extraDsaProblems2 } from './dsa-extra2'

export type DsaProblem = {
  id: string
  title: string
  difficulty: 'Easy' | 'Medium' | 'Hard'
  topic: string
  description: string
  example: string
  hint: string
  solution: string
}

const baseDsaProblems: DsaProblem[] = [
  {
    id: 'd1', title: 'Two Sum', difficulty: 'Easy', topic: 'Arrays',
    description: 'Given an array of integers nums and a target, return indices of two numbers that add up to target.',
    example: 'nums = [2,7,11,15], target = 9 -> [0,1]',
    hint: 'Use a hash map to store seen numbers.',
    solution: `function twoSum(nums, target) {
  const map = {};
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (map[need] !== undefined) return [map[need], i];
    map[nums[i]] = i;
  }
  return [];
}`,
  },
  {
    id: 'd2', title: 'Reverse a Linked List', difficulty: 'Easy', topic: 'Linked List',
    description: 'Reverse a singly linked list and return the new head.',
    example: '1->2->3->4->5 becomes 5->4->3->2->1',
    hint: 'Use three pointers: prev, curr, next.',
    solution: `function reverseList(head) {
  let prev = null, curr = head;
  while (curr) {
    const next = curr.next;
    curr.next = prev;
    prev = curr;
    curr = next;
  }
  return prev;
}`,
  },
  {
    id: 'd3', title: 'Valid Parentheses', difficulty: 'Easy', topic: 'Stack',
    description: 'Given a string of brackets, determine if it is valid (properly closed and nested).',
    example: '"()[]{}" -> true, "(]" -> false',
    hint: 'Use a stack; push opens, pop on close and check match.',
    solution: `function isValid(s) {
  const stack = [];
  const pairs = { ')':'(', '}':'{', ']':'[' };
  for (const c of s) {
    if (c === '(' || c === '{' || c === '[') stack.push(c);
    else {
      if (stack.pop() !== pairs[c]) return false;
    }
  }
  return stack.length === 0;
}`,
  },
  {
    id: 'd4', title: 'Maximum Subarray (Kadane)', difficulty: 'Medium', topic: 'Arrays',
    description: 'Find the contiguous subarray with the largest sum.',
    example: '[-2,1,-3,4,-1,2,1,-5,4] -> 6 (4,-1,2,1)',
    hint: 'Keep running sum; reset when negative.',
    solution: `function maxSubArray(nums) {
  let best = nums[0], cur = nums[0];
  for (let i = 1; i < nums.length; i++) {
    cur = Math.max(nums[i], cur + nums[i]);
    best = Math.max(best, cur);
  }
  return best;
}`,
  },
  {
    id: 'd5', title: 'Binary Search', difficulty: 'Easy', topic: 'Searching',
    description: 'Search a sorted array for a target; return index or -1.',
    example: '[-1,0,3,5,9,12], target 9 -> 4',
    hint: 'Compare middle, halve the range.',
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
    id: 'd6', title: 'Merge Two Sorted Lists', difficulty: 'Easy', topic: 'Linked List',
    description: 'Merge two sorted linked lists into one sorted list.',
    example: '1->2->4 and 1->3->4 -> 1->1->2->3->4->4',
    hint: 'Use a dummy head and compare.',
    solution: `function merge(l1, l2) {
  const dummy = { next: null };
  let cur = dummy;
  while (l1 && l2) {
    if (l1.val <= l2.val) { cur.next = l1; l1 = l1.next; }
    else { cur.next = l2; l2 = l2.next; }
    cur = cur.next;
  }
  cur.next = l1 || l2;
  return dummy.next;
}`,
  },
  {
    id: 'd7', title: 'Climbing Stairs', difficulty: 'Easy', topic: 'Dynamic Programming',
    description: 'You can climb 1 or 2 steps. How many ways to reach n?',
    example: 'n=3 -> 3 (1+1+1, 1+2, 2+1)',
    hint: 'Fibonacci: ways(n)=ways(n-1)+ways(n-2).',
    solution: `function climbStairs(n) {
  if (n <= 2) return n;
  let a = 1, b = 2;
  for (let i = 3; i <= n; i++) {
    const c = a + b; a = b; b = c;
  }
  return b;
}`,
  },
  {
    id: 'd8', title: 'Invert Binary Tree', difficulty: 'Easy', topic: 'Trees',
    description: 'Invert a binary tree (swap left and right).',
    example: 'Mirror image of the tree',
    hint: 'Recursively swap children.',
    solution: `function invertTree(root) {
  if (!root) return null;
  [root.left, root.right] = [invertTree(root.right), invertTree(root.left)];
  return root;
}`,
  },
  {
    id: 'd9', title: 'Longest Substring Without Repeating', difficulty: 'Medium', topic: 'Sliding Window',
    description: 'Length of longest substring with all unique characters.',
    example: '"abcabcbb" -> 3 ("abc")',
    hint: 'Sliding window with a set of seen chars.',
    solution: `function lengthOfLongestSubstring(s) {
  const set = new Set();
  let l = 0, best = 0;
  for (let r = 0; r < s.length; r++) {
    while (set.has(s[r])) { set.delete(s[l++]); }
    set.add(s[r]);
    best = Math.max(best, r - l + 1);
  }
  return best;
}`,
  },
  {
    id: 'd10', title: 'Coin Change', difficulty: 'Medium', topic: 'Dynamic Programming',
    description: 'Minimum coins to make amount with given denominations.',
    example: 'coins=[1,2,5], amount=11 -> 3 (5+5+1)',
    hint: 'DP: dp[i] = min coins for amount i.',
    solution: `function coinChange(coins, amount) {
  const dp = Array(amount + 1).fill(Infinity);
  dp[0] = 0;
  for (let i = 1; i <= amount; i++)
    for (const c of coins)
      if (i - c >= 0) dp[i] = Math.min(dp[i], dp[i-c] + 1);
  return dp[amount] === Infinity ? -1 : dp[amount];
}`,
  },
]

export const dsaProblems: DsaProblem[] = [...baseDsaProblems, ...extraDsaProblems, ...extraDsaProblems2]

export const dsaTopics = [...new Set(dsaProblems.map(p => p.topic))]