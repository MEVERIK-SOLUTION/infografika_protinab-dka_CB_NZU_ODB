/*
 * JavaScript for the LiDAR‑BIM interactive infographic.
 *
 * This script initialises the adoption trend chart using Chart.js and
 * implements simple scroll‑based animations using the IntersectionObserver API.
 * Elements with the `.animate` class will fade into view as they enter
 * the viewport, and timeline items will additionally gain the `.active`
 * class to trigger their dedicated animation defined in the CSS.
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialise the adoption trend chart
  initAdoptionChart();
  // Activate scroll animations
  initScrollAnimations();
});

/**
 * Setup and render the line chart showing LiDAR adoption over time.
 * The data used here is illustrative: adjust the values and labels to
 * reflect real or illustrative market growth as necessary.
 */
function initAdoptionChart() {
  const ctx = document.getElementById('adoptionChart').getContext('2d');
  const dataYears = ['2020', '2021', '2022', '2023', '2024', '2025', '2026', '2027', '2028', '2029', '2030'];
  const dataValues = [5, 8, 15, 25, 35, 48, 60, 72, 83, 94, 100];
  new Chart(ctx, {
    type: 'line',
    data: {
      labels: dataYears,
      datasets: [
        {
          label: 'Odhadované využití LiDAR na projektech (%)',
          data: dataValues,
          fill: true,
          backgroundColor: 'rgba(79, 163, 209, 0.2)',
          borderColor: 'rgba(32, 64, 128, 1)',
          tension: 0.3,
          pointRadius: 4,
          pointBackgroundColor: 'rgba(32, 64, 128, 1)',
          pointBorderColor: '#fff',
          pointHoverRadius: 6,
          pointHoverBackgroundColor: 'rgba(79, 163, 209, 1)',
          pointHoverBorderColor: '#fff',
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            callback: (value) => value + '%',
            color: '#202020',
          },
          grid: {
            color: 'rgba(209, 220, 229, 0.5)',
          },
        },
        x: {
          ticks: {
            color: '#202020',
          },
          grid: {
            display: false,
          },
        },
      },
      plugins: {
        legend: {
          display: false,
        },
        tooltip: {
          callbacks: {
            label: (context) => `${context.parsed.y}%`,
          },
        },
      },
    },
  });
}

/**
 * Initialise scroll animations using IntersectionObserver. Elements with
 * the `.animate` class will gain the `.visible` class when at least 10% of
 * the element is visible in the viewport. Timeline items also receive an
 * `.active` class for extra styling.
 */
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        if (entry.target.classList.contains('timeline-item')) {
          entry.target.classList.add('active');
        }
      }
    });
  }, { threshold: 0.1 });

  // Observe all elements that should animate
  document.querySelectorAll('.animate').forEach((el) => {
    observer.observe(el);
  });
}