import React, { useState, useEffect } from 'react';
import { Bar, Pie } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, ArcElement, Tooltip, Legend } from 'chart.js';
import './CSS/Dashboard.css'; // Import the CSS file

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, ArcElement, Tooltip, Legend);

const Dashboard = () => {
  const [data, setData] = useState([]); 
  const [searchTerm, setSearchTerm] = useState(''); 
  const [filteredData, setFilteredData] = useState([]); 

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch('/data.json');
      const data = await response.json();
      setData(data);
      setFilteredData(data);
    };
    fetchData().catch(console.error);
  }, []);

  const handleSearch = (event) => {
    const value = event.target.value.toLowerCase();
    setSearchTerm(value);

    const filtered = data.map(category => ({
      ...category,
      metrics: category.metrics.filter(item =>
        item.metric.toLowerCase().includes(value) || 
        item.value.toString().toLowerCase().includes(value)
      )
    })).filter(category => category.metrics.length > 0);

    setFilteredData(filtered);
  };

  const handleClear = () => {
    setSearchTerm('');
    setFilteredData(data);
  };

  const allMetrics = filteredData.flatMap(category => category.metrics);

  const barChartData = {
    labels: allMetrics.map(item => item.metric),
    datasets: [
      {
        label: 'Values',
        data: allMetrics.map(item => item.value),
        backgroundColor: 'rgba(75, 192, 192, 0.6)',
        borderColor: 'rgba(75, 192, 192, 1)',
        borderWidth: 1,
      }
    ]
  };

  const pieChartData = {
    labels: allMetrics.map(item => item.metric),
    datasets: [
      {
        label: 'Distribution',
        data: allMetrics.map(item => item.value),
        backgroundColor: [
          '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40',
        ],
        hoverBackgroundColor: [
          '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40',
        ]
      }
    ]
  };

  const chartOptions = {
    maintainAspectRatio: false,
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  return (
    <div className="dashboard"> {/* Apply the dashboard class */}
      <h1>Dashboard</h1>

      <div style={{ position: 'relative', marginBottom: '20px', width: '100%', maxWidth: '96%' }}>
        <input 
          type="text"
          placeholder="Search ..." 
          value={searchTerm} 
          onChange={handleSearch} 
          style={{ padding: '10px', width: '100%', paddingRight: '30px' }}
        />
        {searchTerm && (
          <span 
            onClick={handleClear} 
            style={{
              position: 'absolute',
              right: '10px',
              top: '50%',
              transform: 'translateY(-50%)',
              cursor: 'pointer',
              fontSize: '18px',
              color: '#999'
            }}
          >
            &times;
          </span>
        )}
      </div>

      {/* Flex container for charts */}
      <div style={{ display: 'flex', gap: '20px', marginTop: '20px' }}>
        {/* Bar Chart */}
        <div style={{ flex: '1', minWidth: '300px', height: '300px' }}>
          <h2>Overview</h2>
          <Bar data={barChartData} options={chartOptions} />
        </div>

        {/* Pie Chart */}
        <div style={{ flex: '1', minWidth: '300px', height: '300px', paddingBottom: '60px'}}>
          <h2>Breakdown</h2>
          <Pie data={pieChartData} options={chartOptions} />
        </div>
      </div>

      {filteredData.map((category, index) => (
        <div key={index} style={{ marginBottom: '20px' }}>
          <h2>{category.category}</h2>
          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
            {category.metrics.map((item, idx) => (
              <div
                key={idx}
                className="metric-card" // Add a class for metrics
              >
                <h3>{item.metric}</h3>
                <p>{item.metric === 'Completion' ? item.value + '%' : item.value }</p>
              </div>
            ))}
          </div>
        </div>
      ))}

    </div>
  );
};

export default Dashboard;
