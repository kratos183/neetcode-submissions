class Solution {
    largestRectangleArea(heights) {
        const stack = [];
        let best = 0;
        for (let i = 0; i <= heights.length; i++) {
            const h = i < heights.length ? heights[i] : 0; 
            let start = i; 
            while (stack.length && stack[stack.length - 1][1] > h) {
                const [idx, height] = stack.pop();
                best = Math.max(best, height * (i - idx));
                start = idx;
            }
            stack.push([start, h]);
        }
        return best;
    }
}