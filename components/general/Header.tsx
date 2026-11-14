"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Dialog, Disclosure, Menu, Transition } from "@headlessui/react";
import {
  Bars3Icon,
  ChevronDownIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { useState, Fragment, useEffect } from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useAppDispatch } from "@/redux/hooks";
import {
  get_casestudy,
  get_featured_casestudy,
} from "@/redux/features/casestudy/caseStudySlice";
import { get_brands } from "@/redux/features/brands/brandSlices";
import { get_services } from "@/redux/features/services/servicesSlice";
import { get_location } from "@/redux/features/locations/locationSlice";
import { get_projects } from "@/redux/features/projects/projectSlice";
import { get_awards } from "@/redux/features/awards/awardSlice";
import { get_blogs, get_featured_blog } from "@/redux/features/blogs/blogSlice";
import { get_careers } from "@/redux/features/careers/careerSlice";
import styles from "@/layouts/layout.module.css";

export default function Header() {
  const dispatch = useAppDispatch();
  const currentRoute = usePathname();

  function classNames(...classes: any) {
    return classes.filter(Boolean).join(" ");
  }

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const portfolio_menu = [
    {
      name: "Projects",
      href: "/portfolio/projects",
    },
    {
      name: "Clients",
      href: "/portfolio/clients",
    },
    {
      name: "Awards",
      href: "/portfolio/awards",
    },
  ];

  useEffect(() => {
    dispatch(get_casestudy({}));
    dispatch(get_projects({}));
    dispatch(get_brands());
    dispatch(get_services());
    dispatch(get_location());
    dispatch(get_awards());
    dispatch(get_blogs({}));
    dispatch(get_careers({}));
    dispatch(get_featured_casestudy());
    dispatch(get_featured_blog());
  }, []);
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-[#000]">
      {/* <RouterLoader /> */}
      <ToastContainer />
      <div className={styles.containerr + " " + "container mx-auto py-3 px-4"}>
        <div className="flex justify-between items-center w-full">
          <div>
            <Link href={"/"}>
              <Image
                src="/logo/logo.png"
                className="object-contain "
                alt="logo"
                width={76}
                height={76}
              />
            </Link>
          </div>

          <div>
            <nav
              className="flex items-center justify-between container mx-auto py-0 lg:py-3"
              aria-label="Global"
            >
              <div className="flex lg:flex-2 ">
                <div className="hidden lg:flex lg:gap-x-12 font-normal items-center">
                  <Link
                    href="/about-us"
                    className={` ${
                      currentRoute === "/about-us" ||
                      currentRoute.includes("/about-us")
                        ? "text-[var(--gold-primary)]"
                        : "text-gray-900"
                    } text-base leading-6 hover:text-[var(--gold-primary)]`}
                  >
                    About Us
                  </Link>

                  <Link
                    href="/services"
                    className={` ${
                      currentRoute === "/services" ||
                      currentRoute.includes("/services")
                        ? "text-[var(--gold-primary)]"
                        : "text-gray-900"
                    } text-base leading-6 hover:text-[var(--gold-primary)]`}
                  >
                    Services
                  </Link>

                  <Menu as="div" className="relative inline-block text-left">
                    {({ open }) => (
                      <>
                        <div>
                          <Menu.Button
                            className={` ${
                              currentRoute.includes("/portfolio")
                                ? "text-[var(--gold-primary)]"
                                : "text-gray-900"
                            } text-base items-center leading-6 hover:text-[var(--gold-primary)]  flex`}
                          >
                            Portfolio
                          </Menu.Button>
                        </div>
                        <Transition
                          as={Fragment}
                          enter="transition ease-out duration-100"
                          enterFrom="transform opacity-0 scale-95"
                          enterTo="transform opacity-100 scale-100"
                          leave="transition ease-in duration-75"
                          leaveFrom="transform opacity-100 scale-100"
                          leaveTo="transform opacity-0 scale-95"
                        >
                          <Menu.Items className="absolute left-0 mt-2 w-32 origin-top-left bg-[var(--bg-black)] shadow-lg focus:outline-none">
                            {portfolio_menu?.map((item: any, index: number) => (
                              <Menu.Item key={index}>
                                {({ active }) => (
                                  <Link
                                    href={item.href}
                                    className={`${
                                      active ||
                                      currentRoute.includes(
                                        item.name.toLowerCase()
                                      )
                                        ? "text-[var(--gold-primary)]"
                                        : "text-[#fff]"
                                    }  group flex w-full justify-center items-center px-2 py-3 text-base hover:text-[var(--gold-primary)] font-normal transition ease-in-out delay-100`}
                                  >
                                    {item.name}
                                  </Link>
                                )}
                              </Menu.Item>
                            ))}
                          </Menu.Items>
                        </Transition>
                      </>
                    )}
                  </Menu>

                  <Link
                    href="/case-studies"
                    className={` ${
                      currentRoute === "/case-studies" ||
                      currentRoute.includes("/case-studies")
                        ? "text-[var(--gold-primary)]"
                        : "text-gray-900"
                    } text-base leading-6 hover:text-[var(--gold-primary)]`}
                  >
                    Case Study
                  </Link>

                  <Link
                    href="/blogs?page=1"
                    className={` ${
                      currentRoute === "/blogs?page=1" ||
                      currentRoute.includes("/blogs")
                        ? "text-[var(--gold-primary)]"
                        : "text-gray-900"
                    } text-base leading-6 hover:text-[var(--gold-primary)]`}
                  >
                    Blog
                  </Link>

                  <Link
                    href="/contact"
                    className={` ${
                      currentRoute === "/contact"
                        ? "text-grey-primary"
                        : "text-text-black"
                    } text-base font-medium transition ease-in-out delay-150 leading-6 hover:text-[#fff] bg-gold-primary h-11 w-40 flex justify-center items-center rounded-[28px] hover:shadow-md hover:shadow-grey-primary `}
                  >
                    Get in Touch
                  </Link>
                </div>
              </div>
            </nav>
          </div>
          <div className="flex lg:hidden">
            <button
              type="button"
              className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-[#fff]"
              onClick={() => setMobileMenuOpen(true)}
            >
              <span className="sr-only">Open main menu</span>
              <Bars3Icon className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
      <Dialog
        as="div"
        className="lg:hidden"
        open={mobileMenuOpen}
        onClose={setMobileMenuOpen}
      >
        <div className="fixed inset-0 z-50" />
        <Dialog.Panel className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-[#111] px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10">
          <div className="flex items-center justify-between">
            <div></div>
            <button
              type="button"
              className="-m-2.5 rounded-md p-2.5 text-gray-700"
              onClick={() => setMobileMenuOpen(false)}
            >
              <span className="sr-only">Close menu</span>
              <XMarkIcon className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
          <div className="mt-16 flow-root">
            <div className="-my-6 divide-y divide-gray-500/10">
              <div className="space-y-2 py-6">
                <a
                  href="/about-us"
                  className={`${
                    currentRoute === "/about-us" ||
                    currentRoute.includes("/about-us")
                      ? "text-[var(--gold-primary)]"
                      : "text-gray-900"
                  } -mx-3 block rounded-lg px-3 py-2 text-base leading-7 hover:text-[var(--gold-primary)] `}
                >
                  About Us
                </a>

                <a
                  href="/services"
                  className={`${
                    currentRoute === "/services" ||
                    currentRoute.includes("/services")
                      ? "text-[var(--gold-primary)]"
                      : "text-gray-900"
                  } -mx-3 block rounded-lg px-3 py-2 text-base leading-7 hover:text-[var(--gold-primary)]`}
                >
                  Services
                </a>

                <Disclosure as="div" className="-mx-3">
                  {({ open }) => (
                    <>
                      <Disclosure.Button
                        className={` ${
                          currentRoute.includes("/portfolio")
                            ? "text-[var(--gold-primary)]"
                            : "text-gray-900"
                        } flex w-full items-center justify-between rounded-lg py-2 pl-3 pr-3.5 text-base leading-7 hover:bg-gray-50`}
                      >
                        {/* <Disclosure.Button className='flex w-full items-center justify-between rounded-lg py-2 pl-3 pr-3.5 text-base leading-7 text-gray-900 hover:bg-gray-50'> */}
                        Portfolio
                        <ChevronDownIcon
                          className={classNames(
                            open ? "rotate-180" : "",
                            "h-5 w-5 flex-none"
                          )}
                          aria-hidden="true"
                        />
                      </Disclosure.Button>
                      <Disclosure.Panel className="mt-2 space-y-2">
                        {portfolio_menu?.map((item) => (
                          <Disclosure.Button
                            key={item.name}
                            as="a"
                            href={item.href}
                            className={` ${
                              currentRoute.includes(item.name.toLowerCase())
                                ? "text-[var(--gold-primary)]"
                                : "text-gray-900"
                            } block rounded-lg py-2 pl-6 pr-3 text-sm leading-7 hover:bg-gray-50`}
                          >
                            {item.name}
                          </Disclosure.Button>
                        ))}
                      </Disclosure.Panel>
                    </>
                  )}
                </Disclosure>

                <a
                  href="/case-studies"
                  className={`${
                    currentRoute === "/case-studies" ||
                    currentRoute.includes("/case-studies")
                      ? "text-[var(--gold-primary)]"
                      : "text-gray-900"
                  } -mx-3 block rounded-lg px-3 py-2 text-base leading-7 text-gray-900 hover:bg-gray-50`}
                >
                  Case Study
                </a>

                <a
                  href="/blogs?page=1"
                  className={`${
                    currentRoute === "/blogs?page=1" ||
                    currentRoute?.includes("/blogs")
                      ? "text-[var(--gold-primary)]"
                      : "text-gray-900"
                  } -mx-3 block rounded-lg px-3 py-2 text-base leading-7 text-gray-900 hover:bg-gray-50`}
                >
                  Blog
                </a>

                <a
                  href="/contact"
                  className={`${
                    currentRoute === "/contact"
                      ? "text-[var(--gold-primary)]"
                      : "text-gray-900"
                  } -mx-3 block rounded-lg px-3 py-2 text-base leading-7 text-gray-900 hover:bg-gray-50`}
                >
                  Get in Touch
                </a>
              </div>
            </div>
          </div>
        </Dialog.Panel>
      </Dialog>
    </header>
  );
}
