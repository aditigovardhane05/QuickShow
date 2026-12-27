import { LayoutDashboardIcon, ListCollapseIcon, ListIcon, PlusSquare } from "lucide-react"
import { NavLink } from "react-router-dom"
import { assets } from "../../assets/assets"

const AdminSidebar = ()=>{

    const user = {
        firstName:"Admin",
        lastname:"User",
        imageUrl:assets.profile
    }

    const adminNavlinks = [
        {name:"DashBoard",path:"/admin",icon:LayoutDashboardIcon},
        {name:"Add Shows",path:"/admin/add-shows",icon:PlusSquare},
        {name:"List Shows",path:"/admin/list-shows",icon:ListIcon},
        {name:"List Bookings",path:"/admin/list-bookings",icon:ListCollapseIcon},
    ]
    return(
        <div className="h-[calc(100vh-64px)] md:flex flex-col items-center pt-8 max:w-30 md:max-w-60 w-full border-r border-gray-300/20 text-sm">
            <img className="h-9 md:h-9 w-9 md:w-14 rounded-full mx-auto" src={user.imageUrl} alt="" />
            <p className="mt-2 text-base max-md:hidden">{user.firstName} {user.lastname}</p>
            <div className="w-full">
                {
                    adminNavlinks.map((link,index)=>(
                        <NavLink key={index} to={link.path} end className={({isActive})=>`relative flex items-center max-md:justify-center gap-2 w-full py-2.5 min-md:pl-10 first:mt6 text-gray-400 ${isActive && `bg-primary/15 text-primary group`}`}>
                            {
                                ((isActive)=>(
                                    <>
                                        <link.icon className="h-5 w-5"/>
                                        <p className="max-md:hidden">{link.name}</p>
                                        <span className={`w-1.5 h-10 rounded-1 right-0 absolute ${isActive && 'bg-primary'}`}>

                                        </span>
                                    </>
                                ))
                            }
                        </NavLink>
                    ))
                }
            </div>
        </div>
    )
}

export default AdminSidebar