import React from "react";
const Portfolio = () => {
  const projects = [
    {
      title: "Developed for Textile Manufacturers ",
      img: "/Textile.png", 
      link: "https://wittywolf.netlify.app/"
    },
    {
      title: "E-commerce Store",
      img: "/fgjk.png",
      link: "https://fgjk.dukan.pk"
    },
    {
      title: "AI SaaS Web",
      img: "/flux.png",
      link: "https://fluxaipk.netlify.app"
    }
  ];

  return (
    <section id="portfolio" className="section fade-in">
      <h2>Portfolio</h2>
      <div className="projects">
        {projects.map((project, index) => (
          <a
            key={index}
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="project-card"
          >
            <img
              src={project.img}
              alt={project.title}
              className="project-img"
            />
            <h3>{project.title}</h3>
          </a>
        ))}
      </div>
    </section>
  );
};

export default Portfolio;
