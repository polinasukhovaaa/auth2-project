import './App.css';
import { useState } from 'react';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import CircularProgress from '@mui/material/CircularProgress';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Alert from '@mui/material/Alert';
import { sha256 } from 'crypto-js/sha256';

function LoginForm() {
    const [login, setLogin] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try{
        const hashedPassword = sha256(password).toString();

        const response = await fetch('http://localhost:5555/api/authorize',{
            method:'POST',
            headers:{
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                username: login,
                password: hashedPassword
            })
        });

        if (response.status === 200){
            setSuccess('Успешно');
        }
        else if (response.status === 400){
            setError('Bad request');
        }
        else if (response.status === 500){
            setError('Internal server error')
        }
        }
        catch(error){
            setError('Нет ответа от сервера');
        }
        finally{
            setLoading(false);
        }
    };
    return(
        <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                padding: '5vh 5vw',
                minHeight: '100vh'
            }}
        >
            <img
                src="/logo.svg"
                style={{
                    width: '10vw',
                    height: '10vw',
                    marginBottom: '3vh'
                }}
            />

            <Typography
                variant="h4"
                gutterBottom
            >
                Авторизация
            </Typography>

            <TextField
                label="Логин"
                value={login}
                onChange={(e) => setLogin(e.target.value)}
                required
                fullWidth
                sx={{
                    maxWidth: '30vw',
                    marginBottom: '1vh'
                }}
            />
            <TextField
                label="Пароль"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                fullWidth
                sx={{
                    maxWidth: '30vw',
                    marginBottom: '1vh'
                }}
            />

            <Button
                type="submit"
                variant="contained"
                disabled={loading}
                sx={{
                    maxWidth: '10vw',
                    width: '100%'
                }}
            >
                {loading ? <CircularProgress size ={25} /> : 'Войти'}
            </Button>

            {error &&(
                <Alert
                    severity="error"
                    sx={{
                        maxWidth: '20vw',
                        width: '100%',
                        marginTop: '1vh'
                    }}
                >
                    {error}
                </Alert>
            )}

            {success &&(
                <Alert
                    severity="success"
                    sx={{
                        maxWidth: '20vw',
                        width: '100%',
                        marginTop: '1vh'
                    }}
                >
                    {success}
                </Alert>
            )}
        </Box>
    );
}

export default LoginForm;