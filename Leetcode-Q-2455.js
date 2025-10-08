// Average Value of Even Numbers That Are Divisible by Three


/**
 * @param {number[]} nums
 * @return {number}
 */
var averageValue = function(nums) {
    let even = nums.filter(num => num%2===0 && num%3===0)
    if (even.length===0)return 0
    sum = even.reduce((x,y) => x+y,0)
    return Math.floor(sum/even.length)
};

console.log(averageValue([1,3,6,10,12,15]))