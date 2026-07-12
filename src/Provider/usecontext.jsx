import { createContext, useContext, useEffect, useState } from "react";

const MyContext = createContext();

export const MyContextProvider = ({ children }) => {
  const [theme, setTheme] = useState(
    localStorage.getItem("theme")
      ? localStorage.getItem("theme")
      : "light"
  );

  const [selected, setSelected] = useState("All");

  const [showCreatepage, SetShowCreatepage] = useState(false);
  const [loader, setShowLoader] = useState(true);
  const [search, setSearch] = useState('');


  
  const [apiBlogs, setApiBlogs] = useState([]);

  useEffect(() => {
    setShowLoader(true)
    const fetchData = async () => {
      try {
        const response = await fetch(
          "https://6a507a1ef45d5352b6124810.mockapi.io/blog"
        );

        const data = await response.json();
        await new Promise((resolve) => setTimeout(resolve, 3000));

       
        setApiBlogs(data);
      } catch (error) {
        console.log(error);
      }
      finally{
        setShowLoader(false)
      }
    };

    fetchData();

    
  }, []);
  const deleteBlog = async (id) => {
    try {
      await fetch(
        `https://6a507a1ef45d5352b6124810.mockapi.io/blog/${id}`,
        {
          method: "DELETE",
        }
      );
  
      console.log("Blog Deleted");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <MyContext.Provider
      value={{
        theme,
        setTheme,
        selected,
        setSelected,
        showCreatepage,
        SetShowCreatepage,
        apiBlogs,
        setApiBlogs,
        deleteBlog,
        search,
         setSearch,
         loader, 
         setShowLoader
      }}
    >
      {children}
    </MyContext.Provider>
  );
};

export const useMyContext = () => {
  return useContext(MyContext);
};