import type { DsaProblem } from './dsa'

// Second batch of practice problems (d33-d60).
export const extraDsaProblems2: DsaProblem[] = [
  { id: 'd33', title: 'Two Sum in Sorted Array', difficulty: 'Easy', topic: 'Two Pointers', description: 'Given a sorted array, find two numbers that add up to a target.', example: '[1,2,3,4,6], target 6 -> indices 1 and 3 (values 2 and 4)', hint: 'Move two pointers from both ends inward.', solution: `function twoSumSorted(nums, target) {
  let i = 0, j = nums.length - 1;
  while (i < j) {
    const sum = nums[i] + nums[j];
    if (sum === target) return [i, j];
    if (sum < target) i++; else j--;
  }
  return [];
}` },
  { id: 'd34', title: 'Remove Duplicates from Sorted Array', difficulty: 'Easy', topic: 'Arrays', description: 'Remove duplicates in place from a sorted array and return the new length.', example: '[1,1,2] -> 2, array becomes [1,2,_]', hint: 'Keep a write pointer for the next unique value.', solution: `function removeDuplicates(nums) {
  if (nums.length === 0) return 0;
  let k = 1;
  for (let i = 1; i < nums.length; i++) {
    if (nums[i] !== nums[i - 1]) nums[k++] = nums[i];
  }
  return k;
}` },
  { id: 'd35', title: 'Palindrome Check', difficulty: 'Easy', topic: 'Strings', description: 'Check whether a string reads the same forwards and backwards.', example: '"racecar" -> true, "hello" -> false', hint: 'Compare characters from both ends.', solution: `function isPalindrome(s) {
  let i = 0, j = s.length - 1;
  while (i < j) {
    if (s[i] !== s[j]) return false;
    i++; j--;
  }
  return true;
}` },
  { id: 'd36', title: 'Find Minimum in Rotated Sorted Array', difficulty: 'Medium', topic: 'Binary Search', description: 'A sorted array was rotated; find its minimum value.', example: '[3,4,5,1,2] -> 1', hint: 'Compare mid with the right end to decide which half holds the min.', solution: `function findMin(nums) {
  let lo = 0, hi = nums.length - 1;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (nums[mid] > nums[hi]) lo = mid + 1;
    else hi = mid;
  }
  return nums[lo];
}` },
  { id: 'd37', title: 'Search in Rotated Sorted Array', difficulty: 'Medium', topic: 'Binary Search', description: 'Search a target in a rotated sorted array and return its index or -1.', example: '[4,5,6,7,0,1,2], target 0 -> 4', hint: 'Decide which half is sorted, then check if target lies in it.', solution: `function searchRotated(nums, target) {
  let lo = 0, hi = nums.length - 1;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (nums[mid] === target) return mid;
    if (nums[lo] <= nums[mid]) {
      if (nums[lo] <= target && target < nums[mid]) hi = mid - 1; else lo = mid + 1;
    } else {
      if (nums[mid] < target && target <= nums[hi]) lo = mid + 1; else hi = mid - 1;
    }
  }
  return -1;
}` },
  { id: 'd38', title: 'Maximum Depth of Binary Tree', difficulty: 'Easy', topic: 'Trees', description: 'Return the maximum depth (height) of a binary tree.', example: 'root [3,9,20,null,null,15,7] -> 3', hint: 'Depth = 1 + max(depth(left), depth(right)).', solution: `function maxDepth(root) {
  if (!root) return 0;
  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}` },
  { id: 'd39', title: 'Symmetric Tree', difficulty: 'Easy', topic: 'Trees', description: 'Check whether a binary tree is a mirror of itself.', example: '[1,2,2,3,4,4,3] -> true', hint: 'Compare left subtree with right subtree mirrored.', solution: `function isSymmetric(root) {
  const check = (a, b) => {
    if (!a && !b) return true;
    if (!a || !b) return false;
    return a.val === b.val && check(a.left, b.right) && check(a.right, b.left);
  };
  return check(root, root);
}` },
  { id: 'd40', title: 'Diameter of Binary Tree', difficulty: 'Easy', topic: 'Trees', description: 'Find the length of the longest path between any two nodes (in edges).', example: '[1,2,3,4,5] -> 3', hint: 'Diameter through a node = left height + right height.', solution: `function diameter(root) {
  let best = 0;
  const height = (node) => {
    if (!node) return 0;
    const l = height(node.left), r = height(node.right);
    best = Math.max(best, l + r);
    return 1 + Math.max(l, r);
  };
  height(root);
  return best;
}` },
  { id: 'd41', title: 'Valid BST', difficulty: 'Medium', topic: 'Trees', description: 'Determine if a binary tree is a valid binary search tree.', example: '[2,1,3] -> true', hint: 'Pass allowed min/max bounds down the recursion.', solution: `function isValidBST(root, min = -Infinity, max = Infinity) {
  if (!root) return true;
  if (root.val <= min || root.val >= max) return false;
  return isValidBST(root.left, min, root.val) && isValidBST(root.right, root.val, max);
}` },
  { id: 'd42', title: 'Lowest Common Ancestor in BST', difficulty: 'Easy', topic: 'Trees', description: 'Find the lowest common ancestor of two nodes in a BST.', example: 'root [6,2,8,0,4,7,9], p=2, q=8 -> 6', hint: 'If both are smaller go left, both larger go right, else current.', solution: `function lca(root, p, q) {
  while (root) {
    if (p < root.val && q < root.val) root = root.left;
    else if (p > root.val && q > root.val) root = root.right;
    else return root;
  }
  return null;
}` },
  { id: 'd43', title: 'Reverse Linked List II', difficulty: 'Medium', topic: 'Linked List', description: 'Reverse the nodes from position left to right in a linked list.', example: '1->2->3->4->5, left=2, right=4 -> 1->4->3->2->5', hint: 'Find the node before left, then reverse the segment.', solution: `function reverseBetween(head, left, right) {
  const dummy = { next: head };
  let prev = dummy;
  for (let i = 1; i < left; i++) prev = prev.next;
  let cur = prev.next;
  for (let i = 0; i < right - left; i++) {
    const nxt = cur.next;
    cur.next = nxt.next;
    nxt.next = prev.next;
    prev.next = nxt;
  }
  return dummy.next;
}` },
  { id: 'd44', title: 'Remove Nth Node From End', difficulty: 'Medium', topic: 'Linked List', description: 'Remove the nth node from the end of a linked list.', example: '1->2->3->4->5, n=2 -> 1->2->3->5', hint: 'Use two pointers with a gap of n.', solution: `function removeNthFromEnd(head, n) {
  const dummy = { next: head };
  let fast = dummy, slow = dummy;
  for (let i = 0; i < n + 1; i++) fast = fast.next;
  while (fast) { fast = fast.next; slow = slow.next; }
  slow.next = slow.next.next;
  return dummy.next;
}` },
  { id: 'd45', title: 'Merge K Sorted Lists', difficulty: 'Hard', topic: 'Heap', description: 'Merge k sorted linked lists into one sorted list.', example: '[[1,4,5],[1,3,4],[2,6]] -> [1,1,2,3,4,4,5,6]', hint: 'Use a min-heap of the current heads.', solution: `function mergeKLists(lists) {
  const heap = [];
  for (const l of lists) if (l) heap.push(l);
  heap.sort((a, b) => a.val - b.val);
  const dummy = { next: null }; let cur = dummy;
  while (heap.length) {
    const node = heap.shift();
    cur.next = node; cur = cur.next;
    if (node.next) { heap.push(node.next); heap.sort((a, b) => a.val - b.val); }
  }
  return dummy.next;
}` },
  { id: 'd46', title: 'Top K Frequent Elements', difficulty: 'Medium', topic: 'Hash Map', description: 'Return the k most frequent elements in an array.', example: '[1,1,1,2,2,3], k=2 -> [1,2]', hint: 'Count frequencies, then sort by count.', solution: `function topKFrequent(nums, k) {
  const count = {};
  for (const n of nums) count[n] = (count[n] || 0) + 1;
  return Object.keys(count).map(Number).sort((a, b) => count[b] - count[a]).slice(0, k);
}` },
  { id: 'd47', title: 'Sliding Window Maximum', difficulty: 'Hard', topic: 'Sliding Window', description: 'Return the max in each sliding window of size k.', example: '[1,3,-1,-3,5,3,6,7], k=3 -> [3,3,5,5,6,7]', hint: 'Use a deque of indices with decreasing values.', solution: `function maxSlidingWindow(nums, k) {
  const out = [], dq = [];
  for (let i = 0; i < nums.length; i++) {
    while (dq.length && dq[0] <= i - k) dq.shift();
    while (dq.length && nums[dq[dq.length - 1]] < nums[i]) dq.pop();
    dq.push(i);
    if (i >= k - 1) out.push(nums[dq[0]]);
  }
  return out;
}` },
  { id: 'd48', title: 'Longest Palindromic Substring', difficulty: 'Medium', topic: 'Strings', description: 'Find the longest palindromic substring.', example: '"babad" -> "bab" (or "aba")', hint: 'Expand around each center (odd and even).', solution: `function longestPalindrome(s) {
  let best = '';
  const expand = (l, r) => {
    while (l >= 0 && r < s.length && s[l] === s[r]) { l--; r++; }
    const sub = s.slice(l + 1, r);
    if (sub.length > best.length) best = sub;
  };
  for (let i = 0; i < s.length; i++) { expand(i, i); expand(i, i + 1); }
  return best;
}` },
  { id: 'd49', title: 'Decode Ways', difficulty: 'Medium', topic: 'Dynamic Programming', description: 'Count ways to decode a digit string (1->A ... 26->Z).', example: '"226" -> 3 (BZ, VF, BBF)', hint: 'dp[i] adds dp[i-1] if digit valid and dp[i-2] if two-digit valid.', solution: `function numDecodings(s) {
  const n = s.length;
  const dp = Array(n + 1).fill(0);
  dp[0] = 1; dp[1] = s[0] !== '0' ? 1 : 0;
  for (let i = 2; i <= n; i++) {
    const one = Number(s.slice(i - 1, i));
    const two = Number(s.slice(i - 2, i));
    if (one >= 1 && one <= 9) dp[i] += dp[i - 1];
    if (two >= 10 && two <= 26) dp[i] += dp[i - 2];
  }
  return dp[n];
}` },
  { id: 'd50', title: 'House Robber', difficulty: 'Medium', topic: 'Dynamic Programming', description: 'Rob houses in a row without robbing adjacent ones; maximize total.', example: '[2,7,9,3,1] -> 12 (2+9+1)', hint: 'dp[i] = max(dp[i-1], dp[i-2] + nums[i]).', solution: `function rob(nums) {
  let prev2 = 0, prev1 = 0;
  for (const n of nums) {
    const cur = Math.max(prev1, prev2 + n);
    prev2 = prev1; prev1 = cur;
  }
  return prev1;
}` },
  { id: 'd51', title: 'Coin Change II (ways)', difficulty: 'Medium', topic: 'Dynamic Programming', description: 'Count the number of combinations to make a given amount with coins.', example: 'amount=5, coins=[1,2,5] -> 4', hint: 'Unbounded knapsack: iterate coins outer, amounts inner.', solution: `function change(amount, coins) {
  const dp = Array(amount + 1).fill(0);
  dp[0] = 1;
  for (const c of coins)
    for (let i = c; i <= amount; i++) dp[i] += dp[i - c];
  return dp[amount];
}` },
  { id: 'd52', title: 'Longest Increasing Subsequence', difficulty: 'Medium', topic: 'Dynamic Programming', description: 'Length of the longest strictly increasing subsequence.', example: '[10,9,2,5,3,7,101,18] -> 4', hint: 'dp[i] = max dp[j]+1 for j<i with nums[j]<nums[i].', solution: `function lengthOfLIS(nums) {
  const dp = Array(nums.length).fill(1);
  for (let i = 1; i < nums.length; i++)
    for (let j = 0; j < i; j++)
      if (nums[j] < nums[i]) dp[i] = Math.max(dp[i], dp[j] + 1);
  return Math.max(...dp, 0);
}` },
  { id: 'd53', title: 'Permutations', difficulty: 'Medium', topic: 'Backtracking', description: 'Return all permutations of a list of distinct numbers.', example: '[1,2,3] -> [[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]', hint: 'Backtrack swapping each index into the current position.', solution: `function permute(nums) {
  const out = [];
  const walk = (arr, start) => {
    if (start === arr.length) { out.push([...arr]); return; }
    for (let i = start; i < arr.length; i++) {
      [arr[start], arr[i]] = [arr[i], arr[start]];
      walk(arr, start + 1);
      [arr[start], arr[i]] = [arr[i], arr[start]];
    }
  };
  walk(nums, 0);
  return out;
}` },
  { id: 'd54', title: 'Subsets', difficulty: 'Medium', topic: 'Backtracking', description: 'Return all subsets of a set of distinct numbers.', example: '[1,2,3] -> [[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]', hint: 'At each index choose to include or skip.', solution: `function subsets(nums) {
  const out = [[]];
  for (const n of nums) {
    const size = out.length;
    for (let i = 0; i < size; i++) out.push([...out[i], n]);
  }
  return out;
}` },
  { id: 'd55', title: 'Combination Sum', difficulty: 'Medium', topic: 'Backtracking', description: 'Find all unique combinations that sum to target; reuse numbers.', example: 'candidates=[2,3,6,7], target=7 -> [[2,2,3],[7]]', hint: 'Backtrack; allow reusing the same index.', solution: `function combinationSum(candidates, target) {
  const out = [];
  const walk = (i, rem, cur) => {
    if (rem === 0) { out.push([...cur]); return; }
    if (i >= candidates.length || rem < 0) return;
    cur.push(candidates[i]);
    walk(i, rem - candidates[i], cur);
    cur.pop();
    walk(i + 1, rem, cur);
  };
  walk(0, target, []);
  return out;
}` },
  { id: 'd56', title: 'Word Search', difficulty: 'Medium', topic: 'Backtracking', description: 'Determine if a word exists in a 2D board by adjacent cells.', example: 'board=[["A","B"],["C","D"]], word="AB" -> true', hint: 'DFS from each cell; mark visited by temporarily changing char.', solution: `function exist(board, word) {
  const rows = board.length, cols = board[0].length;
  const dfs = (r, c, i) => {
    if (i === word.length) return true;
    if (r < 0 || c < 0 || r >= rows || c >= cols || board[r][c] !== word[i]) return false;
    const tmp = board[r][c]; board[r][c] = '#';
    const found = dfs(r+1,c,i+1) || dfs(r-1,c,i+1) || dfs(r,c+1,i+1) || dfs(r,c-1,i+1);
    board[r][c] = tmp;
    return found;
  };
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++)
      if (dfs(r, c, 0)) return true;
  return false;
}` },
  { id: 'd57', title: 'Course Schedule', difficulty: 'Medium', topic: 'Graphs', description: 'Can you finish all courses given prerequisites (detect cycle in DAG)?', example: 'numCourses=2, prereq=[[1,0]] -> true', hint: 'Topological sort (Kahn) or DFS cycle detection.', solution: `function canFinish(n, prereq) {
  const adj = Array.from({ length: n }, () => []);
  const indeg = Array(n).fill(0);
  for (const [a, b] of prereq) { adj[b].push(a); indeg[a]++; }
  const q = [];
  for (let i = 0; i < n; i++) if (indeg[i] === 0) q.push(i);
  let done = 0;
  while (q.length) {
    const u = q.shift(); done++;
    for (const v of adj[u]) if (--indeg[v] === 0) q.push(v);
  }
  return done === n;
}` },
  { id: 'd58', title: 'Rotting Oranges', difficulty: 'Medium', topic: 'Graphs', description: 'Minutes until all oranges rot (BFS from initially rotten).', example: '[[2,1,1],[1,1,0],[0,1,1]] -> 4', hint: 'Multi-source BFS; count fresh oranges.', solution: `function orangesRotting(grid) {
  const rows = grid.length, cols = grid[0].length;
  const q = [];
  let fresh = 0;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    if (grid[r][c] === 2) q.push([r, c]);
    else if (grid[r][c] === 1) fresh++;
  }
  let mins = 0;
  const dirs = [[1,0],[-1,0],[0,1],[0,-1]];
  while (q.length && fresh) {
    const size = q.length;
    for (let i = 0; i < size; i++) {
      const [r, c] = q.shift();
      for (const [dr, dc] of dirs) {
        const nr = r + dr, nc = c + dc;
        if (nr >= 0 && nc >= 0 && nr < rows && nc < cols && grid[nr][nc] === 1) {
          grid[nr][nc] = 2; fresh--; q.push([nr, nc]);
        }
      }
    }
    mins++;
  }
  return fresh ? -1 : mins;
}` },
  { id: 'd59', title: 'Kth Smallest in Sorted Matrix', difficulty: 'Medium', topic: 'Heap', description: 'Find the kth smallest element in a row/column sorted matrix.', example: 'matrix=[[1,5,9],[10,11,13],[12,13,15]], k=8 -> 13', hint: 'Min-heap of first column; pop and push next in row.', solution: `function kthSmallest(matrix, k) {
  const heap = matrix.map((row, i) => [row[0], i, 0]);
  heap.sort((a, b) => a[0] - b[0]);
  let val = 0;
  for (let t = 0; t < k; t++) {
    const [v, r, c] = heap.shift();
    val = v;
    if (c + 1 < matrix[r].length) {
      heap.push([matrix[r][c + 1], r, c + 1]);
      heap.sort((a, b) => a[0] - b[0]);
    }
  }
  return val;
}` },
  { id: 'd60', title: 'Median of Two Sorted Arrays', difficulty: 'Hard', topic: 'Binary Search', description: 'Find the median of two sorted arrays in O(log(min(m,n))).', example: 'nums1=[1,3], nums2=[2] -> 2.0', hint: 'Binary search on the smaller array to partition both.', solution: `function findMedianSortedArrays(a, b) {
  if (a.length > b.length) [a, b] = [b, a];
  let lo = 0, hi = a.length;
  const total = a.length + b.length;
  while (lo <= hi) {
    const i = Math.floor((lo + hi) / 2);
    const j = Math.floor((total + 1) / 2) - i;
    const aL = i > 0 ? a[i - 1] : -Infinity;
    const aR = i < a.length ? a[i] : Infinity;
    const bL = j > 0 ? b[j - 1] : -Infinity;
    const bR = j < b.length ? b[j] : Infinity;
    if (aL <= bR && bL <= aR) {
      if (total % 2) return Math.max(aL, bL);
      return (Math.max(aL, bL) + Math.min(aR, bR)) / 2;
    }
    if (aL > bR) hi = i - 1; else lo = i + 1;
  }
  return 0;
}` },
]
