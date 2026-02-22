import { useState, type FormEvent } from 'react'
import Button from 'react-bootstrap/Button'
import Col from 'react-bootstrap/Col'
import Container from 'react-bootstrap/Container'
import Form from 'react-bootstrap/Form'
import Row from 'react-bootstrap/Row'
import { Navigate, useNavigate } from 'react-router-dom'
import { FaFacebookF, FaGoogle, FaKey, FaLinkedinIn, FaTwitter } from 'react-icons/fa'
import { FaPersonWalking } from 'react-icons/fa6'
import { useAppDispatch, useAppSelector } from '../app/hooks'
import {
  clearAuthStorage,
  login,
  saveAuthToStorage,
  selectIsAuthenticated,
} from '../features/auth/authSlice'

export const PASSWORD_REGEX = /^(?=.*[A-Z])(?=.*\d)(?=.*[^\w\s]).{8,}$/

interface FormErrors {
  username?: string
  password?: string
}

const socialIcons = [FaGoogle, FaFacebookF, FaLinkedinIn, FaTwitter]

function LoginPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const isAuthenticated = useAppSelector(selectIsAuthenticated)

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [errors, setErrors] = useState<FormErrors>({})

  if (isAuthenticated) {
    return <Navigate to="/home" replace />
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const validationErrors: FormErrors = {}
    const trimmedUsername = username.trim()

    if (!trimmedUsername) {
      validationErrors.username = 'Username or email is required.'
    }

    if (!PASSWORD_REGEX.test(password)) {
      validationErrors.password =
        'Password must be at least 8 characters long and include 1 uppercase letter, 1 number, and 1 symbol.'
    }

    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      return
    }

    dispatch(login({ rememberMe }))

    if (rememberMe) {
      saveAuthToStorage({
        isAuthenticated: true,
        rememberMe: true,
      })
    } else {
      clearAuthStorage()
    }

    navigate('/home', { replace: true })
  }

  return (
    <main className="login-page">
      <Container className="login-shell">
        <Row className="align-items-center g-4 g-lg-5">
          <Col xs={12} lg={5}>
            <section className="login-form-panel">
              <h1 className="login-title">Sign In</h1>
              <p className="login-subtitle">
                New user?{' '}
                <a href="#" className="signup-link">
                  Create an account
                </a>
              </p>

              <Form noValidate onSubmit={handleSubmit}>
                <Form.Group className="mb-3" controlId="usernameOrEmail">
                  <Form.Control
                    type="text"
                    value={username}
                    onChange={(event) => setUsername(event.target.value)}
                    placeholder="Username or email"
                    aria-label="Username or email"
                    isInvalid={Boolean(errors.username)}
                    className="auth-input"
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.username}
                  </Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-3" controlId="password">
                  <Form.Control
                    type="password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Password"
                    aria-label="Password"
                    isInvalid={Boolean(errors.password)}
                    className="auth-input"
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.password}
                  </Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-4" controlId="rememberMe">
                  <Form.Check
                    type="checkbox"
                    className="remember-check"
                    label="Keep me signed in"
                    checked={rememberMe}
                    onChange={(event) => setRememberMe(event.target.checked)}
                  />
                </Form.Group>

                <Button type="submit" className="auth-submit-btn">
                  Sign In
                </Button>
              </Form>

              <div className="auth-divider">
                <span>Or Sign In With</span>
              </div>

              <div className="social-list" aria-label="Social sign in links">
                {socialIcons.map((Icon, index) => (
                  <button
                    key={`social-${index}`}
                    type="button"
                    className="social-icon-btn"
                    aria-label="Social auth icon"
                  >
                    <Icon />
                  </button>
                ))}
              </div>
            </section>
          </Col>

          <Col lg={7} className="d-none d-lg-block">
            <section className="login-illustration" aria-hidden="true">
              <FaKey className="illustration-key" />
              <FaPersonWalking className="illustration-walker" />
            </section>
          </Col>
        </Row>
      </Container>
    </main>
  )
}

export default LoginPage
