"use client";

import ImageGallery from "@/components/general/ImageGallery";
import ProjectSurvery from "@/components/general/ProjectSurvery";
import { useIsMobile } from "@/components/hooks/isMobileHook";
import GeneralLayout from "@/layouts/GeneralLayout";
import React from "react";
import { ProjectImage, ProjectProps } from "../typings/page";
import styles from "@/layouts/layout.module.css";

interface ProjectData {
  id: number;
  project_id: number;
  data_name: string;
  data_value: string;
  created_at: string;
  updated_at: string;
}
interface ProjectResponse {
  project: ProjectProps;
  project_data: ProjectData[];
  project_images: ProjectImage[];
}

export default function ProjectInfo({
  project: { thumb_image, description, name, brand },
  project_data,
  project_images,
}: ProjectResponse) {
  const mobile = useIsMobile();

  return (
    <GeneralLayout title="Projects">
      <main>
        <header
          className="relative bg-cover bg-center min-h-[60vh] md:min-h-[80vh] flex items-center p-4 md:p-16"
          style={{
            backgroundImage: `url(${thumb_image})`,
          }}
        >
          <div
            style={{
              background: "#000",
              height: "100%",
            }}
            className="absolute inset-0 bg-black opacity-70"
          ></div>

          <div
            className={styles.containerr + " " + "relative z-10 pt-24 sm:pt-1"}
          >
            <p className="text-[14px] sm:text-[25px]">{brand.name}</p>
            <h1
              style={{
                marginTop: 15,
              }}
              className="text-white text-[32px] sm:text-[48px] md:text-7xl font-bold"
            >
              {name}
            </h1>
          </div>
        </header>

        <section
          className="mt-[5%] min-h-[70vh] flex items-center "
          style={{
            color: "#000",
            padding: mobile ? "15px" : "0px 15vw",
            flexDirection: "column",
          }}
        >
          <div className={styles.containerr}>
            {description && (
              <p
                style={{
                  fontSize: 20,
                  fontWeight: 400,
                  color: "#222",
                }}
                dangerouslySetInnerHTML={{
                  __html: description,
                }}
              />
            )}

            <div
              style={{
                width: mobile ? "100%" : "100%",
                display: "flex",
                flexDirection: mobile ? "row" : "row",
                //   flexWrap: "wrap",
                justifyContent: "space-between",
                marginTop: 50,
                flexWrap: "wrap",
                gap: 10,
                marginBottom: 50,
              }}
            >
              {project_data?.length > 0 &&
                project_data?.map((cur: ProjectData, i: number) => (
                  <ProjectSurvery
                    {...cur}
                    key={i}
                    background={i === 1 ? "#F5F5F5" : "#FFCB2814"}
                    borderColor={i === 1 ? "#A6A29D" : "#FFCB28"}
                  />
                ))}
            </div>
          </div>
        </section>
        <section>
          <div>
            {project_images?.length > 0 && (
              <ImageGallery data={project_images} />
            )}
          </div>
        </section>
      </main>
    </GeneralLayout>
  );
}
