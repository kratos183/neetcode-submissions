class Solution {
    invertTree(root) {
        if (!root) return null;
        [root.left, root.right] = [this.invertTree(root.right), this.invertTree(root.left)]; 
        return root;
    }
}