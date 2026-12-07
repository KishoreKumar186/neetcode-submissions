class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const res: string[][] = [];
        const map = new Map();

        for(const str of strs) {
            let sortedStr = [...str].sort().join('');
            const existingVal = map.get(sortedStr);
            if(existingVal) existingVal.push(str);
            else map.set(sortedStr, [str]);
        }

        return Array.from(map.values());
    }
}
