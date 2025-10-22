import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class StudentService {
  private student =[
    {id:1, name: "yash", age: 20}, //0
     {id:2, name: "pragyan", age: 5}  //1
  ]

  getAllStudent(){
    return this.student;
  }

  getStudentById(id:number){
    const student = this.student.find((s)=>s.id === id);
    if(!student) throw new NotFoundException("student not fount");
    return student;
  }
  // post 
  createStudent(data:{name:string, age: number}){
     const newStudent = {
      id: Date.now(),
      ...data
     }
     this.student.push(newStudent);
     return newStudent
  }
  //put 
  updateStudent(id:number, data:{name:string,age:number}){
    const index = this.student.findIndex((s)=>s.id === id)
    if(index === -1) throw new NotFoundException('Student not found');
    this.student[index] = {id, ...data}
    return this.student[index];
  }

  // patch 
  patchStudent(id: number, data: Partial<{name:string,age:number}>){
    const student = this.getStudentById(id);
    Object.assign(student, data);
    return student;
  }
  // delete
  deleteStudent(id: number){
   const index = this.student.findIndex((s)=>s.id === id)
    if(index === -1) throw new NotFoundException('Student not found');
    const deleted = this.student.splice(index, 1)  //1,1
    return {message: "Student deleted", student: deleted[0]};
  }
}
