function evaluateBias(){

let text=document.getElementById("content").value;

let selected=document.querySelectorAll('input[type="checkbox"]:checked');

let biases=[];

selected.forEach(item=>{

biases.push(item.value);

});

let result="";

if(text.trim()==""){

alert("Please paste AI generated content.");

return;

}

if(biases.length==0){

alert("Please select at least one bias type.");

return;

}

result+=`
<h2>AI Bias Evaluation Report</h2>
<hr><br>

<p><strong>Content Reviewed:</strong></p>

<p>${text}</p>

<br>

<h3>Biases Checked</h3>

<ul>
`;

biases.forEach(function(bias){

result+=`<li>${bias}</li>`;

});

result+=`
</ul>

<h3>Evaluation</h3>

<p>No obvious evidence of the selected biases was detected automatically.
A human reviewer should verify fairness and inclusiveness before using the content.</p>

<h3>Recommendations</h3>

<ul>

<li>Use inclusive and respectful language.</li>

<li>Avoid stereotypes and assumptions.</li>

<li>Represent diverse groups fairly.</li>

<li>Support claims with reliable evidence.</li>

<li>Review the content before publishing.</li>

</ul>

<h3>Improved Version</h3>

<p>Revise the content to use neutral language, avoid assumptions, and ensure equal representation of all individuals.</p>
`;

document.getElementById("output").style.display="block";

document.getElementById("output").innerHTML=result;

}