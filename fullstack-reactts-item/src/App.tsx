
import './App.css'
import { Person } from './Person';


function App() {

/*  let name: string = ""; 
  let age: number = 0;
  let isStudent: boolean = false;
  let hobbies: string[] = [];
  let address: { street: string; city: string; zipCode: number } = {
    street: "",
    city: "",
    zipCode: 0
  };
  let grades: number[] = [];
  let getFullName: (firstName: string, lastName: string) => string;
  getFullName = (firstName: string, lastName: string) => {
    return `${firstName} ${lastName}`;
  };
  let userRole: "admin" | "user" | "guest";
  userRole = "user";
  let data: any;
  data = "Could be anything";
  data = 42;
  data = true;
*/

  return (
    <>
    <Person name="John Doe" age={40} isMarried={false} />
    <Person name="Venkat" age={22} isMarried={true} />
    <Person name="Kumar" age={33} isMarried={false} />
    </>
  )
}

export default App
