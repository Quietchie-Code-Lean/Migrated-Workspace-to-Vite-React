import Header from "../layout/Header.jsx"

const Home = () => {
    return (

        <>
            <Header />
            <div className="home">

                <section className="home-hero">
                    <h1>React Practice Workspace</h1>
                    <p>
                    A reusable learning environment built with Vite + React, designed to
                    migrate my JavaScript practice workflow into a modern frontend stack.
                    </p>
                </section>

                <section className="home-overview">
                    <h2>Workspace Overview</h2>
                    <p>
                    This workspace was created as a practice environment for migrating to
                    Vite + React. Its main purpose is to replicate and adapt my previous
                    working framework, preserving the learning workflow while adopting
                    modern frontend technologies.
                    </p>
                </section>

                <section className="home-goals">
                    <h2>Learning Goals</h2>
                    <ul>
                    <li>Strengthen my understanding of React fundamentals</li>
                    <li>Learn and apply the Vite development workflow</li>
                    <li>Build reusable and scalable component structures</li>
                    <li>Practice a professional Git-based workflow</li>
                    </ul>
                </section>

                <section className="home-template">
                    <h2>What is the Template?</h2>
                    <p>
                    The template represents the stable base of this workspace. It is kept
                    clean and untouched in the main branch, serving as a reference point
                    for all future practices and experiments.
                    </p>
                </section>

                <section className="home-workflow">
                    <h2>Workflow & Branch Strategy</h2>
                    <ul>
                    <li>The main branch represents the base template</li>
                    <li>Each practice is developed in a separate branch</li>
                    <li>Every branch focuses on a specific learning objective</li>
                    </ul>
                </section>

                <section className="home-closing">
                    <p>
                    This workspace evolves alongside my learning journey, serving both as
                    a technical playground and a structured documentation of progress.
                    </p>
                </section>

            </div>
        </>

    );
};

export default Home;