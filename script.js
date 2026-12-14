function check() {
  let m = document.getElementById("marks").value;
  let r = document.getElementById("result");
  if (m >= 50) r.textContent = "Pass! 🎉 Marks: " + m;
  else r.textContent = "Fail. Try again. Marks: " + m;
}