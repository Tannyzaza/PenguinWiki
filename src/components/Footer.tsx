import { FaFacebook, FaYoutube, FaXTwitter} from "react-icons/fa6"

export default function Footer() {
  return (
    <div className="flex items-center p-4 bg-red-100 shadow-md px-4">

      <div className="font-semibold text-2xl p-3 cursor-default">
        © 2025 Penguin House
      </div>
      <div className="flex items-center flex-5 gap-4"></div>

      <div className="flex items-center gap-6 m-2 ">

      <div className="justify-end text-3xl cursor-pointer ">
        <FaFacebook />
      </div>
      <div className="justify-end text-3xl cursor-pointer ">
        <FaYoutube />
      </div>
      <div className="justify-end text-3xl cursor-pointer ">
        <FaXTwitter />
      </div>

      </div>
    </div>
  )
}
