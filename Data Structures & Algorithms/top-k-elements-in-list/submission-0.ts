class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        const frequencyMap = new Map();

        for(let i of nums) {
            frequencyMap.set(i, (frequencyMap.get(i) || 0) + 1);
        }
        console.log(frequencyMap)

        // create list of nums.len+1 array with [] as elements. 
        const buckets = Array.from({length: nums.length+1}, () => []);
        console.log(buckets)

        for(let[val, count] of frequencyMap.entries()) {
            buckets[count].push(val);
        }

        console.log(buckets)

        const res = [];
        for(let i=buckets.length-1; i>=0; i--) {
            if(buckets[i].length > 0 && res.length < k) {
                res.push(...buckets[i]);
            }
        }

        console.log(res)

        return res.slice(0, k);
    }
}
