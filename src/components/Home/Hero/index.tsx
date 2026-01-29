"use client";

import Image from 'next/image';
import { Icon } from "@iconify/react/dist/iconify.js";
import { getImagePrefix } from '@/utils/util';
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

const MySwal = withReactContent(Swal);


export const openCTAForm = (type: string) => {
    MySwal.fire({
        title: type,
        html: `
      <input id="name" class="swal2-input" placeholder="Full Name">
      <input id="email" class="swal2-input" placeholder="Email">
      <input id="mobile" class="swal2-input" placeholder="Mobile">
      <select id="profile" class="swal2-input">
        <option value="">Select Profile</option>
        <option value="Fresher">Fresher</option>
        <option value="Working Professional">Working Professional</option>
        <option value="Career Switcher">Career Switcher</option>
      </select>
    `,
        focusConfirm: false,
        showCancelButton: true,
        confirmButtonText: "Submit",
        cancelButtonText: "Cancel",
        preConfirm: async () => {
            const name = (document.getElementById("name") as HTMLInputElement).value;
            const email = (document.getElementById("email") as HTMLInputElement).value;
            const mobile = (document.getElementById("mobile") as HTMLInputElement).value;
            const profile = (document.getElementById("profile") as HTMLSelectElement).value;

            if (!name || !email || !mobile || !profile) {
                MySwal.showValidationMessage("All fields are required");
                return;
            }

            try {
                const res = await fetch("/api/cta-enquiry", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ name, email, mobile, profile }),
                });

                const result = await res.json();
                if (!res.ok) throw new Error(result.error || "Submission failed");
                return result;
            } catch (err: any) {
                MySwal.showValidationMessage(err.message);
            }
        },
    }).then((result) => {
        if (result.isConfirmed) {
            MySwal.fire("Success", "Your enquiry has been submitted!", "success");
        }
    });
};


const Hero = () => {

    return (
        <section id="home-section" className='bg-slateGray'>
            <div className="container mx-auto lg:max-w-screen-xl md:max-w-screen-md px-4 pt-20">
                <div className='grid grid-cols-1 lg:grid-cols-12 space-x-1 items-center'>
                    <div className='col-span-6 flex flex-col gap-8 '>

                        <h1 className='text-midnight_text text-4xl sm:text-5xl font-semibold pt-5 lg:pt-0'>Build Job-Ready Skills That Companies Actually Need</h1>
                        <h3 className='text-black/70 text-lg pt-5 lg:pt-0'>Industry-focused professional training designed for real careers, not just certificates.</h3>
                        <p className='text-black/70 text-base pt-4 max-w-xl'>
                            At AAPVEX Technologies, we help freshers, working professionals, and career switchers
                            gain practical, in-demand skills aligned with today’s job market—India and globally.
                        </p>

                        <div className='flex flex-col gap-3 pt-6'>
                            {[
                                "Practical, hands-on learning",
                                "Career-oriented training approach",
                                "Expert-led, outcome-focused programs",
                            ].map((item, index) => (
                                <div key={index} className='flex gap-3 items-center'>
                                    <Icon icon="solar:check-circle-bold" className="text-success text-xl" />
                                    <p className='text-black text-base'>{item}</p>
                                </div>
                            ))}
                        </div>
                        <div className="flex flex-wrap gap-4 pt-8">
                            <button className="bg-secondary text-white px-6 py-3 rounded-full font-medium hover:bg-secondary/90" onClick={() => openCTAForm("Enquire Now")}>
                                Enquire Now
                            </button>

                            <button className="border border-secondary text-secondary px-6 py-3 rounded-full font-medium hover:bg-secondary hover:text-white" onClick={() => openCTAForm("Book a Free Demo")}>
                                Book a Free Demo
                            </button>

                            <button className="bg-black text-white px-6 py-3 rounded-full font-medium hover:bg-black/90" onClick={() => openCTAForm("Request a Callback")}>
                                Request a Callback
                            </button>
                        </div>

                    </div>
                    <div className='col-span-6 flex justify-center'>
                        <Image
                            src="/images/banner/mahila.png"
                            alt="Banner"
                            width={1000}
                            height={805}
                        />
                    </div>
                </div>

            </div>
        </section >
    )
}

export default Hero;
