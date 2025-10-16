fetch('http://localhost:3000/system-info')
    .then(response => response.json())
    .then(data => {
        console.log('System Information:', data);
    })
    .catch(error => {
        console.error('Error fetching system info:', error);
    });
