import { PieChart, Pie, BarChart, Bar, Tooltip, XAxis, YAxis, Cell } from 'recharts';
import { DataGrid } from '@mui/x-data-grid';

import pieData from '../../data-source/pie-data.json';
import barData from '../../data-source/bar-data.json';
import callsData from '../../data-source/calls-data.json';


const HomePage = () => {

    const columns = [
        { field: 'date', headerName: 'Дата', width: 150 },
        { field: 'status', headerName: 'Статус', width: 150 },
    ];

    return (
        <div
            style={{
                padding: '2vw',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                minHeight: '100vh'
            }}
        >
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
                        rows={callsData}
                        columns={columns}
                        getRowId={(row) => row.date + row.status}
                    />
                </div>
            </div>
        </div>
    );
}
export default HomePage;