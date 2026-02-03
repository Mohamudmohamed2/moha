const form = document.getElementById("studentForm");
const list = document.getElementById("studentList");
const error = document.getElementById("error");

const classLevel = document.getElementById("classLevel");
const gradeGroup = document.getElementById("gradeGroup");
const grade = document.getElementById("grade");

let students = JSON.parse(localStorage.getItem("students")) || [];
renderStudents();

classLevel.addEventListener("change", () => {
  if (classLevel.value === "Dugsi Sare") {
    gradeGroup.style.display = "block";
  } else {
    gradeGroup.style.display = "none";
    grade.value = "";
  }
});

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const age = Number(document.getElementById("age").value);
  const parentName = document.getElementById("parentName").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const classValue = classLevel.value;
  const gradeValue = grade.value;

  if (!name || !age || !parentName || !phone || !classValue) {
    error.textContent = "Fadlan buuxi dhammaan xogta";
    return;
  }

  if (age < 7) {
    error.textContent = "Arday ka yar 7 sano lama oggola";
    return;
  }

  if (phone.length < 3) {
    error.textContent = "Phone waalidka waa inuu ka badan yahay 3 number";
    return;
  }

  if (classValue === "Dugsi Sare" && !gradeValue) {
    error.textContent = "Dooro Form (F1 - F4)";
    return;
  }

  error.textContent = "";

  students.push({
    name,
    age,
    parentName,
    phone,
    classLevel: classValue,
    grade: classValue === "Dugsi Sare" ? gradeValue : "-"
  });

  localStorage.setItem("students", JSON.stringify(students));
  form.reset();
  gradeGroup.style.display = "none";
  renderStudents();
});

function renderStudents() {
  list.innerHTML = "";
  students.forEach((s, i) => {
    const card = document.createElement("div");
    card.className = "student-card";
    card.innerHTML = `
      Student Name: ${s.name}<br>
      Age: ${s.age}<br>
      Parent Name: ${s.parentName}<br>
      Parent Phone: ${s.phone}<br>
      Class: ${s.classLevel}<br>
      Grade: ${s.grade}
    `;
    const del = document.createElement("button");
    del.className = "delete";
    del.textContent = "X";
    del.onclick = () => {
      students.splice(i, 1);
      localStorage.setItem("students", JSON.stringify(students));
      renderStudents();
    };
    card.appendChild(del);
    list.appendChild(card);
  });
}