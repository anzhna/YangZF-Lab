这道题我真没招了，真是没想出来这个写法，只能赞美灵神了

```java
class Solution {
    public static final int[][] abs = {{0,1},{1,0},{0,-1},{-1,0}};
    public List<Integer> spiralOrder(int[][] matrix) {
        int m = matrix.length; //行
        int n = matrix[0].length; //列
        List<Integer> ans = new ArrayList(m*n);
        int a = 0;
        int b = 0;
        int ab = 0;
        for(int i=0;i<m*n;i++){
            ans.add(matrix[a][b]);
            matrix[a][b] = Integer.MAX_VALUE;
            int x=a+abs[ab][0];
            int y=b+abs[ab][1];
            if(y>=n || x>=m || x<0 || y<0 || matrix[x][y] == Integer.MAX_VALUE){
                ab++;
                ab = ab%4;
            }
            a = a+abs[ab][0];
            b = b+abs[ab][1];
        }
        return ans;
    }
}
```
