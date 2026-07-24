import client from "@/api/client";
import { get_location } from "@/redux/features/locations/locationSlice";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { MenuItem, TextField } from "@mui/material";
import { useReCaptcha } from "next-recaptcha-v3";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import CustomButton from "../general/CustomButton";
import { useIsMobile } from "../hooks/isMobileHook";
import ContactCheckBox from "./ContactCheckBox";
import countries from "./countries.json";

const ContactForm = () => {
  const mobile = useIsMobile();
  const [checkbox, setCheckbox] = useState<any>(false);
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    job_title: "",
    message: "",
    organization: "",
    services: [],
    brief: "",
    country: "",
  });
  const [loading, setLoading] = useState(false);
  const locationState = useAppSelector((e) => e.location);
  const dispatch = useAppDispatch();

  const loadLocation = async () => {
    dispatch(get_location());
  };

  useEffect(() => {
    loadLocation();
  }, []);

  const { executeRecaptcha } = useReCaptcha();
  const handleSubmit = async (e: any) => {
    e.preventDefault();

    // Generate ReCaptcha token
    const token = await executeRecaptcha("form_submit");

    if (token) {
      sendResponse();
    }

    // Attach generated token to your API requests and validate it on the server
  };

  const sendResponse = async () => {
    setLoading(true);
    if (checkbox) {
      try {
        const res = (await client.post("/leads/create", formData)).data;
        if (res) {
          toast.success("Form data sent successfully");
          setFormData({
            first_name: "",
            last_name: "",
            email: "",
            job_title: "",
            message: "",
            organization: "",
            services: [],
            brief: "",
            country: "",
          });
          setCheckbox(false);
        }
      } catch (error: any) {
        toast.error(error?.response?.data?.message);
      }
    } else {
      toast.error("Please agree to our policy and terms of use.");
    }
    setLoading(false);
  };
  return (
    <div
      className="flex w-full gap-[20px] text-[#000] justify-between py-[30px] md:py-[30px] mt-12 "
      style={{
        flexDirection: mobile ? "column" : "row",
      }}
    >
      <div
        style={{
          width: mobile ? "100%" : "40%",
        }}
      >
        <h1
          className="font-bold text-[32px] sm:text-[46px] md:text-[55px] "
          style={{
            marginBottom: 20,
            fontWeight: 400,
            lineHeight: 1.2,
          }}
        >
          General / Project Enquiries
        </h1>
      </div>

      <div
        style={{
          width: mobile ? "100%" : "60%",
          //   height: mobile ? 500 : "100%",
          height: "100%",
          display: "flex",
          gap: 10,
          flexDirection: "column",
          //   alignItems: "center",
        }}
      >
        <form
          onSubmit={() => {
            alert("");
          }}
        >
          <div
            style={{
              display: "flex",
              marginBottom: "4%",
              justifyContent: "space-between",
              width: "100%",
              gap: 4,
            }}
          >
            <div
              style={{
                width: mobile ? "100%" : "48%",
              }}
            >
              <TextField
                fullWidth
                label="First Name *"
                value={formData?.first_name}
                onChange={(e) => {
                  setFormData({
                    ...formData,
                    first_name: e.target.value,
                  });
                }}
              />
            </div>
            <div
              style={{
                width: mobile ? "100%" : "48%",
              }}
            >
              <TextField
                fullWidth
                label="Last Name *"
                value={formData?.last_name}
                onChange={(e) => {
                  setFormData({
                    ...formData,
                    last_name: e.target.value,
                  });
                }}
              />
            </div>
          </div>
          <div
            style={{
              display: "flex",
              marginBottom: "4%",
              justifyContent: "space-between",
              width: "100%",
              gap: 4,
            }}
          >
            <div
              style={{
                width: mobile ? "100%" : "48%",
              }}
            >
              <TextField
                fullWidth
                label="Job Title *"
                value={formData?.job_title}
                onChange={(e) => {
                  setFormData({
                    ...formData,
                    job_title: e.target.value,
                  });
                }}
              />
            </div>
            <div
              style={{
                width: mobile ? "100%" : "48%",
              }}
            >
              <TextField
                fullWidth
                label="Email *"
                value={formData?.email}
                onChange={(e) => {
                  setFormData({
                    ...formData,
                    email: e.target.value,
                  });
                }}
              />
            </div>
          </div>
          <div
            style={{
              display: "flex",
              marginBottom: "4%",
              justifyContent: "space-between",
              width: "100%",
              gap: 4,
            }}
          >
            <div
              style={{
                width: mobile ? "100%" : "48%",
              }}
            >
              <TextField
                fullWidth
                label="Organization *"
                value={formData?.organization}
                onChange={(e) => {
                  setFormData({
                    ...formData,
                    organization: e.target.value,
                  });
                }}
              />
            </div>
            <div
              style={{
                width: mobile ? "100%" : "48%",
              }}
            >
              <TextField
                select
                fullWidth
                label="Country *"
                value={formData?.country}
                onChange={(e) => {
                  setFormData({
                    ...formData,
                    country: e.target.value,
                  });
                }}
              >
                {countries.map((country: any) => (
                  <MenuItem key={country.code} value={country.name}>
                    {country.name}
                  </MenuItem>
                ))}
              </TextField>
            </div>
          </div>
        </form>
        <ContactCheckBox
          checked={formData.services}
          onChecked={(e: any) => {
            setFormData({
              ...formData,
              services: e,
            });
          }}
        />
        <div>
          <TextField
            fullWidth
            label="Short project brief  *"
            value={formData?.brief}
            onChange={(e) => {
              setFormData({
                ...formData,
                brief: e.target.value,
              });
            }}
            multiline
            rows={9}
          />
          <li className="flex items-center mb-5 mt-5">
            <input
              value={checkbox}
              onChange={() => {
                setCheckbox(!checkbox);
              }}
              style={{
                width: 20,
                height: 20,
                borderRadius: "50%",
                border: "1px solid var(--grey-primary)",
                cursor: "pointer",
              }}
              type="checkbox"
              className="mr-2"
            />
            <label
              style={{
                fontSize: 16,
                fontWeight: 400,
              }}
            >
              {"Do you agree to our Privacy Policy and Terms of use?*"}
            </label>
          </li>

          <div className="flex  mt-5 mb-[9rem]">
            <CustomButton
              loading={loading}
              disabled={loading}
              onClick={(e: any) => {
                handleSubmit(e);
              }}
            >
              Submit
            </CustomButton>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;
