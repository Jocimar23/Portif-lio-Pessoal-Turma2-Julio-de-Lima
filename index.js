const express = require('express');
const swaggerUi = require('swagger-ui-express');
const fs = require('fs');
const path = require('path');
const routes = require('./routes');

const app = express();
app.use(express.json());

// Load Swagger file
const swaggerFile = path.join(__dirname, 'resources', 'swagger.json');
const swaggerDocument = fs.existsSync(swaggerFile) ? require(swaggerFile) : {};

// Swagger endpoint
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// API routes
app.use('/api', routes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
