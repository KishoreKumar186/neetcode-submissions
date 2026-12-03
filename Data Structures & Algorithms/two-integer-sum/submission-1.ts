class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        const complimentMap = new Map();
        for(let [i, val] of nums.entries()) {
            const complimentVal = target-val;
            const j = complimentMap.get(complimentVal);
            if(j!==undefined) {
                return [i, j];
            }
            complimentMap.set(val, i);
        }
    }
}
