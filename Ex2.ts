// Class สำหรับ Course
class Course {
  name: string;
  grade: number;

  constructor(name: string, grade: number) {
    this.name = name;
    this.grade = grade;
  }
}

// Class สำหรับ Student
class Student {
  studentID: number;
  name: string;
  courses: Course[];

  constructor(studentID: number, name: string) {
    this.studentID = studentID;
    this.name = name;
    this.courses = [];
  }

  // เพิ่มรายวิชาใหม่
  addCourse(course: Course): void {
    this.courses.push(course);
  }

  // คำนวณเกรดเฉลี่ย
  getAverage(): number {
    if (this.courses.length === 0) return 0;
    const total = this.courses.reduce((sum, course) => sum + course.grade, 0);
    return parseFloat((total / this.courses.length).toFixed(2));
  }

  // แสดงผลข้อมูลนักศึกษา
  showInfo(): void {
    console.log(`\nรหัสนักศึกษา: ${this.studentID}, ชื่อ: ${this.name}`);
    this.courses.forEach((c, index) => {
      console.log(`  วิชา ${index + 1}: ${c.name}, เกรด: ${c.grade}`);
    });
    console.log(`  👉 เกรดเฉลี่ย: ${this.getAverage()}`);
  }
}

// ====== การทำงานหลัก ======

// สร้างนักศึกษา 3 คน
const students: Student[] = [
  new Student(1001, "สมชาย"),
  new Student(1002, "สมหญิง"),
  new Student(1003, "อนันต์")
];

// เพิ่มรายวิชาให้คนละ 4 รายวิชา
const courseNames = ["คณิตศาสตร์", "วิทยาศาสตร์", "ภาษาไทย", "อังกฤษ"];

students[0].addCourse(new Course(courseNames[0], 3.0));
students[0].addCourse(new Course(courseNames[1], 3.5));
students[0].addCourse(new Course(courseNames[2], 2.5));
students[0].addCourse(new Course(courseNames[3], 4.0));

students[1].addCourse(new Course(courseNames[0], 3.2));
students[1].addCourse(new Course(courseNames[1], 2.8));
students[1].addCourse(new Course(courseNames[2], 3.0));
students[1].addCourse(new Course(courseNames[3], 3.5));

students[2].addCourse(new Course(courseNames[0], 4.0));
students[2].addCourse(new Course(courseNames[1], 3.8));
students[2].addCourse(new Course(courseNames[2], 3.9));
students[2].addCourse(new Course(courseNames[3], 4.0));

// แสดงผลข้อมูลนักศึกษาทุกคน พร้อมเกรดเฉลี่ย
console.log("ข้อมูลนักศึกษาก่อนเพิ่มรายวิชา:");
students.forEach(student => student.showInfo());

// เพิ่มรายวิชาใหม่ให้แต่ละคน
students[0].addCourse(new Course("เทคโนโลยี", 3.5));
students[1].addCourse(new Course("เทคโนโลยี", 2.9));
students[2].addCourse(new Course("เทคโนโลยี", 4.0));

// แสดงผลข้อมูลนักศึกษาหลังเพิ่มรายวิชา
console.log("\n ข้อมูลนักศึกษาหลังเพิ่มรายวิชาใหม่:");
students.forEach(student => student.showInfo());
