class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums: number[]): number[] {
            const n = nums.length;
            const result = new Array(n).fill(1);

            // First pass: Calculate prefix products (product of all elements to the left)
            let prefix = 1;
            for (let i = 0; i < n; i++) {
                result[i] = prefix;
                prefix *= nums[i];
            }

            // Second pass: Multiply by suffix products (product of all elements to the right)
            let suffix = 1;
            for (let i = n - 1; i >= 0; i--) {
                result[i] *= suffix;
                suffix *= nums[i];
            }

            return result;
    }
}
