class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs: string[]): string {
        let res = '';
        for(let str of strs) {
            res += `${str.length}#${str}`;
        }
        return res;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str: string): string[] {
        let res = [];
        let i = 0;

        while(i<str.length) {
            let j=i;

            while(str[j] !== '#') {
                j++;
            }
            const length = parseInt(str.slice(i, j));
            const wordStart = j + 1;
            const wordEnd = wordStart + length;
            res.push(str.slice(wordStart, wordEnd));
            i = wordEnd;
        }
        return res;
    }
}
