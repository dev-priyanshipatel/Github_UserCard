import { useEffect, useState } from "react"
import Searchbox from "./components/Searchbox"
import UserCard from "./components/UserCard";

const App = () => {
  const [userdata , setuserData] = useState({});
  const [userName , setUserName] = useState("octocat");

  useEffect(() => {
    const fetchApi = async() => {
        if(userName != ""){
          const URL = "https://api.github.com/users";
          const res = await fetch(`${URL}/${userName}`);
          const data = await res.json();

          if(res.status === 404){
            alert("Invalid username");
            return;
          };
          console.log(data)

          setuserData(data);
        }
    }
    fetchApi();
  },[userName])

  const fetchUserData = () => {
    let name = document.getElementById("input-user").value.trim();
    if (!name){
      alert("Enter Valid username");
      return;
    };
    setUserName(name);
  }


  return (
    <div className="bg-wrapper">
      <div className="container"> 
        <h1 className="text-center text-white py-3">Github Usercard</h1>
        <div className="d-flex flex-column justify-content-center align-items-center p-3">
          <Searchbox  fetchUserData = {fetchUserData} />
          <UserCard 
            img = {userdata.avatar_url}
            name = {userdata.name}
            location = {userdata.location}
            followers = {userdata.followers}
            following = {userdata.following}
            repo = {userdata.public_repos}
            repoUrl = {userdata.html_url}
            />
        </div>
    </div>
    </div>  
  )
}

export default App