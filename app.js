function generateStudentProgressCard() {

    // Collecting values
    const name = document.getElementById("stuName").value.trim();
    const age = document.getElementById("stuAge").value.trim();
    const gender = document.querySelector('input[name="gender"]:checked');
    const stuClass = document.getElementById("stuClass").value;
    const schoolName = document.getElementById("sclName").value.trim();

    const subjectIds = ["Tel", "Hin", "Eng", "Mat", "Sci", "Soc"];
    let marks = [];

    // ---- VALIDATION ----

    if (!name) return alert("Please enter student name.");

    if (!age || isNaN(age) || age <= 0 || age > 100) 
        return alert("Please enter a valid age (1–100).");

    if (!gender) return alert("Please select gender.");

    if (stuClass === "Class") return alert("Please select class.");

    if (!schoolName) return alert("Please enter school name.");

    for (let id of subjectIds) {
        const value = document.getElementById(id).value.trim();

        if (value === "") 
            return alert(`Please enter marks for ${id}`);

        if (isNaN(value) || value < 0 || value > 100)
            return alert(`⚠ Marks for ${id} must be between 0 and 100`);

        marks.push(parseInt(value));
    }

    // ---- CREATE DATA OBJECT AFTER VALIDATION ----
    const studentDetails = {
        name,
        age,
        gender: gender.value,
        class: stuClass,
        schoolName,
        marks,

        getTotalAndAvg() {
            this.total = this.marks.reduce((sum, num) => sum + num, 0);
            this.avg = this.total / this.marks.length;
            this.getGrade();
        },

        getGrade() {
            if (this.avg >= 75) this.grade = "A - Excellent";
            else if (this.avg >= 60) this.grade = "B - Good";
            else if (this.avg >= 35) this.grade = "C - Pass";
            else this.grade = "Fail";
            this.displayDetails();
        },

        displayDetails() {
            document.getElementById("d_name").textContent = this.name;
            document.getElementById("d_age").textContent = this.age;
            document.getElementById("d_class").textContent = this.class;
            document.getElementById("d_sclName").textContent = this.schoolName;
            document.getElementById("d_total").textContent = this.total;
            document.getElementById("d_avg").textContent = this.avg.toFixed(2);
            document.getElementById("d_grade").textContent = this.grade;

            // Color grade
            document.getElementById("d_grade").style.color = 
                this.avg >= 35 ? "green" : "red";

            alert("Progress card generated successfully!");
        }
    };

    studentDetails.getTotalAndAvg();
}
