import { FaDocker, FaPython,FaSnowflake } from "react-icons/fa";
import {
  SiDbt,
  SiMinio,
  SiApacheairflow,
  SiApachekafka,
  SiApache,
} from "react-icons/si";
import MatrixBackground from "../MatrixBackground";
// import {
//   SiFastapi,
//   SiMongodb,
//   SiChartdotjs,
//   SiApachekafka,
//   SiVite,
// } from "react-icons/si";
import { RevealOnScroll } from "../RevealOnScroll";
import { CustomCursor } from "../CustomCursor";
// import MockoonIcon from "../Mockoon";
// import { SiApache } from "react-icons/si";
import { Footer } from "./Footer";
// import { GiJesterHat } from "react-icons/gi";
import "../shadow.css";
export const Project = () => {
  const project = {
    //   id: 1,
    //   title: "Real-Time E-Commerce Data Pipeline",
    //   description:
    //     "This project implements a real-time e-commerce data pipeline using Python, Kafka, MongoDB, and Docker. Two data sources are used: Mockoon (simulating API responses for products and orders) and Faker (generating synthetic customer and transaction data). A Python Kafka producer streams these events into Kafka, while a single Kafka consumer stores the data into MongoDB. For visualization, a frontend dashboard built with Chart.js directly consumes the APIs, enabling real-time monitoring of e-commerce activity.",
    //   skills: [
    //     "Docker",
    //     "Python",
    //     "Kafka",
    //     "FastAPI",
    //     "MongoDB",
    //     "Chart.js",
    //     "Mockoon",
    //     "Zookeper",
    //     "Faker",
    //     "Vite"
    //   ],
    //   link: "https://github.com/amineelgardoum-rgb/transactions_e_commerce_pipeline",
    //   video_link:"https://drive.google.com/file/d/1aD8YUlaBqW2L5nBYS-CjFNzpEiMtSNm4/view?usp=drive_link",
    //   image: "/images/real_time_e_commerce.png",
    // };

    // const skillInfo = {
    //   docker: {
    //     icon: <FaDocker />,
    //     color: "text-white",
    //     hoverColor: "hover:text-blue-600",
    //     glow: "hover:[filter:drop-shadow(0_0_5px_blue)_drop-shadow(0_0_10px_blue)_drop-shadow(0_0_15px_blue)]",
    //   },
    //   fastapi: {
    //     icon: <SiFastapi />,
    //     color: "text-white",
    //     hoverColor: "hover:text-green-600",
    //     glow: "hover:[filter:drop-shadow(0_0_5px_green)_drop-shadow(0_0_10px_green)_drop-shadow(0_0_15px_green)]",
    //   },
    //   mongodb: {
    //     icon: <SiMongodb />,
    //     color: "text-white",
    //     hoverColor: "hover:text-green-700",
    //     glow: "hover:[filter:drop-shadow(0_0_5px_green)_drop-shadow(0_0_10px_green)_drop-shadow(0_0_15px_green)]",
    //   },
    //   kafka: {
    //     icon: <SiApachekafka />,
    //     color: "text-white",
    //     hoverColor: "hover:text-yellow-300",
    //     glow: "hover:[filter:drop-shadow(0_0_5px_yellow)_drop-shadow(0_0_10px_yellow)_drop-shadow(0_0_15px_yellow)]",
    //   },
    //   "chart.js": {
    //     icon: <SiChartdotjs />,
    //     color: "text-white",
    //     hoverColor: "hover:text-pink-700",
    //     glow: "hover:[filter:drop-shadow(0_0_5px_pink)_drop-shadow(0_0_10px_pink)_drop-shadow(0_0_15px_pink)]",
    //   },
    //   python: {
    //     icon: <FaPython />,
    //     color: "text-white",
    //     hoverColor: "hover:text-yellow-400",
    //     glow: "hover:[filter:drop-shadow(0_0_5px_yellow)_drop-shadow(0_0_10px_yellow)_drop-shadow(0_0_15px_yellow)]",
    //   },
    //   mockoon: {
    //     icon: <MockoonIcon />,
    //     color: "text-white",
    //     hoverColor: "hover:text-black",
    //     glow: "hover:[filter:drop-shadow(0_0_5px_white)_drop-shadow(0_0_10px_white)_drop-shadow(0_0_15px_white)]",
    //   },
    //   zookeper: {
    //     icon: <SiApache />,
    //     color: "text-white",
    //     hoverColor: "hover:text-green-600",
    //     glow: "hover:[filter:drop-shadow(0_0_5px_green)_drop-shadow(0_0_10px_green)_drop-shadow(0_0_15px_green)]",
    //   },
    //   faker: {
    //     icon: <GiJesterHat />,
    //     color: "text-white",
    //     hoverColor: "hover:text-red-700",
    //     glow: "hover:[filter:drop-shadow(0_0_5px_red)_drop-shadow(0_0_10px_red)_drop-shadow(0_0_15px_red)]",
    //   },
    //   vite:{
    //     icon:<SiVite />,
    //     color:"text-white",
    //     hoverColor:"hover:text-violet-600",
    //     glow:"hover:[filter:drop-shadow(0_0_5px_pink)_drop-shadow(0_0_10px_pink)_drop-shadow(0_0_15px_pink)]"
    //   }
    id: 1,
    title: "Stocks real time data pipeline.",
    description:
      "This data pipeline is designed to stream real-time financial market data from Finnhub and move it through a scalable, fault-tolerant architecture. Apache Kafka acts as the backbone that decouples data ingestion from processing, ensuring that high-volume streams are handled smoothly without bottlenecks. The raw data is first stored in MinIO as the Bronze layer, preserving every record for audit and replay. From there, Airflow orchestrates the transformation workflows, while dbt structures and cleans the data into Silver and Gold layers inside Snowflake. Each technology in the stack plays a specific role—Kafka ensures reliability, MinIO guarantees persistence, Airflow handles scheduling and retries, dbt maintains data quality, and Snowflake provides elastic compute and storage. The result is a production-ready, cloud-native system capable of powering analytics, dashboards, and future real-time insights.",
    skills: [
      "Docker",
      "airflow",
      "minio",
      "snowflake",
      "kafka",
      "zookeeper",
      "dbt",
    ],
    video_link: "#",
    image: "/images/stocks.png",
  };
  const skillInfo = {
    docker: {
      icon: <FaDocker />,
      color: "text-white",
      hoverColor: "hover:text-blue-500",
      glow:
        "hover:[filter:drop-shadow(0_0_5px_blue)_drop-shadow(0_0_10px_blue)_drop-shadow(0_0_15px_blue)]",
    },
    airflow: {
      icon: <SiApacheairflow />,
      color: "text-white",
      hoverColor: "hover:text-blue-600",
      glow:
        "hover:[filter:drop-shadow(0_0_5px_blue)_drop-shadow(0_0_10px_blue)_drop-shadow(0_0_15px_blue)]",
    },
    snowflake: {
      icon: <FaSnowflake />,
      color: "text-white",
      hoverColor: "hover:text-blue-200",
      glow
        :"hover:[filter:drop-shadow(0_0_5px_blue)_drop-shadow(0_0_10px_blue)_drop-shadow(0_0_20px_blue)]",
    },
    dbt: {
      icon: <SiDbt />,
      color: "text-white",
      hoverColor: "hover:text-orange-600",
      glow:
        "hover:[filter:drop-shadow(0_0_5px_orange)_drop-shadow(0_0_10px_orange)_drop-shadow(0_0_20px_orange)]",
    },
    minio: {
      icon: <SiMinio />,
      color: "text-white",
      hoverColor: "hover:text-pink-600",
      glow:
        "hover:[filter:drop-shadow(0_0_5px_pink)_drop-shadow(0_0_10px_pink)_drop-shadow(0_0_20px_pink)]",
    },
    kafka: {
      icon: <SiApachekafka />,
      color: "text-white",
      hoverColor: "hover:text-yellow-600",
      glow:
        "hover:[filter:drop-shadow(0_0_5px_yellow)_drop-shadow(0_0_10px_yellow)_drop-shadow(0_0_15px_yellow)]",
    },
    zookeeper: {
      icon:<SiApache /> ,
      color: "text-white",
      hoverColor: "hover:text-green-300",
      glow:
        "hover:[filter:drop-shadow(0_0_5px_green)_drop-shadow(0_0_10px_green)_drop-shadow(0_0_15px_green)]",
    },
    
  };

  const getSkillInfo = (skill) =>
    skillInfo[skill.toLowerCase()] || {
      icon: <FaPython />,
      color: "text-gray-400",
      hoverColor: "text-white",
    };

  return (
    <>
      <MatrixBackground />
      <CustomCursor />
      <section
        id="project"
        className="flex min-h-screen items-center justify-center mb-5 bg-black text-green-300 px-6 py-20"
      >
        <div className="max-w-5xl text-center">
          {/* Title */}
          <RevealOnScroll>
            <h1 className="text-5xl md:text-6xl p-6 font-bold mb-10 bg-gradient-to-r from-green-400 to-green-200 bg-clip-text text-transparent font-mono ">
              {project.title}
            </h1>
          </RevealOnScroll>

          {/* Image */}
          <RevealOnScroll>
            <img
              src={project.image}
              alt={project.title}
              className="mx-auto rounded-2xl object-fit hover:scale-105 shadow  transition-all duration-300 mb-20"
            />
          </RevealOnScroll>

          {/* Description */}
          <RevealOnScroll>
            <p className="text-lg md:text-xl text-gray-200 leading-relaxed mb-20 max-w-3xl mx-auto">
              {project.description}
            </p>
          </RevealOnScroll>

          {/* Skills */}
          <RevealOnScroll>
            <div className="flex flex-wrap justify-center gap-8 mb-30">
              {project.skills.map((skill) => {
                const { icon, color, hoverColor, glow } = getSkillInfo(skill);
                return (
                  <div
                    key={skill}
                    className={`text-5xl cursor-none transition-transform transition-color duration-500 hover:scale-125 ${color} ${hoverColor} ${glow} hover:-translate-y-1`}
                    title={skill}
                  >
                    {icon}
                  </div>
                );
              })}
            </div>
          </RevealOnScroll>

          {/* Link */}
          <RevealOnScroll>
            <a
              href={project.video_link}
              target="_blank"
              rel="noopener noreferrer"
              className=" group inline-block cursor-none bg-transparent hover:bg-green-500/100 hover:[filter:drop-shadow(0_0_5px_green)_drop-shadow(0_0_10px_green)_drop-shadow(0_0_15px_green)] border border-green-500/100  hover:text-black px-8 py-4 text-lg font-semibold rounded-xl  hover:border-green-200   hover:border hover:border-green-500/100  hover:scale-105 hover:-translate-y-1 m-10 transition-all duration-500 "
            >
              View Tutorial video{" "}
              <span className="group-hover:translate-x-2 inline-block transition-all  duration-500">
                {" "}
                →{" "}
              </span>
            </a>
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className=" group inline-block cursor-none hover:bg-transparent hover:text-green-200 px-8 py-4 text-lg font-semibold rounded-xl hover:border hover:border-green-200 hover:[filter:drop-shadow(0_0_5px_green)_drop-shadow(0_0_10px_green)_drop-shadow(0_0_15px_green)] bg-green-500 text-black hover:scale-105 hover:-translate-y-1 m-10 transition-all duration-500 "
            >
              View on GitHub{" "}
              <span className="group-hover:translate-x-2 inline-block transition-all duration-500">
                {" "}
                →{" "}
              </span>
            </a>
          </RevealOnScroll>
        </div>
      </section>
      <footer>
        <RevealOnScroll>
          <Footer />
        </RevealOnScroll>
      </footer>
    </>
  );
};
