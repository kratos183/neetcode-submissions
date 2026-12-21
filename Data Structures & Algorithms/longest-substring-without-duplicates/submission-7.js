class Solution {
    lengthOfLongestSubstring(s) {
        const last = new Map();
        let l = 0, best = 0;
        for (let r = 0; r < s.length; r++) {
            if (last.get(s[r]) >= l) l = last.get(s[r]) + 1;
            last.set(s[r], r); 
            best = Math.max(best, r - l + 1);
        }
        return best;
    }
}