const globalvar=0

function fun(){
    const var1=1
    console.log(globalvar)

    function inneroffun(){
        const var2=2
        console.log(var2,var1,globalvar)
    
    

    function innerofinnerfunc(){
        let var3=3
        console.log(var3,var2,var1,globalvar)
    }
    innerofinnerfunc()
}
inneroffun()    
}
//fun()

//closure

function superfun(){
    const var1="I am outer var"
    function minorfunc(){
        console.log(var1)
    }
    minorfunc()
}
superfun()