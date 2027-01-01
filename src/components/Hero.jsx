import "./Hero.css"
import {FaGithub, FaLinkedin} from "react-icons/fa"

function Hero () {
    return (
        <section id="center">
        <div className="hero-content">
            <h1>Justice Bedzrah, <span>Software Engineer</span></h1>
            <p>
                AI & Software Engineer (Fullstack Developer in progress)
            </p>
        <div className="hero-buttons">
            <a href="#projects">View My Projects</a>
            <a href="#contact">Contact Me</a>
            
        </div>
        <div className="hero-socials">
            <a href="https://github.com/Justice-Bedzrah" target="_blank" rel="noopener noreferrer" aria-label="Visit my GitHub profile">
                <FaGithub size={22} />
            </a>
            <a href="https://www.linkedin.com/in/justice-bedzrah/" target="_blank" rel="noopener noreferrer" aria-label="Visit my LinkedIn profile">
                <FaLinkedin size={22} />
            </a>
        </div>
        </div>
        <div className="hero-image">
            <img src="/justice.jpg" alt="Justice Bedzrah" />
        </div>

        </section>
    )
}

export default Hero;