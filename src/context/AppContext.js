import React, { createContext, useState, useCallback } from "react";
import {baseUrl} from '../baseUrl';
import axios from "axios";

//1. first we have to create context
export const AppContext = createContext();

export default function AppContextProvider({children}){

    const [loading, setLoading] = useState(false);
    const [posts,setPosts] = useState([]);
    const [page,setPage] = useState(1);
    const [totalPages,setTotalPages] = useState(null);

const apiFetch = useCallback(async (page = 1) => {
    setLoading(true);
    let url = `${baseUrl}?page=${page}`;

    try {
        const { data } = await axios.get(url);
        console.log(data.posts);
        setPage(data.page);
        setPosts(data.posts);
        setTotalPages(data.totalPages);
    } catch (e) {
        console.log(e);
        setPage(1);
        setPosts([]);
        setTotalPages(null);
    } finally {
        setLoading(false);
    }
}, []);
const handelPages = useCallback((page) => {
    setPage(page);
    apiFetch(page);
}, [apiFetch]);

 

    const value = {
        loading,
        setLoading,
        posts,
        setPosts,
        page,
        setPage,
        totalPages,
        setTotalPages,
        apiFetch,
        handelPages
    }

    //2. provide API Context
    return <AppContext.Provider value={value}>
        {children}
    </AppContext.Provider>

}