class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        const complimentMap = new Map();
        const numsLength = nums.length;
        for(let i = 0; i < numsLength; i++) {
            const complimentVal = target - nums[i];
            const j = complimentMap.get(complimentVal);
            if(j!==undefined) {
                return [i, j];
            }
            complimentMap.set(nums[i], i);
        }
    }
}
