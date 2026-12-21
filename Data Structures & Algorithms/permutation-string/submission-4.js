class Solution {
    checkInclusion(s1, s2) {
        const n = s1.length;
        const a = Array(26).fill(0), b = Array(26).fill(0);
        const code = ch => ch.charCodeAt(0) - 97;
        for (const ch of s1) a[code(ch)]++;
        for (let i = 0; i < s2.length; i++) {
            b[code(s2[i])]++;
            if (i >= n) b[code(s2[i - n])]--;
            if (a.join() === b.join()) return true;
        }
        return false;
    }
}