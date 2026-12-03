class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {
        const objCount = {};
        for(let i = 0; i < nums.length; i++) {
            if(objCount[nums[i]]) {
                return true
            }
            objCount[nums[i]]=1;
        }
        return false
    }
}
