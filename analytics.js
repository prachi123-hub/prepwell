document.addEventListener('DOMContentLoaded', () => {
    // 1. Get current test results from localStorage
    const lastScore = localStorage.getItem('lastQuizScore') || 0;
    const totalQs = localStorage.getItem('totalQuestions') || 0;
    const accuracy = totalQs > 0 ? Math.round((lastScore / totalQs) * 100) : 0;

    // 2. Update UI elements
    document.getElementById('overall-percentage').innerText = `${accuracy}%`;
    document.getElementById('best-score').innerText = `${accuracy}%`; // Simplified for demo

    // 3. Dynamic Feedback based on performance
    const feedback = document.getElementById('feedback-text');
    if (accuracy >= 80) {
        feedback.innerText = "Excellent performance! You're ready for real interviews.";
    } else if (accuracy >= 50) {
        feedback.innerText = "Good progress! Focus on the areas noted below to improve.";
    } else {
        feedback.innerText = "Needs improvement. Keep practicing the fundamentals.";
    }

    // 4. Initialize Score History Chart (using Chart.js)
    const ctx = document.getElementById('scoreChart').getContext('2d');
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Jan 15', 'Jan 12', 'Jan 8', 'Jan 5', 'Jan 2', 'Dec 28', 'Today'],
            datasets: [{
                label: 'Score %',
                data: [65, 78, 55, 70, 60, 45, accuracy], // Last value is dynamic
                backgroundColor: '#00d1ff',
                borderRadius: 5
            }]
        },
        options: {
            responsive: true,
            plugins: { legend: { display: false } },
            scales: { y: { beginAtZero: true, max: 100 } }
        }
    });
});