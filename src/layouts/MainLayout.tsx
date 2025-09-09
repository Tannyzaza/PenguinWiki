import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { Outlet } from "react-router"

export default function MainLayout() {
  return (
    <>
    <Navbar/>
    <div className="flex flex-col min-h-screen">
      <Outlet/>
    </div>
    <Footer/>
    </>
  )
}
