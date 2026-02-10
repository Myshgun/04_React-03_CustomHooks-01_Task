import { useEffect, useState } from "react";

export function useFetch(url) {
	const [data, setData] = useState(null);
	const [error, setError] = useState(null);
	const [isLoading, setIsLoading] = useState(false);

	function refetch(props) {
		const queryString = new URLSearchParams(props.params);

		fetch(`${url}?${queryString}`)
			.then((res) => res.json())
			.then((data) => {
				setData(data);
			})
			.catch((error) => {
				setError(error);
			})
			.finally(() => {
				setIsLoading(false);
			});
	}

	useEffect(() => {
		setIsLoading(true);
		fetch(url)
			.then((res) => res.json())
			.then((data) => setData(data))
			.catch((err) => setError(err))
			.finally(() => setIsLoading(false));
	}, [url]);

	return { data, isLoading, error, refetch };
}
