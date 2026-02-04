// src/pages/data/products.js (or wherever you store your data)

// Make sure these paths match your actual folder structure
import singleeot from "../../../assets/single-eot-crane.png";
import eotImg from "../../../assets/eot-crane.jpg";
import jibImg from "../../../assets/jib-crane.png";
import wallImg from "../../../assets/wall-mounted.png";
import pillarImg from "../../../assets/pillarcrane.png";
import pillar360Img from "../../../assets/360-jibcrane.png";
import monorailImg from "../../../assets/mono-railcrane.png";
import gantryImg from "../../../assets/gantry crane.jpg";
import hoistImg from "../../../assets/electric wire rope.png";
import customImg from "../../../assets/grantry cranes.png";
import doubleeot from "../../../assets/double-eot.png";

export const products = [
  {
    id: 1,
    slug: "single-girder-eot", // Fixed slug to be URL friendly (no spaces)
    name: "Single EOT Cranes",
    short_description:
      "A lightweight and efficient overhead crane designed for smooth, reliable material handling.",
    full_description:
      "Our Single Girder EOT Cranes are engineered for efficient and economical lifting with high stability and minimal dead weight. The compact design ensures maximum hook height, easy installation, and smooth operation in medium to heavy-duty environments. Equipped with precision hoists, VFD drives, and robust safety systems.",
    capacity_label: "1 - 20 tons",
    image_url: singleeot,
    thumbnail_url: singleeot,
    keyFeatures: [
      "Lightweight design with high load efficiency",
      "Smooth & precise motion using VFD control",
      "Low headroom for maximum lifting height",
      "Energy-efficient motors",
      "Compatible with wire rope or chain hoists",
      "High-strength structural steel girder",
      "Low maintenance components",
      "Optional radio remote control",
      "Quiet, vibration-free operation",
      "Easy installation on existing structures"
    ],
    technicalSpecs: [
      "Span: 5m to 28m",
      "Lifting Height: up to 20m",
      "Crane Type: Top-running / Underslung",
      "Hoist Type: Wire rope / Chain hoist",
      "Control: Pendant / Radio Remote",
      "Travel Speed: Single / Dual / VFD variable",
      "Power Supply: 380V - 440V , 3-phase",
      "Working Duty: A3 to A7",
    ],
    applications: [
      "Manufacturing plants",
      "Warehouses",
      "Assembly stations",
      "Fabrication units",
      "Automobile industery",
      "Engineering workshop",
      "Light-to-medium lifting operations",
      "CNC & machine shop handling",
    ],
    safetyFeatures: [
      "Overload protection",
      "Emergency stop buttons",
      "Anti-collision device",
      "Adjustable limit switches",
      "Fail-safe electromagnetic brakes",
      "Thermal protection for motors",
      "Safe and enclosed wiring system"
    ],
  },
  {
    id: 2,
    slug: "750kva-diesel-generator",
    name: "750 kVA Diesel Generator",
    short_description: "High-capacity generator for large factories.",
    full_description:
      "High-capacity generator ideal for continuous power supply in heavy industrial and commercial plants.",
    capacity_label: "750 kVA",
    image_url: jibImg, // Placeholder based on your code
    thumbnail_url: jibImg,
    keyFeatures: [
      "Fuel-efficient engine",
      "Low noise operation",
      "Automatic voltage regulation",
      "Remote monitoring",
      "Overload protection",
      "Long-life alternator",
    ],
    technicalSpecs: [
      "Rated Output: 750 kVA",
      "Voltage: 415V, 3-Phase",
      "Frequency: 50 / 60 Hz",
      "Cooling: Water cooled",
      "Control: AMF / Auto Start",
    ],
    applications: [
      "Manufacturing units",
      "IT parks",
      "Hospitals",
      "Commercial complexes",
      "Data centers",
    ],
    safetyFeatures: [
      "Low oil pressure shutdown",
      "Automatic voltage regulation",
      "Emergency stop",
      "Overheat protection",
      "Circuit breaker protection"
    ],
  },
  {
    id: 3,
    slug: "gantry-crane",
    name: "Gantry & Goliath Cranes",
    short_description: "Robust gantry cranes for heavy loads.",
    full_description:
      "Rugged gantry and goliath cranes designed for outdoor yards, construction sites and shipyards.",
    capacity_label: "5T – 200T",
    image_url: gantryImg,
    thumbnail_url: gantryImg,
    keyFeatures: [
      "Outdoor duty design",
      "Weather-resistant components",
      "Smooth long-travel motion",
      "Custom span and height",
      "Anti-sway controls",
      "Remote / cabin operation",
    ],
    technicalSpecs: [
      "Span: 8m to 40m",
      "Lifting Height: up to 30m",
      "Duty: Medium to heavy",
      "Travel Speed: Customizable",
      "Power Supply: 380V / 440V",
    ],
    applications: [
      "Construction yards",
      "Shipyards",
      "Steel stockyards",
      "Container yards",
      "Infrastructure projects",
    ],
    safetyFeatures: [
      "Anti-collision system",
      "Overload protection",
      "Limit switches",
      "Emergency stop",
      "Weatherproof seals and coatings"
    ],
  },
  {
    id: 4,
    slug: "jib-crane",
    name: "Jib Cranes",
    short_description:
      "A Jib Crane is a compact lifting system designed for efficient material handling within a limited workspace.",
    full_description:
      "Jib Cranes are compact and flexible workstation lifting solutions that offer smooth rotational movement and precise load positioning. They are suitable for repetitive handling tasks in confined spaces and can be configured with manual or motorized slewing, electric chain or wire rope hoists, and various mounting options (wall, pillar, articulated).",
    capacity_label: "0.5T – 10T",
    image_url: jibImg,
    thumbnail_url: jibImg,
    keyFeatures: [
      "180°–360° smooth boom rotation",
      "Heavy-duty steel construction",
      "Compact, space-saving design",
      "Manual or motorized slewing",
      "Electric chain or wire rope hoist",
      "Pendant / wireless remote control",
      "Low maintenance",
      "Easy installation",
    ],
    technicalSpecs: [
      "Capacity: 0.5T – 10T",
      "Boom Length: 2m – 10m",
      "Rotation: 180° / 270° / 360°",
      "Lift Height: Up to 12m",
      "Mounting: Wall / Pillar / Articulated",
      "Hoist: Electric chain or wire rope",
      "Control: Pendant / Remote",
    ],
    applications: [
      "CNC loading",
      "Assembly workstations",
      "Welding/fabrication areas",
      "Maintenance shops",
      "Warehouse cells",
    ],
    safetyFeatures: [
      "Overload protection",
      "Emergency stop",
      "Upper/lower limit switches",
      "Fail-safe brake system",
      "Electrical safety compliance",
    ],
    types: [
      {
        id: "wall-mounted",
        slug: "wall-mounted-jib",
        name: "Wall-Mounted Jib Crane",
        overview:
          "A space-saving Jib Crane fixed to a wall or column for 180°–200° rotation. Ideal for tight workspaces where floor space is limited.",
        image_url: wallImg,
        keyFeatures: ["No floor space required", "Smooth rotation", "Easy retrofitting on existing walls"],
        technicalSpecs: ["Rotation: 180°–200°", "Capacity: 0.5T–5T", "Boom: 2–8m", "Hoist: Chain or wire rope"],
        applications: ["CNC stations", "Machine shops", "Packing areas"],
      },
      {
        id: "pillar-180",
        slug: "pillar-180-jib",
        name: "Pillar-Mounted Jib Crane (180°)",
        overview:
          "A floor-mounted crane supported by a single pillar. Provides controlled 180° rotation for repetitive workstation operations.",
        image_url: pillarImg,
        keyFeatures: ["Strong foundation-based design", "Partial rotation for targeted areas", "Heavy-duty construction"],
        technicalSpecs: ["Rotation: 180°", "Capacity: 0.5T–10T", "Boom: 2–10m"],
        applications: ["Fabrication units", "Inspection stations"],
      },
      {
        id: "pillar-360",
        slug: "pillar-360-jib",
        name: "Pillar-Mounted Jib Crane (360°)",
        overview:
          "A free-standing pillar crane offering full 360° rotation for complete circular workspace coverage.",
        image_url: pillar360Img,
        keyFeatures: ["Full rotation for maximum flexibility", "Best for large work areas", "Motorized slewing optional"],
        technicalSpecs: ["Rotation: 360°", "Capacity: 0.5T–10T", "Boom: 2–10m"],
        applications: ["Assembly lines", "Multi-station handling", "Fabrication shops"],
      },
    ],
  },
  {
    id: 5,
    slug: "hoist",
    name: "Electric Wire Rope Hoists",
    short_description: "High-performance hoists for precision lifting.",
    full_description:
      "Compact electric wire rope hoists suitable for new cranes or retro-fitting existing systems.",
    capacity_label: "0.5T – 20T",
    image_url: hoistImg,
    thumbnail_url: hoistImg,
    keyFeatures: [
      "Compact modular design",
      "Smooth lifting motion",
      "Overload limiter",
      "Easy maintenance access",
      "High efficiency motor",
      "Limit switches",
    ],
    technicalSpecs: [
      "Lift Height: up to 30m",
      "Speed: Single / dual speed",
      "Mounting: Fixed / trolley",
      "Control: Pendant / radio",
      "Protection: IP55 / IP65 options",
    ],
    applications: [
      "EOT cranes",
      "Monorails",
      "Workshops",
      "Maintenance operations",
    ],
    safetyFeatures: [
      "Overload limiter",
      "Upper and lower limit switches",
      "Emergency stop",
      "Phase failure protection",
      "Fail-safe braking system"
    ],
  },
  {
    id: 6,
    slug: "custom-crane",
    name: "Custom Industrial Cranes",
    short_description: "Tailored crane solutions for specialized needs.",
    full_description:
      "Every industrial operation has unique challenges. Our Custom Industrial Cranes are engineered specifically for your application.",
    capacity_label: "Custom designed",
    image_url: customImg,
    thumbnail_url: customImg,
    keyFeatures: [
      "Bespoke design process",
      "Load testing certification",
      "Operator training included",
      "3D modeling and simulation",
      "Turnkey installation",
      "Ongoing technical support",
    ],
    technicalSpecs: [
      "Fully customizable specifications",
      "Load analysis and optimization",
      "Site-specific engineering",
      "Integration with existing systems",
      "Custom control systems",
    ],
    applications: [
      "Nuclear facilities",
      "Aerospace manufacturing",
      "Special process industries",
      "Hazardous environments",
      "Cleanroom facilities",
      "Extreme temperature operations",
    ],
    safetyFeatures: [
      "Load monitoring and alarms",
      "Certified load testing",
      "Failsafe brakes",
      "Emergency stop",
      "Operator training included"
    ],
  },
  {
    id: 7,
    slug: "double-eot-crane",
    name: "Double Girder EOT Cranes",
    short_description:
      "Double Girder EOT Cranes for heavy-duty, continuous industrial lifting.",
    full_description:
      "Double Girder EOT Cranes are designed for heavy-duty, continuous industrial lifting where strength, stability, and performance are critical. With two robust girders and higher lifting height, they deliver maximum durability and consistent performance in demanding environments like steel plants, foundries, and large factories.",
    capacity_label: "5 - 200 tons",
    image_url: doubleeot,
    thumbnail_url: doubleeot,
    keyFeatures: [
      "High load capacity with superior stability",
      "Greater lifting height compared to single girder",
      "Suitable for heavy-duty, continuous operations",
      "Precision hoisting with VFD drives",
      "Strong, durable welded box girders",
      "Supports walkways, platforms, crab-type hoists",
      "Long service life with minimal maintenance",
      "Perfect for wide spans and high tonnage"
    ],
    technicalSpecs: [
      "Capacity: 5T – 200T (custom up to 500T)",
      "Span: 10m – 40m",
      "Lifting Height: Up to 30m",
      "Hoist Type: Crab-type wire rope hoist",
      "Duty Class: A5 – A7",
      "Control: Pendant / Remote / Cabin",
      "Power Supply: 380–440V, 3-Phase"
    ],
    applications: [
      "Steel plants",
      "Heavy fabrication units",
      "Power plants",
      "Paper & chemical industries",
      "Shipyards",
      "Assembly bays",
      "Large manufacturing facilities"
    ],
    safetyFeatures: [
      "Overload protection system",
      "Emergency stop",
      "Anti-collision system (optional)",
      "Rail clamps & buffers",
      "Upper/lower hoist limit switches",
      "Overheat & overspeed protection"
    ],
  },
  {
    id: 8,
    slug: "monorail-crane",
    name: "Monorail Cranes",
    short_description:
      "A Monorail Crane is a simple, efficient material-handling system designed to move loads along a fixed, linear beam.",
    full_description:
      "Monorail Cranes provide precise straight-track load movement along a fixed beam. They are ideal for point-to-point lifting, assembly lines, and compact production workflows.",
    capacity_label: "0.5T – 20T",
    image_url: monorailImg,
    thumbnail_url: monorailImg,
    keyFeatures: [
      "Straight-track load movement for precise handling",
      "Smooth trolley travel (manual or motorized)",
      "Space-efficient overhead design",
      "Lightweight structure with high load efficiency",
      "Compatible with electric chain or wire rope hoists",
      "Custom track layout (straight, curved, or switch points)",
      "Low installation and maintenance cost",
      "Pendant or wireless remote control options",
    ],
    technicalSpecs: [
      "Capacity: 0.5T – 20T",
      "Track Type: I-Beam / Fabricated beam / Curved sections",
      "Trolley: Manual / Motorized",
      "Hoist Type: Electric chain / Wire rope",
      "Travel Speed: Single / Dual / VFD",
      "Installation: Ceiling-mounted or suspended",
      "Control: Pendant switch / Radio remote",
      "Power: 380–440V, 3-Phase",
    ],
    applications: [
      "Production lines",
      "Assembly and inspection stations",
      "Painting and finishing shops",
      "Storage and warehouse aisles",
      "Machine loading/unloading",
      "Lightweight material movement",
    ],
    safetyFeatures: [
      "Overload protection",
      "Side stop buffers",
      "Emergency stop switch",
      "Anti-derailment trolley design",
      "Limit switches for travel & lifting",
      "Thermal protection for hoist motors",
    ],
  },
];