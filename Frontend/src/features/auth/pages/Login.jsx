import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router'
import "../auth.form.scss"
import { useAuth } from '../hooks/useAuth'

const Login = () => {

    const { loading, handleLogin } = useAuth()
    const navigate = useNavigate()

    const [ email, setEmail ] = useState("")
    const [ password, setPassword ] = useState("")
    const [ showPassword, setShowPassword ] = useState(false)
    const [ errorMessage, setErrorMessage ] = useState("")

    const isFormReady = email.trim() && password.trim()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setErrorMessage("")

        const result = await handleLogin({
            email: email.trim(),
            password
        })

        if (result?.success) {
            navigate('/')
            return
        }

        setErrorMessage(result?.error || "We couldn't sign you in. Please try again.")
    }

    if (loading) {
        return (
            <main className="auth-page auth-page--loading">
                <div className="auth-loading-card">
                    <div className="auth-loading-card__pulse" />
                    <h1>Signing you in...</h1>
                    <p>Preparing your interview workspace.</p>
                </div>
            </main>
        )
    }

    return (
        <main className="auth-page">
            <section className="auth-shell">
                <div className="auth-showcase">
                    <p className="auth-showcase__eyebrow">AI Interview Coach</p>
                    <h1>Walk into every interview with a sharper story.</h1>
                    <p className="auth-showcase__copy">
                        Organize job targets, tailor your pitch, and turn your background into a focused interview strategy.
                    </p>

                    <div className="auth-showcase__highlights">
                        <article className="auth-highlight-card">
                            <span className="auth-highlight-card__value">30 sec</span>
                            <p>Average time to generate a personalized interview plan.</p>
                        </article>
                        <article className="auth-highlight-card">
                            <span className="auth-highlight-card__value">Resume + JD</span>
                            <p>Bring your experience together with the role requirements in one place.</p>
                        </article>
                    </div>

                    <ul className="auth-benefits">
                        <li>Targeted talking points based on the job description</li>
                        <li>Tailored positioning from your resume or self-summary</li>
                        <li>Reusable plans for every role you apply to</li>
                    </ul>
                </div>

                <div className="auth-card">
                    <div className="auth-card__header">
                        <span className="auth-chip">Welcome back</span>
                        <h2>Login to your account</h2>
                        <p>Pick up where you left off and continue building your next interview plan.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="auth-form">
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
                                <span>Use the password you created during registration.</span>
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
                                    autoComplete='current-password'
                                    placeholder='Enter your password'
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
                            {loading ? "Signing in..." : "Login"}
                        </button>
                    </form>

                    <p className="auth-switch">
                        Don&apos;t have an account? <Link to={"/register"}>Create one</Link>
                    </p>
                </div>
            </section>
        </main>
    )
}

export default Login
