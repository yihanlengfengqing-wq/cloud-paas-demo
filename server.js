const express = require("express");
const app = express();

const port = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="zh-CN">
    <head>
      <meta charset="UTF-8" />
      <title>PaaS 云服务试用展示</title>
      <style>
        body {
          margin: 0;
          font-family: "Microsoft YaHei", Arial, sans-serif;
          background: linear-gradient(135deg, #e8f3ff, #f7fbff);
          color: #1f2d3d;
        }
        .box {
          max-width: 850px;
          margin: 80px auto;
          background: #ffffff;
          padding: 40px;
          border-radius: 18px;
          box-shadow: 0 8px 30px rgba(0,0,0,0.08);
        }
        h1 {
          color: #1677ff;
          text-align: center;
        }
        .tag {
          text-align: center;
          margin: 18px 0;
          color: #666;
        }
        .card {
          background: #f5f8ff;
          border-left: 5px solid #1677ff;
          padding: 18px;
          margin-top: 20px;
          border-radius: 10px;
          line-height: 1.8;
        }
      </style>
    </head>
    <body>
      <div class="box">
        <h1>PaaS 云服务试用展示应用</h1>
        <p class="tag">本页面用于云服务课程实验报告截图展示</p>
        <div class="card">
          <p><strong>应用名称：</strong>云服务试用展示系统</p>
          <p><strong>部署方式：</strong>PaaS 平台在线部署</p>
          <p><strong>实验内容：</strong>对 PaaS 云服务产品进行试用，发布简单 Web 应用，并对不同平台进行比较分析。</p>
          <p><strong>说明：</strong>该应用可分别部署到阿里云 SAE 和 Render，用于展示公网访问效果。</p>
        </div>
      </div>
    </body>
    </html>
  `);
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});