let result="";
function display(){
    document.querySelector('.i1').value=result;
    console.log(result);
}
let count=0;
let num1=0;let num2=0;
let operation="";
let final=0;
function calculate(n1,n2,op){
    if(op==='+'){
        document.querySelector('.i1').value=n1+n2;
        final=n1+n2;}
    else if(op==='-'){
        document.querySelector('.i1').value=n1-n2;
        final=n1-n2;
    }
    else if(op==='X'){
        document.querySelector('.i1').value=n1*n2;
        final=n1*n2;
    }
    else if(op==='/'){
        document.querySelector('.i1').value=n1/n2;
        final=n1/n2;
    }
    return final;
}