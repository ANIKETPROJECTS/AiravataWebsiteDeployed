module.exports = {
  apps: [
    {
      name: "airavatatechnologies-web",
      script: "dist/index.js",
      env: {
        NODE_ENV: "production",
        PORT: 3001,
        DATABASE_URL: "your_database_url_here"
      }
    }
  ]
};