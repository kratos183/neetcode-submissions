class Solution {
    isValidSudoku(board) {
        const seen = new Set();
        for (let r = 0; r < 9; r++) {
            for (let c = 0; c < 9; c++) {
                const v = board[r] [c];
                if (v === '.') continue;
                const tags = ['r' + r + v, 'c' + c + v, 'b' + (r / 3 | 0) + (c / 3 | 0) + v];
                for (const t of tags) {
                    if (seen.has(t)) return false;
                    seen.add(t);
                }
            }
        }
        return true;
    }
}