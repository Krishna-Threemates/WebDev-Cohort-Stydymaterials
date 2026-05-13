# Linux Basics Cheatsheet, Quiz, and Sources

## Cheatsheet

```bash
pwd
ls -la
cd /var/log
chmod 600 key.pem
chown app:app app.log
ps aux
ss -tulpn
systemctl status nginx
journalctl -u nginx -n 100
df -h
du -sh *
```

## Quick Rules

- Most production servers run Linux. Backend and DevOps work becomes easier when you can inspect a server without guessing.
- Permissions decide who can read, write, and execute files. Ownership and groups are just as important as the permission bits.
- Processes are running programs. You should know how to list them, inspect ports, stop bad processes, and check service logs.
- systemd manages many long-running services. journalctl is often the fastest way to understand why a service failed.
- Safe Linux work means reading before changing, keeping backups, using sudo carefully, and documenting server changes.

## Interview and Revision Questions

1. What is the difference between chmod and chown?
2. Why should apps not usually run as root?
3. What does systemctl do?
4. How can you see which process is using a port?
5. Where are common Linux logs stored?

## Official and Trusted Sources

- [Ubuntu Server Docs](https://documentation.ubuntu.com/server/)
- [Linux man-pages](https://man7.org/linux/man-pages/)
- [systemd Manual](https://www.freedesktop.org/software/systemd/man/latest/)
- [OpenSSH Manual](https://www.openssh.com/manual.html)
