今天是第二天，还是回顾一下链表。

比较简单的两数相加，我首先想到的是在原本链表节点操作，但是这样既要考虑两个链表的长度，又要考虑进位需要新建节点，索性就直接用新建链表的做法。建立进位，只要两个链表或者进位都不为空，就继续迭代，直到获得最终结果，返回 dummy.next。
代码如下：
迭代法
```java
class Solution {
    public ListNode addTwoNumbers(ListNode l1, ListNode l2) {
        ListNode dummy = new ListNode(0,l1);
        ListNode p0 = dummy;
        int a = 0;
        while(l1!=null || l2!=null || a != 0){
            if(l1 != null){
                a += l1.val;
                l1 = l1.next;
            }
            if(l2 != null){
                a += l2.val;
                l2 = l2.next;
            }
            p0.next = new ListNode(a%10);
            a = a/10;
            p0 = p0.next;
        }
        return dummy.next;
    }
}
```
时间复杂度：O( n )    空间复杂度O( 1 )
​
第一种写法完成之后，我突然想到能不能用递归的方法来做呢，每一步都是重复的，只要传递两个链表当前节点和进位就能一直递归，直到达到递归边界值。
代码如下：
递归法
```java
class Solution {
    public ListNode addTwoNumbers(ListNode l1, ListNode l2) {
        return addTwo(l1, l2, 0);
    }

    private ListNode addTwo(ListNode l1, ListNode l2, int carry) {
        if (l1 == null && l2 == null && carry == 0) {
            return null;
        }

        int s = carry;
        if (l1 != null) {
            s += l1.val;
            l1 = l1.next;
        }
        if (l2 != null) {
            s += l2.val;
            l2 = l2.next;
        }
        return new ListNode(s % 10, addTwo(l1, l2, s / 10));
    }
}
```
时间复杂度：O( n )    空间复杂度O( n )

第二题是删除链表的倒数第n个节点，删除节点很简单，难点在于怎么找到第n个节点，毕竟链表不像数组可以直接求长度。这题我用的是两次遍历求解，第一次遍历求节点个数，第二次遍历进行删除操作。
代码如下：
计数法
```java
class Solution {
    public ListNode removeNthFromEnd(ListNode head, int n) {
        ListNode dummy = new ListNode(0,head);
        ListNode p0 = dummy;
        int num = 0;
        while(head != null){
            num += 1;
            head = head.next;
        }
        for(int i=0;i<num-n;i++){
            p0 = p0.next;
        }
        p0.next = p0.next.next;
        return dummy.next;
    }
}
```
时间复杂度：O( n )    空间复杂度O( 1 )
​
两次遍历思路直观但效率一般，那么这题能不能只通过一次遍历求解呢？这时候我们就要想到双指针了。通过后指针先遍历到第n个节点，然后前后指针同时遍历就能求出倒数第n个节点的位置。主要是将倒数问题转化为正序遍历问题，这是链表中非常典型的优化思路。 
代码如下：
前后指针
```java
class Solution {
    public ListNode removeNthFromEnd(ListNode head, int n) {
        ListNode dummy = new ListNode(0, head);
        ListNode left = dummy;
        ListNode right = dummy;
        while (n-- > 0) {
            right = right.next;
        }
        while (right.next != null) {
            left = left.next;
            right = right.next;
        }
        left.next = left.next.next;
        return dummy.next;
    }
}
```
时间复杂度：O( n )    空间复杂度O( 1 )
