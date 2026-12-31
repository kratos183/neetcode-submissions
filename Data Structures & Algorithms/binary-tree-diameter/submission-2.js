class Solution {
    diameterOfBinaryTree(root) {
        let best = 0;
        const depth = n => {
            if (!n) return 0;
            const l = depth(n.left), r = depth(n.right); 
            best = Math.max(best, l + r); 
            return 1 + Math.max(l, r);
        };
        depth(root);
        return best;
    }
}