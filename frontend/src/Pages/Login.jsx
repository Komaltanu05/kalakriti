import "./Login.css";
import { FaGoogle, FaFacebookF, FaLinkedinIn } from "react-icons/fa";
import { Link } from 'react-router-dom'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { loginUser } from './frontendApi'
const Login = () => {
    const navigate = useNavigate()
    const [form, setForm] = useState({
        email: "", password: ""
    })
    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            const res = await loginUser(form)
            console.log("res from loginUser", res)
            localStorage.setItem("token", res?.data.token)
            localStorage.setItem("role", res?.data?.role)
            alert("Login Successfully")
            const ROLE = res?.data?.role
            ROLE === "admin" ? navigate("/admin") : navigate("/categories")
        } catch (err) {
            console.log(err)
            alert(err.response?.data?.message)
        }
    }

    return (
        <div className="login-page" >
            <form onSubmit={handleSubmit}>
                <div className="login-card ">
                    <div className="logo">🎨</div>

                    <h2>Welcome Back!</h2>

                    <p className="subtitle">
                        Login to continue your artistic journey
                    </p>

                    <input
                        type="email"
                        placeholder="Email Address"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        value={form.password}
                        onChange={(e) => setForm({ ...form, password: e.target.value })}
                    />

                    <Link to="/forgot-password" className="forgot-password">
                        Forgot Password?
                    </Link>

                    <button
                        className="login-btn"
                        type="submit"
                    >
                        LOGIN
                    </button>

                    <div className="divider">
                        OR
                    </div>

                    <div className="social">
                        <button>
                            <FaGoogle />
                        </button>

                        <button>
                            <FaFacebookF />
                        </button>

                        <button>
                            <FaLinkedinIn />
                        </button>
                    </div>

                    <p className="signup">
                        Don't have an account? <Link to="/signup">Sign Up</Link>
                    </p>
                </div>
            </form>
        </div>
    );
}

export default Login;