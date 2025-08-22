function generateResume() {
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const phone = document.getElementById('number').value;
  const address = document.getElementById('address').value;
  const objective = document.getElementById('objective').value;
  const education = document.getElementById('education').value;
  const project = document.getElementById('project').value;
  const skills = document.getElementById('skills').value;
  const experience = document.getElementById('experience').value;
  const language = document.getElementById('language').value;
  const photoFile = document.getElementById('photo').files[0];

  const resumeOutput = document.getElementById('resumeOutput');

  // If photo uploaded
  if (photoFile) {
    const reader = new FileReader();
    reader.onload = function(e) {
      resumeOutput.innerHTML = `
        <div style="text-align:center;">
          <img src="${e.target.result}" alt="Profile Photo">
        </div>
        <h2>${name}</h2>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Address:</strong> ${address}</p>
        <h3>Career Objective</h3>
        <p>${objective}</p>
        <h3>Education</h3>
        <p>${education}</p>
        <h3>Projects</h3>
        <p>${project}</p>
        <h3>Skills</h3>
        <p>${skills}</p>
        <h3>Experience</h3>
        <p>${experience}</p>
        <h3>Languages</h3>
        <p>${language}</p>
      `;
    };
    
    reader.readAsDataURL(photoFile);
  } else {
    // No photo
    resumeOutput.innerHTML = `
      <h2>${name}</h2>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Phone:</strong> ${phone}</p>
      <p><strong>Address:</strong> ${address}</p>
      <h3>Career Objective</h3>
      <p>${objective}</p>
      <h3>Education</h3>
      <p>${education}</p>
      <h3>Projects</h3>
      <p>${project}</p>
      <h3>Skills</h3>
      <p>${skills}</p>
      <h3>Experience</h3>
      <p>${experience}</p>
      <h3>Languages</h3>
      <p>${language}</p>
    `;
  }

  document.getElementById('downloadBtn').style.display = "block";
}

// PDF Download
document.getElementById('downloadBtn').addEventListener('click', () => {
  const element = document.getElementById('resumeOutput');
  const opt = {
    margin: 0.5,
    filename: 'Resume.pdf',
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2 },
    jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
  };
  html2pdf().from(element).set(opt).save();
});



// function generateResume() {
//     const name = document.getElementById('name').value;
//     const email = document.getElementById('email').value;
//     const phone = document.getElementById('number').value;
//     const address = document.getElementById('address').value;
//     const objective = document.getElementById('objective').value;
//     const education = document.getElementById('education').value;
//     const project = document.getElementById('project').value;
//     const skills = document.getElementById('skills').value;
//     const experience = document.getElementById('experience').value;
//     const language = document.getElementById('language').value;

//     const resumeOutput = document.getElementById('resumeOutput');
//     resumeOutput.innerHTML = `
//         <h2>${name}</h2>
//         <p><strong>Email:</strong> ${email}</p>
//         <p><strong>Phone:</strong> ${phone}</p>
//         <p><strong>Address:</strong> ${address}</p>
//         <h3>Career Objective</h3>
//         <p>${objective}</p>
//         <h3>Education</h3>
//         <p>${education}</p>
//         <h3>Projects</h3>
//         <p>${project}</p>
//         <h3>Skills</h3>
//         <p>${skills}</p>
//         <h3>Experience</h3>
//         <p>${experience}</p>
//         <h3>Languages</h3>
//         <p>${language}</p>
//     `;

//     document.getElementById('downloadBtn').style.display = "block";
// }

// // Download PDF
// document.getElementById('downloadBtn').addEventListener('click', () => {
//     const element = document.getElementById('resumeOutput');
//     const opt = {
//         margin: 0.5,
//         filename: 'Resume.pdf',
//         image: { type: 'jpeg', quality: 0.98 },
//         html2canvas: { scale: 2 },
//         jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
//     };
//     html2pdf().from(element).set(opt).save();
// });


