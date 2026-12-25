const express = require('express');
const { spawn } = require('child_process');
const path = require('path');

const app = express();
app.use(express.static(path.join(__dirname, 'public')));

app.get('/download', (req, res) => {
  const url = req.query.url;
  if (!url || !/^https?:\/\//.test(url)) {
    return res.status(400).send('Invalid link');
  }
  res.setHeader('Content-Disposition', 'attachment; filename="video.mp4"');
  res.setHeader('Content-Type', 'video/mp4');
  const proc = spawn('yt-dlp', ['-f', 'mp4/best', '-o', '-', url]);
  proc.stdout.pipe(res);
  proc.on('error', () => res.end());
  req.on('close', () => proc.kill());
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log('Running on ' + port));
