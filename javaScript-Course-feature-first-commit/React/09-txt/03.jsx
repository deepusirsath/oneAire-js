// Passing Props

// Props can be passed in various forms, including strings, numbers, objects, arrays, and functions:

const UserCard = ({ user, onClick }) => {
    return (
        <div onClick={() => onClick(user.id)}>
            <h2>{user.name}</h2>
            <p>{user.email}</p>
        </div>
    );
};

// Usage
<UserCard
    user={{ id: 1, name: 'Jane Doe', email: 'jane@example.com' }}
    onClick={(id) => alert(`User ID: ${id}`)}
/>;
