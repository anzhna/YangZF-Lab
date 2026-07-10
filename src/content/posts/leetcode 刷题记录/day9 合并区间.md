思路简单，但是语法我没想出来
左端点排序
```java
class Solution {
    public int[][] merge(int[][] intervals) {
        Arrays.sort(intervals,(p,q)->p[0]-q[0]);
        List<int[]> ans = new ArrayList();
        for(int[] a : intervals){
            int m = ans.size();
            if(m>0 && a[0]<=ans.get(m-1)[1]){
                ans.get(m-1)[1] = Math.max(ans.get(m-1)[1], a[1]);
            }else{
                ans.add(a);
            }
        }
        return ans.toArray(new int[ans.size()][]);
    }
}
```
