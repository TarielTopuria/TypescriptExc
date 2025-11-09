"use strict";
class DataStore {
    constructor() {
        this.data = [];
    }
    add(item) {
        this.data.push(item);
    }
    getItem(id) {
        return this.data.find(item => item.id === id);
    }
    update(id, item) {
        const index = this.data.findIndex(d => d.id === id);
        if (index !== -1) {
            this.data[index] = Object.assign(Object.assign({}, this.data[index]), item);
        }
    }
}
//# sourceMappingURL=DataStore.js.map