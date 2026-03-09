"use client";

import Link from "next/link";
import Image from "next/image";
import {
    MapPin,
    Phone,
    Mail,
    Facebook,
    Twitter,
    Instagram,
    Linkedin
} from "lucide-react";

export default function Footer() {
    return (
        <footer className="relative bg-black text-gray-300 border-t border-white/10 overflow-hidden">

            {/* Glow Background */}
            <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-150 h-150 bg-blue-600/20 blur-[180px] rounded-full pointer-events-none" />

            <div className="relative">

                {/* Top Footer */}
                <div className="max-w-7xl mx-auto px-6 py-16 grid gap-12 md:grid-cols-2 lg:grid-cols-4">

                    {/* Company */}
                    <div className="space-y-5">

                        <Image
                            src="/AstikanLogoFull.png"
                            alt="Astikan Logo"
                            width={160}
                            height={40}
                        />

                        <p className="text-sm text-gray-400 leading-relaxed">
                            Empowering India's Health with affordable & accessible solutions.
                            Your trusted partner for comprehensive healthcare coverage and wellness.
                        </p>

                        <div className="space-y-4 text-sm">

                            {/* Address 1 */}
                            <div className="flex gap-3 items-start">
                                <MapPin size={16} className="mt-1 text-gray-400" />
                                <p>B-45, Sector 56, Noida, Uttar Pradesh, India</p>
                            </div>

                            {/* Address 2 */}
                            <div className="flex gap-3 items-start">
                                <MapPin size={16} className="mt-1 text-gray-400" />
                                <p>C-22, Sector 62, Noida, Uttar Pradesh, India</p>
                            </div>

                            {/* Phone Numbers */}
                            <div className="flex gap-3 items-center">
                                <Phone size={16} className="text-gray-400" />
                                <p>+91 99900 71792, +91 73033 34931</p>
                            </div>

                            {/* WhatsApp */}
                            <div className="flex gap-3 items-center">
                                <Phone size={16} className="text-green-500" />
                                <a
                                    href="https://wa.me/917303334931"
                                    target="_blank"
                                    className="text-green-500 hover:underline"
                                >
                                    +91 73033 34931
                                </a>
                            </div>

                            {/* Email 1 */}
                            <div className="flex gap-3 items-center">
                                <Mail size={16} className="text-gray-400" />
                                <a href="mailto:care@astikan.com" className="hover:text-white">
                                    care@astikan.com
                                </a>
                            </div>

                            {/* Email 2 */}
                            <div className="flex gap-3 items-center">
                                <Mail size={16} className="text-gray-400" />
                                <a href="mailto:letstalk@astikan.com" className="hover:text-white">
                                    letstalk@astikan.com
                                </a>
                            </div>

                        </div>

                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white font-semibold mb-5">Quick Links</h3>

                        <ul className="space-y-3 text-sm">
                            <li><Link className="hover:text-white transition" href="/">Home</Link></li>
                            <li><Link className="hover:text-white transition" href="#">Health Pocket</Link></li>
                            <li><Link className="hover:text-white transition" href="#">Astikan Plus</Link></li>
                            <li><Link className="hover:text-white transition" href="#">Contact Us</Link></li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 className="text-white font-semibold mb-5">Our Services</h3>

                        <ul className="space-y-3 text-sm">
                            <li><Link className="hover:text-white transition" href="#">Health Checkups</Link></li>
                            <li><Link className="hover:text-white transition" href="#">Lab Tests</Link></li>
                            <li><Link className="hover:text-white transition" href="#">Medicine Delivery</Link></li>
                            <li><Link className="hover:text-white transition" href="#">Medical Finance</Link></li>
                            <li><Link className="hover:text-white transition" href="#">Telemedicine</Link></li>
                            <li><Link className="hover:text-white transition" href="#">Emergency Support</Link></li>
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h3 className="text-white font-semibold mb-5">Legal & Support</h3>

                        <ul className="space-y-3 text-sm">
                            <li><Link className="hover:text-white transition" href="#">Privacy Policy</Link></li>
                            <li><Link className="hover:text-white transition" href="#">Terms & Conditions</Link></li>
                            <li><Link className="hover:text-white transition" href="#">Refund Policy</Link></li>
                            <li><Link className="hover:text-white transition" href="#">Disclaimer</Link></li>
                            <li><Link className="hover:text-white transition" href="#">Grievance Portal</Link></li>
                            <li><Link className="hover:text-white transition" href="#">FAQ’s</Link></li>
                        </ul>

                        <div className="mt-8 space-y-3">

                            <h4 className="text-white font-semibold">
                                Get the Astikan App
                            </h4>

                            <p className="text-sm text-gray-400">
                                Manage appointments, track reports and access healthcare anywhere.
                            </p>

                            <div className="flex gap-3">

                                <a
                                    href="#"
                                    className="flex items-center gap-2 bg-white/10 hover:bg-white/20 transition px-4 py-2 rounded-lg"
                                >
                                    <img src="/playstore.png" className="w-5 h-5" />
                                    <span className="text-sm">Play Store</span>
                                </a>

                                <a
                                    href="#"
                                    className="flex items-center gap-2 bg-white/10 hover:bg-white/20 transition px-4 py-2 rounded-lg"
                                >
                                    <img src="/appstore.png" className="w-5 h-5" />
                                    <span className="text-sm">App Store</span>
                                </a>

                            </div>

                        </div>
                    </div>



                </div>

                {/* Gradient Divider */}
                <div className="h-px w-full bg-linear-to-r from-transparent via-blue-500/40 to-transparent" />

                {/* Middle Section */}
                <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-6">

                    <p className="text-sm text-gray-400 text-center md:text-left">
                        © 2025 Astikan Healthcare Private Limited — All Rights Reserved.
                    </p>

                    {/* Social Icons */}
                    <div className="flex items-center gap-4">

                        <span className="text-sm text-gray-400">Follow us</span>

                        <Link href="#" className="p-2 rounded-lg bg-white/5 hover:bg-[#1877F2] transition">
                            <Facebook size={16} />
                        </Link>

                        <Link href="#" className="p-2 rounded-lg bg-white/5 hover:bg-[#1DA1F2] transition">
                            <Twitter size={16} />
                        </Link>

                        <Link href="#" className="p-2 rounded-lg bg-white/5 hover:bg-[#8134AF] transition">
                            <Instagram size={16} />
                        </Link>

                        <Link href="#" className="p-2 rounded-lg bg-white/5 hover:bg-[#0A66C2] transition">
                            <Linkedin size={16} />
                        </Link>

                    </div>

                </div>

                {/* Trust Section */}
                <div className="border-t border-white/10">

                    <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-8 text-center">

                        <div>
                            <p className="text-purple-400 font-semibold">Trusted by Families</p>
                            <p className="text-gray-400 text-sm">
                                Helping thousands with reliable healthcare services.
                            </p>
                        </div>

                        <div>
                            <p className="text-green-400 font-semibold">Privacy Assured</p>
                            <p className="text-gray-400 text-sm">
                                Your health data is handled with utmost confidentiality.
                            </p>
                        </div>

                        <div>
                            <p className="text-blue-400 font-semibold">Data Protected</p>
                            <p className="text-gray-400 text-sm">
                                Secured with bank-level encryption and safety protocols.
                            </p>
                        </div>

                    </div>

                </div>

                {/* Final Line */}
                <div className="border-t border-white/10 text-center text-gray-500 text-sm py-5">
                    Made with ❤️ for a Healthier India
                </div>

            </div>
        </footer>
    );
}