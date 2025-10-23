"use client";
import logo from "@/../assets/logo/path230-3.svg";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import Image from "next/image";

import Link from "next/link";

import { Button } from "@/components/ui/button";
import { NavLink } from "@/lib/constants";
import { FaBars } from "react-icons/fa";

export default function Header({ navLinksList }: { navLinksList: NavLink }) {
  return (
    <div className='relative z-[999] flex items-center justify-between p-4  '>
      <Link href='/'>
        <Image src={logo} alt='Logomarca de FOCO' width={80} className='p-2' />
      </Link>
      <nav className='hidden md:block'>
        <ul className='flex flex-row gap-8 text-lg font-light text-black '>
          {navLinksList.map((link) => (
            <li
              key={link.href}
              className='cursor-pointer hover:underline hover:bg-primaria/40 rounded-lg p-2'
            >
              <Link href={link.href}>{link.label}</Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className='md:hidden'>
        <Popover>
          <PopoverTrigger asChild>
            <Button variant='outline' aria-label='Menu' size='icon'>
              <FaBars className='h-4 w-4' />
            </Button>
          </PopoverTrigger>
          <PopoverContent className='mr-4 w-auto border-black md:hidden bg-primaria/95 text-black '>
            <nav>
              <ul className='flex flex-col gap-4 p-2'>
                {navLinksList.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className='cursor-pointer text-lg hover:bg-secundaria p-2 rounded-lg'
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </PopoverContent>
        </Popover>
      </div>
    </div>
  );
}
