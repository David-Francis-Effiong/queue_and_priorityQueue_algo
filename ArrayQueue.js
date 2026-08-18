class ArrayQueue {
    constructor(maxSize = 100) {
        this.queue = new Array(maxSize);
        this.head = 0;
        this.tail = 0;
        this.size = 0;
        this.maxSize = maxSize;
    }

    // Add an element to the queue
    enqueue(element) {
        if (this.size === this.maxSize) {
            throw new Error("Queue is full! Cannot enqueue.");
        }
        this.queue[this.tail] = element;
        this.tail = (this.tail + 1) % this.maxSize;
        this.size++;
    }

    // Remove and return the front element of the queue
    dequeue() {
        if (this.isEmpty()) {
            throw new Error("Queue is empty! Cannot dequeue.");
        }
        const element = this.queue[this.head];
        this.queue[this.head] = undefined; // Help garbage collection
        this.head = (this.head + 1) % this.maxSize;
        this.size--;
        return element;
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
        return this.queue[this.head];
    }
}

module.exports = ArrayQueue;
