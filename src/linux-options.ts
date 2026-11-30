import type { Lesson, Question } from './types'
import { practicalCommands } from './linux-options-practical'
import { operationsCommands } from './linux-options-operations'
import { filesystemCommands } from './linux-options-filesystem'
import { troubleshootingCommands } from './linux-options-troubleshooting'

// Each entry describes a different operation, not a variation in example values.
type Option = [flag: string, goal: string, longForm: string, detail: string]
export type Command = {
  id: string
  name: string
  chapter: string
  summary: string
  syntax: string
  example: string
  explanation: string
  source: string
  caution?: string
  options: Option[]
}

const core = 'https://www.gnu.org/software/coreutils/manual/coreutils.html'
const man = 'https://man7.org/linux/man-pages/'
const commands: Command[] = [
  {
    id: 'cut', name: 'cut', chapter: '文本处理', summary: '按字节、字符位置或字段提取文本。',
    syntax: 'cut 选项 [文件...]', example: "cut -d : -f 1 /etc/passwd",
    explanation: '以冒号分隔，显示每行第一个字段。', source: core,
    caution: '简单字段分隔不能正确解析所有带引号的 CSV；字符与字节对多字节文本的处理取决于实现。',
    options: [
      ['-b 列表', '按字节位置选取', '--bytes', '位置从 1 开始；列表可以包含范围。'],
      ['-c 列表', '按字符位置选取', '--characters', 'GNU coreutils 对多字节字符的支持可能受版本限制，使用前确认。'],
      ['-d 字符', '指定输入字段分隔符', '--delimiter', '分隔符是单个字符，配合 -f 使用。'],
      ['-f 列表', '指定要输出的字段编号', '--fields', '字段编号从 1 开始，可以指定多个字段。'],
      ['-s', '不输出没有字段分隔符的行', '--only-delimited', '配合字段提取使用，避免原样输出无分隔符的行。'],
      ['--complement', '输出所选位置或字段以外的部分', '--complement', '反转 -b、-c 或 -f 的选择范围。'],
    ],
  },
  {
    id: 'tr', name: 'tr', chapter: '文本处理', summary: '从标准输入转换或删除字符。',
    syntax: 'tr [选项] 字符集1 [字符集2]', example: "printf 'a  b\\n' | tr -s ' '",
    explanation: '将连续的空格压缩为一个空格。', source: core,
    caution: 'tr 处理字符集的细节受实现和区域设置影响；先用小样本验证。',
    options: [
      ['-d', '删除属于第一个字符集的字符', '--delete', '删除匹配的输入字符，而不是把它们替换为另一个字符。'],
      ['-s', '压缩匹配字符的连续重复', '--squeeze-repeats', '把指定集合中同一字符的连续重复压成一个。'],
      ['-c', '取第一个字符集的补集', '--complement', '将不属于第一个字符集的字符作为匹配集合。'],
      ['-t', '按第二个字符集的长度截断第一个字符集', '--truncate-set1', '进行转换时先截短第一个集合；不要与删除选项混淆。'],
    ],
  },
  {
    id: 'sort-options', name: 'sort', chapter: '文本处理', summary: '按不同规则排序文本行。',
    syntax: 'sort [选项] [文件...]', example: "printf '10\\n2\\n' | sort -n",
    explanation: '按数值而不是普通字符顺序排序。', source: core,
    caution: '排序结果受区域设置和选择的键影响；重定向到原文件前应使用临时文件。',
    options: [
      ['-n', '按普通数字的数值比较', '--numeric-sort', '数字按数值而非普通字典顺序比较。'],
      ['-h', '比较带 K、M 等人类可读单位的数字', '--human-numeric-sort', '适合比较 du -h 等输出的大小，不是普通字符串排序。'],
      ['-V', '按版本号式的顺序比较', '--version-sort', '按版本中的数字片段排序，例如让 2 排在 10 前。'],
      ['-r', '反转比较结果的顺序', '--reverse', '将所选排序规则的结果反向排列。'],
      ['-f', '比较时忽略字母大小写', '--ignore-case', '排序比较时折叠大小写，不修改输出文本。'],
      ['-t 字符', '指定排序键的字段分隔符', '--field-separator', '指定分隔符后可与 -k 一起选择字段。'],
      ['-k 位置', '指定用哪些字段作为排序键', '--key', '定义排序键的起止字段和位置；字段编号从 1 开始。'],
    ],
  },
  {
    id: 'uniq-options', name: 'uniq', chapter: '文本处理', summary: '处理相邻重复行。',
    syntax: 'uniq [选项] [输入文件 [输出文件]]', example: "printf 'a\\na\\nb\\n' | uniq -c",
    explanation: '对相邻的相同行计数。', source: core,
    caution: 'uniq 只比较相邻行；要汇总分散的重复行，通常应先排序。',
    options: [
      ['-d', '只输出出现多次的相邻行组', '--repeated', '每个重复组通常输出一次，不列出只出现一次的组。'],
      ['-u', '只输出没有相邻重复的行', '--unique', '排除相邻重复组；不是对整个未排序文件做全局去重。'],
      ['-i', '比较相邻行时忽略大小写', '--ignore-case', '仅改变比较规则，不会把原文本转换成小写。'],
      ['-f 数量', '比较时先跳过指定数量的字段', '--skip-fields', '字段由空白分隔；跳过后再比较余下内容。'],
      ['-s 数量', '比较时跳过指定数量的字符', '--skip-chars', '跳过字符后再比较；不是跳过行。'],
      ['-w 数量', '限制参与比较的字符数量', '--check-chars', '在跳过指定字段和字符后，只比较指定数量的字符。'],
    ],
  },
  {
    id: 'wc-options', name: 'wc', chapter: '文本处理', summary: '统计输入的行、词和长度。',
    syntax: 'wc [选项] [文件...]', example: "printf 'one two\\n' | wc -w",
    explanation: '统计示例文本中的词数。', source: core,
    options: [
      ['-w', '统计词数', '--words', '词通常是由空白分隔的非空字符序列。'],
      ['-c', '统计字节数', '--bytes', '多字节字符可能占用不止一个字节。'],
      ['-m', '统计字符数', '--chars', '字符数与字节数在多字节编码下可能不同。'],
      ['-L', '显示最长行的显示宽度', '--max-line-length', '宽度受制表符、字符宽度和区域设置等影响。'],
    ],
  },
  {
    id: 'xargs', name: 'xargs', chapter: '管道与组合', summary: '从输入构造参数并执行命令。',
    syntax: 'xargs [选项] [命令 [初始参数...]]', example: "printf 'a\\0b\\0' | xargs -0 -n 1 printf '%s\\n'",
    explanation: '按 NUL 字符拆分输入，每次将一个参数传给 printf。', source: 'https://www.gnu.org/software/findutils/manual/html_node/Invoking-xargs.html',
    caution: '删除等操作前先打印并核对待处理文件；文件名可能包含空格或换行，优先使用 find -print0 配合 xargs -0。',
    options: [
      ['-0', '把 NUL 字符作为输入项分隔符', '--null', '适合与 find -print0 配合处理包含空格或换行的文件名。'],
      ['-n 数量', '限制每次执行时使用的输入参数数量', '--max-args', '该数量是每次调用的最大参数数，可能受命令行长度限制。'],
      ['-P 数量', '限制并行执行的进程数', '--max-procs', '可并行运行多个调用；并行任务可能产生交错输出。'],
      ['-r', '输入为空时不执行命令', '--no-run-if-empty', '这是 GNU xargs 的选项，其他实现可能不同。'],
      ['-t', '执行前把构造出的命令打印到标准错误', '--verbose', '有助于检查实际参数；打印可能暴露敏感信息。'],
      ['-p', '执行每条命令前请求确认', '--interactive', '会显示命令并询问用户，适合需要交互核对的情况。'],
      ['-I 标记', '用输入项替换初始参数中的指定标记', '--replace', '常用于在命令参数中指定输入项的位置；也会影响参数分组。'],
    ],
  },
  {
    id: 'stat-options', name: 'stat', chapter: '文件与目录', summary: '查看文件或文件系统状态。',
    syntax: 'stat [选项] 文件...', example: "stat -c '%s' report.txt",
    explanation: '输出文件大小的字节数。', source: core,
    options: [
      ['-c 格式', '使用自定义格式并在末尾输出换行', '--format', '例如 %s 表示文件大小；各格式序列含义应查手册。'],
      ['--printf=格式', '使用支持反斜杠转义的自定义格式且不自动换行', '--printf', '可在格式字符串中显式写换行等转义。'],
      ['-f', '显示所在文件系统而不是文件自身的状态', '--file-system', '查看文件所在文件系统的状态信息。'],
      ['-L', '跟随符号链接查看其目标', '--dereference', '默认情况下 stat 通常查看链接本身；-L 查看目标。'],
      ['-t', '以简洁格式显示信息', '--terse', '输出紧凑格式；脚本仍应明确所需字段和环境。'],
    ],
  },
  {
    id: 'readlink', name: 'readlink', chapter: '文件与目录', summary: '查看符号链接目标或规范化路径。',
    syntax: 'readlink [选项] 路径', example: 'readlink -e /usr/bin/env',
    explanation: '规范化现有路径并解析其中的符号链接。', source: core,
    options: [
      ['-e', '规范化路径并要求所有路径组件都存在', '--canonicalize-existing', '任一组件不存在时不能得到成功结果。'],
      ['-f', '规范化路径但允许最后一个组件不存在', '--canonicalize', '除最后一个组件外，路径组件必须存在。'],
      ['-n', '对单个路径输出时不附加结尾换行', '--no-newline', '针对单个路径改变输出格式，不负责检查路径是否存在。'],
      ['-v', '在发生错误时显示诊断信息', '--verbose', '让错误更易发现；不改变符号链接指向。'],
      ['-z', '用 NUL 而不是换行结束每条输出', '--zero', '可与支持 NUL 分隔的工具配合处理特殊文件名。'],
    ],
  },
  {
    id: 'realpath', name: 'realpath', chapter: '文件与目录', summary: '将路径规范化为绝对路径。',
    syntax: 'realpath [选项] 路径...', example: 'realpath --relative-to=/tmp /tmp/example',
    explanation: '计算目标相对于 /tmp 的路径表示。', source: core,
    options: [
      ['-e', '要求待规范化路径的所有组件存在', '--canonicalize-existing', '不存在的组件会导致错误。'],
      ['-m', '允许路径组件缺失并按目录处理', '--canonicalize-missing', '用于规范化尚未创建的路径；不创建任何文件。'],
      ['-s', '规范化时不展开符号链接', '--strip', '按路径文本处理，不解析链接的实际目标。'],
      ['--relative-to=目录', '相对于指定目录输出路径', '--relative-to', '改变结果的表示方式，不会移动文件。'],
      ['-z', '使用 NUL 结束输出记录', '--zero', '便于在管道中安全区分包含换行的路径。'],
    ],
  },
  {
    id: 'pgrep', name: 'pgrep', chapter: '进程与系统', summary: '按名称或属性查找正在运行的进程。',
    syntax: 'pgrep [选项] 模式', example: 'pgrep -a sshd',
    explanation: '输出匹配进程的 PID 及完整命令行。', source: `${man}man1/pgrep.1.html`,
    caution: '匹配进程不意味着可以对其发送信号；排查前确认目标与权限。进程可能在查询后退出。',
    options: [
      ['-a', '在进程 ID 后显示完整命令行', '--list-full', '同时列出 PID 和命令行；不改变匹配范围。'],
      ['-l', '在进程 ID 后显示进程名称', '--list-name', '输出 PID 和名称，不等同于显示完整命令行。'],
      ['-f', '用完整命令行而非仅进程名匹配模式', '--full', '改变匹配范围；可能匹配到比预期更多的进程。'],
      ['-x', '要求模式完全匹配进程名称或所选命令行', '--exact', '必须整体匹配，具体匹配目标受 -f 影响。'],
      ['-c', '只输出匹配进程的数量', '--count', '没有匹配项时输出 0，并以非零状态退出。'],
      ['-n', '只选择最近启动的匹配进程', '--newest', '从匹配进程中选取最新启动的一个。'],
      ['-u 用户', '按有效用户 ID 筛选进程', '--euid', '用户可用名称或数字 ID 指定；这是有效用户而非一定是实际用户。'],
    ],
  },
  {
    id: 'free', name: 'free', chapter: '进程与系统', summary: '查看内存和交换空间的使用情况。',
    syntax: 'free [选项]', example: 'free -h',
    explanation: '以人类可读单位显示内存和交换空间。', source: `${man}man1/free.1.html`,
    caution: 'Linux 会利用空闲内存作缓存；不能仅凭 free 列判定内存不足，应结合 available 等指标。',
    options: [
      ['-h', '自动选择人类可读的容量单位', '--human', '按数值显示合适的单位，方便阅读。'],
      ['-m', '以 MiB 为单位显示数值', '--mebi', 'MiB 是 1024×1024 字节，不是十进制 MB。'],
      ['-s 秒数', '以指定间隔持续刷新', '--seconds', '周期性采样；可配合 -c 限制次数。'],
      ['-c 次数', '指定周期性刷新时的采样次数', '--count', '与 -s 配合使用，避免无限刷新。'],
      ['-w', '分别显示 buffers 和 cache 列', '--wide', '宽格式拆分缓冲和缓存，而不是简单增加内存。'],
    ],
  },
  {
    id: 'uname', name: 'uname', chapter: '进程与系统', summary: '显示当前系统和内核信息。',
    syntax: 'uname [选项]', example: 'uname -r',
    explanation: '显示当前运行内核的发行版本字符串。', source: core,
    options: [
      ['-s', '显示内核名称', '--kernel-name', '例如 Linux；不是 Linux 发行版名称。'],
      ['-r', '显示内核发行版本', '--kernel-release', '显示内核 release 字符串，不一定是发行版版本。'],
      ['-v', '显示内核版本信息', '--kernel-version', '显示版本构建信息，与 -r 的 release 字段不同。'],
      ['-m', '显示机器硬件名称', '--machine', '例如 x86_64；不是主机名。'],
      ['-n', '显示网络节点主机名', '--nodename', '显示节点名称，不是当前用户名。'],
      ['-a', '按既定顺序显示所有可用信息', '--all', '汇总多项信息，未知的 processor 和 platform 项可能被省略。'],
    ],
  },
  {
    id: 'lsblk', name: 'lsblk', chapter: '磁盘与挂载', summary: '列出块设备及其属性。',
    syntax: 'lsblk [选项]', example: 'lsblk -o NAME,SIZE,TYPE,MOUNTPOINTS',
    explanation: '显式选择设备名、大小、类型和挂载点列。', source: `${man}man8/lsblk.8.html`,
    caution: '设备列表是只读查询；分区、格式化和挂载操作可能影响数据，需另行确认。',
    options: [
      ['-f', '显示文件系统相关信息', '--fs', '包含文件系统类型、标签、UUID 等可用字段。'],
      ['-o 列', '指定输出列', '--output', '脚本应明确所需列，避免依赖可能变化的默认输出。'],
      ['-n', '不显示列标题', '--noheadings', '仅改变输出格式，不删除设备。'],
      ['-p', '显示设备的完整路径', '--paths', '例如显示 /dev 下的完整设备路径。'],
      ['-d', '不显示依赖设备或下层设备', '--nodeps', '只显示选中的设备本身，不展开其依赖关系。'],
      ['-b', '以字节为单位显示大小', '--bytes', '使用字节数而不是默认的易读单位。'],
    ],
  },
  {
    id: 'findmnt', name: 'findmnt', chapter: '磁盘与挂载', summary: '查询已挂载文件系统。',
    syntax: 'findmnt [选项] [设备或挂载点]', example: 'findmnt -T /var',
    explanation: '查找包含 /var 路径的文件系统。', source: `${man}man8/findmnt.8.html`,
    options: [
      ['-T 路径', '查找包含指定路径的文件系统', '--target', '路径不必本身就是挂载点；可用于检查目录所在的挂载。'],
      ['-S 来源', '按设备或其他来源筛选文件系统', '--source', '明确指定来源，避免位置参数被解释成挂载点。'],
      ['-t 类型', '按文件系统类型筛选', '--types', '例如选择 ext4；并不改变文件系统类型。'],
      ['-o 列', '指定输出列', '--output', '用于明确脚本需要的字段，避免依赖默认输出。'],
      ['-n', '输出时不显示标题行', '--noheadings', '只改变显示格式，不卸载文件系统。'],
      ['-f', '只显示第一个匹配的文件系统', '--first-only', '停止在第一个匹配结果，不等同于只选普通文件。'],
    ],
  },
  {
    id: 'xz', name: 'xz', chapter: '压缩与校验', summary: '压缩、解压或检查 xz 文件。',
    syntax: 'xz [选项] [文件...]', example: 'xz -l archive.xz',
    explanation: '查看压缩文件的信息，不进行解压。', source: 'https://man.uex.se/1/xz',
    caution: '压缩或解压默认可能移除输入文件；先确认空间、路径和备份，按需使用 -k。',
    options: [
      ['-d', '解压输入文件', '--decompress', '将压缩数据解压；输出路径和覆盖行为需要提前确认。'],
      ['-k', '处理成功后保留输入文件', '--keep', '不自动删除原输入；不保证覆盖已有输出文件。'],
      ['-c', '把结果写到标准输出', '--stdout', '输入文件不因该操作被删除；可以配合重定向。'],
      ['-t', '测试压缩数据的完整性而不输出解压结果', '--test', '解压并检查数据但丢弃解压后的内容，不证明发布者身份。'],
      ['-l', '列出压缩文件的信息', '--list', '显示归档流的相关信息，不等同于提取文件。'],
    ],
  },
  {
    id: 'rsync', name: 'rsync', chapter: '文件与备份', summary: '在本地或授权主机之间同步文件。',
    syntax: 'rsync [选项] 来源... 目标', example: 'rsync -avn source/ backup/',
    explanation: '预演归档式同步并显示操作，不实际复制。', source: 'https://download.samba.org/pub/rsync/rsync.1',
    caution: '先使用 -n 预演并确认来源、目标及斜杠；--delete 可能删除目标文件，远程操作只限获授权主机。',
    options: [
      ['-a', '启用归档模式以递归并保留多种属性', '--archive', '归档模式包含递归等多项设置，但不自动包含 ACL、扩展属性或硬链接。'],
      ['-n', '预演同步而不实际更改文件', '--dry-run', '先查看计划；预演结果仍取决于执行时的文件状态。'],
      ['-v', '增加传输过程的输出', '--verbose', '显示更多操作信息，不等于预演。'],
      ['--exclude=模式', '排除与指定模式匹配的项目', '--exclude', '按 rsync 的过滤规则排除，不是从源目录删除。'],
      ['--delete', '删除同步范围内目标中多余的项目', '--delete', '受同步范围和过滤规则影响，可能造成数据丢失；先用 -n 预演。'],
      ['-u', '跳过目标端修改时间更新的文件', '--update', '按时间比较时跳过较新的目标文件；不能替代可靠备份。'],
      ['--progress', '显示文件传输进度', '--progress', '输出进度信息，不限制带宽或启用预演。'],
    ],
  },
  {
    id: 'ssh-keygen', name: 'ssh-keygen', chapter: '远程连接', summary: '生成或检查 SSH 密钥。',
    syntax: 'ssh-keygen [选项]', example: 'ssh-keygen -l -f ~/.ssh/id_ed25519.pub',
    explanation: '显示指定公钥文件的指纹。', source: 'https://man.openbsd.org/ssh-keygen.1',
    caution: '私钥和口令必须保密；生成密钥前确认输出路径，避免覆盖已有密钥。',
    options: [
      ['-t 类型', '指定要创建的密钥算法类型', 'type', '例如 ed25519；可用类型取决于 OpenSSH 版本。'],
      ['-f 文件', '指定密钥文件路径', 'file', '指定输入或输出密钥文件，具体取决于所执行的操作。'],
      ['-C 注释', '在生成密钥时指定注释', 'comment', '注释用于识别密钥，不是密码或授权凭据。'],
      ['-l', '显示指定公钥的指纹', 'list fingerprint', '用于核对密钥指纹，不能单独证明远端身份。'],
    ],
  },
  {
    id: 'diff', name: 'diff', chapter: '文本处理', summary: '比较文件或目录的差异。',
    syntax: 'diff [选项] 文件1 文件2', example: 'diff -u old.conf new.conf',
    explanation: '以统一格式显示两个配置文件的差异。', source: 'https://www.gnu.org/software/diffutils/manual/diffutils.html',
    caution: '输出可能包含敏感配置；分享前应脱敏。退出状态 1 通常表示发现差异，并非命令执行错误。',
    options: [
      ['-u', '使用统一格式显示差异及上下文', '--unified', '统一格式用加减号标记增删行，并包含上下文。'],
      ['-q', '只报告文件是否不同而不列出详细差异', '--brief', '适合先判断是否存在差异。'],
      ['-r', '递归比较两个目录中的内容', '--recursive', '遍历对应子目录比较；不修改文件。'],
      ['-i', '比较时忽略字母大小写差异', '--ignore-case', '改变比较规则，不会修改源文件。'],
      ['-w', '比较时忽略所有空白字符差异', '--ignore-all-space', '会忽略行内空白数量及位置的差异，可能隐藏有意义的变化。'],
      ['-B', '忽略完全由空行组成的变化', '--ignore-blank-lines', '针对空行变化，不会忽略任意内容差异。'],
    ],
  },
  {
    id: 'head-options', name: 'head', chapter: '文本处理', summary: '查看输入的开头或排除结尾。',
    syntax: 'head [选项] [文件...]', example: 'head -n -2 notes.txt',
    explanation: '输出除最后两行之外的内容；负数形式是 GNU 扩展。', source: core,
    options: [
      ['-c 数量', '按字节数而不是行数输出开头', '--bytes', '多字节字符可能被截断；负数表示除末尾指定字节外的内容。'],
      ['-n -数量', '输出除末尾指定行数之外的内容', '--lines', 'GNU head 的负数形式排除末尾的行，而不是只显示开头指定行数。'],
      ['-q', '处理多个文件时不打印文件名标题', '--quiet', '只改变标题显示，不抑制实际内容。'],
      ['-v', '总是打印文件名标题', '--verbose', '即便只有一个输入文件也显示标题。'],
      ['-z', '把 NUL 而不是换行作为记录分隔符', '--zero-terminated', '适用于以 NUL 分隔的输入记录。'],
    ],
  },
  {
    id: 'tail-options', name: 'tail', chapter: '文本处理', summary: '查看文件结尾并跟踪变化。',
    syntax: 'tail [选项] [文件...]', example: 'tail -F app.log',
    explanation: '按文件名持续跟踪日志，并在文件不可访问时重试。', source: core,
    caution: '持续跟踪可能显示敏感日志；-F 适用于日志轮转，但具体结果依赖文件变化和运行环境。',
    options: [
      ['-F', '按文件名跟踪并在文件不可访问时重试', '--follow=name --retry', '相当于按名称跟踪并重试，适合可能被轮转的日志。'],
      ['-c 数量', '按字节数而不是行数查看末尾', '--bytes', '选取末尾指定字节；可能从多字节字符中间开始。'],
      ['-s 秒数', '设置持续跟踪时的轮询间隔', '--sleep-interval', '与跟踪模式一起使用；实际机制也受系统通知支持影响。'],
      ['--pid=PID', '在跟踪时于指定进程退出后结束', '--pid', '通常与 -f 或 -F 配合，PID 是进程标识。'],
      ['-q', '处理多个文件时不输出文件名标题', '--quiet', '抑制标题，不会关闭文件内容输出。'],
    ],
  },
  {
    id: 'comm', name: 'comm', chapter: '文本处理', summary: '逐行比较两个已排序文件。',
    syntax: 'comm [选项] 文件1 文件2', example: 'comm -12 sorted-a.txt sorted-b.txt',
    explanation: '隐藏各自独有的两列，只显示两个文件共有的行。', source: core,
    caution: '输入必须按当前区域设置的比较顺序排序，否则结果可能不可靠。',
    options: [
      ['-1', '隐藏只存在于第一个文件的列', 'column 1', '不显示第一个文件独有的行。'],
      ['-2', '隐藏只存在于第二个文件的列', 'column 2', '不显示第二个文件独有的行。'],
      ['-3', '隐藏两个文件共有的列', 'column 3', '保留各自独有的行，不显示共同的行。'],
      ['--check-order', '强制检查输入是否已正确排序', '--check-order', '输入顺序不符合要求时报告问题。'],
      ['--output-delimiter=文本', '指定输出列之间使用的分隔文本', '--output-delimiter', '更改列分隔符；不会改变行的比较规则。'],
      ['-z', '使用 NUL 分隔输入和输出记录', '--zero-terminated', '有助于处理包含换行的文件名列表。'],
    ],
  },
  {
    id: 'split', name: 'split', chapter: '文本处理', summary: '将输入拆分为多个文件。',
    syntax: 'split [选项] [输入文件 [输出前缀]]', example: 'split -l 1000 large.log part-',
    explanation: '每个输出文件最多包含 1000 行，名称以 part- 开头。', source: core,
    caution: '会创建输出文件，同名文件可能被覆盖；先确认目录、空间和前缀。',
    options: [
      ['-l 数量', '按每个输出文件的行数拆分', '--lines', '指定每个输出文件最多包含多少行。'],
      ['-b 大小', '按每个输出文件的字节数拆分', '--bytes', '可能在文本行或多字节字符中间切分。'],
      ['-n 份数', '按指定数量拆分输出', '--number', '按拆分模式生成指定数量的块；某些模式可能在行中间拆分。'],
      ['-d', '使用数字而不是字母作为输出文件后缀', '--numeric-suffixes', '输出后缀使用数字编号；不改变文件内容。'],
      ['-a 长度', '指定输出文件后缀的长度', '--suffix-length', '控制后缀宽度，数量很多时须确保长度足够。'],
      ['--additional-suffix=文本', '在生成的文件名末尾增加固定后缀', '--additional-suffix', '例如为各输出文件增加扩展名，不是更改输入内容。'],
    ],
  },
  {
    id: 'od', name: 'od', chapter: '文本处理', summary: '以指定数字或字符格式检查文件内容。',
    syntax: 'od [选项] [文件...]', example: "printf 'AB' | od -An -tx1",
    explanation: '不显示偏移，并以每字节十六进制格式查看内容。', source: core,
    options: [
      ['-t 类型', '指定数据输出格式', '--format', '例如 x1 表示每字节十六进制；格式可组合使用。'],
      ['-A 进制', '指定地址偏移的显示进制', '--address-radix', '可选择十进制、八进制、十六进制或不显示偏移。'],
      ['-N 数量', '限制最多读取的输入字节数', '--read-bytes', '控制读取上限，不改变显示格式。'],
      ['-j 数量', '在读取前跳过指定字节数', '--skip-bytes', '从输入的指定偏移处开始显示。'],
      ['-v', '不将连续相同输出行折叠成星号', '--output-duplicates', '完整显示重复行，便于逐行检查。'],
      ['-w 数量', '设置每行显示的输入字节数', '--width', '调整输出行宽，不是设置文件大小。'],
    ],
  },
  {
    id: 'df-options', name: 'df', chapter: '磁盘与挂载', summary: '查看文件系统容量或 inode 使用情况。',
    syntax: 'df [选项] [路径...]', example: 'df -i /var',
    explanation: '查看 /var 所在文件系统的 inode 使用情况。', source: core,
    caution: '磁盘空间和 inode 是不同资源；容器或挂载命名空间中的视图可能与宿主机不同。',
    options: [
      ['-i', '显示 inode 使用情况而不是块空间', '--inodes', '可用于排查磁盘仍有空间但无法创建文件的情况。'],
      ['-T', '显示文件系统类型', '--print-type', '增加文件系统类型列，例如 ext4。'],
      ['-a', '包含通常被省略的伪文件系统等条目', '--all', '输出范围更广；并非所有条目都有普通磁盘容量。'],
      ['-P', '使用 POSIX 规定的输出格式', '--portability', '每个文件系统使用一行，适合需要可移植格式的情况。'],
      ['--output=字段', '只显示指定的输出字段', '--output', '指定字段列表；不能与某些其他格式选项同时使用。'],
    ],
  },
  {
    id: 'du-options', name: 'du', chapter: '磁盘与挂载', summary: '估算文件和目录的空间占用。',
    syntax: 'du [选项] [路径...]', example: 'du -x --max-depth=1 /var',
    explanation: '统计 /var 下一级目录的占用，不跨到其他文件系统。', source: core,
    caution: 'du 统计可访问的文件；硬链接、稀疏文件和被删除但仍打开的文件都可能使结果与 df 不同。',
    options: [
      ['-a', '同时显示普通文件的占用', '--all', '除目录汇总外，也输出文件条目。'],
      ['-x', '不跨越其他文件系统', '--one-file-system', '限制遍历范围，可避免统计挂载到子目录的其他文件系统。'],
      ['--apparent-size', '统计表观大小而不是实际磁盘占用', '--apparent-size', '稀疏文件的表观大小可能明显大于实际占用。'],
      ['--max-depth=数量', '限制显示目录汇总的层级深度', '--max-depth', '控制输出层级，不表示完全不统计更深层的内容。'],
      ['--exclude=模式', '排除匹配模式的文件或目录', '--exclude', '按模式排除统计对象，不删除文件。'],
      ['-c', '额外显示所有参数的总计', '--total', '输出总计行，与只显示单个目录汇总不同。'],
      ['--inodes', '显示 inode 使用数量而不是块占用', '--inodes', '统计 inode 相关使用量；支持情况取决于 GNU coreutils 版本。'],
    ],
  },
  {
    id: 'crontab', name: 'crontab', chapter: '进程与系统', summary: '查看和管理用户的周期性任务。',
    syntax: 'crontab [选项]', example: 'crontab -l',
    explanation: '查看当前用户的 crontab 内容，不修改计划任务。', source: `${man}man1/crontab.1.html`,
    caution: '计划任务会定时执行命令；编辑前确认身份、环境和时区，删除前备份。系统可能未安装或启用 cron。',
    options: [
      ['-l', '列出用户现有的计划任务', 'list', '显示 crontab 内容，不运行计划任务。'],
      ['-e', '通过编辑器修改用户的计划任务', 'edit', '保存后安装修改后的 crontab；编辑器由环境和配置决定。'],
      ['-r', '删除用户的整个 crontab', 'remove', '这是删除操作，不是只删除单行任务；操作前应备份。'],
      ['-u 用户', '指定要操作的用户的 crontab', 'user', '通常需要足够权限；应配合具体操作选项使用。'],
    ],
  },
  {
    id: 'date-options', name: 'date', chapter: '进程与系统', summary: '显示或格式化日期时间。',
    syntax: 'date [选项] [+格式]', example: "date -u '+%F %T UTC'",
    explanation: '以 UTC 输出日期和时间；%F 是日期，%T 是时分秒。', source: core,
    options: [
      ['-u', '以协调世界时显示或解释时间', '--utc', '使用 UTC 而不是本地时区；UTC 是协调世界时。'],
      ['-d 文本', '解析并显示给定的日期时间文本', '--date', 'GNU date 可解析多种日期表示；不因此修改系统时间。'],
      ['-r 文件', '显示指定文件的最后修改时间', '--reference', '读取参考文件的修改时间，而不是显示文件内容。'],
      ['-I', '以 ISO 8601 日期格式输出', '--iso-8601', '默认只输出日期，也可指定精度；不同实现支持的形式可能不同。'],
      ['-R', '以 RFC 5322 风格输出日期时间', '--rfc-email', '适合邮件日期格式，包含时区偏移。'],
    ],
  },
  {
    id: 'timeout', name: 'timeout', chapter: '进程与系统', summary: '限制命令运行时间。',
    syntax: 'timeout [选项] 时长 命令 [参数...]', example: 'timeout 5s sleep 10',
    explanation: '最多等待指定时间，然后按设置向命令发送信号。', source: core,
    caution: '超时会中断任务，可能留下部分写入的数据；先确认命令能否安全中断。',
    options: [
      ['-s 信号', '指定到达超时时发送的信号', '--signal', '默认发送 TERM；信号可用名称或数字表示。'],
      ['-k 时长', '第一次超时后再等待指定时间并发送 KILL', '--kill-after', '用于仍未结束的命令；强制终止可能造成数据丢失。'],
      ['--preserve-status', '返回被监控命令的状态而非普通超时状态', '--preserve-status', '改变退出状态的报告方式，不会取消超时信号。'],
      ['--foreground', '允许受监控命令使用前台终端', '--foreground', '适合交互终端；该模式下命令的子进程不会被单独计时。'],
      ['-v', '在发送信号时输出诊断信息', '--verbose', '有助于观察超时行为，不会延长时限。'],
    ],
  },
  {
    id: 'watch', name: 'watch', chapter: '进程与系统', summary: '周期性运行命令并显示输出。',
    syntax: 'watch [选项] 命令', example: 'watch -n 2 date',
    explanation: '每隔约两秒运行 date 并刷新屏幕；按 Ctrl+C 退出。', source: `${man}man1/watch.1.html`,
    caution: '重复执行会反复产生副作用；避免用 watch 运行删除、写入或发送请求等有副作用的命令。',
    options: [
      ['-n 秒数', '设置重复执行的间隔', '--interval', '间隔和实际运行时间受版本与执行环境影响。'],
      ['-d', '突出显示相邻两次输出的变化', '--differences', '对变化进行显示标记，不改变命令本身的结果。'],
      ['-g', '在屏幕可见输出发生变化时退出', '--chgexit', '屏幕之外的变化不会触发退出。'],
      ['-t', '隐藏顶部的标题信息', '--no-title', '不显示间隔、命令和时间标题。'],
      ['-x', '直接执行命令而不经 shell 解析', '--exec', '避免由 shell 解析命令行；管道等 shell 语法不会自动生效。'],
    ],
  },
  ...practicalCommands,
  ...operationsCommands,
  ...filesystemCommands,
  ...troubleshootingCommands,
]

export const optionLessons: Lesson[] = commands.map(command => ({
  id: `linux-options-${command.id}`,
  topic: 'linux',
  chapter: command.chapter,
  title: `${command.name} · 参数进阶`,
  summary: command.summary,
  syntax: command.syntax,
  parameters: command.options.map(([flag, , longForm, detail]) => ({ name: flag, description: `${longForm}：${detail}` })),
  example: command.example,
  explanation: command.explanation,
  source: command.source,
  caution: command.caution,
}))

export const optionTerminology = Object.fromEntries(commands.map(command => [
  `linux-options-${command.id}`,
  command.options.map(([flag, , longForm, detail]) => ({ term: flag, meaning: `${longForm}：${detail}` })),
]))

export const optionQuestions: Question[] = commands.flatMap(command => command.options.map((option, index) => {
  const distractors = command.options.filter((_, otherIndex) => otherIndex !== index).slice(0, 3)
  const choices = [option, ...distractors]
  const flagId = option[0].replace(/^-+/, '').split(/[ =]/)[0]
  const shift = [...`${command.id}-${flagId}`].reduce((sum, char) => sum + char.charCodeAt(0), 0) % choices.length
  const ordered = choices.slice(shift).concat(choices.slice(0, shift))
  return {
    id: `linux-options-${command.id}-${flagId}`,
    lessonId: `linux-options-${command.id}`,
    prompt: `使用 ${command.name} 时，要${option[1]}，应选择哪个选项？`,
    options: ordered.map(choice => choice[0]),
    answer: ordered.indexOf(option),
    hint: '比较每个选项的作用，并留意大小写和是否需要参数。',
    explanations: ordered.map(([flag, , longForm, detail]) => `${flag}（${longForm}）：${detail}`),
  }
}))
