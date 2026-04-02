{
  "apps": [
    {
      "name": "bm-agency-website",
      "script": "server.js",
      "cwd": "/var/www/bmmc.vn/dich-vu-xay-dung-website",
      "instances": 1,
      "exec_mode": "cluster",
      "watch": false,
      "max_memory_restart": "500M",
      "env": {
        "NODE_ENV": "production",
        "PORT": 3000,
        "HOSTNAME": "0.0.0.0"
      },
      "env_production": {
        "NODE_ENV": "production",
        "PORT": 3000
      },
      "log_date_format": "YYYY-MM-DD HH:mm:ss Z",
      "error_file": "/var/log/bm-agency/error.log",
      "out_file": "/var/log/bm-agency/out.log",
      "log_file": "/var/log/bm-agency/combined.log",
      "time": true,
      "restart_delay": 4000,
      "max_restarts": 10,
      "min_uptime": "10s",
      "listen_timeout": 8000,
      "kill_timeout": 5000,
      "autorestart": true,
      "source_map_support": false,
      "merge_logs": true
    }
  ],
  "deploy": {
    "production": {
      "user": "your_vps_user",
      "host": ["bmmc.vn"],
      "ref": "origin/main",
      "repo": "git@github.com:your-username/bm-agency-website.git",
      "path": "/var/www/bmmc.vn/dich-vu-xay-dung-website",
      "post-deploy": "npm install && npm run build:production && pm2 startOrRestart ecosystem.config.js --env production",
      "env": {
        "NODE_ENV": "production"
      }
    }
  }
}