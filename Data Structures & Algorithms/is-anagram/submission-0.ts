// Online JavaScript compiler (editor)
// Write and run JavaScript online using this JS editor.

class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        let s1: any = {}; let t1:any ={};
        if(s.length !== t.length) {
            return false;
        }
        for(let i=0; i < s.length; i++) {
            const si = s[i];
            const ti = t[i];
            if(s1[si]) {
                s1[si]+=1;
            } else {
                s1[si] = 1;
            }
            if(t1[ti]) {
                t1[ti]++;
            } else {
                t1[ti] = 1;
            }
        }
        console.log(s1)
        console.log(t1)
        return Object.entries(s1).every(([val, count]) => {
            if(!t1[val] || t1[val] !== count) {
                return false;
            }
            return true;
        })
    }
}

const newSol = new Solution();
const res = newSol.isAnagram('jam', 'jar')
console.log(res);