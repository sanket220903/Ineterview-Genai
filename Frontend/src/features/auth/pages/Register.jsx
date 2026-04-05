import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router'
import "../auth.form.scss"
import { useAuth } from '../hooks/useAuth'

const Register = () => {

    const navigate = useNavigate()
    const [ username, setUsername ] = useState("")
    const [ email, setEmail ] = useState("")
    const [ password, setPassword ] = useState("")
    const [ showPassword, setShowPassword ] = useState(false)
    const [ errorMessage, setErrorMessage ] = useState("")

    const { loading, handleRegister } = useAuth()

    const isFormReady = username.trim() && email.trim() && password.trim()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setErrorMessage("")

        const result = await handleRegister({
            username: username.trim(),
            email: email.trim(),
            password
        })

        if (result?.success) {
            navigate("/")
            return
        }

        setErrorMessage(result?.error || "We couldn't create your account. Please try again.")
    }

    if (loading) {
        return (
            <main className="auth-page auth-page--loading">
                <div className="auth-loading-card">
                    <div className="auth-loading-card__pulse" />
                    <h1>Creating your account...</h1>
                    <p>Setting up your interview workspace.</p>
                </div>
            </main>
        )
    }

    return (
        <main className="auth-page">
            <section className="auth-shell">
                <div className="auth-showcase auth-showcase--register">
                    <p className="auth-showcase__eyebrow">Personalized Prep Starts Here</p>
                    <h1>Create an account and turn applications into structured interview plans.</h1>
                    <p className="auth-showcase__copy">
                        Save your roles, compare match scores, and come back to the exact talking points you need before every interview.
                    </p>

                    <div className="auth-showcase__timeline">
                        <div className="timeline-step">
                            <span>1</span>
                            <div>
                                <h3>Add your target role</h3>
                                <p>Paste a job description to anchor your prep around the real opportunity.</p>
                            </div>
                        </div>
                        <div className="timeline-step">
                            <span>2</span>
                            <div>
                                <h3>Share your background</h3>
                                <p>Upload a resume or write a quick summary of your experience.</p>
                            </div>
                        </div>
                        <div className="timeline-step">
                            <span>3</span>
                            <div>
                                <h3>Get a focused plan</h3>
                                <p>Review tailored strengths, gaps, and talking points before the interview.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="auth-card">
                    <div className="auth-card__header">
                        <span className="auth-chip">New account</span>
                        <h2>Create your workspace</h2>
                        <p>Start saving tailored interview strategies and keep your preparation organized.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="auth-form">
                        <div className="input-group">
                            <label htmlFor="username">Username</label>
                            <div className="input-control">
                                <span className="input-control__icon" aria-hidden="true">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21a8 8 0 1 0-16 0" /><circle cx="12" cy="7" r="4" /></svg>
                                </span>
                                <input
                                    value={username}
                                    onChange={(e) => { setUsername(e.target.value) }}
                                    type="text"
                                    id="username"
                                    name='username'
                                    autoComplete='username'
                                    placeholder='Choose a username'
                                    required
                                />
                            </div>
                        </div>

                        <div className="input-group">
                            <label htmlFor="email">Email</label>
                            <div className="input-control">
                                <span className="input-control__icon" aria-hidden="true">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" /><path d="m22 7-10 7L2 7" /></svg>
                                </span>
                                <input
                                    value={email}
                                    onChange={(e) => { setEmail(e.target.value) }}
                                    type="email"
                                    id="email"
                                    name='email'
                                    autoComplete='email'
                                    placeholder='name@example.com'
                                    required
                                />
                            </div>
                        </div>

                        <div className="input-group">
                            <div className="input-group__row">
                                <label htmlFor="password">Password</label>
                                <span>Use at least 8 characters for a stronger login.</span>
                            </div>
                            <div className="input-control">
                                <span className="input-control__icon" aria-hidden="true">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
                                </span>
                                <input
                                    value={password}
                                    onChange={(e) => { setPassword(e.target.value) }}
                                    type={showPassword ? "text" : "password"}
                                    id="password"
                                    name='password'
                                    autoComplete='new-password'
                                    minLength={8}
                                    placeholder='Create a secure password'
                                    required
                                />
                                <button
                                    type="button"
                                    className="input-control__action"
                                    onClick={() => setShowPassword((currentValue) => !currentValue)}>
                                    {showPassword ? "Hide" : "Show"}
                                </button>
                            </div>
                        </div>

                        {errorMessage && <p className="auth-feedback auth-feedback--error">{errorMessage}</p>}

                        <button
                            className='button primary-button auth-submit'
                            disabled={!isFormReady}>
                            {loading ? "Creating account..." : "Create account"}
                        </button>
                    </form>

                    <p className="auth-switch">
                        Already have an account? <Link to={"/login"}>Login</Link>
                    </p>
                </div>
            </section>
        </main>
    )
}

export default Register
