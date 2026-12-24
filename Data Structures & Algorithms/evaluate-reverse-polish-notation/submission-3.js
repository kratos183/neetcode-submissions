class Solution {
    evalRPN(tokens) {
        const st = [];
        for (const t of tokens) {
            if ('+-*/'.includes(t)) {
                const b = st.pop(), a = st.pop();
                st.push(t === '+' ? a + b : t === '-' ? a - b : t === '*' ? a * b : a / b | 0); 
            } else st.push(+t);
        }
        return st[0];
    }
}