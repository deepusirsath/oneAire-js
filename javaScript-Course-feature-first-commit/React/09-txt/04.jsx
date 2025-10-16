// Default Props

// You can define default props for a component to ensure that it has fallback values if certain props are not provided:

const Greeting = ({ name = 'Guest' }) => {
    return <h1>Hello, {name}!</h1>;
};

// Usage without providing 'name' prop
<Greeting />;
