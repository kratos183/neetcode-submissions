class MinStack {
    constructor() { this.stack = []; this.mins = []; }
    push(val) {
        this.stack.push(val);
        const m = this.mins.length ? Math.min(val, this.mins[this.mins.length - 1]) : val;
        this.mins.push(m);
    }
    pop() { this.stack.pop(); this.mins.pop(); }
    top() { return this.stack[this.stack.length - 1]; }
    getMin() { return this.mins[this.mins.length - 1]; }
}