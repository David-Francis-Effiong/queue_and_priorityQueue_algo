class OrderedArrayPriorityQueue {
    constructor() {
        this.queue = [];
    }

    // Insert an element into the priority queue, maintaining sorted order
    insert(element) {
        if (this.isEmpty()) {
            this.queue.push(element);
            return;
        }

        // We sort the array in descending order so that the smallest element 
        // is at the end of the array. This allows O(1) removal using pop().
        let index = 0;
        while (index < this.queue.length && this.queue[index] >= element) {
            index++;
        }
        
        // Insert the element at the correct position
        this.queue.splice(index, 0, element);
    }

    // Remove and return the element with the minimum priority
    extractMin() {
        if (this.isEmpty()) {
            throw new Error("Priority queue is empty! Cannot extract minimum.");
        }
        // Smallest element is at the end of the array
        return this.queue.pop(); 
    }

    // Return the element with the minimum priority without removing it
    peekMin() {
        if (this.isEmpty()) {
            throw new Error("Priority queue is empty! Cannot peek.");
        }
        return this.queue[this.queue.length - 1];
    }

    // Check if the priority queue is empty
    isEmpty() {
        return this.queue.length === 0;
    }
}

module.exports = OrderedArrayPriorityQueue;
