这个题难度不高，但是写起来比较复杂，用滑动窗口一个一个和给定的字符串对比就行
定长滑动窗口
```java
class Solution {
    public List<Integer> findAnagrams(String s, String p) {
        int[] a = new int[26];
        for(char c:p.toCharArray()){
            a[c-'a']++;
        }
        List<Integer> ans = new ArrayList<>();
        int[] b = new int[26];
        for(int j=0;j<s.length();j++){
            b[s.charAt(j)-'a']++;
            int left = j-p.length()+1;
            if(left<0){
                continue;
            }
            if(Arrays.equals(a,b)){
                ans.add(left);
            }
            b[s.charAt(left)-'a']--;
        }
        return ans;
    }
}
```
