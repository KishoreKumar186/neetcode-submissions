class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const res: string[][] = [];
        const map = new Map();

        for(let i=0; i<strs.length; i++) {
            let str = strs[i];
            let sortedStr = [...str].sort().join('');
            const existingVal = map.get(sortedStr) || null;
            if(!existingVal) {
                map.set(sortedStr, [str])
            } else {
                map.set(sortedStr, [...existingVal, str])
            }
        }

        return [...map.values()];
    }
}
