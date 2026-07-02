function generateReport(){

let name=document.getElementById("name").value;

let platform=document.getElementById("platform").value;

let checked=document.querySelectorAll('input[type="checkbox"]:checked');

let data=[];

checked.forEach(item=>{

data.push(item.value);

});

let risk="Low";

let recommendation="Your account appears safe.";

if(data.length>=3){

risk="Medium";

recommendation="Review your privacy settings and remove unnecessary personal information.";

}

if(data.includes("Payment Information") || data.includes("Location")){

risk="High";

recommendation="Disable location sharing, protect payment details, and enable Two-Factor Authentication.";

}

document.getElementById("output").style.display="block";

document.getElementById("output").innerHTML=`

<h2>Digital Footprint Report</h2>

<hr><br>

<p><strong>Name:</strong> ${name}</p>

<p><strong>Platform:</strong> ${platform}</p>

<p><strong>Data Shared:</strong></p>

<ul>

${data.map(item=>`<li>${item}</li>`).join("")}

</ul>

<br>

<h3>Privacy Risk : ${risk}</h3>

<p>${recommendation}</p>

`;

}