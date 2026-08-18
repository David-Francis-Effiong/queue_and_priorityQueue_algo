class Node {
    constructor(value) {
        this.value = value;
        this.next = null;
    }
}

class LinkedListQueue {
    constructor() {
        this.head = null;
        this.tail = null;
        this.size = 0;
    }

    // Add an element to the queue
    enqueue(element) {
        const newNode = new Node(element);
        if (this.isEmpty()) {
            this.head = newNode;
            this.tail = newNode;
        } else {
            this.tail.next = newNode;
            this.tail = newNode;
        }
        this.size++;
    }

    // Remove and return the front element of the queue
    dequeue() {
        if (this.isEmpty()) {
            throw new Error("Queue is empty! Cannot dequeue.");
        }
        const removedValue = this.head.value;
        this.head = this.head.next;
        this.size--;
        if (this.isEmpty()) {
            this.tail = null; // Reset tail if queue becomes empty
        }
        return removedValue;
    }

    // Check if the queue is empty
    isEmpty() {
        return this.size === 0;
    }

    // Return the front element without removing it
    peek() {
        if (this.isEmpty()) {
            throw new Error("Queue is empty! Cannot peek.");
        }
        return this.head.value;
    }
}

module.exports = LinkedListQueue;
