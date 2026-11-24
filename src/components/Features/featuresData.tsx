import { Feature } from "@/types/feature";

const featuresData: Feature[] = [
  {
    id: 1,
    image: "/images/cellAi/image1.png",
    title: "State of Charge & State of Health Estimation",
    paragraph:
      "Accurate battery monitoring is the cornerstone of safe and efficient energy systems.",
    points: [
      {
        title: "Kalman filter-based algorithms",
        description:
          "Developed in MATLAB/Simulink, our adaptive filtering techniques ensure high-accuracy SOC and SOH estimation under dynamic load profiles.",
      },
      {
        title: "Robust across chemistries",
        description: "Tuned for LFP, NMC, and other popular lithium-ion cells.",
      },
      {
        title: "Validated before hardware",
        description:
          "Simulated with MIL, SIL, PIL and HIL test cases; code generation is MISRA-C compliant.",
      },
    ],
  },
  {
    id: 2,
    image: "/images/cellAi/image2.png",
    title: "Model-Based BMS Architecture",
    paragraph:
      "A modular, scalable Battery Management System built on model-based development principles.",
    points: [
      {
        title: "Deployment-ready embedded C",
        description:
          "Application code supporting cell monitoring, protection, state estimation, and communication with other vehicle systems.",
      },
      {
        title: "ASIL-aware",
        description:
          "ASIL (Automotive Safety Integrity Level) compliance support for multiple cell chemistries and hardware, e.g. NXP, TI.",
      },
      {
        title: "One reusable platform",
        description:
          "Reusable across hardware (Renesas, NXP, TI…) and pack voltages (48V, 60V, 72V…).",
      },
    ],
  },
  {
    id: 3,
    image: "/images/cellAi/image3.png",
    title: "Battery Digital Twin",
    paragraph:
      "Combining electrochemical understanding with real-world data.",
    points: [
      {
        title: "Built on calendar and cycling aging datasets",
        description: "",
      },
      {
        title: "Predicts remaining useful life (RUL)",
        description: "",
      },
      {
        title: "Enables virtual validation and warranty analytics",
        description: "",
      },
    ],
  },
];

export default featuresData;


