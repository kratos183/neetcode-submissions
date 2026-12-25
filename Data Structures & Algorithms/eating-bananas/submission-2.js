class Solution {
    minEatingSpeed(piles, h) {
        let l = 0, r = Math.max(...piles);
        while (l < r) {
            const m = (l + r) >> 1;
            const hours = piles.reduce((sum, p) => sum + Math.ceil(p / m), 0);
            if (hours <= h) r = m; else l = m + 1;
        }
        return l;
    }
}