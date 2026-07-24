"use client";
import Cookies from "js-cookie";
import { useEffect, useState } from "react";

const CookieConsent: React.FC = () => {
  const [showBanner, setShowBanner] = useState<boolean>(false);

  useEffect(() => {
    const consent = Cookies.get("cookieConsent");
    if (!consent) {
      setShowBanner(true);
    }
  }, []);

  const handleAccept = () => {
    Cookies.set("cookieConsent", "accepted", { expires: 365 }); //data to be stored here
    setShowBanner(false);
  };

  const handleReject = () => {
    Cookies.set("cookieConsent", "rejected", { expires: 365 });
    setShowBanner(false);
  };

  if (!showBanner) return null;

  return (
    <div style={bannerStyles}>
      <div style={contentStyles}>
        <p style={textStyles}>
          We use cookies to improve your experience on our site. You can{" "}
          <a href="/cookie-policy" style={linkStyles}>
            learn more
          </a>{" "}
          about how we use cookies.
        </p>
        <div style={buttonContainerStyles}>
          <button onClick={handleAccept} style={acceptButtonStyles}>
            Accept
          </button>
          <button onClick={handleReject} style={rejectButtonStyles}>
            Reject
          </button>
        </div>
      </div>
    </div>
  );
};

const bannerStyles: React.CSSProperties = {
  position: "fixed",
  bottom: 0,
  left: 0,
  width: "100%",
  backgroundColor: "#000",
  color: "#fff",
  borderTopRightRadius: 30,
  borderTopLeftRadius: 30,
  padding: "20px",
  textAlign: "center",
  zIndex: 1000,
  boxShadow: "0px -2px 10px rgba(0, 0, 0, 0.2)",
};

const contentStyles: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "10px",
};

const textStyles: React.CSSProperties = {
  margin: 0,
  fontSize: "16px",
};

const linkStyles: React.CSSProperties = {
  color: "#ffa500",
  textDecoration: "underline",
};

const buttonContainerStyles: React.CSSProperties = {
  display: "flex",
  gap: "10px",
  marginTop: "10px",
};

const acceptButtonStyles: React.CSSProperties = {
  backgroundColor: "#ffcb28",
  color: "#fff",
  padding: "10px 20px",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
  fontSize: "16px",
};

const rejectButtonStyles: React.CSSProperties = {
  backgroundColor: "#f44336",
  color: "#fff",
  padding: "10px 20px",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
  fontSize: "16px",
};

export default CookieConsent;
