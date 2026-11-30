import styles from "./Selection.module.css"
import { Link } from "react-router-dom";



export default function TechnologySelect(){
    const technologies = [
        { id: "javascript", label: "JavaScript",image: "./images/technologies/javaScript.png", available: true },
        { id: "typescript", label: "TypeScript", image: "./images/technologies/Typescript.png", available: false },
        { id: "react", label: "React", image: "./images/technologies/react.png", available: false },
        { id: "html", label: "HTML", image: "./images/technologies/html.png", available: false },
        { id: "css", label: "CSS", image: "./images/technologies/css.png", available: false },
        { id: "nodejs", label: "Node.js", image: "./images/technologies/nodeJs.png", available: false },
        { id: "sql", label: "SQL", image: "./images/technologies/sql.png", available: false },
        { id: "python", label: "Python", image: "./images/technologies/python.png", available: false },
    ];
    
    return(
        <section>
            <h1>Choose a technology</h1>
            <ul className={styles.grid}>
                {technologies.map(technology => {
                    return (
                        <li key={technology.id}
                            
                        >
                            <Link to={`/${technology.id}`}>
                                <div className={styles.card}>
                                    <img src={technology.image} alt="" className={styles.image}/>                              
                                    <button className={styles.button}>{technology.label}</button>
                                </div>
                            </Link>
                        </li>
                    )
                })}
            </ul>
        </section>
    )
}