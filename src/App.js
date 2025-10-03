import "./App.css";
const skills = [
  {
    skill: "HTML+CSS",
    level: "advanced",
    color: "#2662ea",
  },
  {
    skill: "JavaScript",
    level: "advanced",
    color: "#efd81d",
  },
  {
    skill: "Angular",
    level: "advanced",
    color: "#c3dcaf",
  },
  {
    skill: "Python",
    level: "intermediate",
    color: "#384f33",
  },
  {
    skill: "React",
    level: "advanced",
    color: "#60dafb",
  },
  {
    skill: "Huggingface",
    level: "beginner",
    color: "#ff3b00",
  },
];

export default function App() {
  return (
    <div className="card">
      <Avatar />
      <div className="data">
        <Intro />
        <Skillset />
      </div>
    </div>
  );
}

function Avatar() {
  return (
    <img
      className="avatar"
      src="https://media.licdn.com/dms/image/v2/D4E03AQG8GCkMi20Z6w/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1730443401279?e=2147483647&v=beta&t=RjT8rMGHFCB0qn1oiJxchrV27Ij2T9HZaiwgUV9ppjw"
      alt="Satish Konduru"
    />
  );
}

function Intro() {
  return (
    <div>
      <h1>Satish Konduru</h1>
      <p>
        Full Stack web Developer & International IT Trainer. When Not codeing or
        preparing a course, I like to play with my DOG (REX)
      </p>
    </div>
  );
}

function Skillset() {
  return (
    <div className="skill-set">
      {skills.map((skill) => (
        <Skill skill={skill.skill} color={skill.color} level={skill.level} />
      ))}
    </div>
  );
}

function Skill({ skill, color, level }) {
  return (
    <div className="skill" style={{ backgroundColor: color }}>
      <span>{skill}</span>
      <span>
        {level === "beginner" && "👶"}
        {level === "intermediate" && "👍"}
        {level === "advanced" && "💪"}
      </span>
    </div>
  );
}
