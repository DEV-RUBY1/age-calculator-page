import { useEffect, useState } from "react";
import {useSearchParams } from "react-router-dom";


//for the search bar
export const useCustomPara = (data) => {
    const [searchParams] = useSearchParams()

    const [filteredMovie, setFilteredMovie] = useState({})

    const searchInput = searchParams.get("search") ?? "";

    useEffect(()=>{
        if (data) {
            const searchMovies = data.filter((movie)=>{
                movie.title.toLowerCase().includes(searchInput.toLowerCase())
            })

            setFilteredMovie(searchMovies)
        }
    }, [searchInput, searchParams,data])

    return (searchInput, filteredMovie)
}