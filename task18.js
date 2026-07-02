function generatePolicy(){

let org=document.getElementById("orgName").value;
let type=document.getElementById("orgType").value;
let scope=document.getElementById("scope").value;
let concern=document.getElementById("concern").value;

if(org.trim()==""){
alert("Please enter the organization name.");
return;
}

let policy=`
<h2>Responsible AI Usage Policy</h2>
<hr><br>

<p><strong>Organization:</strong> ${org}</p>

<p><strong>Type:</strong> ${type}</p>

<p><strong>Scope:</strong> ${scope}</p>

<p><strong>Main Concern:</strong> ${concern}</p>

<h3>1. Purpose</h3>

<p>This policy ensures that Artificial Intelligence is used responsibly, ethically, securely, and transparently within the organization.</p>

<h3>2. Scope</h3>

<p>This policy applies to ${scope.toLowerCase()} using AI systems within the organization.</p>

<h3>3. Acceptable Use</h3>

<ul>
<li>Use AI for educational or professional purposes.</li>
<li>Do not generate harmful, misleading, or illegal content.</li>
<li>Respect copyright and intellectual property rights.</li>
</ul>

<h3>4. Privacy & Data Protection</h3>

<ul>
<li>Protect personal information.</li>
<li>Collect only necessary data.</li>
<li>Follow India's Digital Personal Data Protection (DPDP) Act where applicable.</li>
</ul>

<h3>5. Fairness & Transparency</h3>

<ul>
<li>Avoid biased AI outputs.</li>
<li>Clearly indicate when AI-generated content is used.</li>
<li>Review AI-generated decisions before implementation.</li>
</ul>

<h3>6. Security</h3>

<ul>
<li>Use strong authentication.</li>
<li>Keep AI software updated.</li>
<li>Report AI-related security incidents immediately.</li>
</ul>

<h3>7. Human Oversight</h3>

<p>Humans must review important AI-generated decisions before they are acted upon.</p>

<h3>8. Compliance</h3>

<p>This organization will comply with applicable laws, institutional policies, and ethical AI guidelines.</p>

<h3>9. Review</h3>

<p>This policy should be reviewed annually and updated whenever AI regulations or organizational requirements change.</p>
`;

document.getElementById("output").style.display="block";
document.getElementById("output").innerHTML=policy;

}