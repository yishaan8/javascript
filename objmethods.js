let emp={
    id:101,
    name:'ishaan',
    salary:45000
}
let keys=Object.keys(emp);
console.log(keys)
//fetching keys from emp object

let values=Object.values(emp);
console.log(values);
//fetching values from emp object

let entries=Object.entries(emp);
console.log(entries);
//fetching key value pairs from object

let o=Object.assign({},emp);//it adds all key value pairs of emp to object o
console.log(o);