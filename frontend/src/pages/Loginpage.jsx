import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const [name, setName] = useState("");
  const navigate = useNavigate();

  const login = () => {
    if (!name) return alert("Enter name");
    localStorage.setItem("user", name);
    navigate("/dashboard");
  };

  return (
    <div style={{display:"flex",height:"100vh",alignItems:"center",justifyContent:"center"}}>
      <div style={{padding:40,background:"#111",borderRadius:10}}>
        <h2>Login</h2>
        <input
          placeholder="Enter name"
          value={name}
          onChange={e=>setName(e.target.value)}
        />
        <button onClick={login}>Enter</button>
      </div>
    </div>
  );
}