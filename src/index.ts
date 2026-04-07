// npm init -y
// npm install typescript
// npx tsc --init
// uncomment "rootDir": "./src","outDir": "./dist", from tsconfig.json
// Make index.ts in src
// npx tsc -b

let x: number = 1;

function Sum(a: number, b: number): number{
    return a + b;
}

// type
type Employ = {
    name: string;
    eid: number;
}

type Manager = {
    name: string;
    mid: number;
}

// intersection(&) and union(|) in type
type TeamLand = Employ & Manager;

let e: Employ = {
    name: "xoxo",
    eid: 123
}

let m: Manager = {
    name: "nono",
    mid: 981
}

let t: TeamLand = {
    name: "koko",
    eid: 293,
    mid: 737
}

// interface
interface Student {
    id: number;
    class: number;
}

let stu : Student = {
    id: 923,
    class: 10
}
