import type { Question } from './types'

export const questions: Question[] = [
  {
    "id": "linux-ls-q1",
    "lessonId": "linux-ls",
    "prompt": "想查看当前目录中包含隐藏文件的详细列表，应该使用？",
    "options": [
      "ls -la",
      "ls -h",
      "pwd",
      "cd -a"
    ],
    "answer": 0,
    "hint": "隐藏文件需要 -a，详细列表需要 -l。",
    "explanations": [
      "-l 显示详细信息，-a 包含隐藏文件。",
      "-h 只改变大小的显示方式。",
      "pwd 显示当前路径，不列目录。",
      "cd 用于切换目录，-a 不是这里需要的选项。"
    ]
  },
  {
    "id": "linux-cd-q1",
    "lessonId": "linux-cd",
    "prompt": "cd .. 通常会做什么？",
    "options": [
      "删除当前目录",
      "进入根目录",
      "显示隐藏文件",
      "进入上一级目录"
    ],
    "answer": 3,
    "hint": ".. 表示当前目录的父目录。",
    "explanations": [
      "cd 不删除文件。",
      "根目录通常用 cd / 进入。",
      "显示隐藏文件可使用 ls -a。",
      ".. 代表上一级目录。"
    ]
  },
  {
    "id": "linux-files-q1",
    "lessonId": "linux-files",
    "prompt": "需要创建尚不存在的多级目录 a/b，使用哪个命令？",
    "options": [
      "cp a b",
      "pwd a/b",
      "mkdir -p a/b",
      "rm -r a/b"
    ],
    "answer": 2,
    "hint": "-p 可以按需创建父目录。",
    "explanations": [
      "cp 用于复制。",
      "pwd 用于显示当前目录。",
      "-p 会创建缺失的父目录。",
      "rm -r 会删除而不是创建。"
    ]
  },
  {
    "id": "linux-chmod-q1",
    "lessonId": "linux-chmod",
    "prompt": "chmod u+x script.sh 的作用是？",
    "options": [
      "运行脚本",
      "给所有者添加执行权限",
      "删除脚本",
      "给所有人写权限"
    ],
    "answer": 1,
    "hint": "u 是所有者，+x 是添加执行权限。",
    "explanations": [
      "修改权限不等于运行脚本。",
      "u 是所有者，+x 添加执行权限。",
      "chmod 不删除文件。",
      "命令只修改所有者的执行权限。"
    ]
  },
  {
    "id": "linux-process-q1",
    "lessonId": "linux-process",
    "prompt": "kill 默认发送什么信号？",
    "options": [
      "TERM",
      "KILL",
      "STOP",
      "CONT"
    ],
    "answer": 0,
    "hint": "默认是请求正常终止，而不是强制终止。",
    "explanations": [
      "默认发送 TERM。",
      "KILL 需显式指定，且无法被进程捕获。",
      "STOP 用于暂停。",
      "CONT 用于继续暂停的进程。"
    ]
  },
  {
    "id": "linux-grep-q1",
    "lessonId": "linux-grep",
    "prompt": "grep -i 的作用是什么？",
    "options": [
      "显示行号",
      "删除匹配行",
      "修改文件",
      "忽略大小写"
    ],
    "answer": 3,
    "hint": "i 可以联想为 ignore case。",
    "explanations": [
      "-n 才显示行号。",
      "grep 负责查找，不删除。",
      "grep 不修改源文件。",
      "-i 忽略大小写。"
    ]
  },
  {
    "id": "linux-pipe-q1",
    "lessonId": "linux-pipe",
    "prompt": "哪个符号会把标准输出追加到文件？",
    "options": [
      "|",
      "<",
      ">>",
      ">"
    ],
    "answer": 2,
    "hint": "两个大于号表示追加。",
    "explanations": [
      "| 连接两个命令。",
      "< 从文件重定向标准输入。",
      ">> 追加输出。",
      "> 通常覆盖目标文件。"
    ]
  },
  {
    "id": "linux-network-q1",
    "lessonId": "linux-network",
    "prompt": "curl -L 的作用是？",
    "options": [
      "只显示请求头",
      "跟随重定向",
      "列出本地目录",
      "删除远程文件"
    ],
    "answer": 1,
    "hint": "访问的地址可能先跳转到另一个地址。",
    "explanations": [
      "-I 用于请求响应头。",
      "-L 跟随重定向。",
      "本地目录通常用 ls 查看。",
      "-L 不表示删除。"
    ]
  },
  {
    "id": "docker-images-q1",
    "lessonId": "docker-images",
    "prompt": "docker pull 的主要作用是？",
    "options": [
      "从仓库下载镜像",
      "停止容器",
      "删除镜像",
      "进入容器"
    ],
    "answer": 0,
    "hint": "pull 是从仓库拉取。",
    "explanations": [
      "pull 拉取镜像。",
      "docker stop 停止容器。",
      "docker image rm 删除镜像。",
      "docker exec 可在运行中的容器执行命令。"
    ]
  },
  {
    "id": "docker-run-q1",
    "lessonId": "docker-run",
    "prompt": "在 -p 8080:80 中，8080 表示什么？",
    "options": [
      "容器端口",
      "镜像版本",
      "容器数量",
      "主机端口"
    ],
    "answer": 3,
    "hint": "端口映射格式是主机端口:容器端口。",
    "explanations": [
      "右边的 80 是容器端口。",
      "版本通常写在镜像名后的标签中。",
      "-p 不是容器数量。",
      "左边是主机端口。"
    ]
  },
  {
    "id": "docker-manage-q1",
    "lessonId": "docker-manage",
    "prompt": "要包含已停止的容器，应使用？",
    "options": [
      "docker images",
      "docker pull",
      "docker ps -a",
      "docker ps"
    ],
    "answer": 2,
    "hint": "-a 表示 all。",
    "explanations": [
      "images 列出镜像。",
      "pull 下载镜像。",
      "-a 包含所有容器。",
      "默认只列出运行中的容器。"
    ]
  },
  {
    "id": "docker-volume-q1",
    "lessonId": "docker-volume",
    "prompt": "命名卷的主要用途是什么？",
    "options": [
      "替代所有网络",
      "保存需要持久化的数据",
      "更改镜像名称",
      "自动发布端口"
    ],
    "answer": 1,
    "hint": "容器删除后仍可能需要保留数据。",
    "explanations": [
      "卷用于存储而不是替代网络。",
      "卷可以独立于容器保存数据。",
      "卷不改变镜像名称。",
      "端口发布使用 -p。"
    ]
  },
  {
    "id": "docker-network-q1",
    "lessonId": "docker-network",
    "prompt": "怎样让新容器加入已有网络 appnet？",
    "options": [
      "docker run --network appnet 镜像",
      "docker pull appnet",
      "docker volume create appnet",
      "docker logs appnet"
    ],
    "answer": 0,
    "hint": "run 的 --network 选项指定网络。",
    "explanations": [
      "--network 将容器连接到指定网络。",
      "pull 下载镜像。",
      "volume create 创建卷。",
      "logs 查看容器日志。"
    ]
  },
  {
    "id": "docker-build-q1",
    "lessonId": "docker-build",
    "prompt": "docker build -t myapp:1.0 . 中的点表示？",
    "options": [
      "删除当前目录",
      "容器端口",
      "自动执行容器",
      "当前目录作为构建上下文"
    ],
    "answer": 3,
    "hint": "点代表当前目录。",
    "explanations": [
      "build 不因点而删除目录。",
      "端口通常由 -p 发布。",
      "build 构建镜像，不启动容器。",
      ". 是构建上下文路径。"
    ]
  },
  {
    "id": "docker-compose-q1",
    "lessonId": "docker-compose",
    "prompt": "docker compose up -d 的作用是？",
    "options": [
      "显示 Git 历史",
      "清空所有卷",
      "后台启动 Compose 服务",
      "删除所有镜像"
    ],
    "answer": 2,
    "hint": "-d 表示后台运行。",
    "explanations": [
      "Git 历史与 Compose 无关。",
      "up 不清空卷。",
      "up 创建并启动，-d 后台运行。",
      "该命令不删除所有镜像。"
    ]
  },
  {
    "id": "python-run-q1",
    "lessonId": "python-run",
    "prompt": "python -m pip --version 中 -m 的含义是？",
    "options": [
      "切换 Conda 环境",
      "以模块方式运行 pip",
      "创建 Python 文件",
      "安装所有包"
    ],
    "answer": 1,
    "hint": "-m 后面是模块名。",
    "explanations": [
      "切换环境使用 conda activate。",
      "-m 以模块方式执行。",
      "命令不会创建文件。",
      "--version 显示版本，不安装包。"
    ]
  },
  {
    "id": "python-values-q1",
    "lessonId": "python-values",
    "prompt": "在 Python 中，age = 18 的含义是？",
    "options": [
      "将整数 18 绑定到名字 age",
      "比较 age 和 18 是否相等",
      "将 age 转为字符串",
      "定义函数 age"
    ],
    "answer": 0,
    "hint": "单个 = 是赋值；比较相等使用 ==。",
    "explanations": [
      "= 是赋值。",
      "相等比较使用 ==。",
      "18 是整数。",
      "函数使用 def 定义。"
    ]
  },
  {
    "id": "python-list-q1",
    "lessonId": "python-list",
    "prompt": "Python 列表第一个元素的索引是多少？",
    "options": [
      "1",
      "-1",
      "取决于列表长度",
      "0"
    ],
    "answer": 3,
    "hint": "Python 序列使用从零开始的索引。",
    "explanations": [
      "索引 1 是第二个元素。",
      "-1 是最后一个元素。",
      "第一个元素的索引始终是 0。",
      "第一个元素的索引是 0。"
    ]
  },
  {
    "id": "python-control-q1",
    "lessonId": "python-control",
    "prompt": "Python 使用什么表示代码块的范围？",
    "options": [
      "尖括号",
      "文件名",
      "缩进",
      "分号"
    ],
    "answer": 2,
    "hint": "观察 if 与 for 下方代码前的空格。",
    "explanations": [
      "尖括号不是 Python 代码块语法。",
      "文件名不决定代码块。",
      "缩进界定代码块。",
      "分号不界定代码块。"
    ]
  },
  {
    "id": "python-functions-q1",
    "lessonId": "python-functions",
    "prompt": "函数中的 return 用于什么？",
    "options": [
      "创建环境",
      "结束函数并返回结果",
      "引入模块",
      "重复执行代码"
    ],
    "answer": 1,
    "hint": "函数可以把计算结果交还给调用者。",
    "explanations": [
      "函数返回值与环境创建无关。",
      "return 结束函数并返回值。",
      "import 用于引入模块。",
      "循环用于重复。"
    ]
  },
  {
    "id": "python-import-q1",
    "lessonId": "python-import",
    "prompt": "import math 后，如何调用平方根函数？",
    "options": [
      "math.sqrt(16)",
      "sqrt.math(16)",
      "math->sqrt(16)",
      "import sqrt(16)"
    ],
    "answer": 0,
    "hint": "使用模块名加点访问模块中的名称。",
    "explanations": [
      "math.sqrt 访问 math 模块的 sqrt 函数。",
      "顺序颠倒了。",
      "Python 不用 -> 访问模块成员。",
      "import 是导入语句，不是函数调用。"
    ]
  },
  {
    "id": "conda-create-q1",
    "lessonId": "conda-create",
    "prompt": "conda create -n study python=3.12 中 study 是？",
    "options": [
      "渠道名",
      "Python 版本",
      "包管理器",
      "环境名"
    ],
    "answer": 3,
    "hint": "-n 后面指定名称。",
    "explanations": [
      "渠道使用 -c 指定。",
      "Python 版本是 3.12。",
      "包管理器是 conda。",
      "-n 指定环境名称。"
    ]
  },
  {
    "id": "conda-activate-q1",
    "lessonId": "conda-activate",
    "prompt": "如何进入名为 study 的 Conda 环境？",
    "options": [
      "python study",
      "git switch study",
      "conda activate study",
      "conda remove study"
    ],
    "answer": 2,
    "hint": "activate 表示激活。",
    "explanations": [
      "python study 是运行脚本。",
      "git switch 切换 Git 分支。",
      "activate 激活环境。",
      "remove 用于删除包或环境。"
    ]
  },
  {
    "id": "conda-install-q1",
    "lessonId": "conda-install",
    "prompt": "conda install -c conda-forge numpy 中 -c 指定什么？",
    "options": [
      "当前目录",
      "渠道",
      "容器",
      "命令历史"
    ],
    "answer": 1,
    "hint": "conda-forge 是一个包渠道。",
    "explanations": [
      "-c 不指定目录。",
      "-c 指定渠道。",
      "Conda 渠道不是 Docker 容器。",
      "-c 不管理历史。"
    ]
  },
  {
    "id": "conda-export-q1",
    "lessonId": "conda-export",
    "prompt": "conda env create -f environment.yml 中 -f 的作用是？",
    "options": [
      "指定环境配置文件",
      "强制删除环境",
      "跟随重定向",
      "显示容器日志"
    ],
    "answer": 0,
    "hint": "f 指向文件。",
    "explanations": [
      "-f 指定输入配置文件。",
      "该命令创建环境，不删除。",
      "这是 Conda 文件选项。",
      "容器日志由 Docker 管理。"
    ]
  },
  {
    "id": "git-init-q1",
    "lessonId": "git-init",
    "prompt": "查看工作区和暂存区状态的命令是？",
    "options": [
      "git init",
      "git push",
      "git log",
      "git status"
    ],
    "answer": 3,
    "hint": "status 意为状态。",
    "explanations": [
      "init 初始化仓库。",
      "push 上传提交。",
      "log 查看提交历史。",
      "status 显示仓库状态。"
    ]
  },
  {
    "id": "git-commit-q1",
    "lessonId": "git-commit",
    "prompt": "git commit 默认记录哪部分内容？",
    "options": [
      "远程仓库所有分支",
      "电脑上的所有文件",
      "暂存区内容",
      "所有未保存的编辑器内容"
    ],
    "answer": 2,
    "hint": "先使用 git add 暂存，再提交。",
    "explanations": [
      "提交针对当前仓库，不记录所有远程分支。",
      "不会记录电脑上的所有文件。",
      "commit 基于暂存区创建提交。",
      "未保存内容不在工作区文件中。"
    ]
  },
  {
    "id": "git-branch-q1",
    "lessonId": "git-branch",
    "prompt": "git switch -c feature/login 会做什么？",
    "options": [
      "下载远程仓库",
      "创建并切换到新分支",
      "删除分支",
      "提交全部文件"
    ],
    "answer": 1,
    "hint": "-c 表示创建。",
    "explanations": [
      "clone 才是克隆仓库。",
      "-c 创建并切换分支。",
      "删除分支使用其他命令。",
      "switch 不创建提交。"
    ]
  },
  {
    "id": "git-remote-q1",
    "lessonId": "git-remote",
    "prompt": "git push 通常用于什么？",
    "options": [
      "向远程仓库发送本地提交",
      "只查看当前目录",
      "删除本地仓库",
      "安装 Python"
    ],
    "answer": 0,
    "hint": "push 是把本地提交推送出去。",
    "explanations": [
      "push 将提交推送到远程。",
      "目录查看可用 ls。",
      "push 不删除仓库。",
      "push 不安装 Python。"
    ]
  },
  {
    "id": "git-history-q1",
    "lessonId": "git-history",
    "prompt": "要查看已暂存但尚未提交的差异，使用？",
    "options": [
      "git diff",
      "git log --oneline",
      "git init",
      "git diff --staged"
    ],
    "answer": 3,
    "hint": "staged 意为已暂存。",
    "explanations": [
      "默认比较工作区与暂存区。",
      "log 显示提交历史。",
      "init 初始化仓库。",
      "--staged 比较暂存区和当前提交。"
    ]
  },
  {
    "id": "linux-find-q1",
    "lessonId": "linux-find",
    "prompt": "find . -name '*.py' 中的引号有什么作用？",
    "options": [
      "让 find 只搜索根目录",
      "将文件内容转为 Python",
      "避免通配符被 shell 提前展开",
      "删除 Python 文件"
    ],
    "answer": 2,
    "hint": "通配符应当交给 find 的 -name 处理。",
    "explanations": [
      ". 表示当前目录。",
      "find 不转换文件内容。",
      "引号保护通配符，使其传给 find。",
      "该命令只查找，不删除。"
    ]
  },
  {
    "id": "linux-read-q1",
    "lessonId": "linux-read",
    "prompt": "如何持续查看日志新增加的内容？",
    "options": [
      "pwd",
      "tail -f app.log",
      "head -n 5 app.log",
      "mkdir app.log"
    ],
    "answer": 1,
    "hint": "tail 的 -f 用于跟踪。",
    "explanations": [
      "pwd 显示当前路径。",
      "tail -f 持续跟踪新增内容。",
      "head 查看开头的行，不持续跟踪。",
      "mkdir 创建目录。"
    ]
  },
  {
    "id": "linux-tar-q1",
    "lessonId": "linux-tar",
    "prompt": "tar -xzf archive.tar.gz 的主要作用是？",
    "options": [
      "解压并提取归档",
      "创建目录",
      "搜索文件内容",
      "停止进程"
    ],
    "answer": 0,
    "hint": "-x 表示提取。",
    "explanations": [
      "-x 提取，-z 使用 gzip，-f 指定归档。",
      "mkdir 常用于创建目录。",
      "grep 常用于搜索文本。",
      "kill 可发送进程信号。"
    ]
  },
  {
    "id": "docker-stop-q1",
    "lessonId": "docker-stop",
    "prompt": "移除已停止的容器 web 使用什么命令？",
    "options": [
      "docker pull web",
      "docker build web",
      "docker logs web",
      "docker rm web"
    ],
    "answer": 3,
    "hint": "rm 表示移除容器。",
    "explanations": [
      "pull 拉取镜像。",
      "build 构建镜像。",
      "logs 查看日志。",
      "docker rm 移除容器。"
    ]
  },
  {
    "id": "docker-env-q1",
    "lessonId": "docker-env",
    "prompt": "docker run 的哪个选项可以传入环境变量？",
    "options": [
      "--name",
      "-d",
      "-e",
      "-p"
    ],
    "answer": 2,
    "hint": "环境变量英文是 environment variable。",
    "explanations": [
      "--name 指定容器名称。",
      "-d 后台运行。",
      "-e 设置环境变量。",
      "-p 发布端口。"
    ]
  },
  {
    "id": "python-exceptions-q1",
    "lessonId": "python-exceptions",
    "prompt": "int(\"abc\") 引发的 ValueError 可以用什么捕获？",
    "options": [
      "return ValueError",
      "except ValueError:",
      "if ValueError:",
      "import ValueError"
    ],
    "answer": 1,
    "hint": "使用 try 和 except 处理异常。",
    "explanations": [
      "return 返回结果，不捕获异常。",
      "except ValueError 捕获该类型的异常。",
      "if 是条件判断。",
      "import 用于导入。"
    ]
  },
  {
    "id": "python-files-q1",
    "lessonId": "python-files",
    "prompt": "open 文件时，哪个模式会截断已有文件？",
    "options": [
      "w",
      "r",
      "a",
      "只读模式"
    ],
    "answer": 0,
    "hint": "写入模式需要特别注意已有文件。",
    "explanations": [
      "w 写入时会截断已有文件。",
      "r 是读取模式。",
      "a 通常用于追加。",
      "只读不会截断文件。"
    ]
  },
  {
    "id": "python-pip-q1",
    "lessonId": "python-pip",
    "prompt": "如何使用当前 Python 解释器运行 pip 查看已安装的包？",
    "options": [
      "git list",
      "docker ps",
      "python -m pip install",
      "python -m pip list"
    ],
    "answer": 3,
    "hint": "-m pip 指向当前解释器中的 pip，list 用于列出。",
    "explanations": [
      "git 不管理 Python 包。",
      "docker ps 列出容器。",
      "install 安装包，不列出包。",
      "该命令列出当前环境中的包。"
    ]
  },
  {
    "id": "conda-list-q1",
    "lessonId": "conda-list",
    "prompt": "想预览移除包的影响而不实际移除，使用哪个选项？",
    "options": [
      "-n",
      "--version",
      "--dry-run",
      "-c"
    ],
    "answer": 2,
    "hint": "dry run 表示预演。",
    "explanations": [
      "-n 指定环境名称。",
      "--version 显示版本。",
      "--dry-run 预览操作。",
      "-c 指定渠道。"
    ]
  },
  {
    "id": "conda-env-remove-q1",
    "lessonId": "conda-env-remove",
    "prompt": "删除名为 study 的环境使用？",
    "options": [
      "git branch study",
      "conda env remove -n study",
      "conda activate study",
      "conda list study"
    ],
    "answer": 1,
    "hint": "env remove 用于删除环境。",
    "explanations": [
      "git branch 管理分支。",
      "该命令删除指定环境。",
      "activate 激活环境。",
      "list 查看包。"
    ]
  },
  {
    "id": "git-merge-q1",
    "lessonId": "git-merge",
    "prompt": "git merge feature/login 会把该分支合并到哪里？",
    "options": [
      "当前分支",
      "所有远程分支",
      "自动创建的空仓库",
      "操作系统根目录"
    ],
    "answer": 0,
    "hint": "先切换到接收更改的目标分支。",
    "explanations": [
      "merge 将指定分支整合到当前分支。",
      "不会合并到所有远程分支。",
      "不会创建空仓库。",
      "Git 合并的是仓库历史。"
    ]
  },
  {
    "id": "git-stash-q1",
    "lessonId": "git-stash",
    "prompt": "git stash push -u 中 -u 的作用是什么？",
    "options": [
      "推送到远程",
      "永久删除所有文件",
      "自动提交",
      "包含未跟踪文件"
    ],
    "answer": 3,
    "hint": "u 可以联想为 untracked。",
    "explanations": [
      "这是 stash 选项，不是远程推送。",
      "stash 不是删除所有文件。",
      "stash 不创建普通提交。",
      "-u 将未跟踪文件也纳入 stash。"
    ]
  }
]
