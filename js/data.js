/* ============================================================
   EDIT THIS FILE to update the site. Everything on the page is
   generated from the object below.
   ============================================================ */
const P = {
  name: "Niki Natt",
  handle: "nikinatt",
  role: "Robotics and autonomy software engineer",
  location: "Arizona, USA",
  intro: "I build autonomy software for robots and drones: navigation, perception, and the systems that connect them to flight and drive hardware.",
  about: [
    "I work on autonomy for robots and drones, from ROS navigation and SLAM to connecting companion computers to flight controllers over MAVLink. Recent work includes an autonomous drone at Axon's New Ventures Labs and a navigation stack for a Leo Rover at ASU's HEART AI Lab.",
    "I also lead the programming and electrical teams on a FIRST Robotics Competition team, and I wrote and presented research on combining spatial models with PDDL-based task planning."
  ],
  email: "nikinatt27@gmail.com",
  openTo: "Open to robotics and autonomy software opportunities.",
  links: [
    { label: "GitHub", url: "https://github.com/nikinatt" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/niki-natt-42055635b/" }
  ],
  projects: [
    {
      slug: "autonomous-drone", title: "Autonomous drone, Axon New Ventures Labs", year: "2026", status: "completed",
      summary: "Worked with a team to design, build and program an autonomous drone for real-world defense applications.",
      highlights: [
        "Integrated a Pixhawk flight controller with a Jetson Orin Nano companion computer over MAVLink",
        "Implemented the ROS-based software architecture for autonomous navigation",
        "Built a vision-processing web app that ingests floor models, generates spatial representations, and simulates autonomous path planning",
        "Wrote a real-time automated testing dashboard in Rust for telemetry monitoring"
      ],
      tags: ["ROS", "MAVLink", "Pixhawk", "Jetson Orin Nano", "Rust"],
      links: []
    },
    {
      slug: "leo-rover-nav", title: "Leo Rover navigation and PDDL planning research", year: "2025", status: "completed",
      summary: "Navigation and drive subsystems for a Leo Rover at ASU's HEART AI Lab, plus a research paper on adaptive planning.",
      highlights: [
        "Built navigation and drive subsystems in ROS with C++, tested in Gazebo simulation",
        "Integrated Arducam cameras, a Raspberry Pi 5 and LiDAR for SLAM mapping, perception and localization",
        "Wrote “Integrating Spatial Models and PDDL-Based Planning for Adaptive Robotic Navigation” and presented it at the Southwest Robotics Symposium (45% acceptance rate)"
      ],
      tags: ["ROS", "C++", "Gazebo", "SLAM", "LiDAR", "PDDL"],
      links: []
    },
    {
      slug: "frc-robot", title: "FRC competition robots, Sabercat Robotics", year: "2023 to now", status: "in progress",
      summary: "Competition robots for the FIRST Robotics Competition, as team captain and lead for electrical and programming.",
      highlights: [
        "Led 20+ students in designing, building and programming the robots; qualified for the World Championship in 2024 and 2025",
        "Wrote Java subsystems and autonomous routines with WPILib, using PID control, feedforward and sensor feedback",
        "Set up PhotonVision on an Orange Pi for AprilTag vision, localization and field-relative positioning",
        "Led the robot wiring: CAN network, sensors and power distribution"
      ],
      tags: ["Java", "WPILib", "PhotonVision", "AprilTags", "PID", "CAN"],
      links: []
    },
    {
      slug: "picture-aac", title: "Picture-Based AAC app", year: "2026", status: "completed",
      summary: "An AI-powered communication app for nonverbal children, built with occupational therapists at the Southwest Autism Research and Resource Center (SARRC).",
      highlights: [
        "Combines picture-based communication with machine learning models that analyze interaction data and generate personalized interfaces",
        "Piloted in a school setting with Scottsdale Unified School District's Special Education Services"
      ],
      tags: ["machine learning", "AAC", "accessibility"],
      links: []
    }
  ],
  skills: [
    { group: "languages", items: ["Python", "Java", "C++", "Rust", "HTML"] },
    { group: "robotics", items: ["ROS 1", "ROS 2", "SLAM", "PID control", "feedforward control", "AprilTags", "PhotonVision", "MAVLink", "QGroundControl", "PDDL planning"] },
    { group: "hardware", items: ["NVIDIA Jetson Orin Nano", "Orange Pi", "Raspberry Pi", "Pixhawk", "LiDAR", "Arducam", "sensor integration"] },
    { group: "tooling", items: ["Git and GitHub", "Linux", "Bash", "Gazebo", "RViz", "WPILib", "PathPlanner", "VS Code", "SolidWorks"] }
  ],
  log: [
    { when: "Starts Jan 2027", role: "Software Engineering Intern", org: "Spektreworks",
      points: ["Autonomous drone software for aerospace applications.", "Computer vision and perception algorithms for dynamic environments."] },
    { when: "June to July 2026", role: "Robotics Intern", org: "Axon Enterprises, New Ventures Labs",
      points: ["Built and programmed an autonomous drone with a small team; details under projects."] },
    { when: "June to Dec 2025", role: "Robotics Intern", org: "HEART AI Lab, Arizona State University",
      points: ["Navigation, SLAM and drive software for a Leo Rover.", "Research paper presented at the Southwest Robotics Symposium."] },
    { when: "Aug 2023 to now", role: "Team Captain, Electrical and Programming Lead", org: "Sabercat Robotics",
      points: ["Lead a 20+ student FIRST Robotics Competition team; mentor teammates in programming and electrical."] },
    { when: "Aug 2023 to now", role: "President", org: "Math Club",
      points: ["Lead a 30+ student team for the National Math League and the American Mathematics Competitions (AMC).", "Tutor peers across math levels."] },
    { when: "Education", role: "Advanced coursework", org: "AP and college level",
      points: ["AP Computer Science A, AP Physics 1 and 2, AP Calculus BC.", "Calculus 3 / Differential Equations Honors and Elementary Linear Algebra."] }
  ]
};
/* ============================ end of editable block ============================ */
