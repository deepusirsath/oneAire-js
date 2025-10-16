// Props in Functional Components

import React from 'react';

const Greeting = (props) => {
    return <h1>Hello, {props.name}!</h1>;
};

// Usage
<Greeting name="John" />;