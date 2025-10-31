// Visitor Counter
window.onload = function() {
  let count = localStorage.getItem('visitorCount');
  if (!count) count = 0;
  count++;
  localStorage.setItem('visitorCount', count);
  document.getElementById('visitorCounter').textContent = count;
};

// GPA/CGPA Calculator Example
function calculateResult() {
  const gpa = parseFloat(document.getElementById("gpa").value);
  const cgpa = parseFloat(document.getElementById("cgpa").value);
  const resultDiv = document.getElementById("result");

  if (isNaN(gpa) || isNaN(cgpa)) {
    resultDiv.innerText = "Please enter valid GPA and CGPA.";
    return;
  }

  // Round to 2 decimal places (restrict to like 3.45, not 3.456)
  const roundedGPA = gpa.toFixed(2);
  const roundedCGPA = cgpa.toFixed(2);

  resultDiv.innerHTML = `
    GPA: <strong>${roundedGPA}</strong><br>
    CGPA: <strong>${roundedCGPA}</strong>
  `;
}
