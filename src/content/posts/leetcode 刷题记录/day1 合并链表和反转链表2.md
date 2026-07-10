​最近重新复习链表相关题目，上一次写这两道经典题已经是一年前了，那时候还在准备打蓝桥杯，这次主要回顾一下合并有序链表和区间反转链表的解法思路。  
首先在头节点前记录空节点 dummy ，方便后续返回链表。合并链表只需要记录当前链表节点指针 p0 和两个链表的后续节点 l1 和 l2 ，对比 l1.val 和 l2.val 的大小决定 car.next 节点，直到结束。
代码如下 :
尾插法
```java
class Solution {
    public ListNode mergeTwoLists(ListNode list1, ListNode list2) {
        ListNode dummy = new ListNode(0,list1);
        ListNode p0 = dummy;
        while(list1 != null && list2 != null){
            if(list1.val<=list2.val){
                p0.next=list1;
                list1=list1.next;
            }else{
                p0.next=list2;
                list2=list2.next;
            }
            p0 = p0.next;
        }
        if(list1==null){
            p0.next =list2;
        }
        if(list2==null){
            p0.next =list1;
        }
        return dummy.next;
    }
}
```
时间复杂度：O( m+n )    空间复杂度：O( 1 )
​
也可以直接用递归解法 mergeTwoLists( ) 来解决代码如下：
递归
```java
class Solution {
    public ListNode mergeTwoLists(ListNode l1, ListNode l2) {
        if (l1 == null) {
            return l2;
        }
        else if (l2 == null) {
            return l1;
        }
        else if (l1.val < l2.val) {
            l1.next = mergeTwoLists(l1.next, l2);
            return l1;
        }
        else {
            l2.next = mergeTwoLists(l1, l2.next);
            return l2;
        }
    }
}
```
时间复杂度：O( m+n )    空间复杂度：O( m+n )

反转链表2 要稍微复杂一点，既需要记录当前节点，也需要记录当前节点的前驱节点和后继结点。修改结束后当前节点应该指向它的前驱节点，为了防止后继节点丢失问题，当前节点后继节点也需要一并记录下来。等所有需要反转的链表结束之后，把排序好的链表插入原题目给的链表。
反转链表 II
```java
class Solution {
    public ListNode reverseBetween(ListNode head, int left, int right) {
        ListNode dummy = new ListNode(0, head);
        ListNode p0 = dummy;
        for(int i=0;i<left-1;i++){
            p0 = p0.next;
        }
        ListNode pre = null;
        ListNode cur = p0.next;
        for(int i=0;i<right-left+1;i++){
            ListNode nxt = cur.next;
            cur.next = pre;
            pre=cur;
            cur = nxt;
        }
        p0.next.next=cur;
        p0.next=pre;
        return dummy.next;
    }
}
```
时间复杂度：O( right )    空间复杂度：O( 1 )
​
总结：单向链表题目主要需要考虑链表节点的顺序问题，还要注意指针保存，避免更改链表顺序之后节点丢失问题，当然，dummy 也很重要。
