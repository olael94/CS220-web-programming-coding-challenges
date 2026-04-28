import ProjectCard from './ProjectCard/ProjectCard.jsx';

function App() {
  return (
    <>
      <ProjectCard
        name={'Ensign College'}
        logo={'/ensign.png'}
        content={
          'Working with the Product Team to discover strong solutions for a digital product to support hourly-based external recruiting services. Our platform is built on top of firebase technologies, including Firestore, Cloud Functions (NodeJS + Typescript), Sveltekit, and Typesense.'
        }
        link={'https://www.ensign.edu/'}
      />
    </>
  );
}

export default App;
