# MLOps Test Tracker

MLOps Test Tracker is a web application built with Next.js and SQLite to manage and visualize experimental data. It allows users to upload experiment data, filter it by metrics and experiments, visualize metrics with charts, and export results. The application features a user-friendly interface with dark mode support, pagination, and sorting capabilities.

## Features

- **Data Upload**: Upload experiment data via a JSON file through the `/api/upload` endpoint.
- **Filtering**: Filter data by metric name, experiment ID, minimum and maximum values.
- **Sorting**: Sort data by experiment ID, metric name, step, or value in ascending or descending order.
- **Visualization**: Display metric trends using line, scatter, bar, or area charts with Recharts.
- **Pagination**: Navigate through large datasets with client-side pagination.
- **Export**: Export filtered data for further analysis.
- **Responsive Design**: Fully responsive UI with dark mode support.
- **Authentication**: Basic user authentication for secure access.

## Tech Stack

- **Frontend**: Next.js, React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, SQLite
- **Visualization**: Recharts
- **Deployment**: Vercel
- **Other**: Framer Motion for animations, React Toastify for notifications

## Live Demo

The application is deployed on Vercel: [https://mlops-test-tracker.vercel.app](https://mlops-test-tracker.vercel.app)

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Git

### Installation

1. **Clone the repository**:

   ```bash
   git clone https://github.com/your-username/mlops-test-tracker.git
   cd mlops-test-tracker
   ```
