双指针问题
位置互换
```java
class Solution {
    public void moveZeroes(int[] nums) {
        int j=0;
        for(int i=0;i<nums.length;i++){
            if(nums[i]!=0){
                int a = nums[j];
                nums[j] = nums[i];
                nums[i] = a;
                j++;
            }
        }
    }
}
```
