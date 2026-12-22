import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();

  return (
    <div className="login">
      <h2>Login as</h2>

      <button className="btn btn-primary" onClick={() => login("admin")}>
        Admin
      </button>

      <button className="btn btn-primary" onClick={() => login("manager")}>
        Manager
      </button>

      <button className="btn btn-primary" onClick={() => login("member")}>
        Member
      </button>
    </div>
  );
}