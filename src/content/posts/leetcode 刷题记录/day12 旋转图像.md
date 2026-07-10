很简单的一道题，找对方法就行

```java
class Solution {
    public void rotate(int[][] matrix) {
        int a = matrix.length;
        for(int i=0;i<a;i++){
            for(int j=0;j<i;j++){
                int x = matrix[i][j];
                matrix[i][j] = matrix[j][i];
                matrix[j][i] = x;
            }
        }
        for(int[] main:matrix){
            for(int i=0;i<a/2;i++){
                int x = main[i];
                main[i] = main[a-1-i];
                main[a-1-i] = x;
            }
        }
    }
}
```
