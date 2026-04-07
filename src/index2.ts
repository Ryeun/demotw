// Pick
interface User {
    id: string;
    name: string;
    age: number;
    email: string;
}

type UpdatedProps = Pick <User, 'name' | 'age' | 'email'>


// optional
interface User2 {
  name?: string;
  email: string;
}


// readonly
type User3 = {
    name: string;
    age: number;
}

const Usser: Readonly<User3> = {
    name: "soko",
    age: 20
}
