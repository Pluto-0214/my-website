# 部署说明

## 服务器与站点

- 服务器：阿里云轻量应用服务器
- 系统：Ubuntu 24.04
- 公网 IP：`47.109.63.234`
- Web 服务：Nginx 1.24.0
- 站点目录：`/var/www/portfolio`
- Nginx 配置：`/etc/nginx/sites-available/portfolio`
- 线上地址：<http://47.109.63.234/>
- Wiki 地址：<http://47.109.63.234/wiki/>

Nginx 的关键配置：

```nginx
server {
    listen 80 default_server;
    listen [::]:80 default_server;
    server_name _;
    root /var/www/portfolio;
    index index.html;

    location / {
        try_files $uri $uri/ =404;
    }
}
```

## 发布流程

本地先构建：

```bash
npm run build
```

把 `dist/` 打成 zip 后上传。当前实际使用的是 SSH/SFTP（Paramiko）上传；`scp` 与 SFTP 都属于 SSH 文件传输，也可以作为替代方式。

```bash
# 示例：如果使用 scp
scp portfolio-dist.zip root@47.109.63.234:/tmp/
```

在服务器上备份、解压、校验、替换：

```bash
cd /var/www

# 1. 备份当前站点
cp -a /var/www/portfolio /var/www/portfolio.bak-$(date +%Y%m%d-%H%M%S)

# 2. 解压到 staging 目录
rm -rf /var/www/portfolio.new
mkdir -p /var/www/portfolio.new
unzip -q -o /tmp/portfolio-dist.zip -d /var/www/portfolio.new

# 3. 校验新页面
grep -q '谭程' /var/www/portfolio.new/index.html

# 4. 替换站点目录
mv /var/www/portfolio /var/www/portfolio.old-$(date +%Y%m%d-%H%M%S)
mv /var/www/portfolio.new /var/www/portfolio
chown -R www-data:www-data /var/www/portfolio
chmod -R u=rwX,go=rX /var/www/portfolio

# 5. 检查并重载 Nginx
nginx -t
systemctl reload nginx

# 6. 验证
curl -sI http://127.0.0.1/
curl -s http://127.0.0.1/ | grep -o '谭程' | head -3
```

## 回滚

如果新站点有问题，可以恢复备份目录：

```bash
mv /var/www/portfolio /var/www/portfolio.failed
mv /var/www/portfolio.bak-时间戳 /var/www/portfolio
chown -R www-data:www-data /var/www/portfolio
systemctl reload nginx
```

## 注意事项

- `dist/` 是构建产物，不提交到 Git
- 修改页面后先本地 `npm run build`，确认成功再上传
- 不要把 `scp`、密码或私钥写进仓库
- 服务器端临时公钥在部署完成后应删除
- 检查 Nginx 状态时使用：

```bash
systemctl --no-pager status nginx
```

不要写成 `systemctl status nginx --no-pager`，那个参数位置会报错。
