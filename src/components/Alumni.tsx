import React from 'react';
import { ExternalLink, Globe, Twitter, Cloud } from 'lucide-react';

type TeamMember = {
  name: string;
  role: string;
  description?: string;
  keywords?: string[];
  photo?: string;
  link?: string;
  publications?: Array<{
    title: string;
    link: string;
  }>;
};

const teamMembers = {
  pastPhD: [
    {
      name: "Emily Ip",
      role: "PhD Graduate",
      keywords: ["Speech perception", "Statistical learning", "Perspective taking"],
      publications: [
        { title: "EJN, 2026", link: "https://onlinelibrary.wiley.com/doi/full/10.1111/ejn.70496" },
        { title: "BioRxiv, 2025", link: "https://www.biorxiv.org/content/10.1101/2025.09.23.674728v1"},
        { title: "BioRxiv, 2026", link: "https://www.biorxiv.org/content/10.64898/2026.11.05.764590v1"}
      ],
      photo: "https://diliberg.github.io/websiteDiLibertoLabImages/M1.jpg"
    },
        {
      name: "Sara Carta",
      role: "PhD Graduate",
      keywords: ["Speech perception", "Selective Attention", "Hearing Impairment"],
      publications: [
        { title: "PLoS Biology, 2026", link: "https://journals.plos.org/plosbiology/article?id=10.1371/journal.pbio.3003876" },
        { title: "PLoS One, 2024", link: "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0308554" },
        { title: "J Neurosci Methods, 2022", link: "https://www.sciencedirect.com/science/article/pii/S0165027022002916" }
      ],
      photo: "https://diliberg.github.io/websiteDiLibertoLabImages/SaraLabpic.jpeg"
    },
    {
      name: "Amirhossein Chalehchaleh",
      role: "PhD Graduate",
      keywords: ["Speech perception", "Semantic processing", "Statistical learning"],
      publications: [
        { title: "J Neural Eng, 2024", link: "https://iopscience.iop.org/article/10.1088/1741-2552/ada30a/meta" }
      ],
      photo: "https://diliberg.github.io/websiteDiLibertoLabImages/amir2026.jpeg"
    }
  ],
  alumni2526: [
    {
      name: "Ignacy Sus", 
      role: "MCS Student",
      keywords: ["Speech Production", "EEG"],
      publications: [
        { title: "LinkedIn", link: "https://www.linkedin.com/in/ignacy-sus/" }],
      photo: "https://diliberg.github.io/websiteDiLibertoLabImages/2025Ignacy.jpg"
    },
    {
      name: "Declan Michael McCabe", 
      role: "MCS Student",
      keywords: ["Music Decoding", "Machine Learning", "Audio Perception"],
      publications: [
        { title: "LinkedIn", link: "https://www.linkedin.com/in/declan-michael-mccabe/" }],
      photo: "https://diliberg.github.io/websiteDiLibertoLabImages/2025Declan.jpg"
    },
    {
      name: "Stephen Komolafe", 
      role: "MCS Student",
      keywords: ["Large Language Models","Auditory Cognition","EEG"],
      publications: [
        { title: "LinkedIn", link : "http://www.linkedin.com/in/stephen-komolafe-197842263/"},
        { title: "GitHub", link: "https://github.com/SK-portfolio"}]
    },
    {
      name: "Niall Grogan", 
      role: "MAI Student", 
      keywords: ["Machine Learning", "Speech Communication"],
      publications: [
      { title: "LinkedIn", link : "https://www.linkedin.com/in/niall-grogan-a17482228/"}],
      photo: "https://diliberg.github.io/websiteDiLibertoLabImages/2025Niall.jpg"
    },
    {
      name: "Anna Sawicka", 
      role: "MCS Student",
      keywords: ["Speech","EEG","Machine Learning"],
      publications: [
        {title: "LinkedIn", link: "https://www.linkedin.com/in/annasawicka/"}],
      photo: "https://diliberg.github.io/websiteDiLibertoLabImages/2025Anna.jpg"      
    },
    {
      name: "Tom Gilbride", 
      role: "MCS Student"
    },
    {
      name: "Maria Mezquita Garcia-Poggio", 
      role: "MAI Student"
    }
  ],
  alumni2425: [
    {
      name: "Meaghan McGoldrick",
      role: "MAI Student",
      keywords: ["Sign language", "EEG"]
    },
    {
      name: "Arshad Mohammed",
      role: "MCS Student",
      keywords: ["Speech production", "Decoding", "Transformers"],
      photo: "https://diliberg.github.io/websiteDiLibertoLabImages/2024Arshad.jpg"
    },
    {
      name: "Holly Daly",
      role: "MCS Student",
      keywords: ["Hyperscanning", "EEG", "Speech communication"]
    },
    {
      name: "Evander Darius Sequeira",
      role: "MSc Student",
      keywords: ["Speech production", "EEG"],
      photo: "https://diliberg.github.io/websiteDiLibertoLabImages/2024Evander.jpg",
      publications: [
        { title: "Website", link: "https://evanderds.github.io/" },
        { title: "LinkedIn", link: "https://www.linkedin.com/in/evanderds" }
      ]
    },
    {
      name: "Sathvika Thorali Suresh",
      role: "MSc Student",
      keywords: ["Second language learning", "large language models"],
      publications: [
        { title: "LinkedIn", link: "https://www.linkedin.com/in/sathvits" }
      ],
      photo: "https://diliberg.github.io/websiteDiLibertoLabImages/2024Sathvika.jpg"
    },
    {
      name: "Sudheendra Neela",
      role: "MSc Student",
      keywords: ["Speech perception", "EEG", "large language models"],
      publications: [
        { title: "LinkedIn", link: "https://www.linkedin.com/in/sudheendra-neela/" }
      ],
      photo: "https://diliberg.github.io/websiteDiLibertoLabImages/2024Sudheendra.jpg"
    },
    {
      name: "Sahana Hegde",
      role: "MSc Student",
      keywords: ["Music enjoyment", "EEG"],
      photo: "https://diliberg.github.io/websiteDiLibertoLabImages/2024Sahana.jpg"
    },
    {
      name: "Cillian French",
      role: "BA ICS Student",
      keywords: ["Big data", "Open Science", "CNSP", "TRF"],
      photo: "https://diliberg.github.io/websiteDiLibertoLabImages/2024Cillian.jpg"
    }
  ],
  alumni2324: [
    {
      name: "Fionn O'Connor",
      role: "MCS Student and RA",
      keywords: ["Speech perception", "humour", "EEG"]
    },
    {
      name: "Aritro De",
      role: "BA ICS Student",
      keywords: ["Pupillometry", "Auditory perception"]
    },
    {
      name: "Yifan Zhu",
      role: "MSc Student",
      keywords: ["Music perception", "EEG", "Music decoding"]
    },
    {
      name: "Sebastin Regitz",
      role: "MSc Student",
      keywords: ["Music perception", "EEG", "Music decoding"]
    },
    {
      name: "Haozhe Ma",
      role: "MSc Student",
      keywords: ["Sign language perception", "EEG", "image processing"]
    },
    {
      name: "Chiara D'Ercoli",
      role: "MSc Student",
      keywords: ["Speech perception", "EEG", "large language models"]
    }
  ],
  alumni2223: [
    {
      name: "Isabel Moulton",
      role: "MAI Student",
      keywords: ["Speech Perception", "Statistical learning", "Decision making"],
      photo: "https://diliberg.github.io/websiteDiLibertoLabImages/2022isabel.jpg"
    },
    {
      name: "Jeroen Lemsom",
      role: "MSc Student",
      keywords: ["Humor", "Speech Perception", "Statistics"],
      photo: "https://diliberg.github.io/websiteDiLibertoLabImages/2022jeroen.jpg"
    },
    {
      name: "Mehak Roy",
      role: "MSc Student",
      keywords: ["Speech Perception", "Speech reconstruction", "Auditory imagery"],
      photo: "https://diliberg.github.io/websiteDiLibertoLabImages/2022mehak.jpg"
    },
    {
      name: "Satwick Chandra",
      role: "BA ICS Student",
      keywords: ["Open science", "CNSP"],
      photo: "https://diliberg.github.io/websiteDiLibertoLabImages/2022satwik.jpg"
    },
    {
      name: "John O'Doherty",
      role: "MCS Student",
      keywords: ["Music decoding", "Machine learning"],
      photo: "https://diliberg.github.io/websiteDiLibertoLabImages/2022john.jpg"
    }
  ],
  alumni2122: [
    {
      name: "Kevin Reynolds",
      role: "MSc Student",
      keywords: ["Machine learning", "Music perception", "Statistical learning"],
      photo: "https://diliberg.github.io/websiteDiLibertoLabImages/kevinReynolds.jpg"
    },
    {
      name: "Sophie Crowley",
      role: "MSc Student",
      keywords: ["EEG Decoding", "Speech Reconstruction", "Linguistics"],
      photo: "https://diliberg.github.io/websiteDiLibertoLabImages/sophieCrowley.jpg"
    },
    {
      name: "Sean Brieffies",
      role: "MSc Student",
      keywords: ["Statistical learning", "Auditory perception in infants"]
    },
    {
      name: "Ross McCrann",
      role: "MCS Student",
      keywords: ["Machine Learning", "Open data"]
    },
    {
      name: "Nissimol Aji",
      role: "MCS Student",
      keywords: ["Music perception"]
    }
  ],
  pastStaff: [
    {
      name: "Aoife Igoe",
      role: "Research Assistant (2023)",
      keywords: ["Speech perception", "Large language models", "EEG data collection", "CNSP"]
    }
  ],
  visitors: [
    {
      name: "Simon Geirnaert", 
      role: "Postdoctoral Researcher", 
      keywords: ["Signal Processing", "EEG"], 
      photo: "https://diliberg.github.io/websiteDiLibertoLabImages/2026Simon.jpg"
    },
    {
      name: "Joaquín Ordoñez", 
      role: "Predoctoral Researcher", 
      keywords: ["Sign Language", "Deafness", "Motion Tracking"], 
      photo: "https://diliberg.github.io/websiteDiLibertoLabImages/Joaquin_2026.jpg"
    },
    {
      name: "Giorgio Frego", 
      role: "PhD student", 
      keywords: ["Music decoding", "EEG"], 
      photo: "https://diliberg.github.io/websiteDiLibertoLabImages/2025giorgiof.jpg"
    },
    {
      name: "Antonia Schuerg",
      role: "Erasmus+ student",
      keywords: ["EEG", "Music perception"]
    },
    {
      name: "Giorgia Cantisani",
      role: "Postdoc Research Visitor (Ecole Normal Superieure, 2022-23)",
      keywords: ["Speech and Music perception", "Source separation", "Machine learning"],
      publications: [
        { title: "Latest preprint", link: "https://hal.science/hal-04529950/" }
      ],
      photo: "https://diliberg.github.io/websiteDiLibertoLabImages/giorgiaCantisani.jpg"
    },
    {
      name: "Frank Sierra",
      role: "Post PhD Research Visitor (Max Planck Institute for Empirical Aesthetics, 2022-23)",
      keywords: ["Time perception", "Neural Decoding", "EEG"],
      photo: "https://diliberg.github.io/websiteDiLibertoLabImages/2022frank.jpg"
    },
    {
      name: "Jwaad Hussain",
      role: "Visiting Student (Middlesex Univ, 2023)",
      keywords: ["Speech and music processing", "EEG", "ageing"]
    },
    {
      name: "Giorgio Piazza",
      role: "Visiting Student (BCBL, 2023)",
      keywords: ["Speech perception", "Phonological processing", "EEG"],
      publications: [
        { title: "Latest preprint", link: "https://www.biorxiv.org/content/10.1101/2024.09.02.610805.abstract" },
        { title: "CNSP2023 talk", link: "https://www.data.cnspworkshop.net/CNSP2023_videos/session1d.mp4" }
      ],
      photo: "https://i1.rgstatic.net/ii/profile.image/11431282128365079-1779096808941_Q128/Giorgio-Piazza-2.jpg"
    },
    {
      name: "Jordi Martorell",
      role: "Visiting Student (BCBL, 2022)",
      keywords: ["Sentence processing", "Syntax", "Predictive processing", "Oscillations", "EEG/MEG"],
      photo: "https://th.bing.com/th/id/OIP.peejJT2qgQVPgEGe2wlCHwHaHa?w=156&h=180&c=7&r=0&o=5&dpr=3&pid=1.7"
    }
  ]
};

function KeywordsList({ keywords }: { keywords?: string[] }) {
  if (!keywords?.length) return null;
  
  return (
    <div className="flex flex-wrap gap-2 mt-2">
      {keywords.map((keyword, index) => (
        <span 
          key={index}
          className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700"
        >
          {keyword}
        </span>
      ))}
    </div>
  );
}

function TeamSection({ title, members }: { title: string; members: TeamMember[] }) {
  if (!members?.length) return null;
  
  const defaultBrainImage = "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?auto=format&fit=crop&q=80&w=200&h=200";
  
  return (
    <div className="mb-12">
      <h3 className="text-xl font-semibold mb-6 text-gray-800">{title}</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {members.map((member, index) => (
          <div key={index} className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow flex flex-col border border-gray-100">
            <div className="flex gap-4">
              <img
                src={member.photo || defaultBrainImage}
                alt={member.name}
                className={`w-24 h-24 object-cover rounded-full flex-shrink-0 ${!member.photo ? 'opacity-70 grayscale' : ''}`}
              />
              <div>
                <h4 className="font-semibold text-gray-900">{member.name}</h4>
                <p className="text-gray-600 text-sm mb-2">{member.role}</p>
                {member.description && (
                  <p className="text-gray-600 text-sm">{member.description}</p>
                )}
                {member.publications && (
                  <div className="mt-2 space-y-1">
                    {member.publications.map((pub, idx) => (
                      <a
                        key={idx}
                        href={pub.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block text-blue-600 hover:text-blue-800 text-sm"
                      >
                        {pub.title} <ExternalLink className="inline h-3 w-3" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <KeywordsList keywords={member.keywords} />
          </div>
        ))}
      </div>
    </div>
  );
}
export function Alumni() {
  return (
    <div className="max-w-4xl">
      <h2 className="text-3xl font-semibold mb-8">Alumni</h2>     
      <TeamSection title="PhD Students" members={teamMembers.pastPhD} />
      <TeamSection title="Visiting Students/Researchers" members={teamMembers.visitors} />
      <TeamSection title="Research Staff" members={teamMembers.pastStaff} />
      <TeamSection title="Master's/Final year projects (2025-26)" members={teamMembers.alumni2526} />
      <TeamSection title="Master's/Final year projects (2024-25)" members={teamMembers.alumni2425} />
      <TeamSection title="Master's/Final year projects (2023-24)" members={teamMembers.alumni2324} />
      <TeamSection title="Master's/Final year projects (2022-23)" members={teamMembers.alumni2223} />
      <TeamSection title="Master's/Final year projects (2021-22)" members={teamMembers.alumni2122} />
    </div>
  );
}
