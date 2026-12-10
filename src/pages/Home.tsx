import { Link } from "react-router-dom";

function Home (){
    return (

        <main>
            <p>Hello, I am</p>
            <h1>Jun Mark Calida</h1>
            <h2>BSIT Student of CTU Danao</h2>

            <p>
                I love solving problems.
                I like learning new things when it comes to coding.
            </p>

            <Link to = "/Projects"> View my Recent Projects </Link>
        </main>
    );
}

export default Home;