class Solution {
    isBalanced(root) {
        const h = n => {
            if (!n) return 0;
            const l = h(n.left), r = h(n.right);
            return l < 0 || r < 0 || Math.abs(l - r) > 1 ? -1 : 1 + Math.max(l, r);
        };
        return h(root) >= 0;
    }
}