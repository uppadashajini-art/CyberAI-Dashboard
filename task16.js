function generateContent(){

let format=document.getElementById("format").value;

let scenario=document.getElementById("scenario").value;

let audience=document.getElementById("audience").value;

let output=document.getElementById("output");

output.style.display="block";

if(format==="poster"){

output.innerHTML=`

<h2>🎨 Phishing Awareness Poster</h2>

<hr><br>

<h3>⚠ STOP! THINK BEFORE YOU CLICK</h3>

<p><b>Scenario:</b> ${scenario}</p>

<p><b>Audience:</b> ${audience}</p>

<ul>

<li>Never click suspicious links.</li>

<li>Do not share OTPs or passwords.</li>

<li>Verify the sender's email address.</li>

<li>Report suspicious emails immediately.</li>

<li>Enable Two-Factor Authentication (2FA).</li>

</ul>

<p><b>Slogan:</b> "Stay Alert. Stay Secure."</p>

`;

}

else{

output.innerHTML=`

<h2>🎬 Phishing Awareness Video Script</h2>

<hr><br>

<p><b>Scenario:</b> ${scenario}</p>

<p><b>Audience:</b> ${audience}</p>

<h3>Scene 1</h3>

<p>A person receives a suspicious email claiming to be urgent.</p>

<h3>Scene 2</h3>

<p>The email asks the victim to click a link and enter login credentials.</p>

<h3>Scene 3</h3>

<p>The victim pauses and checks the sender carefully.</p>

<h3>Scene 4</h3>

<p>The victim deletes the email and reports it as phishing.</p>

<h3>Ending Message</h3>

<p><b>"Think Before You Click. Protect Your Identity."</b></p>

`;

}

}