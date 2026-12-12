/* ============================================================
   EDIT THIS BLOCK. Everything on the page is generated from it.
   All content below is SAMPLE content: replace every line,
   including the [bracketed] numbers, before you publish.
   ============================================================ */
const P = {
  name: "Your Name",
  handle: "yourname",
  role: "Robotics and software engineer",
  location: "City, Country",
  intro: "I build the software that makes robots useful: perception, planning, and the firmware underneath them.",
  about: [
    "Write two or three sentences about what you work on and what you care about in your engineering.",
    "Add one more about what you are looking for next, or what you are learning right now."
  ],
  email: "you@example.com",
  openTo: "Open to robotics software roles and well-defined side projects.",
  links: [
    { label: "GitHub", url: "https://github.com/yourname" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/yourname" }
  ],
  projects: [
    {
      slug: "rover-nav", title: "rover-nav: autonomous indoor rover", year: "2025", status: "shipped",
      summary: "A differential-drive rover that maps a building and navigates it without supervision.",
      highlights: [
        "ROS 2 and Nav2 on a Jetson, with a custom base controller on an STM32",
        "Fused wheel odometry, IMU and 2D lidar with an EKF; drift down from [X] cm to [Y] cm",
        "Ran [N] hours of unattended runs in simulation before hardware tests"
      ],
      tags: ["ROS 2", "C++", "Nav2", "SLAM", "STM32"],
      links: [{ label: "source", url: "https://github.com/yourname/rover-nav" }, { label: "demo video", url: "https://example.com" }]
    },
    {
      slug: "arm-planner", title: "arm-planner: pick-and-place motion planning", year: "2024", status: "shipped",
      summary: "Collision-aware motion planning for a 6-DOF arm sorting parts from a moving conveyor.",
      highlights: [
        "MoveIt 2 pipeline with a custom cost function for smoother joint trajectories",
        "Cycle time cut from [X] s to [Y] s per pick"
      ],
      tags: ["MoveIt 2", "C++", "Python", "Gazebo"],
      links: [{ label: "source", url: "https://github.com/yourname/arm-planner" }]
    },
    {
      slug: "motor-fw", title: "motor-fw: brushless motor controller firmware", year: "2024", status: "in progress",
      summary: "Field-oriented control firmware for a compact BLDC driver board, with a CAN interface for robot joints.",
      highlights: [
        "Current loop running at [N] kHz on a Cortex-M4",
        "Bench-tested torque control against a dynamometer"
      ],
      tags: ["C", "FOC", "CAN", "RTOS"],
      links: [{ label: "source", url: "https://github.com/yourname/motor-fw" }]
    },
    {
      slug: "fleet-dash", title: "fleet-dash: robot telemetry dashboard", year: "2023", status: "shipped",
      summary: "A web dashboard that streams live state, logs and battery data from a small fleet of robots.",
      highlights: [
        "WebSocket bridge from ROS 2 topics to the browser",
        "Used daily by [N] people to debug field runs"
      ],
      tags: ["TypeScript", "React", "WebSockets", "Docker"],
      links: [{ label: "source", url: "https://github.com/yourname/fleet-dash" }]
    }
  ],
  skills: [
    { group: "languages", items: ["C++", "Python", "C", "Rust", "TypeScript"] },
    { group: "robotics", items: ["ROS 2", "Nav2", "MoveIt 2", "SLAM", "Kalman filtering", "motion planning"] },
    { group: "embedded", items: ["STM32", "CAN", "I2C / SPI", "RTOS", "board bring-up"] },
    { group: "tooling", items: ["Linux", "Git", "Docker", "CI", "Gazebo", "Foxglove"] }
  ],
  log: [
    { when: "2023 to now", role: "Robotics Software Engineer", org: "Company Name",
      points: ["Describe one thing you shipped and what changed because of it.", "Describe one system you own end to end."] },
    { when: "2021 to 2023", role: "Software Engineer", org: "Company Name",
      points: ["Describe the work that moved you toward robotics."] },
    { when: "2017 to 2021", role: "B.S. in Mechatronics", org: "University Name",
      points: ["Capstone, lab, or team project worth naming."] }
  ]
};
/* ============================ end of editable block ============================ */
