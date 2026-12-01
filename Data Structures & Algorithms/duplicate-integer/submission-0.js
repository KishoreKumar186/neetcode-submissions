class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const uniqSet = new Set();
        return nums.some(i => {
            if(uniqSet.has(i)) return true;
            uniqSet.add(i);
            return false;
        });
    }
}
