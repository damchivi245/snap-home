import Link from "next/link";
import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebook,
  faInstagram,
  faTwitter,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";
const FooterSection = () => {
  return (
    <footer className="py-20 border-t border-gray-200 w-full">
      <div className="max-w-4xl px-6 mx-auto sm:px-8">
        <div className="flex flex-col items-center justify-between md:flex-row">
          <div className="mb-4">
            <Link href={"/"} className="text-xl font-bold" scroll={false}>
              SNAPHOME
            </Link>
          </div>
          <nav className="mb-4 ">
            <ul className="flex space-x-6">
              <li className="">
                <Link href={"/about"}>About Us</Link>
              </li>
              <li className="">
                <Link href={"/contact"}>Contact</Link>
              </li>
              <li className="">
                <Link href={"/faq"}>FAQ</Link>
              </li>
              <li className="">
                <Link href={"/terms"}>Terms</Link>
              </li>
              <li className="">
                <Link href={"/privacy"}>Privacy</Link>
              </li>
            </ul>
          </nav>
          <div className="flex mb-4 space-x-4">
            <a href="#" aria-label="Facebook" className="hover:text-primary">
              <FontAwesomeIcon icon={faFacebook} className="size-6" />
            </a>
            <a href="#" aria-label="Instagram" className="hover:text-primary">
              <FontAwesomeIcon icon={faInstagram} className="size-6" />
            </a>
            <a href="#" aria-label="Twitter" className="hover:text-primary">
              <FontAwesomeIcon icon={faTwitter} className="size-6" />
            </a>
            <a href="#" aria-label="Youtube" className="hover:text-primary">
              <FontAwesomeIcon icon={faYoutube} className="size-6" />
            </a>
          </div>
        </div>
        <div className="flex justify-center gap-4 mt-8 text-sm text-gray-500">
          <span className="">SNAPHOME. All rights reserved</span>
          <Link href={"#"}>Privacy Policy</Link>
          <Link href={"#"}>Terms of Service</Link>
          <Link href={"#"}>Cookie Policy</Link>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
