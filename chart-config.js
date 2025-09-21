// Health Data Visualization
const healthData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
        {
            label: 'Heart Rate (bpm)',
            data: [72, 68, 70, 75, 73, 71, 69],
            borderColor: '#FF6B6B',
            backgroundColor: 'rgba(255, 107, 107, 0.1)',
            tension: 0.4,
            fill: true,
            yAxisID: 'y',
        },
        {
            label: 'Sleep (hours)',
            data: [7.2, 6.8, 7.5, 7.0, 6.5, 8.2, 7.8],
            borderColor: '#4ECDC4',
            backgroundColor: 'rgba(78, 205, 196, 0.1)',
            tension: 0.4,
            fill: true,
            yAxisID: 'y1',
        },
        {
            label: 'Steps (thousands)',
            data: [8.2, 7.5, 9.1, 8.7, 10.2, 5.8, 6.3],
            borderColor: '#45B7D1',
            backgroundColor: 'rgba(69, 183, 209, 0.1)',
            tension: 0.4,
            fill: true,
            yAxisID: 'y2',
        }
    ]
};

const chartConfig = {
    type: 'line',
    data: healthData,
    options: {
        responsive: true,
        interaction: {
            mode: 'index',
            intersect: false,
        },
        plugins: {
            legend: {
                position: 'top',
            },
            tooltip: {
                callbacks: {
                    label: function(context) {
                        let label = context.dataset.label || '';
                        if (label) {
                            label += ': ';
                        }
                        if (context.parsed.y !== null) {
                            if (label.includes('Sleep')) {
                                label += context.parsed.y + ' hrs';
                            } else if (label.includes('Steps')) {
                                label += context.parsed.y + 'k';
                            } else {
                                label += context.parsed.y;
                            }
                        }
                        return label;
                    }
                }
            }
        },
        scales: {
            y: {
                type: 'linear',
                display: true,
                position: 'left',
                title: {
                    display: true,
                    text: 'Heart Rate (bpm)'
                },
                min: 60,
                max: 90
            },
            y1: {
                type: 'linear',
                display: true,
                position: 'right',
                grid: {
                    drawOnChartArea: false,
                },
                title: {
                    display: true,
                    text: 'Sleep (hours)'
                },
                min: 4,
                max: 10
            },
            y2: {
                type: 'linear',
                display: true,
                position: 'right',
                grid: {
                    drawOnChartArea: false,
                },
                title: {
                    display: true,
                    text: 'Steps (thousands)'
                },
                min: 0,
                max: 15
            },
        }
    },
};
