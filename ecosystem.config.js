module.exports = {
  apps: [
    {
      name: 'nexora-backend',
      script: 'uvicorn',
      args: 'app.main:app --host 0.0.0.0 --port 8006 --reload',
      cwd: './backend',
      interpreter: 'python3',
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '500M',
      env: {
        DATABASE_URL: 'sqlite:///./nexora.db',
        PROJECT_NAME: 'NEXORA API',
        PYTHONUNBUFFERED: '1'
      },
      error_file: './logs/backend-error.log',
      out_file: './logs/backend-out.log',
      log_file: './logs/backend.log',
      time: true,
      merge_logs: true
    },
    {
      name: 'nexora-frontend',
      script: 'npm',
      args: 'run dev',
      cwd: './frontend',
      interpreter: 'none',
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '1G',
      env: {
        NODE_ENV: 'development',
        NEXT_PUBLIC_API_URL: 'http://localhost:8006',
        PORT: '3000'
      },
      error_file: './logs/frontend-error.log',
      out_file: './logs/frontend-out.log',
      log_file: './logs/frontend.log',
      time: true,
      merge_logs: true
    }
  ]
};

