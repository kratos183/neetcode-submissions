class Solution {
    searchMatrix(matrix, target) {
        const cols = matrix[0].length; 
        let l = 0, r = matrix.length * cols - 1;
        while (l <= r) {
            const m = (l + r) >> 1, v = matrix[Math.floor(m / cols)] [m % cols];
            if (v === target) return true;
            if (v < target) l = m + 1; else r = m - 1;
        }
        return false;
    }
}