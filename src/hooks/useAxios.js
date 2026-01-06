import { useState, useEffect } from "react";
import axios from "axios";

const useAxios = (config) => {
    const [loading, setLoading] = useState(false);
    const [data, setData] = useState(null);
    const [error, setError] = useState(null);

    const fetchData = async () => {
        try {
            const response = await axios(config);
            setData(response.data);
            setError(null);
        }
        catch (err) {
            setError(err);
            setData(null);
        }
        finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchData();
    }, []);

    return { data, loading, error };
}

export default useAxios;