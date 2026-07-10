基本思想就是保证定长滑动窗口保持从大到小排序。听起来很简单，但是谁要是面试考我这个，我直接上吊好吧，太难写了

```java
class Solution {
    public int[] maxSlidingWindow(int[] nums, int k) {
        int n = nums.length;
        int[] res =  new int[n - k + 1];
        int[] p = new int[n];
        int head = 0,lead = -1;
        for(int i=0;i<n;i++){
            while(head<=lead && nums[p[lead]]<nums[i]){
                lead--;
            }
            p[++lead] = i;
            int left = i-k+1;
            if(p[head]<left){
                head++;
            }
            if(left>=0){
                res[left] = nums[p[head]];
            }
        }
        return res;
        
    }
}
```
