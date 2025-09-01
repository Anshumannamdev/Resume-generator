document.getElementById("resumeForm").addEventListener("submit", function(e) {
  e.preventDefault();
  generateResume();
});

function generateResume() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let phone = document.getElementById("phone").value;
  let education = document.getElementById("education").value;
  let skills = document.getElementById("skills").value.split(",");
  let experience = document.getElementById("experience").value;
  let template = document.getElementById("template").value;

  let output = `
    <div class="${template}">
      <h2>${name}</h2>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Phone:</strong> ${phone}</p>
      
      <h3>Education:</h3>
      <p>${education}</p>

      <h3>Skills:</h3>
      <ul>${skills.map(skill => `<li>${skill.trim()}</li>`).join("")}</ul>

      <h3>Experience:</h3>
      <p>${experience}</p>
    </div>
  `;

  document.getElementById("resumePreview").innerHTML = output;
  document.getElementById("downloadBtn").style.display = "block";
}

document.getElementById("downloadBtn").addEventListener("click", function() {
  let element = document.getElementById("resumePreview");
  html2pdf().from(element).save("Resume.pdf");
});
