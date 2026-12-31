import { Link } from "react-router-dom"

const Navbar = ({handleAddStudent}) => {
  return (
    <div className="flex justify-around h-15 items-center">

        <h1>Nav</h1>

        <div className="flex gap-1.5">
        <Link className="bg-amber-300 p-3 rounded active:scale-95" to={"/StudentForm"} onClick={handleAddStudent}>Student Form</Link>
        <Link className="bg-amber-300 p-3 rounded active:scale-95" to={"/StudentList"}>Student List</Link>
        </div>

    </div>
  )
}

export default Navbar