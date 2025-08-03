const inputElement=document.getElementById('user-input');
const regex=/^(1?\s?(\(\d{3}\)\s?(\d{3})-(\d{4})))$|^(1?\s?(\d{3}-\d{3}-\d{4}))$|^(1?\s?(\d{3}\s\d{3}\s\d{4}))$|^(1?\s?(\d{3}\d{3}\d{4}))$/;
const resultsDiv=document.getElementById('results-div');
document.getElementById('clear-btn').addEventListener('click', clear);

function clear(){
  resultsDiv.innerHTML='';
}
document.getElementById('form').addEventListener('submit',(e)=>{
  e.preventDefault();
  const inputValue=inputElement.value;

  if(inputValue===''){
    alert('Please provide a phone number');
    return;
  }

  const result=document.createElement('p');
  let info='';
  if(regex.test(inputValue)){
    info=`Valid US number: ${inputValue}`
    result.style.color='green';
  }else{
    info=`Invalid US number: ${inputValue}`
    result.style.color='red';
  }
  
  result.textContent=info;
  resultsDiv.appendChild(result);
  inputElement.value='';
})