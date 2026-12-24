class Solution {
    dailyTemperatures(temperatures) {
        const res = Array(temperatures.length).fill(0), stack = [];
        for (let i = 0; i < temperatures.length; i++) {
            while (stack.length && temperatures[stack[stack.length - 1]] < temperatures[i]) {
                const j = stack.pop();
                res[j] = i - j;
            }
            stack.push(i);
        }
        return res;
    }
}