

class HashMap {
    constructor() {
        this.loadFactor = 0.75;
        this.capacity = 16;
        this.buckets = [];
    }

    hash(key) {
        let hashCode = 0;

        const A = 0.314;
        const primeNumber = 31;
        for(let i=0; i<key.length; i++){
            hashCode = Math.floor(((A * key.charCodeAt(i))%1)*primeNumber) + hashCode;
            hashCode %= this.capacity; 
        }

        return hashCode;
    }

    length() {
        let count = 0;
        this.buckets.forEach((entry) => {
            if (entry !== undefined){
                count ++;
            }

        })

        return count;
    }

    set(key, value) {

        let loadCapacity = this.capacity * this.loadFactor;
        let hashCodeIndex = this.hash(key);
        
        if(this.length() >= loadCapacity){
            this.capacity *= 2;
        }

        if(this.buckets[hashCodeIndex] ){
            if(this.buckets[hashCodeIndex].hasOwnProperty(key)) {
                this.buckets[hashCodeIndex][key] = value;
            }
            else if(Object.keys(this.buckets[hashCodeIndex])[0] !== key){

                this.buckets[hashCodeIndex].next = {[key] : value};
            }
        }
        else {
            
            this.buckets[hashCodeIndex] = {[key] : value};
            
        }


    }

    has(key) {

        let index = this.hash(key);
        console.log(key);
        console.log(index);
        if (index < 0 || index >= this.buckets.length) {
            throw new Error("Trying to access index out of bounds");
        }

        let keys = Object.keys(this.buckets[index]);
        return keys[0] === key ? true : false;
    }

    get(key) {

        let index = this.hash(key);

        if (index < 0 || index >= this.buckets.length) {
            throw new Error("Trying to access index out of bounds");
        }

        else if(this.has(key)){
            
            let keys = Object.values(this.buckets[index]);
            
            return keys[0];
        }
        else {
            return 'key not Found';
        }
        
    }

    remove(key) {

        let index = this.hash(key);

        if (index < 0 || index >= this.buckets.length) {
            throw new Error("Trying to access index out of bounds");
        }
        else if(this.has(key)){
            delete this.buckets[index];
            return true;
        }
        else {
            return false;
        }

    }

    clear() {
        this.buckets.forEach((entry, index)=> delete this.buckets[index]);
        this.capacity = 16;
    }

    entries() {
        
        let entriesArr = this.buckets.map( (entry) => {
            
            let key = Object.keys(entry)[0];
            let value = Object.values(entry)[0];

            return [key,value];
        });
        
        
        return entriesArr;
    }

    keys() {
        let keys = [];

        this.buckets.forEach(entry => {
            keys.push(`${[Object.keys(entry)]}`);
        })

        return keys;
    }

    values() {
        let values = [];

        this.buckets.forEach(entry => {
            values.push(`${[Object.values(entry)]}`);
        })

        return values;
    }
}

export default HashMap;

