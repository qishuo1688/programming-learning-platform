import type { Lesson, TopicId } from './types'

type Detail = [string, string]
type ExtendedLesson = Lesson & { terms: Detail[] }
function lesson(id: string, topic: TopicId, chapter: string, title: string, summary: string, syntax: string, parameters: Detail[], example: string, explanation: string, terms: Detail[], source: string, caution?: string): ExtendedLesson {
  return { id, topic, chapter, title, summary, syntax, parameters: parameters.map(([name, description]) => ({ name, description })), example, explanation, terms, source, caution }
}

const core = 'https://www.gnu.org/software/coreutils/manual/coreutils.html'
const man = 'https://man7.org/linux/man-pages/'
const py = 'https://docs.python.org/3/tutorial/classes.html'

export const extendedLessons: ExtendedLesson[] = [
  lesson('linux-wget', 'linux', '下载与网络', 'wget · 下载文件', '在命令行下载 HTTP、HTTPS 或 FTP 资源。', 'wget [选项] URL', [
    ['URL', '要下载的资源地址。'], ['-O 文件', '将下载内容写入指定文件；目标文件会被截断。'], ['-c', '尝试继续下载已部分下载的文件，是否可行取决于服务器和文件状态。'], ['-P 目录', '指定保存文件的目录前缀。'], ['--limit-rate=速率', '限制下载速度，例如 500k。'], ['--tries=次数', '设置尝试次数。'],
  ], 'wget -O manual.pdf https://example.com/manual.pdf\nwget -c https://example.com/archive.zip', '第一个命令指定输出文件名；第二个尝试续传已有的部分文件。', [['wget', '名称源自 World Wide Web 和 get（获取）。'], ['-O / -c / -P', '-O 是 output document；-c 是 continue；-P 指目录前缀（directory prefix）。选项区分大小写。']], 'https://www.gnu.org/software/wget/manual/wget.html', '仅下载可信来源的内容；-O 可能覆盖目标文件，续传前确认远程文件未变化。'),
  lesson('linux-ping', 'linux', '下载与网络', 'ping · 检查网络连通性', '发送 ICMP 回显请求并观察响应与往返时间。', 'ping [-c 次数] [-i 间隔] 目标', [
    ['目标', '主机名或 IP 地址。'], ['-c 次数', '发送指定数量的请求后停止；这是 Linux iputils 的选项。'], ['-i 间隔', '设置发送间隔，单位为秒。'], ['-4 / -6', '分别只使用 IPv4 或 IPv6。'], ['-n', '以数字形式输出，不进行名称解析。'],
  ], 'ping -c 4 example.com', '发送 4 个回显请求，查看是否收到响应和大致往返时间。', [['ICMP / IP', 'ICMP 是 Internet Control Message Protocol（互联网控制报文协议）；IP 是 Internet Protocol（互联网协议）。'], ['-c / -i', '-c 可记作 count（次数），-i 可记作 interval（间隔）；不同系统的 ping 参数可能不同。']], `${man}man8/ping.8.html`, 'ping 不通不一定表示网站故障：主机、防火墙或网络可能禁止 ICMP；ping 通也不保证 HTTP 服务可用。'),
  lesson('linux-curl-download', 'linux', '下载与网络', 'curl · 下载与续传', '用 curl 保存网络响应并按需跟随跳转。', 'curl [-L] [-o 文件] [-C -] URL', [
    ['-L', '跟随 HTTP 重定向。'], ['-o 文件', '将响应体写入指定文件。'], ['-O', '使用远程 URL 中的文件名保存，注意是大写 O。'], ['-C -', '从已有本地文件长度尝试续传；服务器需支持相应请求。'], ['-f', '遇到 HTTP 服务器错误时返回失败状态，而不是正常输出错误页面。'],
  ], 'curl -fL -o archive.zip https://example.com/archive.zip\ncurl -fL -C - -O https://example.com/archive.zip', '下载到指定文件；第二条命令使用远程文件名并尝试从本地已有长度续传。', [['URL / HTTP', 'URL 是统一资源定位符；HTTP 是 Hypertext Transfer Protocol（超文本传输协议）。'], ['-o / -O / -C', '-o 指定 output 文件，-O 使用远程名称；-C 指定继续传输的偏移。']], 'https://curl.se/docs/manpage.html', '下载后应按可信来源提供的校验值验证文件；不要把未知脚本直接交给 shell 执行。'),
  lesson('linux-dns', 'linux', '下载与网络', 'getent / hostname · 查询主机信息', '检查主机名解析和本机主机名。', 'getent hosts 主机名\nhostname', [
    ['getent', '从系统配置的名称服务数据库获取条目。'], ['hosts', '指定主机地址数据库。'], ['主机名', '要解析的名称。'], ['hostname', '显示当前系统的主机名。'],
  ], 'getent hosts example.com\nhostname', '查询 example.com 对应的地址记录，再显示本机主机名。', [['getent', 'get entries（获取条目）的缩写。'], ['DNS', 'Domain Name System（域名系统）；getent 使用系统名称服务配置，不仅限于 DNS。']], `${man}man1/getent.1.html`, '解析结果受 hosts 文件、DNS 及系统名称服务配置影响；能解析名称不代表服务端口可用。'),
  lesson('linux-ip', 'linux', '下载与网络', 'ip · 查看地址与路由', '查看网络接口地址和路由信息。', 'ip address show\nip route show', [
    ['address show', '显示接口地址；可简写为 addr show。'], ['route show', '显示路由表。'], ['-4 / -6', '分别限制为 IPv4 或 IPv6 信息。'], ['link show', '显示网络接口链路信息。'],
  ], 'ip -4 address show\nip route show', '查看 IPv4 地址以及路由表。', [['ip', 'Internet Protocol（互联网协议）；ip 是 iproute2 工具集中的命令。'], ['IPv4 / IPv6', '分别是互联网协议第 4 版和第 6 版。']], `${man}man8/ip.8.html`, '这里只演示只读查询；修改地址、路由或链路可能中断连接。'),
  lesson('linux-ss', 'linux', '下载与网络', 'ss · 检查监听端口', '查看 socket 与监听端口，辅助定位服务问题。', 'ss -ltn\nss -lun', [
    ['-l', '仅显示监听 socket。'], ['-t / -u', '分别显示 TCP 或 UDP socket。'], ['-n', '以数字形式显示地址和端口。'], ['-p', '在权限允许时显示使用 socket 的进程。'],
  ], 'ss -ltn\nss -lun', '分别查看 TCP 和 UDP 的监听 socket。', [['ss', 'socket statistics（套接字统计）。'], ['TCP / UDP', 'Transmission Control Protocol（传输控制协议）和 User Datagram Protocol（用户数据报协议）。']], `${man}man8/ss.8.html`, '进程信息可能需要额外权限；监听端口不代表防火墙已允许外部访问。'),
  lesson('linux-ssh', 'linux', '远程连接', 'ssh · 安全远程登录', '通过加密连接登录已授权的远程主机。', 'ssh [-p 端口] [-i 密钥文件] 用户@主机', [
    ['用户@主机', '远程用户名及主机名或地址。'], ['-p 端口', '指定远程 SSH 服务端口，默认通常为 22。'], ['-i 密钥文件', '指定身份认证私钥文件。'], ['-o 选项', '指定一项客户端配置选项。'],
  ], 'ssh -p 2222 user@example.com', '以 user 身份连接 example.com 的 2222 端口。', [['SSH', 'Secure Shell（安全外壳协议）。'], ['-p / -i', '-p 指 port（端口）；-i 指 identity file（身份密钥文件）。']], 'https://man.openbsd.org/ssh.1', '只连接获得授权的主机；首次连接要核对主机密钥指纹，不应随意忽略安全警告。'),
  lesson('linux-scp', 'linux', '远程连接', 'scp · 安全传输文件', '通过 SSH 在本机与远程主机间复制文件。', 'scp [-P 端口] [-r] 来源 目标', [
    ['来源 / 目标', '本地路径或 user@host:远程路径。'], ['-P 端口', '指定远程 SSH 端口，注意是大写 P。'], ['-r', '递归复制目录。'], ['-p', '保留文件修改时间、访问时间和权限位等，注意是小写 p。'],
  ], 'scp -P 2222 report.txt user@example.com:~/\nscp -r user@example.com:~/logs ./logs', '上传文件到远程家目录，再复制远程 logs 目录到本地。', [['scp', 'secure copy（安全复制）。'], ['-P / -p / -r', '-P 指端口，-p 保留属性，-r 指 recursive（递归）；大小写不可互换。']], 'https://man.openbsd.org/scp.1', '只操作有权限的主机和文件；复制前确认目标路径，已有文件可能被覆盖。'),
  lesson('linux-env', 'linux', 'Shell 基础', '环境变量与引用', '理解 Shell 变量、导出和引号。', '变量=值\nexport 变量\nprintf \"%s\\n\" \"$变量\"', [
    ['变量=值', '为当前 shell 赋值；等号两侧不能有空格。'], ['export', '使变量进入后续启动的子进程环境。'], ['$变量', '展开变量的值。'], ['双引号', '通常保留变量展开，并防止展开结果被分词和通配符展开。'], ['单引号', '保留其中字符的字面含义，不展开变量。'],
  ], 'name=\"Ada Lovelace\"\nexport name\nprintf \"%s\\n\" \"$name\"', '保存包含空格的值、导出变量，并用双引号作为单个参数输出。', [['env', 'environment（环境）的缩写；export 是导出变量到子进程环境。'], ['%s / \\n', 'printf 的 %s 表示字符串；\\n 表示换行。']], 'https://www.gnu.org/software/bash/manual/html_node/Quoting.html', '环境变量并非安全的密钥存储；避免在日志或公开配置中泄露敏感值。'),
  lesson('linux-exit', 'linux', 'Shell 基础', '退出状态与命令连接', '使用退出状态判断命令是否成功。', '命令\necho $?\n命令1 && 命令2\n命令1 || 命令2', [
    ['$?', '上一个前台管道的退出状态；通常 0 表示成功，非 0 表示失败。'], ['&&', '左侧成功时才执行右侧命令。'], ['||', '左侧失败时才执行右侧命令。'], [';', '顺序执行命令，不根据前一个命令的成功与否决定是否执行后一个。'],
  ], 'mkdir project && cd project\nfalse || echo \"命令失败\"', '目录创建成功后才进入；第二条在 false 返回失败后输出提示。', [['exit status', '进程退出状态是数字状态码，不是命令输出文本。'], ['&& / ||', '逻辑 AND / OR 的 shell 命令连接符，不是英文缩写。']], 'https://www.gnu.org/software/bash/manual/html_node/Lists.html', '不要用分号替代必须依赖前一步成功的操作；错误判断可能使后续命令在错误位置执行。'),
  lesson('linux-sed', 'linux', '文本处理', 'sed · 按规则替换文本', '使用流编辑器处理输入文本。', "sed 's/旧/新/g' 文件", [
    ['s/旧/新/', '替换每行中第一个匹配。'], ['g', '替换该行中所有匹配，而不只是第一个。'], ['-n', '禁止自动打印每一行，常与显式打印命令一起使用。'], ['文件', '输入文件；不使用原地修改选项时，结果输出到标准输出。'],
  ], "sed 's/cat/dog/g' notes.txt", '在输出中把每行所有匹配的 cat 替换为 dog，不修改原文件。', [['sed', 'stream editor（流编辑器）。'], ['s / g', 's 是 substitute（替换）；g 是 global（对该行全部匹配）。']], 'https://www.gnu.org/software/sed/manual/sed.html', '原地修改选项和行为因实现而异；先预览输出并备份重要文件。'),
  lesson('linux-awk', 'linux', '文本处理', 'awk · 按字段处理文本', '根据分隔符读取字段并输出需要的数据。', "awk [-F 分隔符] '程序' 文件", [
    ['-F 分隔符', '指定输入字段分隔符。'], ['$1 / $2', '分别表示当前记录的第 1、第 2 个字段。'], ['NR', 'awk 已读取的记录总数；默认每行一条记录。'], ['print', '输出指定表达式。'],
  ], "awk -F: '{print $1}' /etc/passwd", '以冒号分隔记录，输出每行第一个字段。', [['awk', '名称来自作者 Aho、Weinberger、Kernighan 姓氏首字母。'], ['-F / NR', '-F 设置 field separator（字段分隔符）；NR 表示 number of records（记录数）。']], 'https://www.gnu.org/software/gawk/manual/gawk.html', '简单分隔并不能正确处理所有带引号的 CSV；复杂格式应使用专门解析器。'),
  lesson('linux-permissions', 'linux', '用户与权限', '权限位 · r、w、x 与数字模式', '理解文件和目录的常见 Unix 权限位。', 'ls -l 文件\nchmod 640 文件', [
    ['r / w / x', '分别为读取、写入、执行；对目录，x 表示可进入或访问其中路径。'], ['u / g / o', '分别指所有者、所属组、其他用户。'], ['640', '所有者 rw-、所属组 r--、其他用户 ---。'], ['权限数字', 'r=4、w=2、x=1；每组相加得到一位数字。'],
  ], 'chmod 640 report.txt\nls -l report.txt', '将文件权限设置为所有者读写、所属组只读、其他用户无权限。', [['r / w / x', '分别为 read、write、execute。'], ['u / g / o', '分别为 user、group、others。']], `${man}man1/chmod.1.html`, '权限还可能受到 ACL、挂载方式和其他安全机制影响；避免为了图省事随意开放 777。'),
  lesson('linux-users', 'linux', '用户与权限', 'whoami / id · 查看身份', '确认当前用户与所属组。', 'whoami\nid [用户]', [
    ['whoami', '显示当前有效用户对应的名称。'], ['id', '显示用户 ID、组 ID 和所属组。'], ['-u', '仅显示有效用户的数字 UID。'], ['-G', '仅显示所有组的数字 ID。'], ['-n', '配合 -u、-g 或 -G 时输出名称而不是数字。'],
  ], 'whoami\nid\nid -Gn', '显示有效用户名、身份信息和所属组名称。', [['UID / GID', 'user ID（用户标识）与 group ID（组标识）。'], ['id -G / -n', '-G 表示所有组；-n 表示 name（名称），不能和所有选项任意组合。']], core),
  lesson('linux-sudo', 'linux', '用户与权限', 'sudo · 以授权身份运行命令', '在允许时以其他用户身份运行指定命令。', 'sudo [选项] 命令', [
    ['命令', '要以目标身份执行的命令。'], ['-u 用户', '指定目标用户；省略时通常为 root。'], ['-l', '列出当前用户被允许执行的命令及相关规则。'], ['-v', '验证或更新凭据，不运行指定命令。'],
  ], 'sudo -l\nsudo -u deploy whoami', '先检查授权，再以 deploy 身份显示有效用户名；实际是否允许取决于 sudo 策略。', [['sudo', '通常解释为 superuser do，也可按配置以其他用户身份执行。'], ['-u / -l / -v', '分别是 user、list、validate。']], 'https://www.sudo.ws/docs/man/sudo.man/', '提权会放大误操作影响；先确认命令和参数，不要对不可信脚本使用 sudo。'),
  lesson('linux-systemctl', 'linux', '服务与日志', 'systemctl · 查看系统服务', '在使用 systemd 的系统中查看和管理服务。', 'systemctl status 服务\nsystemctl is-active 服务', [
    ['status', '显示单元状态和部分近期日志。'], ['is-active', '判断单元是否处于 active 状态。'], ['start / stop / restart', '分别启动、停止和重启单元。'], ['enable', '配置服务随启动目标启用，不等于立即启动。'],
  ], 'systemctl status nginx\nsystemctl is-active nginx', '检查 nginx 服务状态和活动状态。', [['systemd / unit', 'systemd 是 Linux 初始化与服务管理系统；unit 是它管理的单元。'], ['enable / start', 'enable 配置启动关联；start 立即启动，两者含义不同。']], 'https://www.freedesktop.org/software/systemd/man/latest/systemctl.html', '不是所有 Linux 发行版都使用 systemd；重启或停止服务前评估业务影响。'),
  lesson('linux-journal', 'linux', '服务与日志', 'journalctl · 查看系统日志', '查询 systemd journal 中的服务日志。', 'journalctl -u 服务 [-n 行数] [-f]', [
    ['-u 服务', '筛选指定 systemd 单元。'], ['-n 行数', '显示最近指定数量的日志记录。'], ['-f', '持续跟踪新日志。'], ['--since 时间', '筛选指定时间之后的记录。'],
  ], 'journalctl -u nginx -n 50\njournalctl -u nginx -f', '查看 nginx 最近 50 条日志，再持续跟踪新日志。', [['journalctl', 'journal 是日志，ctl 常用于表示 control（控制）。'], ['-u / -n / -f', '分别指定 unit、数量（number）和 follow（跟踪）。']], 'https://www.freedesktop.org/software/systemd/man/latest/journalctl.html', '查看日志可能需要权限；日志中可能包含敏感信息，分享前先脱敏。'),
  lesson('linux-gzip', 'linux', '压缩与校验', 'gzip / gunzip · 压缩单个文件', '使用 gzip 压缩或解压单个文件。', 'gzip [-k] 文件\ngunzip [-k] 文件.gz', [
    ['gzip 文件', '压缩文件，默认成功后移除原文件。'], ['gunzip 文件.gz', '解压 gzip 文件，默认成功后移除压缩文件。'], ['-k', '保留输入文件。'], ['-c', '将结果写入标准输出，保留原输入文件。'],
  ], 'gzip -k report.txt\ngunzip -k report.txt.gz', '保留输入文件，先压缩再解压；如果输出目标已存在，工具可能要求确认或拒绝覆盖。', [['gzip', 'GNU zip 的名称；使用 gzip 压缩格式。'], ['-k / -c', '-k 表示 keep（保留输入）；-c 输出到标准输出。']], 'https://www.gnu.org/software/gzip/manual/gzip.html', '默认可能移除输入文件；解压前先确认磁盘空间与目标路径。'),
  lesson('linux-sha256', 'linux', '压缩与校验', 'sha256sum · 校验文件', '计算 SHA-256 摘要或核对校验文件。', 'sha256sum 文件\nsha256sum -c 校验文件', [
    ['文件', '要计算摘要的文件。'], ['-c 校验文件', '读取校验文件并检查其中列出的文件。'], ['--check', '与 -c 等价的长选项。'],
  ], 'sha256sum archive.zip\nsha256sum -c SHA256SUMS', '计算文件摘要，再按校验文件核验列出的文件。', [['SHA-256', 'Secure Hash Algorithm 256-bit（安全散列算法，256 位摘要）。'], ['-c', 'check（核验）。']], core, '摘要只有与可信渠道获得的校验值比较时才有意义；校验文件本身也必须可信。'),
  lesson('linux-tar-extra', 'linux', '压缩与校验', 'tar · 查看和指定解压目录', '在解压前查看归档，并指定提取位置。', 'tar -tzf 归档.tar.gz\ntar -xzf 归档.tar.gz -C 目录', [
    ['-t', '列出归档内容。'], ['-x', '从归档中提取文件。'], ['-z', '通过 gzip 处理压缩。'], ['-f 归档', '指定归档文件。'], ['-C 目录', '先切换到指定目录再处理后续文件操作；该目录必须存在。'],
  ], 'tar -tzf backup.tar.gz\ntar -xzf backup.tar.gz -C restore/', '先查看清单，再将内容提取到已有的 restore 目录。', [['tar / -C', 'tar 是 tape archive；-C 指切换目录，和小写 -c（创建归档）不同。']], 'https://www.gnu.org/software/tar/manual/tar.html', '只处理可信归档；提取可能覆盖目标文件，先查看内容并备份。'),

  lesson('python-class', 'python', '面向对象', 'class · 类与实例', '用类定义对象的行为，再创建独立实例。', 'class 类名:\n    def 方法(self):\n        语句\n\n对象 = 类名()', [
    ['class', '定义类，创建一个新的类型。'], ['实例', '调用类通常会创建该类的实例；每个实例可有自己的属性。'], ['self', '实例方法的惯用首参数名，调用绑定方法时接收当前实例。'], ['对象.方法()', '通过实例访问并调用方法。'],
  ], 'class Greeter:\n    def greet(self):\n        return \"你好\"\n\nperson = Greeter()\nprint(person.greet())', '定义 Greeter 类，创建实例并调用其 greet 方法。', [['OOP', 'Object-Oriented Programming（面向对象编程）。'], ['self', 'self 是惯用名称，不是 Python 强制关键字；它通常指当前实例。']], py),
  lesson('python-init', 'python', '面向对象', '__init__ · 初始化实例', '创建对象时初始化实例属性。', 'class 类名:\n    def __init__(self, 参数):\n        self.属性 = 参数', [
    ['__init__', '实例创建后调用的初始化方法；通常不应返回非 None 值。'], ['self.属性', '保存在当前实例上的属性。'], ['参数', '调用类时传入并用于初始化的数据。'],
  ], 'class User:\n    def __init__(self, name):\n        self.name = name\n\nuser = User(\"Ada\")\nprint(user.name)', '创建 User 时传入名称，__init__ 将它保存到当前实例。', [['__init__', 'init 是 initialize（初始化）的缩写；双下划线名称是 Python 的特殊方法约定。']], py),
  lesson('python-inheritance', 'python', '面向对象', '继承与方法重写', '通过继承复用父类行为，并按需重写方法。', 'class 子类(父类):\n    def 方法(self):\n        ...', [
    ['子类(父类)', '声明子类继承父类。'], ['方法重写', '子类定义同名方法时，实例通常使用子类版本。'], ['super()', '返回代理对象，用于按方法解析顺序访问后续类的实现。'], ['isinstance(对象, 类型)', '检查对象是否为指定类型或其子类的实例。'],
  ], 'class Animal:\n    def speak(self):\n        return \"声音\"\n\nclass Dog(Animal):\n    def speak(self):\n        return \"汪\"\n\nprint(Dog().speak())', 'Dog 继承 Animal 并重写 speak，调用时返回子类实现。', [['super / isinstance', 'super 指访问方法解析顺序中的后续实现；isinstance 表示检查实例类型。']], py, '多重继承的调用顺序由方法解析顺序决定，不能简单理解为总是直接调用唯一父类。'),
  lesson('python-class-attributes', 'python', '面向对象', '实例属性与类属性', '区分每个实例独立的数据和类上共享的属性。', 'class 类名:\n    类属性 = 值\n    def __init__(self):\n        self.实例属性 = 值', [
    ['类属性', '定义在类上，实例可通过属性查找访问。'], ['实例属性', '通过 self.名称 赋值时保存在该实例上。'], ['可变类属性', '列表等可变对象若定义在类上，可能被所有未覆盖该属性的实例共享。'],
  ], 'class User:\n    role = \"member\"\n    def __init__(self, name):\n        self.name = name\n\nprint(User(\"Ada\").name)', 'role 定义在类上；每个 User 实例分别保存自己的 name。', [['class attribute / instance attribute', '分别是类属性和实例属性；attribute 意为属性，不是缩写。']], py, '需要独立的列表或字典时，通常在 __init__ 中为每个实例创建。'),
  lesson('python-methods', 'python', '面向对象', '实例方法、类方法与静态方法', '根据是否需要实例或类，选择不同的方法类型。', 'class 类名:\n    def 实例方法(self): ...\n    @classmethod\n    def 类方法(cls): ...\n    @staticmethod\n    def 静态方法(): ...', [
    ['实例方法', '通过实例调用时自动接收该实例，惯用参数名为 self。'], ['@classmethod', '类方法绑定到类，惯用首参数名为 cls。'], ['@staticmethod', '静态方法不会自动传入实例或类。'], ['装饰器', '@ 后的表达式用于包装或转换函数。'],
  ], 'class User:\n    @classmethod\n    def kind(cls):\n        return cls.__name__\n\n    @staticmethod\n    def valid(name):\n        return bool(name)\n\nprint(User.kind(), User.valid(\"Ada\"))', '类方法访问类名；静态方法使用传入的 name。', [['cls / self', 'cls 是 class（类）的常用参数名；self 是当前实例的惯用参数名。']], 'https://docs.python.org/3/library/functions.html#classmethod'),
  lesson('python-property', 'python', '面向对象', '@property · 属性接口', '通过属性访问语法封装计算和校验。', 'class 类名:\n    @property\n    def 属性(self):\n        return 值', [
    ['@property', '将方法包装成属性，读取时通过对象.属性调用 getter。'], ['@属性.setter', '为属性定义赋值时调用的 setter。'], ['self', 'getter 和 setter 接收当前实例。'],
  ], 'class Circle:\n    def __init__(self, radius):\n        self.radius = radius\n    @property\n    def diameter(self):\n        return self.radius * 2\n\nprint(Circle(3).diameter)', '读取 diameter 看起来像属性，实际计算并返回半径的两倍。', [['property / getter / setter', '分别指属性、读取方法和赋值方法，不是缩写。']], 'https://docs.python.org/3/library/functions.html#property'),
  lesson('python-dunder', 'python', '面向对象', '特殊方法 · __str__ 与 __repr__', '为对象提供可读的文本表示。', 'class 类名:\n    def __str__(self):\n        return 文本\n    def __repr__(self):\n        return 文本', [
    ['__str__', '由 str() 等使用，通常返回适合用户阅读的字符串。'], ['__repr__', '由 repr() 等使用，通常提供更明确的调试表示；未定义 __str__ 时也可能作为后备。'], ['返回值', '这两个方法都应返回字符串。'],
  ], 'class User:\n    def __init__(self, name):\n        self.name = name\n    def __str__(self):\n        return f\"用户：{self.name}\"\n\nprint(User(\"Ada\"))', 'print 会使用对象的字符串表示，此处调用 __str__。', [['str / repr', 'str 指 string（字符串）；repr 是 representation（表示形式）的缩写。'], ['dunder', 'double underscore（双下划线）的常用口语简称。']], 'https://docs.python.org/3/reference/datamodel.html#object.__repr__'),
  lesson('python-dataclass', 'python', '面向对象', 'dataclass · 数据类', '用装饰器简化以保存数据为主的类。', 'from dataclasses import dataclass, field\n\n@dataclass\nclass 类名:\n    字段: 类型', [
    ['@dataclass', '按配置根据字段生成 __init__、__repr__ 和比较等方法。'], ['字段: 类型', '使用类型注解声明字段；注解本身通常不强制运行时类型检查。'], ['field(default_factory=list)', '为每个实例分别创建可变默认值。'], ['frozen=True', '让数据类实例在一般属性赋值层面表现为不可变；不是绝对深度不可变。'],
  ], 'from dataclasses import dataclass, field\n\n@dataclass\nclass User:\n    name: str\n    tags: list[str] = field(default_factory=list)\n\nprint(User(\"Ada\"))', '为 User 生成初始化方法，每个实例的 tags 使用独立列表。', [['dataclass', 'data class（数据类），dataclasses 是标准库模块名。'], ['repr / init', '分别是 representation（表示）和 initialize（初始化）的常用缩写。']], 'https://docs.python.org/3/library/dataclasses.html'),
  lesson('python-composition', 'python', '面向对象', '组合与委托', '让对象持有其他对象，通过协作实现功能。', 'class 类名:\n    def __init__(self, 依赖):\n        self.依赖 = 依赖', [
    ['组合', '一个对象持有或使用其他对象；不必依赖继承。'], ['委托', '把部分工作交给持有的对象完成。'], ['依赖注入', '由外部传入依赖，便于替换实现或测试。'],
  ], 'class Printer:\n    def print_name(self, user):\n        print(user.name)\n\nclass App:\n    def __init__(self, printer):\n        self.printer = printer\n    def show(self, user):\n        self.printer.print_name(user)', 'App 持有外部传入的 printer，并将输出工作委托给它。', [['composition / delegation', '分别是组合和委托，不是缩写。']], py, '组合和继承各有适用场景，应以实际关系和需求选择。'),
  lesson('python-encapsulation', 'python', '面向对象', '封装与属性命名', '使用命名约定和属性接口减少误用。', 'class 类名:\n    def __init__(self):\n        self._内部属性 = 值\n        self.__名称改写属性 = 值', [
    ['_name', '单下划线是内部使用的约定，不会阻止外部访问。'], ['__name', '类体中双前导下划线、至多一个尾随下划线的名称会发生名称改写，以减少子类命名冲突。'], ['@property', '可通过受控的读取和赋值接口实施校验。'],
  ], 'class Account:\n    def __init__(self, balance):\n        self._balance = balance\n    @property\n    def balance(self):\n        return self._balance', '用内部属性保存余额，通过只读 property 暴露读取接口。', [['encapsulation', '封装是组织状态与行为并约束接口的设计方式，不是缩写。'], ['name mangling', '名称改写不是绝对私有机制，不能作为安全隔离手段。']], 'https://docs.python.org/3/tutorial/classes.html#private-variables'),
]

export const extendedTerminology = Object.fromEntries(extendedLessons.map(item => [item.id, item.terms.map(([term, meaning]) => ({ term, meaning }))]))
