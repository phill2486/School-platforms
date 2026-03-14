export interface School {
  id: string;
  name: string;
  type: "nursery" | "primary" | "secondary";
  theme: "theme1" | "theme2" | "theme3" | "theme4" | "theme5";
  city: string;
  tagline: string;
  primaryColor: string;
  secondaryColor: string;
  logo: string;
  heroImage: string;
  about: string;
  programs: Array<{
    title: string;
    description: string;
  }>;
  events: Array<{
    title: string;
    date: string;
    description: string;
  }>;
  gallery: Array<{
    url: string;
    caption: string;
  }>;
  contact: {
    email: string;
    phone: string;
    address: string;
  };
}

export const schools: Record<string, School> = {
  // NURSERY SCHOOLS (10)
  nursery1: {
    id: "nursery1",
    name: "Little Stars Nursery",
    type: "nursery",
    theme: "theme1",
    city: "Kampala",
    tagline: "Where Little Stars Shine Bright",
    primaryColor: "#1e40af",
    secondaryColor: "#3b82f6",
    logo: "/logos/nursery1.png",
    heroImage: "/heroes/nursery1.jpg",
    about: "A nurturing environment for early childhood development with play-based learning.",
    programs: [
      { title: "Baby Class", description: "Ages 2-3 years with gentle introduction to learning." },
      { title: "Middle Class", description: "Ages 3-4 years with structured play activities." },
      { title: "Top Class", description: "Ages 4-5 years preparing for primary school." }
    ],
    events: [
      { title: "Parents Day", date: "March 15, 2026", description: "Meet the teachers and tour our facilities." },
      { title: "Fun Fair", date: "May 20, 2026", description: "Games, activities, and entertainment for families." },
      { title: "Graduation", date: "July 30, 2026", description: "Celebrating our top class graduates." }
    ],
    gallery: [
      { url: "/gallery/nursery1-1.jpg", caption: "Play Area" },
      { url: "/gallery/nursery1-2.jpg", caption: "Learning Time" },
      { url: "/gallery/nursery1-3.jpg", caption: "Art Class" },
      { url: "/gallery/nursery1-4.jpg", caption: "Story Time" },
      { url: "/gallery/nursery1-5.jpg", caption: "Outdoor Play" },
      { url: "/gallery/nursery1-6.jpg", caption: "Graduation Day" }
    ],
    contact: {
      email: "info@littlestars.ac.ug",
      phone: "+256 700 100 001",
      address: "10 Nursery Lane, Kampala, Uganda"
    }
  },

  nursery2: {
    id: "nursery2",
    name: "Sunshine Kids Nursery",
    type: "nursery",
    theme: "theme2",
    city: "Entebbe",
    tagline: "Growing in the Sunshine",
    primaryColor: "#059669",
    secondaryColor: "#10b981",
    logo: "/logos/nursery2.png",
    heroImage: "/heroes/nursery2.jpg",
    about: "Bright and cheerful learning environment for your little ones.",
    programs: [
      { title: "Toddler Program", description: "Early learning for 2-3 year olds." },
      { title: "Pre-K Program", description: "Preparing 3-4 year olds for kindergarten." },
      { title: "Kindergarten", description: "Comprehensive readiness for primary school." }
    ],
    events: [
      { title: "Open Day", date: "March 10, 2026", description: "Visit our nursery and meet our staff." },
      { title: "Sports Day", date: "April 25, 2026", description: "Fun physical activities for all ages." },
      { title: "End of Year Party", date: "August 5, 2026", description: "Celebrating achievements." }
    ],
    gallery: [
      { url: "/gallery/nursery2-1.jpg", caption: "Sunny Playground" },
      { url: "/gallery/nursery2-2.jpg", caption: "Classroom Fun" },
      { url: "/gallery/nursery2-3.jpg", caption: "Music Time" },
      { url: "/gallery/nursery2-4.jpg", caption: "Snack Time" },
      { url: "/gallery/nursery2-5.jpg", caption: "Garden Activities" },
      { url: "/gallery/nursery2-6.jpg", caption: "Happy Kids" }
    ],
    contact: {
      email: "hello@sunshinekids.ac.ug",
      phone: "+256 700 100 002",
      address: "22 Sunshine Road, Entebbe, Uganda"
    }
  },

  nursery3: {
    id: "nursery3",
    name: "Rainbow Nursery School",
    type: "nursery",
    theme: "theme3",
    city: "Jinja",
    tagline: "Colors of Learning",
    primaryColor: "#7c3aed",
    secondaryColor: "#8b5cf6",
    logo: "/logos/nursery3.png",
    heroImage: "/heroes/nursery3.jpg",
    about: "Colorful and engaging early childhood education center.",
    programs: [
      { title: "Baby Care", description: "Loving care for 2-3 year olds." },
      { title: "Pre-School", description: "Learning through play for 3-4 year olds." },
      { title: "Reception Class", description: "School readiness for 4-5 year olds." }
    ],
    events: [
      { title: "Color Festival", date: "March 20, 2026", description: "Celebrating colors and creativity." },
      { title: "Family Picnic", date: "May 15, 2026", description: "Outdoor fun for families." },
      { title: "Moving Up Ceremony", date: "July 25, 2026", description: "Celebrating progress." }
    ],
    gallery: [
      { url: "/gallery/nursery3-1.jpg", caption: "Colorful Rooms" },
      { url: "/gallery/nursery3-2.jpg", caption: "Creative Play" },
      { url: "/gallery/nursery3-3.jpg", caption: "Learning Corner" },
      { url: "/gallery/nursery3-4.jpg", caption: "Outdoor Fun" },
      { url: "/gallery/nursery3-5.jpg", caption: "Art Projects" },
      { url: "/gallery/nursery3-6.jpg", caption: "Celebration Time" }
    ],
    contact: {
      email: "info@rainbownursery.ac.ug",
      phone: "+256 700 100 003",
      address: "33 Rainbow Avenue, Jinja, Uganda"
    }
  },

  nursery4: {
    id: "nursery4",
    name: "Happy Hearts Nursery",
    type: "nursery",
    theme: "theme4",
    city: "Mbarara",
    tagline: "Nurturing Happy Hearts",
    primaryColor: "#dc2626",
    secondaryColor: "#ef4444",
    logo: "/logos/nursery4.png",
    heroImage: "/heroes/nursery4.jpg",
    about: "Warm and caring environment for early learners.",
    programs: [
      { title: "Infant Care", description: "Gentle care for youngest learners." },
      { title: "Toddler Class", description: "Active learning for growing minds." },
      { title: "Pre-Primary", description: "Foundation for primary education." }
    ],
    events: [
      { title: "Valentine's Day", date: "February 14, 2026", description: "Celebrating love and friendship." },
      { title: "Mother's Day", date: "May 10, 2026", description: "Honoring mothers." },
      { title: "Year End Concert", date: "August 1, 2026", description: "Musical performances." }
    ],
    gallery: [
      { url: "/gallery/nursery4-1.jpg", caption: "Cozy Spaces" },
      { url: "/gallery/nursery4-2.jpg", caption: "Happy Learning" },
      { url: "/gallery/nursery4-3.jpg", caption: "Play Time" },
      { url: "/gallery/nursery4-4.jpg", caption: "Circle Time" },
      { url: "/gallery/nursery4-5.jpg", caption: "Craft Activities" },
      { url: "/gallery/nursery4-6.jpg", caption: "Smiling Faces" }
    ],
    contact: {
      email: "contact@happyhearts.ac.ug",
      phone: "+256 700 100 004",
      address: "44 Hearts Street, Mbarara, Uganda"
    }
  },

  nursery5: {
    id: "nursery5",
    name: "Bright Beginnings Nursery",
    type: "nursery",
    theme: "theme5",
    city: "Gulu",
    tagline: "Every Child's Bright Beginning",
    primaryColor: "#ea580c",
    secondaryColor: "#f97316",
    logo: "/logos/nursery5.png",
    heroImage: "/heroes/nursery5.jpg",
    about: "Starting your child's educational journey on the right foot.",
    programs: [
      { title: "Early Years", description: "Foundation stage for 2-3 year olds." },
      { title: "Nursery Class", description: "Structured learning for 3-4 year olds." },
      { title: "Pre-Primary", description: "Primary school preparation." }
    ],
    events: [
      { title: "Welcome Party", date: "March 5, 2026", description: "Welcoming new students." },
      { title: "Learning Fair", date: "June 10, 2026", description: "Showcasing student work." },
      { title: "Graduation Day", date: "July 28, 2026", description: "Celebrating graduates." }
    ],
    gallery: [
      { url: "/gallery/nursery5-1.jpg", caption: "Bright Classrooms" },
      { url: "/gallery/nursery5-2.jpg", caption: "Active Learning" },
      { url: "/gallery/nursery5-3.jpg", caption: "Play Equipment" },
      { url: "/gallery/nursery5-4.jpg", caption: "Reading Time" },
      { url: "/gallery/nursery5-5.jpg", caption: "Creative Corner" },
      { url: "/gallery/nursery5-6.jpg", caption: "Achievement Day" }
    ],
    contact: {
      email: "info@brightbeginnings.ac.ug",
      phone: "+256 700 100 005",
      address: "55 Beginning Road, Gulu, Uganda"
    }
  },

  nursery6: {
    id: "nursery6",
    name: "Tiny Tots Nursery",
    type: "nursery",
    theme: "theme1",
    city: "Masaka",
    tagline: "Big Dreams Start Small",
    primaryColor: "#1e40af",
    secondaryColor: "#3b82f6",
    logo: "/logos/nursery6.png",
    heroImage: "/heroes/nursery6.jpg",
    about: "Small class sizes with personalized attention for each child.",
    programs: [
      { title: "Baby Room", description: "Caring environment for 2-3 year olds." },
      { title: "Toddler Room", description: "Exploration and discovery for 3-4 year olds." },
      { title: "Pre-K Room", description: "School readiness program." }
    ],
    events: [
      { title: "Teddy Bear Picnic", date: "April 5, 2026", description: "Bring your favorite teddy." },
      { title: "Sports Fun Day", date: "May 22, 2026", description: "Physical activities and games." },
      { title: "End of Term Show", date: "August 8, 2026", description: "Performances by students." }
    ],
    gallery: [
      { url: "/gallery/nursery6-1.jpg", caption: "Small Groups" },
      { url: "/gallery/nursery6-2.jpg", caption: "Learning Activities" },
      { url: "/gallery/nursery6-3.jpg", caption: "Safe Play Area" },
      { url: "/gallery/nursery6-4.jpg", caption: "Story Corner" },
      { url: "/gallery/nursery6-5.jpg", caption: "Art Time" },
      { url: "/gallery/nursery6-6.jpg", caption: "Happy Tots" }
    ],
    contact: {
      email: "hello@tinytots.ac.ug",
      phone: "+256 700 100 006",
      address: "66 Tots Lane, Masaka, Uganda"
    }
  },

  nursery7: {
    id: "nursery7",
    name: "Giggles & Grins Nursery",
    type: "nursery",
    theme: "theme2",
    city: "Mbale",
    tagline: "Where Learning is Fun",
    primaryColor: "#059669",
    secondaryColor: "#10b981",
    logo: "/logos/nursery7.png",
    heroImage: "/heroes/nursery7.jpg",
    about: "Fun-filled learning experiences for young children.",
    programs: [
      { title: "Playgroup", description: "Social skills for 2-3 year olds." },
      { title: "Nursery", description: "Structured play for 3-4 year olds." },
      { title: "Reception", description: "Primary school preparation." }
    ],
    events: [
      { title: "Laughter Day", date: "March 12, 2026", description: "Comedy and fun activities." },
      { title: "Garden Party", date: "June 1, 2026", description: "Outdoor celebration." },
      { title: "Moving Up Day", date: "July 22, 2026", description: "Transition celebration." }
    ],
    gallery: [
      { url: "/gallery/nursery7-1.jpg", caption: "Fun Spaces" },
      { url: "/gallery/nursery7-2.jpg", caption: "Giggles Time" },
      { url: "/gallery/nursery7-3.jpg", caption: "Play Equipment" },
      { url: "/gallery/nursery7-4.jpg", caption: "Learning Fun" },
      { url: "/gallery/nursery7-5.jpg", caption: "Creative Play" },
      { url: "/gallery/nursery7-6.jpg", caption: "Smiles Everywhere" }
    ],
    contact: {
      email: "info@gigglesgrins.ac.ug",
      phone: "+256 700 100 007",
      address: "77 Giggles Road, Mbale, Uganda"
    }
  },

  nursery8: {
    id: "nursery8",
    name: "Little Explorers Nursery",
    type: "nursery",
    theme: "theme3",
    city: "Fort Portal",
    tagline: "Exploring the World Together",
    primaryColor: "#7c3aed",
    secondaryColor: "#8b5cf6",
    logo: "/logos/nursery8.png",
    heroImage: "/heroes/nursery8.jpg",
    about: "Discovery-based learning for curious young minds.",
    programs: [
      { title: "Explorer Babies", description: "Sensory exploration for 2-3 year olds." },
      { title: "Junior Explorers", description: "Discovery learning for 3-4 year olds." },
      { title: "Senior Explorers", description: "Advanced readiness program." }
    ],
    events: [
      { title: "Discovery Day", date: "April 18, 2026", description: "Science and nature activities." },
      { title: "Adventure Week", date: "June 15, 2026", description: "Outdoor exploration." },
      { title: "Explorer Awards", date: "August 12, 2026", description: "Celebrating achievements." }
    ],
    gallery: [
      { url: "/gallery/nursery8-1.jpg", caption: "Exploration Zone" },
      { url: "/gallery/nursery8-2.jpg", caption: "Discovery Time" },
      { url: "/gallery/nursery8-3.jpg", caption: "Nature Corner" },
      { url: "/gallery/nursery8-4.jpg", caption: "Learning Adventures" },
      { url: "/gallery/nursery8-5.jpg", caption: "Outdoor Exploration" },
      { url: "/gallery/nursery8-6.jpg", caption: "Young Explorers" }
    ],
    contact: {
      email: "contact@littleexplorers.ac.ug",
      phone: "+256 700 100 008",
      address: "88 Explorer Street, Fort Portal, Uganda"
    }
  },

  nursery9: {
    id: "nursery9",
    name: "Cuddles Nursery School",
    type: "nursery",
    theme: "theme4",
    city: "Wakiso",
    tagline: "Learning with Love",
    primaryColor: "#dc2626",
    secondaryColor: "#ef4444",
    logo: "/logos/nursery9.png",
    heroImage: "/heroes/nursery9.jpg",
    about: "Loving care and quality education for your little ones.",
    programs: [
      { title: "Baby Cuddles", description: "Tender care for 2-3 year olds." },
      { title: "Toddler Cuddles", description: "Gentle learning for 3-4 year olds." },
      { title: "Big Cuddles", description: "Preparing for primary school." }
    ],
    events: [
      { title: "Hug Day", date: "March 8, 2026", description: "Celebrating love and care." },
      { title: "Family Fun Day", date: "May 28, 2026", description: "Activities for families." },
      { title: "Graduation Cuddles", date: "July 31, 2026", description: "Farewell celebration." }
    ],
    gallery: [
      { url: "/gallery/nursery9-1.jpg", caption: "Cozy Learning" },
      { url: "/gallery/nursery9-2.jpg", caption: "Caring Environment" },
      { url: "/gallery/nursery9-3.jpg", caption: "Safe Spaces" },
      { url: "/gallery/nursery9-4.jpg", caption: "Happy Times" },
      { url: "/gallery/nursery9-5.jpg", caption: "Loving Care" },
      { url: "/gallery/nursery9-6.jpg", caption: "Cuddle Time" }
    ],
    contact: {
      email: "info@cuddlesnursery.ac.ug",
      phone: "+256 700 100 009",
      address: "99 Cuddles Avenue, Wakiso, Uganda"
    }
  },

  nursery10: {
    id: "nursery10",
    name: "Dreamland Nursery",
    type: "nursery",
    theme: "theme5",
    city: "Mukono",
    tagline: "Where Dreams Begin",
    primaryColor: "#ea580c",
    secondaryColor: "#f97316",
    logo: "/logos/nursery10.png",
    heroImage: "/heroes/nursery10.jpg",
    about: "Nurturing dreams and building foundations for future success.",
    programs: [
      { title: "Dream Starters", description: "Beginning the journey for 2-3 year olds." },
      { title: "Dream Builders", description: "Growing confidence for 3-4 year olds." },
      { title: "Dream Achievers", description: "Ready for primary school." }
    ],
    events: [
      { title: "Dream Day", date: "April 10, 2026", description: "Sharing dreams and aspirations." },
      { title: "Talent Show", date: "June 20, 2026", description: "Showcasing talents." },
      { title: "Dream Graduation", date: "August 15, 2026", description: "Celebrating success." }
    ],
    gallery: [
      { url: "/gallery/nursery10-1.jpg", caption: "Dream Spaces" },
      { url: "/gallery/nursery10-2.jpg", caption: "Imaginative Play" },
      { url: "/gallery/nursery10-3.jpg", caption: "Learning Dreams" },
      { url: "/gallery/nursery10-4.jpg", caption: "Creative Activities" },
      { url: "/gallery/nursery10-5.jpg", caption: "Dream Corner" },
      { url: "/gallery/nursery10-6.jpg", caption: "Future Stars" }
    ],
    contact: {
      email: "hello@dreamlandnursery.ac.ug",
      phone: "+256 700 100 010",
      address: "100 Dream Lane, Mukono, Uganda"
    }
  },

  // PRIMARY SCHOOLS (10)
  primary1: {
    id: "primary1",
    name: "Kampala Primary School",
    type: "primary",
    theme: "theme1",
    city: "Kampala",
    tagline: "Building Strong Foundations",
    primaryColor: "#1e40af",
    secondaryColor: "#3b82f6",
    logo: "/logos/primary1.png",
    heroImage: "/heroes/primary1.jpg",
    about: "Comprehensive primary education with focus on academic excellence and character development.",
    programs: [
      { title: "Lower Primary", description: "P1-P3 foundation in literacy and numeracy." },
      { title: "Middle Primary", description: "P4-P5 building critical thinking skills." },
      { title: "Upper Primary", description: "P6-P7 preparing for secondary education." }
    ],
    events: [
      { title: "Academic Excellence Day", date: "March 20, 2026", description: "Celebrating top performers." },
      { title: "Sports Gala", date: "May 15, 2026", description: "Inter-house competitions." },
      { title: "PLE Send-Off", date: "October 30, 2026", description: "Wishing P7 students success." }
    ],
    gallery: [
      { url: "/gallery/primary1-1.jpg", caption: "School Campus" },
      { url: "/gallery/primary1-2.jpg", caption: "Classroom Learning" },
      { url: "/gallery/primary1-3.jpg", caption: "Computer Lab" },
      { url: "/gallery/primary1-4.jpg", caption: "Library" },
      { url: "/gallery/primary1-5.jpg", caption: "Sports Field" },
      { url: "/gallery/primary1-6.jpg", caption: "Assembly" }
    ],
    contact: {
      email: "info@kampalaprimary.ac.ug",
      phone: "+256 700 200 001",
      address: "200 Primary Road, Kampala, Uganda"
    }
  },

  primary2: {
    id: "primary2",
    name: "Entebbe Learning Center",
    type: "primary",
    theme: "theme2",
    city: "Entebbe",
    tagline: "Learning for Life",
    primaryColor: "#059669",
    secondaryColor: "#10b981",
    logo: "/logos/primary2.png",
    heroImage: "/heroes/primary2.jpg",
    about: "Modern primary school with innovative teaching methods and technology integration.",
    programs: [
      { title: "Junior Primary", description: "P1-P3 interactive learning approach." },
      { title: "Mid Primary", description: "P4-P5 project-based learning." },
      { title: "Senior Primary", description: "P6-P7 exam preparation and life skills." }
    ],
    events: [
      { title: "Science Fair", date: "April 12, 2026", description: "Student science projects." },
      { title: "Music Festival", date: "June 8, 2026", description: "Choir and instrumental performances." },
      { title: "Graduation Ceremony", date: "November 15, 2026", description: "P7 graduation." }
    ],
    gallery: [
      { url: "/gallery/primary2-1.jpg", caption: "Modern Facilities" },
      { url: "/gallery/primary2-2.jpg", caption: "Tech Lab" },
      { url: "/gallery/primary2-3.jpg", caption: "Science Lab" },
      { url: "/gallery/primary2-4.jpg", caption: "Reading Room" },
      { url: "/gallery/primary2-5.jpg", caption: "Playground" },
      { url: "/gallery/primary2-6.jpg", caption: "Award Day" }
    ],
    contact: {
      email: "admissions@entebbelearning.ac.ug",
      phone: "+256 700 200 002",
      address: "210 Learning Street, Entebbe, Uganda"
    }
  },

  primary3: {
    id: "primary3",
    name: "Jinja Excellence Primary",
    type: "primary",
    theme: "theme3",
    city: "Jinja",
    tagline: "Excellence in Every Child",
    primaryColor: "#7c3aed",
    secondaryColor: "#8b5cf6",
    logo: "/logos/primary3.png",
    heroImage: "/heroes/primary3.jpg",
    about: "Committed to bringing out the best in every student through personalized education.",
    programs: [
      { title: "Foundation Stage", description: "P1-P3 core skills development." },
      { title: "Intermediate Stage", description: "P4-P5 advanced learning." },
      { title: "Completion Stage", description: "P6-P7 comprehensive exam prep." }
    ],
    events: [
      { title: "Spelling Bee", date: "March 25, 2026", description: "School-wide spelling competition." },
      { title: "Cultural Day", date: "May 30, 2026", description: "Celebrating Ugandan culture." },
      { title: "Awards Night", date: "November 20, 2026", description: "Recognizing achievements." }
    ],
    gallery: [
      { url: "/gallery/primary3-1.jpg", caption: "School Building" },
      { url: "/gallery/primary3-2.jpg", caption: "Students Learning" },
      { url: "/gallery/primary3-3.jpg", caption: "ICT Room" },
      { url: "/gallery/primary3-4.jpg", caption: "Library Corner" },
      { url: "/gallery/primary3-5.jpg", caption: "Sports Activities" },
      { url: "/gallery/primary3-6.jpg", caption: "Prize Giving" }
    ],
    contact: {
      email: "info@jinjaexcellence.ac.ug",
      phone: "+256 700 200 003",
      address: "220 Excellence Road, Jinja, Uganda"
    }
  },

  primary4: {
    id: "primary4",
    name: "Mbarara Junior School",
    type: "primary",
    theme: "theme4",
    city: "Mbarara",
    tagline: "Growing Young Minds",
    primaryColor: "#dc2626",
    secondaryColor: "#ef4444",
    logo: "/logos/primary4.png",
    heroImage: "/heroes/primary4.jpg",
    about: "Nurturing academic growth and social development in a supportive environment.",
    programs: [
      { title: "Early Primary", description: "P1-P3 foundational education." },
      { title: "Middle Years", description: "P4-P5 skill enhancement." },
      { title: "Upper Years", description: "P6-P7 transition preparation." }
    ],
    events: [
      { title: "Math Olympiad", date: "April 8, 2026", description: "Mathematics competition." },
      { title: "Art Exhibition", date: "June 12, 2026", description: "Student artwork display." },
      { title: "End of Year Party", date: "November 25, 2026", description: "Celebrating the year." }
    ],
    gallery: [
      { url: "/gallery/primary4-1.jpg", caption: "School Grounds" },
      { url: "/gallery/primary4-2.jpg", caption: "Active Learning" },
      { url: "/gallery/primary4-3.jpg", caption: "Computer Class" },
      { url: "/gallery/primary4-4.jpg", caption: "Book Corner" },
      { url: "/gallery/primary4-5.jpg", caption: "Play Area" },
      { url: "/gallery/primary4-6.jpg", caption: "Celebration Day" }
    ],
    contact: {
      email: "contact@mbararajunior.ac.ug",
      phone: "+256 700 200 004",
      address: "230 Junior Lane, Mbarara, Uganda"
    }
  },

  primary5: {
    id: "primary5",
    name: "Gulu Progressive Primary",
    type: "primary",
    theme: "theme5",
    city: "Gulu",
    tagline: "Progress Through Knowledge",
    primaryColor: "#ea580c",
    secondaryColor: "#f97316",
    logo: "/logos/primary5.png",
    heroImage: "/heroes/primary5.jpg",
    about: "Progressive education approach preparing students for future challenges.",
    programs: [
      { title: "Lower Classes", description: "P1-P3 basic skills mastery." },
      { title: "Middle Classes", description: "P4-P5 critical thinking development." },
      { title: "Upper Classes", description: "P6-P7 leadership and academics." }
    ],
    events: [
      { title: "Career Day", date: "March 28, 2026", description: "Exploring future careers." },
      { title: "Environmental Week", date: "June 5, 2026", description: "Tree planting and conservation." },
      { title: "Graduation Day", date: "November 10, 2026", description: "P7 farewell." }
    ],
    gallery: [
      { url: "/gallery/primary5-1.jpg", caption: "Campus View" },
      { url: "/gallery/primary5-2.jpg", caption: "Learning Spaces" },
      { url: "/gallery/primary5-3.jpg", caption: "Technology Lab" },
      { url: "/gallery/primary5-4.jpg", caption: "Resource Center" },
      { url: "/gallery/primary5-5.jpg", caption: "Sports Ground" },
      { url: "/gallery/primary5-6.jpg", caption: "Achievement Day" }
    ],
    contact: {
      email: "info@guluprogressive.ac.ug",
      phone: "+256 700 200 005",
      address: "240 Progress Avenue, Gulu, Uganda"
    }
  },

  primary6: {
    id: "primary6",
    name: "Masaka Bright Primary",
    type: "primary",
    theme: "theme1",
    city: "Masaka",
    tagline: "Bright Futures Start Here",
    primaryColor: "#1e40af",
    secondaryColor: "#3b82f6",
    logo: "/logos/primary6.png",
    heroImage: "/heroes/primary6.jpg",
    about: "Quality primary education with emphasis on moral values and academic excellence.",
    programs: [
      { title: "Primary 1-3", description: "Foundation years with focus on basics." },
      { title: "Primary 4-5", description: "Building on foundations." },
      { title: "Primary 6-7", description: "Exam preparation and transition." }
    ],
    events: [
      { title: "Reading Week", date: "April 15, 2026", description: "Promoting literacy." },
      { title: "Sports Day", date: "June 18, 2026", description: "Athletic competitions." },
      { title: "Closing Ceremony", date: "November 28, 2026", description: "End of year celebration." }
    ],
    gallery: [
      { url: "/gallery/primary6-1.jpg", caption: "School Entrance" },
      { url: "/gallery/primary6-2.jpg", caption: "Bright Classrooms" },
      { url: "/gallery/primary6-3.jpg", caption: "Lab Facilities" },
      { url: "/gallery/primary6-4.jpg", caption: "Study Areas" },
      { url: "/gallery/primary6-5.jpg", caption: "Recreation" },
      { url: "/gallery/primary6-6.jpg", caption: "Success Day" }
    ],
    contact: {
      email: "admissions@masakabright.ac.ug",
      phone: "+256 700 200 006",
      address: "250 Bright Street, Masaka, Uganda"
    }
  },

  primary7: {
    id: "primary7",
    name: "Mbale Summit Primary",
    type: "primary",
    theme: "theme2",
    city: "Mbale",
    tagline: "Reaching Academic Heights",
    primaryColor: "#059669",
    secondaryColor: "#10b981",
    logo: "/logos/primary7.png",
    heroImage: "/heroes/primary7.jpg",
    about: "Helping students reach their academic potential through dedicated teaching.",
    programs: [
      { title: "Junior Section", description: "P1-P3 early education." },
      { title: "Middle Section", description: "P4-P5 intermediate learning." },
      { title: "Senior Section", description: "P6-P7 advanced preparation." }
    ],
    events: [
      { title: "Academic Awards", date: "March 30, 2026", description: "Honoring excellence." },
      { title: "Talent Show", date: "June 25, 2026", description: "Showcasing student talents." },
      { title: "Graduation", date: "December 5, 2026", description: "P7 graduation ceremony." }
    ],
    gallery: [
      { url: "/gallery/primary7-1.jpg", caption: "Mountain View" },
      { url: "/gallery/primary7-2.jpg", caption: "Learning Environment" },
      { url: "/gallery/primary7-3.jpg", caption: "Science Room" },
      { url: "/gallery/primary7-4.jpg", caption: "Reading Space" },
      { url: "/gallery/primary7-5.jpg", caption: "Outdoor Activities" },
      { url: "/gallery/primary7-6.jpg", caption: "Award Ceremony" }
    ],
    contact: {
      email: "info@mbalesummit.ac.ug",
      phone: "+256 700 200 007",
      address: "260 Summit Road, Mbale, Uganda"
    }
  },

  primary8: {
    id: "primary8",
    name: "Fort Portal Heritage Primary",
    type: "primary",
    theme: "theme3",
    city: "Fort Portal",
    tagline: "Heritage of Learning",
    primaryColor: "#7c3aed",
    secondaryColor: "#8b5cf6",
    logo: "/logos/primary8.png",
    heroImage: "/heroes/primary8.jpg",
    about: "Blending traditional values with modern educational practices.",
    programs: [
      { title: "Lower Primary", description: "P1-P3 foundational learning." },
      { title: "Mid Primary", description: "P4-P5 skill building." },
      { title: "Upper Primary", description: "P6-P7 comprehensive preparation." }
    ],
    events: [
      { title: "Heritage Day", date: "April 20, 2026", description: "Cultural celebrations." },
      { title: "Science Week", date: "June 10, 2026", description: "STEM activities." },
      { title: "Prize Day", date: "November 18, 2026", description: "Awards and recognition." }
    ],
    gallery: [
      { url: "/gallery/primary8-1.jpg", caption: "Heritage Building" },
      { url: "/gallery/primary8-2.jpg", caption: "Modern Learning" },
      { url: "/gallery/primary8-3.jpg", caption: "Lab Work" },
      { url: "/gallery/primary8-4.jpg", caption: "Library" },
      { url: "/gallery/primary8-5.jpg", caption: "Sports" },
      { url: "/gallery/primary8-6.jpg", caption: "Celebrations" }
    ],
    contact: {
      email: "contact@fortportalheritage.ac.ug",
      phone: "+256 700 200 008",
      address: "270 Heritage Lane, Fort Portal, Uganda"
    }
  },

  primary9: {
    id: "primary9",
    name: "Wakiso Academy Primary",
    type: "primary",
    theme: "theme4",
    city: "Wakiso",
    tagline: "Academic Excellence for All",
    primaryColor: "#dc2626",
    secondaryColor: "#ef4444",
    logo: "/logos/primary9.png",
    heroImage: "/heroes/primary9.jpg",
    about: "Inclusive education ensuring every child reaches their potential.",
    programs: [
      { title: "Early Years", description: "P1-P3 basic education." },
      { title: "Middle Years", description: "P4-P5 enhanced learning." },
      { title: "Senior Years", description: "P6-P7 exam focus." }
    ],
    events: [
      { title: "Open Day", date: "March 18, 2026", description: "School tours for parents." },
      { title: "Drama Festival", date: "June 28, 2026", description: "Theater performances." },
      { title: "Valedictory", date: "December 1, 2026", description: "Farewell to P7." }
    ],
    gallery: [
      { url: "/gallery/primary9-1.jpg", caption: "School Complex" },
      { url: "/gallery/primary9-2.jpg", caption: "Classrooms" },
      { url: "/gallery/primary9-3.jpg", caption: "Computer Lab" },
      { url: "/gallery/primary9-4.jpg", caption: "Books" },
      { url: "/gallery/primary9-5.jpg", caption: "Games" },
      { url: "/gallery/primary9-6.jpg", caption: "Awards" }
    ],
    contact: {
      email: "info@wakisoacademy.ac.ug",
      phone: "+256 700 200 009",
      address: "280 Academy Road, Wakiso, Uganda"
    }
  },

  primary10: {
    id: "primary10",
    name: "Mukono Star Primary",
    type: "primary",
    theme: "theme5",
    city: "Mukono",
    tagline: "Every Child is a Star",
    primaryColor: "#ea580c",
    secondaryColor: "#f97316",
    logo: "/logos/primary10.png",
    heroImage: "/heroes/primary10.jpg",
    about: "Recognizing and nurturing the unique potential in every student.",
    programs: [
      { title: "Foundation Level", description: "P1-P3 core skills." },
      { title: "Development Level", description: "P4-P5 advanced skills." },
      { title: "Mastery Level", description: "P6-P7 exam excellence." }
    ],
    events: [
      { title: "Star Awards", date: "April 25, 2026", description: "Recognizing all achievements." },
      { title: "Family Day", date: "June 30, 2026", description: "Community celebration." },
      { title: "Graduation Stars", date: "November 22, 2026", description: "P7 graduation." }
    ],
    gallery: [
      { url: "/gallery/primary10-1.jpg", caption: "Star Campus" },
      { url: "/gallery/primary10-2.jpg", caption: "Learning Stars" },
      { url: "/gallery/primary10-3.jpg", caption: "Tech Stars" },
      { url: "/gallery/primary10-4.jpg", caption: "Reading Stars" },
      { url: "/gallery/primary10-5.jpg", caption: "Sports Stars" },
      { url: "/gallery/primary10-6.jpg", caption: "Shining Stars" }
    ],
    contact: {
      email: "hello@mukonostar.ac.ug",
      phone: "+256 700 200 010",
      address: "290 Star Avenue, Mukono, Uganda"
    }
  },

  // SECONDARY SCHOOLS (10)
  secondary1: {
    id: "secondary1",
    name: "Kampala High School",
    type: "secondary",
    theme: "theme1",
    city: "Kampala",
    tagline: "Excellence in Secondary Education",
    primaryColor: "#1e40af",
    secondaryColor: "#3b82f6",
    logo: "/logos/secondary1.png",
    heroImage: "/heroes/secondary1.jpg",
    about: "Premier secondary school offering O-Level and A-Level education with outstanding results.",
    programs: [
      { title: "O-Level", description: "S1-S4 comprehensive secondary curriculum." },
      { title: "A-Level Sciences", description: "S5-S6 Physics, Chemistry, Biology combinations." },
      { title: "A-Level Arts", description: "S5-S6 Humanities and Languages." }
    ],
    events: [
      { title: "Inter-House Competition", date: "March 22, 2026", description: "Sports and academics." },
      { title: "Science Exhibition", date: "May 18, 2026", description: "Student research projects." },
      { title: "Speech Day", date: "November 30, 2026", description: "Annual awards ceremony." }
    ],
    gallery: [
      { url: "/gallery/secondary1-1.jpg", caption: "School Building" },
      { url: "/gallery/secondary1-2.jpg", caption: "Science Labs" },
      { url: "/gallery/secondary1-3.jpg", caption: "Library" },
      { url: "/gallery/secondary1-4.jpg", caption: "Sports Complex" },
      { url: "/gallery/secondary1-5.jpg", caption: "Dormitories" },
      { url: "/gallery/secondary1-6.jpg", caption: "Graduation" }
    ],
    contact: {
      email: "info@kampalahigh.ac.ug",
      phone: "+256 700 300 001",
      address: "300 High Street, Kampala, Uganda"
    }
  },

  secondary2: {
    id: "secondary2",
    name: "Entebbe Secondary School",
    type: "secondary",
    theme: "theme2",
    city: "Entebbe",
    tagline: "Preparing Leaders of Tomorrow",
    primaryColor: "#059669",
    secondaryColor: "#10b981",
    logo: "/logos/secondary2.png",
    heroImage: "/heroes/secondary2.jpg",
    about: "Holistic secondary education focusing on academics, leadership, and character.",
    programs: [
      { title: "Ordinary Level", description: "S1-S4 national curriculum." },
      { title: "Advanced Sciences", description: "S5-S6 science combinations." },
      { title: "Advanced Arts", description: "S5-S6 arts and commerce." }
    ],
    events: [
      { title: "Leadership Summit", date: "April 5, 2026", description: "Student leadership training." },
      { title: "Music and Drama", date: "June 14, 2026", description: "Annual performances." },
      { title: "Prize Giving", date: "December 8, 2026", description: "Academic awards." }
    ],
    gallery: [
      { url: "/gallery/secondary2-1.jpg", caption: "Campus" },
      { url: "/gallery/secondary2-2.jpg", caption: "Laboratories" },
      { url: "/gallery/secondary2-3.jpg", caption: "ICT Center" },
      { url: "/gallery/secondary2-4.jpg", caption: "Assembly Hall" },
      { url: "/gallery/secondary2-5.jpg", caption: "Boarding" },
      { url: "/gallery/secondary2-6.jpg", caption: "Achievements" }
    ],
    contact: {
      email: "admissions@entebbess.ac.ug",
      phone: "+256 700 300 002",
      address: "310 Secondary Road, Entebbe, Uganda"
    }
  },

  secondary3: {
    id: "secondary3",
    name: "Jinja Senior Secondary",
    type: "secondary",
    theme: "theme3",
    city: "Jinja",
    tagline: "Academic Excellence and Discipline",
    primaryColor: "#7c3aed",
    secondaryColor: "#8b5cf6",
    logo: "/logos/secondary3.png",
    heroImage: "/heroes/secondary3.jpg",
    about: "Distinguished institution known for academic excellence and strong discipline.",
    programs: [
      { title: "Lower Secondary", description: "S1-S4 foundation and UCE preparation." },
      { title: "Upper Secondary Sciences", description: "S5-S6 PCB, PCM, BCM combinations." },
      { title: "Upper Secondary Arts", description: "S5-S6 HEG, HEL combinations." }
    ],
    events: [
      { title: "Debate Championship", date: "March 28, 2026", description: "Regional debates." },
      { title: "Career Guidance Day", date: "May 22, 2026", description: "University preparation." },
      { title: "Founders Day", date: "November 12, 2026", description: "School anniversary." }
    ],
    gallery: [
      { url: "/gallery/secondary3-1.jpg", caption: "Main Block" },
      { url: "/gallery/secondary3-2.jpg", caption: "Lab Facilities" },
      { url: "/gallery/secondary3-3.jpg", caption: "Computer Lab" },
      { url: "/gallery/secondary3-4.jpg", caption: "Study Hall" },
      { url: "/gallery/secondary3-5.jpg", caption: "Sports" },
      { url: "/gallery/secondary3-6.jpg", caption: "Ceremony" }
    ],
    contact: {
      email: "info@jinjasenior.ac.ug",
      phone: "+256 700 300 003",
      address: "320 Senior Avenue, Jinja, Uganda"
    }
  },

  secondary4: {
    id: "secondary4",
    name: "Mbarara High School",
    type: "secondary",
    theme: "theme4",
    city: "Mbarara",
    tagline: "Tradition and Excellence",
    primaryColor: "#dc2626",
    secondaryColor: "#ef4444",
    logo: "/logos/secondary4.png",
    heroImage: "/heroes/secondary4.jpg",
    about: "Historic institution with proud tradition of academic and co-curricular excellence.",
    programs: [
      { title: "O-Level Program", description: "S1-S4 comprehensive education." },
      { title: "A-Level Science", description: "S5-S6 science subjects." },
      { title: "A-Level Commerce", description: "S5-S6 business studies." }
    ],
    events: [
      { title: "Old Students Day", date: "April 10, 2026", description: "Alumni reunion." },
      { title: "Sports Gala", date: "June 20, 2026", description: "Inter-school competitions." },
      { title: "Speech Day", date: "December 15, 2026", description: "Annual celebration." }
    ],
    gallery: [
      { url: "/gallery/secondary4-1.jpg", caption: "Historic Building" },
      { url: "/gallery/secondary4-2.jpg", caption: "Science Wing" },
      { url: "/gallery/secondary4-3.jpg", caption: "Library" },
      { url: "/gallery/secondary4-4.jpg", caption: "Auditorium" },
      { url: "/gallery/secondary4-5.jpg", caption: "Fields" },
      { url: "/gallery/secondary4-6.jpg", caption: "Awards" }
    ],
    contact: {
      email: "contact@mbararahigh.ac.ug",
      phone: "+256 700 300 004",
      address: "330 High Road, Mbarara, Uganda"
    }
  },

  secondary5: {
    id: "secondary5",
    name: "Gulu Secondary School",
    type: "secondary",
    theme: "theme5",
    city: "Gulu",
    tagline: "Knowledge and Character",
    primaryColor: "#ea580c",
    secondaryColor: "#f97316",
    logo: "/logos/secondary5.png",
    heroImage: "/heroes/secondary5.jpg",
    about: "Building character and academic excellence in Northern Uganda.",
    programs: [
      { title: "Junior Secondary", description: "S1-S4 core curriculum." },
      { title: "Senior Sciences", description: "S5-S6 science combinations." },
      { title: "Senior Humanities", description: "S5-S6 arts subjects." }
    ],
    events: [
      { title: "Academic Day", date: "March 15, 2026", description: "Celebrating academics." },
      { title: "Cultural Festival", date: "May 28, 2026", description: "Northern culture showcase." },
      { title: "Graduation", date: "November 25, 2026", description: "S6 graduation." }
    ],
    gallery: [
      { url: "/gallery/secondary5-1.jpg", caption: "School Compound" },
      { url: "/gallery/secondary5-2.jpg", caption: "Labs" },
      { url: "/gallery/secondary5-3.jpg", caption: "ICT" },
      { url: "/gallery/secondary5-4.jpg", caption: "Reading Room" },
      { url: "/gallery/secondary5-5.jpg", caption: "Grounds" },
      { url: "/gallery/secondary5-6.jpg", caption: "Success" }
    ],
    contact: {
      email: "info@gulusecondary.ac.ug",
      phone: "+256 700 300 005",
      address: "340 Secondary Lane, Gulu, Uganda"
    }
  },

  secondary6: {
    id: "secondary6",
    name: "Masaka College",
    type: "secondary",
    theme: "theme1",
    city: "Masaka",
    tagline: "Shaping Future Leaders",
    primaryColor: "#1e40af",
    secondaryColor: "#3b82f6",
    logo: "/logos/secondary6.png",
    heroImage: "/heroes/secondary6.jpg",
    about: "Comprehensive secondary education with focus on leadership development.",
    programs: [
      { title: "O-Level", description: "S1-S4 broad curriculum." },
      { title: "A-Level Science", description: "S5-S6 PCB, PCM combinations." },
      { title: "A-Level Arts", description: "S5-S6 humanities." }
    ],
    events: [
      { title: "Leadership Week", date: "April 18, 2026", description: "Leadership training." },
      { title: "Science Fair", date: "June 22, 2026", description: "Innovation showcase." },
      { title: "Valedictory Service", date: "December 10, 2026", description: "Farewell ceremony." }
    ],
    gallery: [
      { url: "/gallery/secondary6-1.jpg", caption: "College Campus" },
      { url: "/gallery/secondary6-2.jpg", caption: "Modern Labs" },
      { url: "/gallery/secondary6-3.jpg", caption: "Tech Center" },
      { url: "/gallery/secondary6-4.jpg", caption: "Library" },
      { url: "/gallery/secondary6-5.jpg", caption: "Sports" },
      { url: "/gallery/secondary6-6.jpg", caption: "Leaders" }
    ],
    contact: {
      email: "admissions@masakacollege.ac.ug",
      phone: "+256 700 300 006",
      address: "350 College Street, Masaka, Uganda"
    }
  },

  secondary7: {
    id: "secondary7",
    name: "Mbale Senior School",
    type: "secondary",
    theme: "theme2",
    city: "Mbale",
    tagline: "Reaching for Excellence",
    primaryColor: "#059669",
    secondaryColor: "#10b981",
    logo: "/logos/secondary7.png",
    heroImage: "/heroes/secondary7.jpg",
    about: "Committed to academic excellence and holistic student development.",
    programs: [
      { title: "Lower School", description: "S1-S4 foundation education." },
      { title: "Upper Sciences", description: "S5-S6 science track." },
      { title: "Upper Arts", description: "S5-S6 arts track." }
    ],
    events: [
      { title: "Mountain Challenge", date: "March 25, 2026", description: "Mt. Elgon expedition." },
      { title: "Drama Festival", date: "June 15, 2026", description: "Theater productions." },
      { title: "Awards Night", date: "November 28, 2026", description: "Recognition ceremony." }
    ],
    gallery: [
      { url: "/gallery/secondary7-1.jpg", caption: "School View" },
      { url: "/gallery/secondary7-2.jpg", caption: "Laboratories" },
      { url: "/gallery/secondary7-3.jpg", caption: "Computer Room" },
      { url: "/gallery/secondary7-4.jpg", caption: "Study Areas" },
      { url: "/gallery/secondary7-5.jpg", caption: "Athletics" },
      { url: "/gallery/secondary7-6.jpg", caption: "Excellence" }
    ],
    contact: {
      email: "info@mbalesenior.ac.ug",
      phone: "+256 700 300 007",
      address: "360 Senior Road, Mbale, Uganda"
    }
  },

  secondary8: {
    id: "secondary8",
    name: "Fort Portal College",
    type: "secondary",
    theme: "theme3",
    city: "Fort Portal",
    tagline: "Heritage of Academic Excellence",
    primaryColor: "#7c3aed",
    secondaryColor: "#8b5cf6",
    logo: "/logos/secondary8.png",
    heroImage: "/heroes/secondary8.jpg",
    about: "Prestigious institution with long history of producing top performers.",
    programs: [
      { title: "Ordinary Level", description: "S1-S4 comprehensive program." },
      { title: "Advanced Sciences", description: "S5-S6 science subjects." },
      { title: "Advanced Commerce", description: "S5-S6 business subjects." }
    ],
    events: [
      { title: "Heritage Day", date: "April 22, 2026", description: "School history celebration." },
      { title: "Academic Olympiad", date: "June 18, 2026", description: "Subject competitions." },
      { title: "Speech Day", date: "December 5, 2026", description: "Annual awards." }
    ],
    gallery: [
      { url: "/gallery/secondary8-1.jpg", caption: "Heritage Building" },
      { url: "/gallery/secondary8-2.jpg", caption: "Science Block" },
      { url: "/gallery/secondary8-3.jpg", caption: "IT Lab" },
      { url: "/gallery/secondary8-4.jpg", caption: "Resource Center" },
      { url: "/gallery/secondary8-5.jpg", caption: "Playing Fields" },
      { url: "/gallery/secondary8-6.jpg", caption: "Achievements" }
    ],
    contact: {
      email: "contact@fortportalcollege.ac.ug",
      phone: "+256 700 300 008",
      address: "370 College Avenue, Fort Portal, Uganda"
    }
  },

  secondary9: {
    id: "secondary9",
    name: "Wakiso High School",
    type: "secondary",
    theme: "theme4",
    city: "Wakiso",
    tagline: "Excellence Through Discipline",
    primaryColor: "#dc2626",
    secondaryColor: "#ef4444",
    logo: "/logos/secondary9.png",
    heroImage: "/heroes/secondary9.jpg",
    about: "Strong emphasis on discipline, academics, and moral values.",
    programs: [
      { title: "O-Level Program", description: "S1-S4 national curriculum." },
      { title: "A-Level Sciences", description: "S5-S6 science combinations." },
      { title: "A-Level Arts", description: "S5-S6 arts and humanities." }
    ],
    events: [
      { title: "Discipline Week", date: "March 12, 2026", description: "Character building activities." },
      { title: "Inter-House Games", date: "May 25, 2026", description: "Sports competitions." },
      { title: "Graduation Day", date: "November 20, 2026", description: "S6 farewell." }
    ],
    gallery: [
      { url: "/gallery/secondary9-1.jpg", caption: "School Buildings" },
      { url: "/gallery/secondary9-2.jpg", caption: "Lab Work" },
      { url: "/gallery/secondary9-3.jpg", caption: "Technology" },
      { url: "/gallery/secondary9-4.jpg", caption: "Library" },
      { url: "/gallery/secondary9-5.jpg", caption: "Sports Complex" },
      { url: "/gallery/secondary9-6.jpg", caption: "Prize Giving" }
    ],
    contact: {
      email: "info@wakisohigh.ac.ug",
      phone: "+256 700 300 009",
      address: "380 High Avenue, Wakiso, Uganda"
    }
  },

  secondary10: {
    id: "secondary10",
    name: "Mukono Secondary School",
    type: "secondary",
    theme: "theme5",
    city: "Mukono",
    tagline: "Empowering Future Generations",
    primaryColor: "#ea580c",
    secondaryColor: "#f97316",
    logo: "/logos/secondary10.png",
    heroImage: "/heroes/secondary10.jpg",
    about: "Empowering students with knowledge, skills, and values for success.",
    programs: [
      { title: "Junior Secondary", description: "S1-S4 core education." },
      { title: "Senior Sciences", description: "S5-S6 PCB, PCM, BCM." },
      { title: "Senior Arts", description: "S5-S6 HEG, HEL, HED." }
    ],
    events: [
      { title: "Empowerment Week", date: "April 28, 2026", description: "Skills development." },
      { title: "Talent Competition", date: "June 25, 2026", description: "Showcasing abilities." },
      { title: "Valedictory", date: "December 12, 2026", description: "S6 send-off." }
    ],
    gallery: [
      { url: "/gallery/secondary10-1.jpg", caption: "Campus" },
      { url: "/gallery/secondary10-2.jpg", caption: "Labs" },
      { url: "/gallery/secondary10-3.jpg", caption: "ICT Center" },
      { url: "/gallery/secondary10-4.jpg", caption: "Study Hall" },
      { url: "/gallery/secondary10-5.jpg", caption: "Sports" },
      { url: "/gallery/secondary10-6.jpg", caption: "Success" }
    ],
    contact: {
      email: "hello@mukonosecondary.ac.ug",
      phone: "+256 700 300 010",
      address: "390 Secondary Drive, Mukono, Uganda"
    }
  }
};
