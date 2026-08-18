# Queue and Priority Queue Implementations

This repository contains implementations of two standard data structures: a **Queue** and a **Priority Queue**, using different internal mechanisms. 
The purpose of this project is to understand implementation trade-offs for performance, memory, and scalability.

## 1. Queue Implementations

A Queue follows a **First-In-First-Out (FIFO)** policy. 
This project provides two variations:

### `ArrayQueue.js` (Array-based, Fixed Size)
- **Structure:** Uses a fixed-size array and a circular buffer approach (`head` and `tail` pointers).
- **Complexity:**
  - `enqueue(element)`: **O(1)**
  - `dequeue()`: **O(1)**
  - `isEmpty()`: **O(1)**
  - `peek()`: **O(1)**
- **Pros:** Fast and has a fixed memory footprint. Avoids shifting elements, minimizing overhead.
- **Cons:** Size is restricted. Throws an error when attempting to insert into a full queue.

### `LinkedListQueue.js` (Linked List-based, Dynamic Size)
- **Structure:** Uses a singly linked list with `head` and `tail` pointers.
- **Complexity:**
  - `enqueue(element)`: **O(1)**
  - `dequeue()`: **O(1)**
  - `isEmpty()`: **O(1)**
  - `peek()`: **O(1)**
- **Pros:** Can grow dynamically. No memory wasted on empty slots.
- **Cons:** Slight memory overhead for storing node pointers (`next`).

---

## 2. Priority Queue Implementations

A Priority Queue returns elements based on a priority value (in this case, minimum values have higher priority).

### `MinHeapPriorityQueue.js` (Min-Heap based)
- **Structure:** Uses an underlying array interpreted as a complete binary tree (Min-Heap).
- **Complexity:**
  - `insert(element)`: **O(log N)** (requires `heapifyUp`)
  - `extractMin()`: **O(log N)** (requires `heapifyDown`)
  - `peekMin()`: **O(1)**
  - `isEmpty()`: **O(1)**
- **Pros:** Highly efficient for a large number of elements as both insertion and extraction have logarithmic time complexity.
- **Cons:** Implementation is complex compared to array-based approaches.

### `OrderedArrayPriorityQueue.js` (Ordered Array based)
- **Structure:** Uses an array kept in sorted (descending) order. This keeps the minimum element at the end of the array.
- **Complexity:**
  - `insert(element)`: **O(N)** (requires finding position and shifting elements)
  - `extractMin()`: **O(1)** (using `pop()`)
  - `peekMin()`: **O(1)**
  - `isEmpty()`: **O(1)**
- **Pros:** Very simple to implement. Fast `extractMin` operation (O(1)).
- **Cons:** Slow insertions (O(N)), making it inefficient for large datasets.

## Edge Cases Handled
- **Empty Structures:** Handled trying to `dequeue()`, `extractMin()`, or `peek()` from empty data structures by throwing errors.
- **Full Structures:** Handled trying to `enqueue()` in a full fixed-size `ArrayQueue`.
- **Single Element Scenarios:** Properly managed tail pointers and heap root replacements when the structure shrinks to or grows from 1 item.
