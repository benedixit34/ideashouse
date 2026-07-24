"use client";
import "../app/globals.css";
import Header from "../components/general/Header";
import Footer from "../components/general/Footer";
import Head from "next/head";
import { CircularProgress, Typography } from "@mui/material";
import dynamic from "next/dynamic";
import Navbar from "@/components/general/HederTwo";
import { useState } from "react";
import ScrollToTop from "@/app/lib/ScrollToTop";
import FooterTwo from "@/components/general/FooterTwo";
import { useIsMobile } from "@/components/hooks/isMobileHook";
const AnimatedCursor = dynamic(() => import("react-animated-cursor"), {
  ssr: false,
});

export default function GeneralLayout({
  children,
  title,
  image,
  description,
  loading,
}: {
  children: React.ReactNode;
  title?: string;
  image?: string;
  description?: string;
  loading?: boolean;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const isMobile = useIsMobile();
  return (
    <main>
      <Head>
        <meta
          property="og:title"
          content={title ? `${title}` : "Ideas House Africa"}
        />
        <meta property="og:image" content={image || "../app/icon.ico"} />
        <meta name="twitter:image" content={image || "../app/icon.ico"} />
        <meta name="theme-color" content="#000" />
        <link rel="shortcut icon" href="../app/icon.ico" />
        <link rel="icon" href="../app/icon.ico" sizes="any" />
        <meta
          name="description"
          content={
            description || "This is the official portal of Ideas House Africa."
          }
        />
        <meta property="og:description" content={description || "any"} />
        <meta property="og:image:alt" content="Ideas House Africa" />
        <meta property="twitter:image:alt" content="Ideas House Africa" />
      </Head>
      {/* <Header /> */}
      <Navbar isOpen={isOpen} setIsOpen={setIsOpen} /> <ScrollToTop />
      {loading && (
        <div
          style={{
            display: "flex",
            height: "100vh",
            width: "100vw",
            background: "#fffa",
            alignItems: "center",
            justifyContent: "center",
            position: "fixed",
            top: 0,
            zIndex: 2000,
            flexDirection: "column",
          }}
        >
          <CircularProgress style={{ color: "blue" }} />

          <Typography variant="h5" fontWeight={500} mt={3}>
            Loading
          </Typography>
        </div>
      )}
      {!isMobile && ( // Conditionally render AnimatedCursor based on isMobile
        <AnimatedCursor
          innerSize={12}
          outerSize={15}
          color="255, 203, 40"
          outerAlpha={0.2}
          innerScale={0.7}
          outerScale={4}
          showSystemCursor={true}
          clickables={[
            "a",
            'input[type="text"]',
            'input[type="email"]',
            'input[type="number"]',
            'input[type="submit"]',
            'input[type="image"]',
            "label[for]",
            "select",
            "textarea",
            "button",
            ".link",
          ]}
        />
      )}
      <div>{children}</div>
      {/* <Footer /> */}
      <FooterTwo />
    </main>
  );
}
