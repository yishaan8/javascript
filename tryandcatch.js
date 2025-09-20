try{
    let x= undefined
    console.log(x[0])

}
catch{
    console.log("error handling in catch")
}
finally{
    console.log("finally block always gets executed")
}
console.log('end')
//code doesn't break in exception handling