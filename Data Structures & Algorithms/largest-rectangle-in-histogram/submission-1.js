class Solution {
  largestRectangleArea(h) {
    let s = [], a = 0, H = [...h, 0];
    for (let i = 0; i < H.length; i++) {
      while (s.length && H[s[s.length-1]] > H[i]) {
        let t = H[s.pop()], l = s.length ? s[s.length-1] : -1;
        a = Math.max(a, t * (i - l - 1));
      }
      s.push(i);
    }
    return a;
  }
}