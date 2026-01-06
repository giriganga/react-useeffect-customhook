import useAxios from "./hooks/useAxios.js";

const UserList = () => {
    const config = { url: "https://jsonplaceholder.typicode.com/users", method: "GET" }
    const { data: users, loading, error } = useAxios(config);
    if (loading) {
        return (<p>loading</p>);
    }

    if (error) {
        return (<p>{error.message}</p>);
    }

    return (
        <ul>
            {users?.map(user => {
                return (<li key={user.id}>{user.name}</li>);
            })}
        </ul>
    );
}
export default UserList;