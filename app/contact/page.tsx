"use client";
import ContactForm from "@/components/contact/ContactForm";
import ContactCard from "@/components/custom/ContactContainer";
import { LOCATIONPROPS } from "@/components/typings/page";
import GeneralLayout from "@/layouts/GeneralLayout";
import styles from "@/layouts/layout.module.css";
import { useAppSelector } from "@/redux/hooks";
import { CircularProgress } from "@mui/material";

export default function Page() {
  const locationState = useAppSelector((e) => e.location);

  return (
    <GeneralLayout title="About Us">
      <main>
        <section className="bg-[var(--bg-black)] min-h-[30vh] md:min-h-[40vh] py-6 flex items-center">
          <div
            className={styles.containerr + " " + "container mx-auto px-4 "}
            style={{
              paddingTop: 40,
            }}
          >
            {/* <h1 className="text-[#fff] text-[32px] sm:text-[40px] md:text-[52px] lg:text-[60px] w-[92%] lg:w-[80%] leading-none lg:leading-[60px] pb-0 mb-6 mt-[8rem] sm:mt-[8rem] md:-mt-[2rem] lg:mt-20 xl:mt-2">
              Let’s create{" "}
              <span
                className={`${newsreader.className} italic font-normal text-gold-primary `}
              >
                something remarkable
              </span>
            </h1> */}
            <h2 className="text-[70px] font-semibold  max-[642px]:text-[30px] max-[642px]:leading-normal  ">
              Let’s create something remarkable
            </h2>
          </div>
        </section>

        <section
          style={{
            marginTop: 60,
          }}
        >
          <div className={styles.containerr + " " + "container mx-auto px-4 "}>
            {locationState && locationState?.is_loading ? (
              <div className="flex justify-center">
                <CircularProgress style={{ color: "#ffcb28" }} />
              </div>
            ) : (
              locationState?.data?.length > 0 &&
              locationState?.data?.map((cur: LOCATIONPROPS, i: number) => (
                <ContactCard
                  key={i}
                  data={cur}
                  mapCenter={{
                    lat: +cur.lat,
                    lng: +cur.lng,
                  }}
                />
              ))
            )}
          </div>
        </section>

        <section>
          <div className={styles.containerr + " " + "container mx-auto px-4 "}>
            <ContactForm />
          </div>
        </section>
      </main>
    </GeneralLayout>
  );
}
