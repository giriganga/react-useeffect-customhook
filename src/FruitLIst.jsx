import React from 'react';
import PropTypes from 'prop-types';

function UserList({ users }) {
    return (
        <ul>
            {users.map((user, index) => (
                <li key={index}>
                    {user}
                </li>
            ))}
        </ul>
    );
}

UserList.propTypes = {
    users: PropTypes.arrayOf(PropTypes.shape({
        id: PropTypes.number.isRequired,
        name: PropTypes.string.isRequired,
        email: PropTypes.string.isRequired
    })).isRequired
};
export default UserList;
