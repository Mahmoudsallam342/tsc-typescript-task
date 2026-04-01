// Q.1
class User {
  noteBooks: NoteBook[] = [];
  public get age(): number {
    return this.age;
  }
  public set age(value: number) {
    if (value < 18 || value > 60) {
      throw new Error("Age must be between 18 and 60");
    }
    this.age = value;
  }
  public get Password(): string {
    return this._Password;
  }
  public set Password(value: string) {
    this._Password = value;
  }
  protected get Phone(): string {
    return this._Phone;
  }
  protected set Phone(value: string) {
    this._Phone = value;
  }
  constructor(
    public id: number,
    public name: string,
    public email: string,
    private _Password: string,
    protected _Phone: string,
    age: number,
  ) {
    this.age = age;
  }
  displayInfo(): void {
    console.log(`
        ID: ${this.id}
        Name: ${this.name}
        Email: ${this.email}
        Phone: ${this.Phone}
        Age: ${this.age}
        `);
  }
  addNoteBook(noteBook: NoteBook) {
    this.noteBooks.push(noteBook);
  }
  removeNoteBook(index: number) {
    this.noteBooks.splice(index, 1);
  }
}
const u1 = new User(1, "sallam", "sallam@gmail.com", "123", "01203520230", 23);
console.log(u1);

// Q.2

class Admin extends User {
  notes: any[] = [];
  constructor(
    id: number,
    name: string,
    email: string,
    Password: string,
    Phone: string,
    age: number,
  ) {
    super(id, name, email, Password, Phone, age);
  }
  addNote(note: string) {
    this.notes.push(note);
  }
  showNotes() {
    console.log(this.notes);
  }
}
const admin = new Admin(
  1,
  "sallam",
  "sallam@gmail.com",
  "123",
  "01203520230",
  23,
);
admin.addNote("first Note");
admin.showNotes();

// Q.3

class Note {
  constructor(
    public id: number,
    public title: string,
    public content: string,
    public author: User,
  ) {}
  preview() {
    return this.content.slice(0, 20) + "...";
  }
}
const note = new Note(1, "Shopping List", "phone, iphone, samsung", u1);
const note2 = new Note(2, "Shopping List", "phone, iphone, samsung", u1);

console.log({ author: note.author?.name });
console.log({ author2: note2.author?.name });

// Q.4

class NoteBook {
  private notes: Note[] = [];
  constructor(public name: string) {
    this.notes = [];
  }
  addNote(name: Note) {
    this.notes.push(name);
  }
  removeNote(noteId: number) {
    this.notes = this.notes.filter((ele) => ele.id !== noteId);
  }
}
const myNote = new NoteBook("note1");
myNote.addNote(note);
myNote.removeNote(1);
u1.addNoteBook(myNote);

//Q.7

class Storage<T> {
  private items: T[] = [];
  addItem(item: T): void {
    this.items.push(item);
  }
  removeItem(item: T): void {
    this.items = this.items.filter((i) => i !== item);
  }
  getAllItems(): T[] {
    return this.items;
  }
}
const numberStorage = new Storage<number>();
numberStorage.addItem(23);
numberStorage.addItem(20);
const stringStorage = new Storage<string>();
stringStorage.addItem("sallam");
stringStorage.addItem("mmm");
numberStorage.removeItem(23);
stringStorage.removeItem("ali");
console.log(numberStorage.getAllItems());
console.log(stringStorage.getAllItems());
