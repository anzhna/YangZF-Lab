第一题 无重复字符的最长子串
因为字符串无法回退，我们使用 双指针（滑动窗口）来维护一个始终满足无重复字符的区间。
`start`：窗口左边界
`last`：窗口右边界
使用`HashMap<Character, Integer>`记录字符 最近一次出现的位置下标 + 1，这样可以直接替换 `start`
整体思路就是右指针不断向右扩展，一旦遇到重复字符，就移动左指针，保证窗口内不出现重复
代码如下：
滑动窗口
```java
class Solution {
    public int lengthOfLongestSubstring(String s) {
        Map<Character,Integer> map = new HashMap<>();
        int n = s.length(),num = 0;
        for(int start = 0,last = 0;last<n;last++){
            char a = s.charAt(last);
            if(map.containsKey(a)){
                start = Math.max(map.get(a),start);
            }
            map.put(a,last+1);
            num = Math.max(num,last-start+1);
        }
        return num;
    }
}
```
时间复杂度：O( n )    空间复杂度O( 1 )
​
​
