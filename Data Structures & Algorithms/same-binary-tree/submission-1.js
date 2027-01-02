class Solution {
    isSameTree(p, q) {
        if (!p || !q) return p === q;
        return p.val === q.val && 
            this.isSameTree(p.left, q.left) && this.isSameTree(p.right, q.right);
    }
}