可以用贪心，也可以用动态规划
贪心
```java
class Solution {
    public int maxSubArray(int[] nums) {
        int res = Integer.MIN_VALUE;
        int min = 0;
        int new1 = 0;
        for(int i=0;i<nums.length;i++){
            new1 += nums[i];
            res = Math.max(res,new1-min);
            min = Math.min(min,new1);
        }
        return res;
    }
}
```
动态规划
```java
class Solution {
    public int maxSubArray(int[] nums) {
        int res = Integer.MIN_VALUE;
        int min = 0;
        for(int i:nums){
            min = Math.max(min,0)+i;
            res = Math.max(min,res);
        }
        return res;
    }
}
```
