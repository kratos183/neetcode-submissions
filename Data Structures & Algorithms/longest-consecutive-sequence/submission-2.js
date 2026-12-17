class Solution {
    longestConsecutive(nums) {
        const set = new Set(nums);
        let best = 0;
        for (const n of set) {
            if (set.has(n - 1)) continue;
            let end = n; 
            while (set.has(end + 1)) end++;
            best = Math.max(best, end - n + 1);
        }
        return best;
    }
}