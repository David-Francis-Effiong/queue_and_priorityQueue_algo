class MinHeapPriorityQueue {
    constructor() {
        this.heap = [];
    }

    // Get the index of parent or children nodes
    getParentIndex(i) { return Math.floor((i - 1) / 2); }
    getLeftChildIndex(i) { return 2 * i + 1; }
    getRightChildIndex(i) { return 2 * i + 2; }

    // Swap two elements in the heap
    swap(i1, i2) {
        const temp = this.heap[i1];
        this.heap[i1] = this.heap[i2];
        this.heap[i2] = temp;
    }

    // Insert an element into the priority queue
    insert(element) {
        this.heap.push(element);
        this.heapifyUp();
    }

    // Move the newly added element up to maintain min-heap property
    heapifyUp() {
        let index = this.heap.length - 1;
        while (index > 0 && this.heap[this.getParentIndex(index)] > this.heap[index]) {
            this.swap(this.getParentIndex(index), index);
            index = this.getParentIndex(index);
        }
    }

    // Remove and return the element with the minimum priority
    extractMin() {
        if (this.isEmpty()) {
            throw new Error("Priority queue is empty! Cannot extract minimum.");
        }
        if (this.heap.length === 1) {
            return this.heap.pop();
        }
        
        // Remove root (min element) and replace it with the last element
        const min = this.heap[0];
        this.heap[0] = this.heap.pop();
        
        // Maintain heap property by moving the new root down
        this.heapifyDown();
        
        return min;
    }

    // Move the root element down to maintain min-heap property
    heapifyDown() {
        let index = 0;
        while (this.getLeftChildIndex(index) < this.heap.length) {
            let smallerChildIndex = this.getLeftChildIndex(index);
            
            // Check if right child exists and is smaller than left child
            if (this.getRightChildIndex(index) < this.heap.length && 
                this.heap[this.getRightChildIndex(index)] < this.heap[smallerChildIndex]) {
                smallerChildIndex = this.getRightChildIndex(index);
            }
            
            // If the element is smaller than its smallest child, we're done
            if (this.heap[index] <= this.heap[smallerChildIndex]) {
                break;
            }
            
            this.swap(index, smallerChildIndex);
            index = smallerChildIndex;
        }
    }

    // Return the element with the minimum priority without removing it
    peekMin() {
        if (this.isEmpty()) {
            throw new Error("Priority queue is empty! Cannot peek.");
        }
        return this.heap[0];
    }

    // Check if the priority queue is empty
    isEmpty() {
        return this.heap.length === 0;
    }
}

module.exports = MinHeapPriorityQueue;
