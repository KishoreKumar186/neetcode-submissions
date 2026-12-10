class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board: string[][]): boolean {
        let res = true;
        let rowSet = Array.from({length: 9}, () => new Set());
        let columnSet = Array.from({length: 9}, () => new Set());
        let boxSet = Array.from({length: 9}, () => new Set());

        for(let i = 0; i < 9; i++) {
            for(let j = 0; j < 9; j++) {
                let elem = board[i][j];
                // console.log('i:', i, 'j:', j, 'elem:', elem);
                if(elem == ".") {
                    continue;
                }
                if(!rowSet[i].has(elem)) {
                    rowSet[i].add(elem);
                    // console.log('rowSet:', rowSet[i]);
                } else {
                    res = false;
                    break;
                }
                if(!columnSet[j].has(elem)) {
                    columnSet[j].add(elem);
                    // console.log('columnSet:', columnSet[i]);
                } else {
                    res = false;
                    break;
                }
                const boxIndex = (Math.floor((i/3)) * 3) + (Math.floor(j/3));
                // console.log('boxIndex:', boxIndex);
                if(!boxSet[boxIndex].has(elem)) {
                    boxSet[boxIndex].add(elem);
                    // console.log('boxSet:', boxSet[i]);
                } else {
                    // console.log('duplicate found', i, j);
                    res = false;
                    break;
                }
            }
            if(res === false) {
                break;
            }
        }

        return res;
    }
}
