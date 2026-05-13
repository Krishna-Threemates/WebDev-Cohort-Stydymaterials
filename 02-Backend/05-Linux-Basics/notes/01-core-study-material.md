# Linux Basics Core Study Material

## Big Picture

Most production servers run Linux. Backend and DevOps work becomes easier when you can inspect a server without guessing.

Permissions decide who can read, write, and execute files. Ownership and groups are just as important as the permission bits.

Processes are running programs. You should know how to list them, inspect ports, stop bad processes, and check service logs.

systemd manages many long-running services. journalctl is often the fastest way to understand why a service failed.

Safe Linux work means reading before changing, keeping backups, using sudo carefully, and documenting server changes.

## Main Concepts

- Filesystem layout and navigation
- Users, groups, permissions, and sudo
- Shell commands, pipes, redirection, and environment variables
- Processes, signals, systemd, and logs
- Networking, ports, DNS, SSH, and firewall basics
- Package managers and service maintenance
- Backups, cron, disk usage, and troubleshooting

## Practical Workflow

1. SSH into the server.
2. Check disk, memory, CPU, and running services.
3. Inspect logs before restarting services.
4. Change permissions deliberately.
5. Use package manager commands to install and update software.
6. Record what changed and why.

## Commands and Examples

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

## Common Mistakes

- Running application processes as root.
- Using chmod 777 to fix permission issues.
- Restarting services before checking logs.
- Editing production files without a backup.
- Leaving SSH open with weak authentication.

## Mini Notes

- Learn the vocabulary first, then build a small example.
- Keep commands in your own notes with the exact flags you used.
- After every lab, write what failed and how you fixed it.
- Prefer small repeatable steps over large manual changes.
