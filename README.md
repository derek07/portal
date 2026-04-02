# Executive Service Monitoring Portal

This project is an executive service monitoring portal designed to provide observability information and details about approximately 80 services. It utilizes Next.js for the frontend and Prisma as the ORM for database interactions.

## Project Structure

```
executive-service-monitoring-portal
├── src
│   ├── pages
│   │   ├── index.tsx          # Main entry point for the application
│   │   └── services
│   │       └── [id].tsx       # Dynamic route for service details
│   ├── components
│   │   ├── ServiceList.tsx     # Component to display a list of services
│   │   ├── ServiceDetails.tsx   # Component for detailed service information
│   │   └── ObservabilityPanel.tsx # Component for observability metrics
│   ├── lib
│   │   └── orm.ts              # ORM setup and database interaction functions
│   ├── db
│   │   └── schema.ts           # Database schema definition
│   └── types
│       └── index.ts            # TypeScript types and interfaces
├── prisma
│   └── schema.prisma           # Prisma schema definition
├── package.json                 # npm configuration file
├── tsconfig.json                # TypeScript configuration file
└── README.md                    # Project documentation
```

## Getting Started

To get started with the project, follow these steps:

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd executive-service-monitoring-portal
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up the database:**
   Ensure you have a database set up and configured in the `prisma/schema.prisma` file. Run the following command to migrate the database:
   ```bash
   npx prisma migrate dev
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Access the application:**
   Open your browser and navigate to `http://localhost:3000` to view the executive service monitoring portal.

## Features

- Overview of services with links to detailed views.
- Dynamic routing for service details based on service ID.
- Observability metrics including performance, uptime, and error rates.
- Interactive components for better visualization of service data.

## Contributing

Contributions are welcome! Please feel free to submit a pull request or open an issue for any enhancements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for more details.