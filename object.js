let obj={id:101,name:"archu",salary:50000};
//first way of creating object

let emp=new Object();
emp.id=102;
emp.name="Ishaaan";
// second way of creating object

function Emp(i,n,s){
   this.id=i;
   this.name=n;
   this.salary=s; 
}
const e=new Emp(103,'any',40000);
//third way of creating object by creating function

console.log(emp.id)
console.log(emp['name']);
//printing the values by mentioning the key

delete emp.id;//deleting id key and its value
console.log(emp);
emp['name']='Anu';//updating value of name 
console.log(emp);