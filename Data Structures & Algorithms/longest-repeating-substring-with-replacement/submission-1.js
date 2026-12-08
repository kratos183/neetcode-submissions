class Solution {
    characterReplacement(s, k) {
        const count = {};
        let l = 0, maxCount = 0;
        for (let r = 0; r < s.length; r++) {
            count[s[r]] = (count[s[r]] || 0) + 1;
            maxCount = Math.max(maxCount, count[s[r]]);
            if (r - l + 1 - maxCount > k) count[s[l++]]--;
        }
        return s.length - l;
    }
}