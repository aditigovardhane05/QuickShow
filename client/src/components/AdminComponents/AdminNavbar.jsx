import { assets } from "../../assets/assets"
import { Link } from "react-router-dom";

const AdminNavbar = ()=>{
    return(
        <div>
            <Link to="/">
                <img src={assets.logo} alt="Logo" className="w-36 h-auto"/>
            </Link>
        </div>
    )
}

export default AdminNavbar