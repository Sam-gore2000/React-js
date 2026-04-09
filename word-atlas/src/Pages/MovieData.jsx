  export const MovieData = async () => {
    try {
      let response = await fetch("https://jsonplaceholder.typicode.com/posts");
      let data = await response.json();
   return data;
    } catch (error) {
      console.log(error);
    }
  };
   