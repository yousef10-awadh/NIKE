import { copyrightSign } from "../assets/icons";
import { footerLogo } from "../assets/images";
import { footerLinks, socialMedia } from "../constants";
const Footer = () => {
  return (
    <footer className="text-white">
      <div className="flex flex-col xl:flex-row gap-10 mx-5 ">
        <div className="flex flex-col items-start mb-10 xl:mr-10">
          <img src={footerLogo} alt="footer_logo" width={180} height={120} />
          <p className="text-white my-6 w-[350px] text-xl">Get shoes ready for the new term at your nearest Nike store. Find Your perfect Size In Store. Get Rewards</p>
          <div className="flex gap-2">
            {socialMedia.map((social, index) => (
              <div key={index} className=" flex justify-center items-center w-12 h-12 bg-white rounded-full cursor-pointer hover:bg-gray-200 transition">
              <img  src={social.src} alt={social.alt}
                width={24} height={24}
              />
              </div>
            ))}
          </div>
        </div>
        <div className="flex xl:justify-between w-full gap-20">
          {footerLinks.map((footerlink,index) => (
            <div key={index} >
              <h2 className="text-3xl font-bold">{footerlink.title}</h2>
              <ul>
                {footerlink.links.map((link, linkIndex) => (
                  <li key={linkIndex} className="my-4 text-xl hover:text-gray-500 cursor-pointer transition-all">
                    <a href={link.link}>{link.name}</a>
                  </li>
                ))}
              </ul>
            </div>
            
          ))}
        </div>
      </div>
        <div className="text-xl flex justify-between items-center mt-6">
          <div className="flex gap-2 cursor-pointer">
            <img src={copyrightSign} alt="copyright" />
            <p>Copyright. All rights reserved.</p>
          </div>
          <p className="cursor-pointer">Terms & Conditions</p>
        </div>
    </footer>
  )
}

export default Footer