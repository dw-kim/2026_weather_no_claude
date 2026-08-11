module.exports = {
  apps: [
    {
      name: 'toy-weather',
      script: 'src/index.js',
      cwd: __dirname,
      autorestart: true,
      watch: false,
      time: true,
      out_file: 'logs/out.log',
      error_file: 'logs/error.log',
    },
  ],
};
