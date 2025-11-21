import { PieChart, Pie, BarChart, Bar, Tooltip, XAxis, YAxis, Cell } from 'recharts';
import { DataGrid } from '@mui/x-data-grid';
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, Typography, IconButton } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { useNavigate } from 'react-router-dom';

import pieData from '../../data-source/pie-data.json';
import barData from '../../data-source/bar-data.json';
import callsData from '../../data-source/calls-data.json';
import { useState } from 'react';


const HomePage = () => {

    const [open, setOpen] = useState(false);
    const [selectedCall, setSelectedCall] = useState(null);
    const navigate = useNavigate();


    const openDialog = (params) => {
        setSelectedCall(params.row);
        setOpen(true);
    }

    const closeDialog = () => {
        setOpen(false);
    }
    const columns = [
        { field: 'date', headerName: 'Дата', flex: 1 },
        { field: 'status', headerName: 'Статус', flex: 1 },

    ];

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

            <div
                style={{
                    padding: '2vw',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    minHeight: '100vh'
                }}
            >
                <Dialog onClose={closeDialog} open={open} fullWidth>
                    <DialogTitle>
                        Вызов от {selectedCall?.date}
                        <IconButton
                            onClick={closeDialog}
                            style={{ position: 'absolute', right: 8, top: 8 }}
                        >
                            <CloseIcon />
                        </IconButton>
                    </DialogTitle>

                    <DialogContent>
                        <Typography variant='h6'>
                            Пациент:
                        </Typography>
                        <Typography>
                            {selectedCall && `${selectedCall.lastName} ${selectedCall.firstName} ${selectedCall.middleName}`}
                        </Typography>
                    </DialogContent>

                    <DialogActions>
                        <Button onClick={closeDialog} style={{ color: 'red' }}>
                            Отмена
                        </Button>
                        <Button onClick={closeDialog} style={{ color: 'green' }}>
                            Принять
                        </Button>
                    </DialogActions>
                </Dialog>

                <div>
                    <h2 style={{
                        textAlign: 'center'
                    }}>Статусы вызовов</h2>
                    <PieChart
                        width={300}
                        height={300}
                    >
                        <Pie
                            data={pieData}
                            dataKey="count"
                        >
                            {pieData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                        </Pie>
                        <Tooltip />
                    </PieChart>
                </div>

                <div>
                    <h2 style={{
                        textAlign: 'center'
                    }}>Вызовы по датам</h2>
                    <BarChart
                        width={400}
                        height={300}
                        data={barData}
                    >
                        <XAxis dataKey="date" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="count" fill="green" />
                    </BarChart>
                </div>

                <div>
                    <h2 style={{
                        textAlign: 'center'
                    }}>Список вызовов</h2>
                    <div style={{
                        height: 300,
                        width: '100%'
                    }}>
                        <DataGrid
                            sx={{ width: '100%' }}
                            rows={callsData}
                            columns={columns}
                            getRowId={(row) => row.date + row.status}
                            onRowDoubleClick={openDialog}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
export default HomePage;