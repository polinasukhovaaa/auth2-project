import React, { useState } from "react";
import { Box, Typography, Button, Dialog, DialogTitle, DialogContent, DialogActions, Slide } from '@mui/material';
import dictionaries from '../../data-source/dictionaries.json';
import { useNavigate } from 'react-router-dom';

const Transition = React.forwardRef(function Transition(props, ref) {
    return <Slide direction="up" ref={ref} {...props} />;
});

const Dictionary = ({ dictionary }) => {
    const [open, setOpen] = useState(false);

    const openDialog = () => {
        setOpen(true);
    };

    const closeDialog = () => {
        setOpen(false);
    };

    return (
        <div>
            <Box
                sx={{
                    margin: '2vh',
                    padding: '2vh',
                    border: '0.1vw',
                    backgroundColor: '#fafafa'
                }}
            >
                <Typography variant="h6" gutterBottom>
                    {dictionary.name}
                </Typography>

                <Button
                    variant="outlined"
                    color="primary"
                    onClick={openDialog}
                >
                    Контент
                </Button>
            </Box>

            <Dialog
                open={open}
                onClose={closeDialog}
                TransitionComponent={Transition}
                fullWidth
            >
                <DialogTitle>
                    {dictionary.name}
                </DialogTitle>

                <DialogContent>
                    <Typography variant="body1"
                        sx={{
                            lineHeight: 1.6
                        }}
                    >
                        {dictionary.content}
                    </Typography>
                </DialogContent>

                <DialogActions>
                    <Button onClick={closeDialog}>
                        Закрыть
                    </Button>
                </DialogActions>
            </Dialog>
        </div>
    );
};

const DictionaryPage = () => {
    const navigate = useNavigate();
    return (
        <div>
            <div style={{
                position: 'fixed',
                width: '200px',
                backgroundColor: '#f0f0f0',
                height: '100vh',
                padding: '1vh',
                display: 'flex',
                gap: '1vw',
                flexDirection: 'column'
            }}>
                <button
                    onClick={() => navigate('/home')}
                    style={{
                        padding: '1.5vh 1vw',
                        textAlign: 'left',
                        fontSize: '18px',
                        border: 'none',
                    }}
                >
                    Домой
                </button>
                <button
                    onClick={() => navigate('/dictionaries')}
                    style={{
                        padding: '1.5vh 1vw',
                        textAlign: 'left',
                        fontSize: '18px',
                        border: 'none',
                    }}
                >
                    Справочники
                </button>
            </div>
            <div style={{
                alignItems: 'center',
                display: 'flex',
                flexDirection: 'column',
                padding: '2vw'
            }}
            >
                <Typography
                    variant="h4"
                    component="h1"
                    sx={{
                        textAlign: 'center',
                        marginBottom: '3vh'
                    }}
                >
                    Справочники
                </Typography>

                <Box>
                    {dictionaries.map(dictionary => (
                        <Dictionary
                            key={dictionary.id}
                            dictionary={dictionary}
                        />
                    ))}
                </Box>
            </div>
        </div>
    );
};

export default DictionaryPage;