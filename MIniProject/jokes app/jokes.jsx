import  {use, useState} from "react";
const app =( ) => {
    const{ setup , setSetup} = useState("");
    const{ delivery , setDelivery} = useState("");

    const {isloading , setIsloading} = useState(false);

    const fetchJoke = async () => {
        setIsloading(true);
        try{
        const response = await fetch("https://v2.jokeapi.dev/joke/Any?type=twopart&safe-mode");
        const data = await response.json();
        setSetup(data.setup);
        setDelivery(data.delivery);
        }
        catch(error){
            console.error("Error fetching joke:");
            console.log(error.message);
        }
        finally{
            setIsloading(false);
        }
        
    
    }

useEffect(() => {
    fetchJoke();
    return () => {
        setSetup("");
        setDelivery("");
    }
}, []);

return(
    <>
    {isloading ? (<h1>Loading joke...</h1>) : (
        <div>
            <h2>{setup}</h2>
            <p>{delivery}</p>
        </div>
    )}
    </>
);
};

export default app;