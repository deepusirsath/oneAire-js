// Prop Types

// To improve code quality and catch bugs early,
// you can specify the types of props a component expects using PropTypes.
// This is particularly useful for larger applications:

import PropTypes from 'prop-types';

const Greeting = ({ name }) => {
    return <h1>Hello, {name}!</h1>;
};

Greeting.propTypes = {
    name: PropTypes.string
};
