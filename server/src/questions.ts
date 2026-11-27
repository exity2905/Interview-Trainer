import type { Question } from "./quiz.type";

export const questions: Question[] = [
  {
    "id": 1,
    "topic": "arrays-and-objects",
    "text": "What is the difference between map, filter, and find?",
    "explanation": "map returns a new array containing the result of the callback for every element. filter returns a new array containing the elements that pass a condition. find returns the first matching element, or undefined when there is no match. For example, with [1, 2, 3], map(n => n * 2) returns [2, 4, 6], filter(n => n > 1) returns [2, 3], and find(n => n > 1) returns 2. These methods do not themselves mutate the source array, although your callback can mutate objects inside it."
  },
  {
    "id": 2,
    "topic": "javascript-basics",
    "text": "What is the difference between let, const, and var?",
    "explanation": "let allows reassignment. const requires an initializer and prevents reassignment of the binding, but an object or array stored in it can still be mutated. Both are block-scoped and cannot be accessed before their declaration is evaluated. var is function-scoped, or belongs to the global environment outside a function, and its binding is initialized to undefined before the declaration runs. Prefer const by default and let when reassignment is necessary."
  },
  {
    "id": 3,
    "topic": "arrays-and-objects",
    "text": "How are primitive values and objects copied?",
    "explanation": "Primitive values include string, number, boolean, null, undefined, bigint, and symbol. Assigning a primitive copies its value. When an object is assigned to another variable, both variables refer to the same object. For example, const a = { score: 1 }; const b = a; b.score = 2; also changes a.score to 2. Reassigning b to a different object would not reassign a."
  },
  {
    "id": 4,
    "topic": "javascript-basics",
    "text": "What is the difference between == and ===?",
    "explanation": "Loose equality (==) follows conversion rules when operand types differ: 0 == false is true. Strict equality (===) does not convert their types: 0 === false is false. Objects are compared by identity with both operators, so two separately created objects are not equal even if their properties match. NaN is not strictly equal to itself. Prefer === unless you deliberately need a loose-equality rule."
  },
  {
    "id": 5,
    "topic": "javascript-basics",
    "text": "What is the difference between null and undefined?",
    "explanation": "An uninitialized variable, a missing object property, or a function without an explicit return value commonly produces undefined. null is a value developers often use to represent intentional absence. Both are falsy, but null === undefined is false. Accessing a property directly on either throws an error. Optional chaining can safely stop property access when a value is null or undefined."
  },
  {
    "id": 6,
    "topic": "javascript-basics",
    "text": "What is the difference between || and ?? when supplying a default value?",
    "explanation": "The || operator returns the right operand when the left operand is falsy, including 0, an empty string, false, NaN, null, and undefined. The ?? operator uses the right operand only when the left operand is null or undefined. For example, 0 || 10 returns 10, but 0 ?? 10 returns 0. Use ?? when zero, false, or an empty string is a valid value."
  },
  {
    "id": 7,
    "topic": "javascript-basics",
    "text": "What do optional chaining and nullish coalescing do in user?.profile?.name ?? \"Guest\"?",
    "explanation": "If user or user.profile is null or undefined, optional chaining evaluates that access chain to undefined instead of throwing because of the missing object. The ?? operator then supplies \"Guest\". If name is an empty string, the empty string is preserved. This syntax does not catch unrelated exceptions, and the root variable user must still be declared."
  },
  {
    "id": 8,
    "topic": "functions",
    "text": "What is a closure?",
    "explanation": "A closure lets a function access bindings from its surrounding lexical scope even after the outer function has returned. For example, a createCounter function can declare let count = 0 and return () => ++count. Repeated calls to that returned function share the same count binding. A separate call to createCounter creates a separate count. Closures are useful for callbacks, private state, and function factories."
  },
  {
    "id": 9,
    "topic": "functions",
    "text": "How does this behave in a regular function compared with an arrow function?",
    "explanation": "For a regular function, this depends on the invocation: calling obj.method() generally sets this to obj, while a plain function call in strict mode has undefined as this. call, apply, and bind can supply a receiver. Arrow functions have no own this and capture it lexically from the surrounding scope. Storing an arrow as an object property does not make that object its this."
  },
  {
    "id": 10,
    "topic": "arrays-and-objects",
    "text": "What is the difference between a shallow copy and a deep copy?",
    "explanation": "With const copy = { ...original }, the outer object is new, but nested objects still refer to the same values. Updating copy.profile.name can therefore also affect original.profile.name. A deep copy duplicates nested data as well. structuredClone supports many data types and circular references, but not functions. JSON.parse(JSON.stringify(value)) has limitations, such as losing undefined properties and converting Date values to strings."
  },
  {
    "id": 11,
    "topic": "arrays-and-objects",
    "text": "What does immutability mean when updating an array or object?",
    "explanation": "An immutable update leaves the previous value unchanged and creates new containers along the path being updated. To update one user in an array, use users.map(user => user.id === targetId ? { ...user, name: \"Alex\" } : user). The array and changed user object are new; unchanged users can keep their existing references. This makes changes easier to track and is useful when working with React state."
  },
  {
    "id": 12,
    "topic": "arrays-and-objects",
    "text": "What does reduce do, and why supply an initial accumulator?",
    "explanation": "reduce calls a callback with an accumulator and the current element, using each returned value as the next accumulator. For example, [2, 3, 4].reduce((sum, n) => sum + n, 0) returns 9. An explicit initial value also allows an empty array to return that starting value. Without one, the first element becomes the accumulator, iteration starts at the second element, and an empty array throws a TypeError."
  },
  {
    "id": 13,
    "topic": "async",
    "text": "What does an async function return, and what does await do?",
    "explanation": "An async function always returns a Promise. Returning a normal value fulfills that Promise; an uncaught exception rejects it. await unwraps a fulfilled Promise or throws its rejection reason inside the async function, where try/catch can handle it. It suspends that async execution rather than blocking the entire JavaScript thread. Awaiting a non-Promise value is also allowed."
  },
  {
    "id": 14,
    "topic": "async",
    "text": "What is the output order: console.log(\"A\"); setTimeout(() => console.log(\"B\"), 0); Promise.resolve().then(() => console.log(\"C\")); console.log(\"D\");?",
    "explanation": "Synchronous statements run first, so A and D are logged immediately. The fulfilled Promise schedules its callback as a microtask. After the current synchronous work completes, microtasks are processed before the timer callback can run, so C comes before B. A zero-millisecond timer does not mean immediate execution; its callback still waits to be scheduled."
  },
  {
    "id": 15,
    "topic": "async",
    "text": "When does fetch reject, and how do you handle an HTTP error response?",
    "explanation": "An HTTP response with a status such as 404 or 500 normally still fulfills the fetch Promise. Check response.ok, which is true for statuses from 200 through 299, and throw or handle an error when it is false. Network failures and aborted requests can reject fetch. Reading the body with response.json() is a separate asynchronous step and can also fail, for example when the body is not valid JSON."
  }
];
