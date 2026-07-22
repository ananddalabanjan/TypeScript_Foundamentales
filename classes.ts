class Student { 
name: string; 
constructor(name: string) { 
this.name = name; 
} 
display() { 
console.log(this.name); 
} 
} 
const s = new Student("Alice"); 
s.display(); 