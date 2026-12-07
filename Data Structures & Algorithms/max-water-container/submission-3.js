class Solution {
    maxArea(heights) {
        let l = 0, r = heights.length - 1, best = 0;
        while (l < r) {
            best = Math.max(best, Math.min(heights[l], heights[r]) * (r - l));
            if (heights[l] < heights[r]) l++; else r--;
        }
        return best;
    }
}