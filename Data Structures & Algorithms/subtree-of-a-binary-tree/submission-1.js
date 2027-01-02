class Solution {
    isSubtree(root, subRoot) {
        const same = (a, b) => {
            if (!a || !b) return a === b;
            return a.val === b.val && same(a.left, b.left) && same(a.right, b.right);
        };
        const dfs = n => !!n && (same(n, subRoot) || dfs(n.left) || dfs(n.right));
        return dfs(root);
    }
}