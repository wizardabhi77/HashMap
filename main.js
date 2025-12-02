import HashMap from './hashMap.js';

let test = new HashMap();

test.set('apple', 'red');
test.set('banana', 'yellow');
test.set('carrot', 'orange');
test.set('dog', 'brown');
test.set('elephant', 'gray');
test.set('frog', 'green');
test.set('grape', 'purple');
test.set('hat', 'black');
test.set('ice cream', 'white');
test.set('jacket', 'blue');
test.set('kite', 'pink');
test.set('lion', 'golden');


console.log(test.entries());
console.log(test.length());

test.set('dog','white');
test.set('kite','purple');

console.log(test.entries());
console.log(test.length());

test.set('dragon','blue');
test.set('monkey','blue');
test.set('unkown beast','blue');
test.set('man','blue');
test.set('bewakoof','blue');

console.log(test.capacity);
console.log(test.entries());
console.log(test.length());


console.log(test.get('apple'));
console.log(test.get('carrot'));

console.log(test.has('apple'));
console.log(test.has('dragon'));
console.log(test.get('dragon'));

console.log(test.remove('banana'));
console.log(test.entries());

console.log(test.length());

console.log(test.keys());
console.log(test.values());

test.clear();
console.log(test.entries());
console.log(test.length());
