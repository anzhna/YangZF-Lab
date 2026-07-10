这个去重主要有两个注意点，首先是去除所有重复项而不是留下一个，其次是重复项不一定是双数。（没错，这两个问题我都踩坑了！）感觉这道题难度没有中等，认真审题做出来很简单，多注意一下空指针问题。
代码如下：
遍历去重
```java
class Solution {
    public ListNode deleteDuplicates(ListNode head) {
        ListNode dummy = new ListNode(0,head);
        ListNode p0 = dummy;
        while(p0.next != null && p0.next.next != null){
            if(p0.next.val == p0.next.next.val){
                int val = p0.next.val;
                while(p0.next != null && p0.next.val == val){
                    p0.next = p0.next.next;
                }
            }else{
                p0=p0.next;
            }
        }
        return dummy.next;
    }
}
```
时间复杂度：O( n )    空间复杂度O( 1 )

先求出链表总数，在首位连接成环，head和last同时遍历，最后求取结果。
代码如下：
链表成环
```java
class Solution {
    public ListNode rotateRight(ListNode head, int k) {
        if(head == null || head.next == null || k == 0) return head;
        ListNode last = head;
        int len = 1;
        while(last.next != null){
            last = last.next;
            len++;
        }
        k %= len;
        while(k != len){
            last.next = head;
            head = head.next;
            last = last.next;
            last.next = null;
            k++;
        }
        return head;
    }
}
```
时间复杂度：O( n )    空间复杂度O( 1 )
​
这题主要考察的还是链表转移的知识点，要额外注意尾节点和分界点链表断开丢失问题。
代码如下：
分隔链表
```java
class Solution {
    public ListNode partition(ListNode head, int x) {
        ListNode dummy = new ListNode(0,head);
        ListNode left = dummy;
        ListNode right = dummy;
        while(left.next != null && left.next.val < x){
            left = left.next;
            right = right.next;
        }
        ListNode a = left.next;
        while(right.next != null){
            if(right.next.val<x){
                left.next = right.next;
                left = left.next;
                right.next = right.next.next;
            }else{
                right = right.next;
            }
        }
        left.next = a;
        return dummy.next;
    }
}
```
时间复杂度：O( n )    空间复杂度O( 1 )
​
