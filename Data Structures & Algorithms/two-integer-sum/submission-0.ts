class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        const complimentMap = new Map();
        for(let [index, val] of nums.entries()) {
            const complimentVal = target-val;
            if(complimentMap.has(complimentVal)) {
                return [index, complimentMap.get(complimentVal)];
            }
            complimentMap.set(val, index);
        }
    }
}
