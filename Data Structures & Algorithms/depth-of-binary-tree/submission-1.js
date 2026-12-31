class Solution {
    maxDepth(root) {
        return root ? 1 + Math.max(this.maxDepth(root.left), this.maxDepth(root.right)) : 0; 
    }
}