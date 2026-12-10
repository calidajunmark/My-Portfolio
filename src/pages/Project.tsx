import ProjectCard from "../Components/ProjectCard";

function Projects(){
    return (
        <main>
            <h1>Projects</h1>

            <ProjectCard
            title="Bakery POS System"
            description="A bakery can encode its latest sales for monitoring and data gathering."
            tech="React, Css"
            />
            <ProjectCard
            title="Cafe Online Store"
            description="Cafe customers can purchase coffees/drinks online via delivery"
            tech="HTML, CSS, JavaScript"
            />
            <ProjectCard
            title="Bakery Admin Dashboard System"
            description="Admin can track the sales and monitor customers via built in CRM"
            tech="React, CSS"
            />

        </main>
    );
}

export default Projects;