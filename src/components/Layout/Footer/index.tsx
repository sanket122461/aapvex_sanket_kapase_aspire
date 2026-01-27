import Link from "next/link";
import { Icon } from "@iconify/react/dist/iconify.js";
import { headerData } from "../Header/Navigation/menuData";

const Footer = () => {
  return (
    <footer className="bg-black py-10">
      <div className="container mx-auto lg:max-w-screen-xl md:max-w-screen-md px-4">
        <div className="grid grid-cols-1 gap-y-10 gap-x-16 sm:grid-cols-2 lg:grid-cols-12 xl:gap-x-8">

          {/* Google Map */}
          <div className="col-span-4 md:col-span-6 lg:col-span-4">
            <h3 className="mb-4 text-2xl font-medium text-white">Our Location</h3>

            <div className="w-full h-64 rounded-lg overflow-hidden border border-gray-700">
              <iframe
                src="https://www.google.com/maps?q=Office%20No%20101%20Rajgad%20Ratnadeep%20lane%20Wakad%20Pune&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

          {/* Links */}
          <div className="col-span-2">
            <h3 className="mb-4 text-2xl font-medium text-white">Links</h3>
            <ul>
              {headerData.map((item, index) => (
                <li key={index} className="mb-2 text-gray-400 hover:text-primary w-fit">
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Other Links */}
          <div className="col-span-2">
            <h3 className="mb-4 text-2xl font-medium text-white">Other</h3>
            <ul>
              <li className="mb-2 text-gray-400 hover:text-primary w-fit">
                <Link href="/courses/core-finance-accounting/">Courses</Link>
              </li>
              <li className="mb-2 text-gray-400 hover:text-primary w-fit">
                <Link href="#">Our Team</Link>
              </li>
              <li className="mb-2 text-gray-400 hover:text-primary w-fit">
                <Link href="#">Career</Link>
              </li>
              <li className="mb-2 text-gray-400 hover:text-primary w-fit">
                <Link href="#">Services</Link>
              </li>
              <li className="mb-2 text-gray-400 hover:text-primary w-fit">
                <Link href="#">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className='col-span-4 md:col-span-4 lg:col-span-4'>
            <div className="flex items-center gap-2">
              <Icon icon="tabler:brand-google-maps" className="text-primary text-3xl inline-block me-2" />
              <h5 className="text-lg text-gray-400">Office No 101,Rajgad, Ratnadeep lane,Wakad.</h5>
            </div>
            <div className="flex gap-2 mt-10">
              <Icon icon="tabler:phone" className="text-primary text-3xl inline-block me-2" />
              <h5 className="text-lg text-gray-400">+91 7448037996</h5>
            </div>
            <div className="flex gap-2 mt-10">
              <Icon icon="tabler:folder" className="text-primary text-3xl inline-block me-2" />
              <h5 className="text-lg text-gray-400">support@aapvex.com</h5>
            </div>
            <div className='flex gap-2 mt-10'>
              <Link href="https://www.facebook.com/people/Aapvex-Technologies/61586834099035/?rdid=LlwqllE7FlvCHR6m&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1KGNQJUYKg%2F" className='hover:text-primary text-white text-3xl'>
                <Icon icon="tabler:brand-facebook" />
              </Link>
              <Link href="https://www.linkedin.com/company/aapvex-technologies/" className='hover:text-primary text-white text-3xl'>
                <Icon icon="tabler:brand-linkedin" />
              </Link>
              <Link href="https://www.instagram.com/aapvextechnologies?igsh=NTFlZ2d5Y2Z5bndu" className='hover:text-primary text-white text-3xl'>
                <Icon icon="tabler:brand-instagram" />
              </Link>
            </div>

          </div>

        </div>

        {/* Footer Bottom */}
        <div className='mt-10 lg:flex items-center justify-between'>
          <h4 className='text-gray-400 text-sm text-center lg:text-start font-normal'>
            @2025 . All Rights Reserved by
            <Link href="#" target="_blank" className="hover:text-primary"> aapvex</Link>
          </h4>

          <div className="flex gap-5 mt-5 lg:mt-0 justify-center lg:justify-start">
            <Link href="/privacy-policy" className='text-gray-400 text-sm font-normal hover:text-primary'>Privacy policy</Link>
            <Link href="/terms" className='text-gray-400 text-sm font-normal hover:text-primary'>Terms & conditions</Link>
          </div>

        </div>

      </div>
    </footer>
  )
}

export default Footer;
