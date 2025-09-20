class ComplexNumbers{
    #real
    #imaginary

    constructor(r,i){
        this.#real=r
        this.#imaginary=i;
    }
    display(){
        console.log(this.#real ,"+ i",this.#imaginary)
    }



}
const c1=new ComplexNumbers(10,5)
c1.display()