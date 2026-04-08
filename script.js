function cleardisplay(){
document.getElementById('display').value = '';
}

function appendvalue(value){


    document.getElementById('display').value+=value;

}
function calculatorresult(){



  document.getElementById('display').value
  =eval(document.getElementById('display').value);
}