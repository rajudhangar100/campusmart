"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { signOut, useSession } from "next-auth/react";
import { ChevronDown, Menu } from "lucide-react";

const Navbar = () => {
  const { data: session } = useSession();
  const [showDropdown, setShowDropdown] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const router = useRouter();
  const [searchedItem, setSearchedItem] = useState("");

  const handleSell = () => {
    if (session) {
      router.replace("/generatepost");
    } else {
      alert("Login First to Sell items");
    }
  };

  const handleChange = (e) => {
    setSearchedItem(e.target.value);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Enter" && searchedItem !== "") {
        setSearchedItem("");
        router.push(`/search/${searchedItem}`);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [searchedItem, router]);

  return (
    <nav className="h-20 shadow-lg border-b flex justify-between items-center px-4 md:px-8 bg-white">
      {/* Logo */}
      <div className="flex items-center">
        <Link href={"/"}>
          <Image src="/logo.png" alt="CampusMart Logo" width={100} height={35} />
        </Link>
      </div>

      {/* Search Bar - Hidden on Small Screens */}
      <div className="hidden sm:flex flex-grow justify-center">
        <input
          type="text"
          className="rounded-lg h-10 border-2 w-full max-w-md px-4"
          placeholder="Search your product"
          value={searchedItem}  
          onChange={handleChange}
          name="search"
        />
      </div>

      {/* Mobile Menu Button */}
      <button
        className="sm:hidden flex items-center"
        onClick={() => {setMobileMenu(!mobileMenu),setShowDropdown(!showDropdown)}}
      >
        <Menu size={30} />
      </button>

      {/* Desktop Menu */}
      <div className="hidden sm:flex items-center space-x-6">
        {!session && (
          <Link
            href={"/login"}
            className="h-10 border-2 px-6 py-2 rounded-lg hover:bg-black hover:text-white"
          >
            Login
          </Link>
        )}

        {session && (
          <div className="relative">
            {/* Dropdown Button */}
            <button
              onClick={() => setShowDropdown(!showDropdown)}
              className="bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-800 transition-all"
            >
              Welcome, {session.user.name}
              <ChevronDown size={18} />
            </button>

            {/* Dropdown Menu */}
            {showDropdown && (
              <div
                className="absolute right-0 mt-2 bg-white divide-y divide-gray-100 rounded-lg shadow-lg w-44 z-10"
                onMouseLeave={() => setShowDropdown(false)}
              >
                <ul className="py-2 text-sm text-gray-700">
                  <li>
                    <Link href="/yourposts" className="block px-4 py-2 hover:bg-gray-100">
                      Your Posts
                    </Link>
                  </li>
                  <li>
                  <Link href="/generatepost" className="block px-4 py-2 hover:bg-gray-100">
                      Sell Items
                    </Link>
                  </li>
                  <li>
                    <button
                      onClick={() => router.replace("/yourcart")}
                      className="w-full text-left px-4 py-2 hover:bg-gray-100"
                    >
                      Your Cart Items
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => signOut()}
                      className="w-full text-left px-4 py-2 hover:bg-gray-100"
                    >
                      Sign Out
                    </button>
                  </li>
                </ul>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenu && (
        <div className="absolute top-20 left-0 w-full bg-white shadow-md sm:hidden">
          <div className="flex flex-col items-center p-4">
            {/* Search Bar for Mobile */}
            <input
              type="text"
              className="rounded-lg h-10 border-2 w-full px-4"
              placeholder="Search your product"
              value={searchedItem}
              onChange={handleChange}
              name="search"
            />

            {/* Login Button */}
            {!session && (
              <Link
                href={"/login"}
                className="mt-4 w-full text-center h-10 border-2 px-6 py-2 rounded-lg hover:bg-black hover:text-white"
              >
                Login
              </Link>
            )}

            {/* User Dropdown for Mobile */}
            {session && (
              <div className="mt-4 w-full" onBlur={() => {setMobileMenu(!mobileMenu),setShowDropdown(!showDropdown)}}
              tabIndex={0}>
                {/* <button
                  onClick={() => setShowDropdown(!showDropdown)}
                  className="w-full bg-blue-700 text-white px-4 py-2 rounded-lg flex justify-between items-center hover:bg-blue-800 transition-all"
                >
                  Welcome, {session.user.name}
                  <ChevronDown size={18} />
                </button> */}

                {showDropdown && (
                  <ul className="mt-2 bg-white rounded-lg shadow-lg">
                    <li>
                      <Link href="/yourposts" className="block px-4 py-2 hover:bg-gray-100">
                        Your Posts
                      </Link>
                    </li>
                    <li>
                      <button
                        onClick={handleSell}
                        className="w-full text-left px-4 py-2 hover:bg-gray-100"
                      >
                        Sell Items
                      </button>
                    </li>
                    <li>
                      <button
                        onClick={() => router.replace("/yourcart")}
                        className="w-full text-left px-4 py-2 hover:bg-gray-100"
                      >
                        Your Cart Items
                      </button>
                    </li>
                    <li>
                      <button
                        onClick={() => signOut()}
                        className="w-full text-left px-4 py-2 hover:bg-gray-100"
                      >
                        Sign Out
                      </button>
                    </li>
                  </ul>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
