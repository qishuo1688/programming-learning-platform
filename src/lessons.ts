import type { Lesson } from './types'

export const lessons: Lesson[] = [
  {
    "id": "linux-ls",
    "topic": "linux",
    "chapter": "文件与目录",
    "title": "ls · 查看目录内容",
    "summary": "列出目录中的文件和文件夹。",
    "syntax": "ls [选项] [路径]",
    "parameters": [
      {
        "name": "路径",
        "description": "要查看的目录；省略时为当前目录。"
      },
      {
        "name": "-l",
        "description": "以长格式显示权限、大小、修改时间等信息。"
      },
      {
        "name": "-a",
        "description": "显示包含以点开头的隐藏文件在内的所有条目。"
      },
      {
        "name": "-h",
        "description": "与 -l 等配合，以易读单位显示大小。"
      }
    ],
    "example": "ls -lah ~/Documents",
    "explanation": "以长格式列出 Documents 目录中的全部条目，并使用易读的文件大小。",
    "source": "https://www.gnu.org/software/coreutils/manual/coreutils.html"
  },
  {
    "id": "linux-cd",
    "topic": "linux",
    "chapter": "文件与目录",
    "title": "pwd / cd · 认识路径",
    "summary": "查看当前位置并在目录之间移动。",
    "syntax": "pwd\ncd [目录]",
    "parameters": [
      {
        "name": "pwd",
        "description": "打印当前工作目录。"
      },
      {
        "name": "目录",
        "description": "要进入的路径；省略时回到家目录。"
      },
      {
        "name": "..",
        "description": "上一级目录。"
      },
      {
        "name": "~",
        "description": "当前用户的家目录，通常由 shell 展开。"
      }
    ],
    "example": "pwd\ncd ..\ncd ~/Documents",
    "explanation": "先查看当前位置，再进入上一级，最后进入家目录下的 Documents。",
    "source": "https://www.gnu.org/software/coreutils/manual/coreutils.html"
  },
  {
    "id": "linux-files",
    "topic": "linux",
    "chapter": "文件与目录",
    "title": "mkdir / cp / mv / rm · 操作文件",
    "summary": "创建目录、复制、移动和删除文件。",
    "syntax": "mkdir [-p] 目录\ncp [-r] 来源 目标\nmv 来源 目标\nrm [-r] 路径",
    "parameters": [
      {
        "name": "mkdir -p",
        "description": "必要时创建多级父目录；已有目录不会因此报错。"
      },
      {
        "name": "cp -r",
        "description": "递归复制目录及其内容。"
      },
      {
        "name": "mv",
        "description": "移动或重命名文件和目录。"
      },
      {
        "name": "rm -r",
        "description": "递归删除目录及内容。"
      }
    ],
    "example": "mkdir -p project/notes\ncp notes.txt project/notes/\nmv notes.txt draft.txt",
    "explanation": "创建多级目录、复制笔记，再将原文件重命名。",
    "caution": "rm 删除通常不会进入回收站；尤其不要随意使用 rm -rf。操作前检查路径和备份。",
    "source": "https://www.gnu.org/software/coreutils/manual/coreutils.html"
  },
  {
    "id": "linux-chmod",
    "topic": "linux",
    "chapter": "权限与进程",
    "title": "chmod · 修改权限",
    "summary": "为文件的所有者、所属组和其他用户设置权限。",
    "syntax": "chmod 模式 文件",
    "parameters": [
      {
        "name": "u / g / o",
        "description": "分别表示所有者、所属组和其他用户。"
      },
      {
        "name": "+x",
        "description": "添加执行权限。"
      },
      {
        "name": "755",
        "description": "分别设置所有者 rwx、所属组 r-x、其他用户 r-x。"
      },
      {
        "name": "文件",
        "description": "要更改权限的文件或目录。"
      }
    ],
    "example": "chmod u+x script.sh",
    "explanation": "给文件所有者添加执行权限，不改变其他权限位。",
    "caution": "避免随意使用 777；执行不可信脚本前先检查内容。",
    "source": "https://www.gnu.org/software/coreutils/manual/coreutils.html"
  },
  {
    "id": "linux-process",
    "topic": "linux",
    "chapter": "权限与进程",
    "title": "ps / kill · 管理进程",
    "summary": "查看进程并向进程发送信号。",
    "syntax": "ps aux\nkill [-信号] PID",
    "parameters": [
      {
        "name": "ps aux",
        "description": "在常见 Linux 系统中显示所有用户的进程及详细信息。"
      },
      {
        "name": "PID",
        "description": "要发送信号的进程 ID。"
      },
      {
        "name": "-TERM",
        "description": "请求进程正常终止；kill 的默认信号。"
      },
      {
        "name": "-KILL",
        "description": "强制终止，进程无法捕获或忽略。"
      }
    ],
    "example": "ps aux\nkill -TERM 1234",
    "explanation": "查看进程后，向 PID 1234 发送终止请求。",
    "caution": "先确认 PID 和进程用途；强制终止可能丢失未保存的数据。",
    "source": "https://man7.org/linux/man-pages/man1/kill.1.html"
  },
  {
    "id": "linux-grep",
    "topic": "linux",
    "chapter": "文本与管道",
    "title": "grep · 搜索文本",
    "summary": "从输入中找出匹配模式的行。",
    "syntax": "grep [选项] 模式 [文件]",
    "parameters": [
      {
        "name": "模式",
        "description": "要匹配的文本或正则表达式。"
      },
      {
        "name": "-i",
        "description": "忽略大小写。"
      },
      {
        "name": "-n",
        "description": "显示匹配行的行号。"
      },
      {
        "name": "文件",
        "description": "要搜索的文件；也可从标准输入读取。"
      }
    ],
    "example": "grep -in \"error\" app.log",
    "explanation": "在 app.log 中搜索 error，忽略大小写并显示行号。",
    "source": "https://www.gnu.org/software/grep/manual/grep.html"
  },
  {
    "id": "linux-pipe",
    "topic": "linux",
    "chapter": "文本与管道",
    "title": "管道与重定向",
    "summary": "把命令输出交给另一个命令或写入文件。",
    "syntax": "命令1 | 命令2\n命令 > 文件\n命令 >> 文件",
    "parameters": [
      {
        "name": "|",
        "description": "将前一个命令的标准输出连接到后一个命令的标准输入。"
      },
      {
        "name": ">",
        "description": "将标准输出写入文件，通常会覆盖已有内容。"
      },
      {
        "name": ">>",
        "description": "将标准输出追加到文件末尾。"
      }
    ],
    "example": "ls -l | grep \".txt\"\necho \"hello\" >> notes.txt",
    "explanation": "筛选列表中的文本，再向笔记末尾追加一行。",
    "caution": "> 会截断已有目标文件；覆盖前确认文件名。",
    "source": "https://www.gnu.org/software/bash/manual/html_node/Redirections.html"
  },
  {
    "id": "linux-network",
    "topic": "linux",
    "chapter": "网络基础",
    "title": "curl · 请求网络资源",
    "summary": "从命令行发送请求并查看响应。",
    "syntax": "curl [选项] URL",
    "parameters": [
      {
        "name": "URL",
        "description": "要请求的资源地址。"
      },
      {
        "name": "-I",
        "description": "仅获取响应头（HTTP HEAD 请求）。"
      },
      {
        "name": "-L",
        "description": "跟随重定向。"
      },
      {
        "name": "-o 文件",
        "description": "将响应体写入指定文件。"
      }
    ],
    "example": "curl -IL https://example.com",
    "explanation": "跟随重定向并查看 HTTP 响应头。",
    "caution": "不要直接执行从网络下载的未知脚本；检查来源和内容。",
    "source": "https://curl.se/docs/manpage.html"
  },
  {
    "id": "docker-images",
    "topic": "docker",
    "chapter": "镜像",
    "title": "docker pull / images · 获取镜像",
    "summary": "下载镜像并查看本地镜像。",
    "syntax": "docker pull 镜像[:标签]\ndocker images",
    "parameters": [
      {
        "name": "镜像",
        "description": "仓库中的镜像名称。"
      },
      {
        "name": "标签",
        "description": "镜像版本标记；省略时通常使用 latest。"
      },
      {
        "name": "docker images",
        "description": "列出本地镜像。"
      }
    ],
    "example": "docker pull nginx:1.27\ndocker images",
    "explanation": "拉取指定标签的 nginx 镜像，然后查看本地镜像。",
    "caution": "latest 不是固定版本；生产环境应选择可信来源并固定版本或摘要。",
    "source": "https://docs.docker.com/reference/cli/docker/"
  },
  {
    "id": "docker-run",
    "topic": "docker",
    "chapter": "容器",
    "title": "docker run · 启动容器",
    "summary": "从镜像创建并启动一个新容器。",
    "syntax": "docker run [选项] 镜像 [命令]",
    "parameters": [
      {
        "name": "-d",
        "description": "在后台运行容器。"
      },
      {
        "name": "--name 名称",
        "description": "为容器指定名称。"
      },
      {
        "name": "-p 主机端口:容器端口",
        "description": "发布容器端口到主机。"
      },
      {
        "name": "--rm",
        "description": "容器退出后自动删除容器。"
      },
      {
        "name": "镜像",
        "description": "创建容器使用的镜像。"
      }
    ],
    "example": "docker run -d --name web -p 8080:80 nginx:1.27",
    "explanation": "后台启动名为 web 的容器，将主机 8080 端口映射到容器 80 端口。",
    "caution": "发布端口可能使服务被网络访问；按需绑定地址并检查防火墙。",
    "source": "https://docs.docker.com/reference/cli/docker/"
  },
  {
    "id": "docker-manage",
    "topic": "docker",
    "chapter": "容器",
    "title": "docker ps / logs / exec",
    "summary": "查看容器、日志并在运行中的容器内执行命令。",
    "syntax": "docker ps [-a]\ndocker logs [-f] 容器\ndocker exec [-it] 容器 命令",
    "parameters": [
      {
        "name": "ps -a",
        "description": "列出所有容器，包括已停止的容器。"
      },
      {
        "name": "logs -f",
        "description": "持续跟踪容器输出日志。"
      },
      {
        "name": "exec -it",
        "description": "交互式分配终端；命令必须存在于容器内。"
      },
      {
        "name": "容器",
        "description": "容器名称或 ID。"
      }
    ],
    "example": "docker ps -a\ndocker logs -f web\ndocker exec -it web sh",
    "explanation": "列出容器、跟踪 web 日志，并在 web 内启动 sh。",
    "source": "https://docs.docker.com/reference/cli/docker/"
  },
  {
    "id": "docker-volume",
    "topic": "docker",
    "chapter": "数据与网络",
    "title": "docker volume · 持久化数据",
    "summary": "使用卷保存独立于容器生命周期的数据。",
    "syntax": "docker volume create 卷名\ndocker run -v 卷名:容器路径 镜像",
    "parameters": [
      {
        "name": "卷名",
        "description": "Docker 管理的命名卷。"
      },
      {
        "name": "-v 卷名:容器路径",
        "description": "将命名卷挂载到容器内的指定路径。"
      },
      {
        "name": "容器路径",
        "description": "容器中挂载数据的位置。"
      }
    ],
    "example": "docker volume create appdata\ndocker run -d -v appdata:/data nginx:1.27",
    "explanation": "创建命名卷并挂载到容器的 /data。",
    "caution": "删除卷可能永久删除数据；操作前确认备份。",
    "source": "https://docs.docker.com/reference/cli/docker/"
  },
  {
    "id": "docker-network",
    "topic": "docker",
    "chapter": "数据与网络",
    "title": "docker network · 连接容器",
    "summary": "创建用户定义的网络，让容器相互通信。",
    "syntax": "docker network create 网络名\ndocker run --network 网络名 --name 名称 镜像",
    "parameters": [
      {
        "name": "network create",
        "description": "创建网络；默认网络驱动通常为 bridge。"
      },
      {
        "name": "--network",
        "description": "将新容器连接到指定网络。"
      },
      {
        "name": "--name",
        "description": "指定容器名称，同一用户定义网络中可用于名称解析。"
      }
    ],
    "example": "docker network create appnet\ndocker run -d --network appnet --name web nginx:1.27",
    "explanation": "创建网络并将 web 容器连接到该网络。",
    "source": "https://docs.docker.com/reference/cli/docker/"
  },
  {
    "id": "docker-build",
    "topic": "docker",
    "chapter": "构建与编排",
    "title": "Dockerfile / build · 构建镜像",
    "summary": "使用 Dockerfile 定义并构建镜像。",
    "syntax": "docker build -t 名称:标签 上下文路径",
    "parameters": [
      {
        "name": "-t 名称:标签",
        "description": "设置构建后镜像的名称和标签。"
      },
      {
        "name": "上下文路径",
        "description": "提供构建时可访问的文件，通常是当前目录 .。"
      },
      {
        "name": "FROM",
        "description": "Dockerfile 中指定基础镜像的指令。"
      },
      {
        "name": "COPY",
        "description": "Dockerfile 中复制构建上下文文件到镜像的指令。"
      }
    ],
    "example": "docker build -t myapp:1.0 .",
    "explanation": "使用当前目录作为构建上下文，构建名为 myapp:1.0 的镜像。",
    "caution": "不要把密钥放进构建上下文或镜像；使用 .dockerignore 排除不需要的文件。",
    "source": "https://docs.docker.com/reference/cli/docker/"
  },
  {
    "id": "docker-compose",
    "topic": "docker",
    "chapter": "构建与编排",
    "title": "Docker Compose · 管理多服务",
    "summary": "通过 Compose 文件一起管理应用的多个服务。",
    "syntax": "docker compose up [-d]\ndocker compose down",
    "parameters": [
      {
        "name": "up",
        "description": "创建或重新创建并启动服务。"
      },
      {
        "name": "-d",
        "description": "在后台运行。"
      },
      {
        "name": "down",
        "description": "停止并移除 Compose 创建的容器和网络。"
      },
      {
        "name": "compose.yaml",
        "description": "默认查找的 Compose 配置文件之一，定义服务等资源。"
      }
    ],
    "example": "docker compose up -d\ndocker compose down",
    "explanation": "在配置文件所在目录后台启动服务，然后停止并移除相关容器和网络。",
    "caution": "down -v 还会移除声明的命名卷等数据；谨慎使用。",
    "source": "https://docs.docker.com/reference/cli/docker/compose/"
  },
  {
    "id": "python-run",
    "topic": "python",
    "chapter": "运行与基础",
    "title": "运行 Python 程序",
    "summary": "用解释器运行脚本或模块。",
    "syntax": "python 文件.py\npython -m 模块 [参数]",
    "parameters": [
      {
        "name": "文件.py",
        "description": "要执行的 Python 脚本。"
      },
      {
        "name": "-m 模块",
        "description": "以模块方式运行，模块从 Python 搜索路径中查找。"
      },
      {
        "name": "参数",
        "description": "传给脚本或模块的参数。"
      }
    ],
    "example": "python hello.py\npython -m pip --version",
    "explanation": "运行脚本，并通过当前解释器运行 pip 模块查看版本。",
    "caution": "某些系统的 Python 3 命令是 python3；确认正在使用的解释器和环境。",
    "source": "https://docs.python.org/3/using/cmdline.html"
  },
  {
    "id": "python-values",
    "topic": "python",
    "chapter": "运行与基础",
    "title": "变量与基本类型",
    "summary": "给名字绑定值，使用字符串、数字和布尔值。",
    "syntax": "名字 = 值\nprint(值)",
    "parameters": [
      {
        "name": "=",
        "description": "赋值：将右侧结果绑定到左侧名字。"
      },
      {
        "name": "str / int / float / bool",
        "description": "分别表示文本、整数、浮点数和布尔值。"
      },
      {
        "name": "print(值)",
        "description": "输出传入的值。"
      }
    ],
    "example": "name = \"小明\"\nage = 18\nprint(name, age)",
    "explanation": "定义字符串和整数，再用 print 输出。",
    "source": "https://docs.python.org/3/tutorial/"
  },
  {
    "id": "python-list",
    "topic": "python",
    "chapter": "数据结构",
    "title": "列表与字典",
    "summary": "用列表保存有序元素，用字典按键查值。",
    "syntax": "列表 = [值1, 值2]\n字典 = {\"键\": 值}",
    "parameters": [
      {
        "name": "列表[索引]",
        "description": "按从 0 开始的索引访问列表元素。"
      },
      {
        "name": "append(值)",
        "description": "在列表末尾添加元素。"
      },
      {
        "name": "字典[键]",
        "description": "使用键读取对应值；不存在时会抛出 KeyError。"
      },
      {
        "name": "get(键)",
        "description": "读取字典值；不存在时默认返回 None。"
      }
    ],
    "example": "names = [\"Ada\", \"Lin\"]\nnames.append(\"Sam\")\nuser = {\"name\": \"Ada\"}\nprint(names[0], user.get(\"name\"))",
    "explanation": "追加列表元素，并读取首项和字典中的 name。",
    "source": "https://docs.python.org/3/tutorial/"
  },
  {
    "id": "python-control",
    "topic": "python",
    "chapter": "流程控制",
    "title": "if / for · 控制程序流程",
    "summary": "根据条件分支，并逐项遍历数据。",
    "syntax": "if 条件:\n    语句\nfor 变量 in 可迭代对象:\n    语句",
    "parameters": [
      {
        "name": "if 条件",
        "description": "条件为真时执行缩进代码块。"
      },
      {
        "name": "else",
        "description": "前面的条件不满足时执行对应代码块。"
      },
      {
        "name": "for ... in",
        "description": "依次取出可迭代对象中的元素。"
      },
      {
        "name": "缩进",
        "description": "Python 用缩进界定代码块；同一块内保持一致。"
      }
    ],
    "example": "for score in [70, 90]:\n    if score >= 80:\n        print(\"通过\")",
    "explanation": "逐个检查分数，达到 80 时输出“通过”。",
    "source": "https://docs.python.org/3/tutorial/"
  },
  {
    "id": "python-functions",
    "topic": "python",
    "chapter": "函数与模块",
    "title": "def / return · 定义函数",
    "summary": "封装可复用的逻辑并返回结果。",
    "syntax": "def 函数名(参数):\n    return 结果",
    "parameters": [
      {
        "name": "def",
        "description": "开始定义函数。"
      },
      {
        "name": "参数",
        "description": "调用时接收传入的值；可以有多个。"
      },
      {
        "name": "return",
        "description": "结束函数并返回结果；未显式返回时返回 None。"
      }
    ],
    "example": "def greet(name):\n    return f\"你好，{name}\"\n\nprint(greet(\"Ada\"))",
    "explanation": "定义接收名字的函数，返回问候字符串。",
    "source": "https://docs.python.org/3/tutorial/"
  },
  {
    "id": "python-import",
    "topic": "python",
    "chapter": "函数与模块",
    "title": "import · 使用模块",
    "summary": "引入标准库或已安装的模块，复用现有代码。",
    "syntax": "import 模块\nfrom 模块 import 名称",
    "parameters": [
      {
        "name": "import 模块",
        "description": "导入模块，通常通过 模块.名称 访问。"
      },
      {
        "name": "from ... import ...",
        "description": "从模块中导入指定名称。"
      },
      {
        "name": "as 别名",
        "description": "为导入的模块或名称指定别名。"
      }
    ],
    "example": "import math\nprint(math.sqrt(16))",
    "explanation": "导入标准库 math，计算 16 的平方根。",
    "source": "https://docs.python.org/3/tutorial/"
  },
  {
    "id": "conda-create",
    "topic": "conda",
    "chapter": "环境管理",
    "title": "conda create · 创建环境",
    "summary": "为项目创建独立的 Python 和依赖环境。",
    "syntax": "conda create -n 环境名 python=版本",
    "parameters": [
      {
        "name": "-n 环境名",
        "description": "指定新环境的名称。"
      },
      {
        "name": "python=版本",
        "description": "请求安装指定版本的 Python。"
      },
      {
        "name": "-y",
        "description": "自动确认提示；使用前先检查将执行的操作。"
      }
    ],
    "example": "conda create -n study python=3.12",
    "explanation": "创建名为 study 的环境，并请求安装 Python 3.12。",
    "source": "https://docs.conda.io/projects/conda/en/latest/commands/index.html"
  },
  {
    "id": "conda-activate",
    "topic": "conda",
    "chapter": "环境管理",
    "title": "conda activate / deactivate",
    "summary": "切换到指定环境，或退出当前环境。",
    "syntax": "conda activate 环境名\nconda deactivate\nconda env list",
    "parameters": [
      {
        "name": "activate 环境名",
        "description": "激活指定环境，调整当前 shell 的环境变量。"
      },
      {
        "name": "deactivate",
        "description": "退出当前激活的环境。"
      },
      {
        "name": "env list",
        "description": "列出已知环境。"
      }
    ],
    "example": "conda env list\nconda activate study\npython --version\nconda deactivate",
    "explanation": "列出并激活环境，检查 Python 版本，然后退出。",
    "caution": "首次使用可能需要先按 Conda 提示初始化 shell 并重新打开终端。",
    "source": "https://docs.conda.io/projects/conda/en/latest/commands/index.html"
  },
  {
    "id": "conda-install",
    "topic": "conda",
    "chapter": "包与渠道",
    "title": "conda install · 安装依赖",
    "summary": "在当前环境安装包并解析依赖。",
    "syntax": "conda install [-c 渠道] 包[=版本]",
    "parameters": [
      {
        "name": "包",
        "description": "要安装的包名。"
      },
      {
        "name": "=版本",
        "description": "可选的版本约束，例如 numpy=1.26。"
      },
      {
        "name": "-c 渠道",
        "description": "从指定渠道搜索包。"
      },
      {
        "name": "--dry-run",
        "description": "预览求解及将要执行的操作，不实际安装。"
      }
    ],
    "example": "conda install -c conda-forge numpy=1.26",
    "explanation": "在当前环境从 conda-forge 渠道请求安装指定版本的 NumPy。",
    "caution": "混用渠道或 pip 可能产生依赖冲突；先检查当前环境和求解结果。",
    "source": "https://docs.conda.io/projects/conda/en/latest/commands/index.html"
  },
  {
    "id": "conda-export",
    "topic": "conda",
    "chapter": "包与渠道",
    "title": "导出与重建环境",
    "summary": "将环境描述保存为文件，再用于创建环境。",
    "syntax": "conda env export > environment.yml\nconda env create -f environment.yml",
    "parameters": [
      {
        "name": "env export",
        "description": "导出当前激活环境的描述。"
      },
      {
        "name": ">",
        "description": "shell 重定向，将输出写入文件并覆盖已有内容。"
      },
      {
        "name": "-f 文件",
        "description": "指定用于创建环境的配置文件。"
      }
    ],
    "example": "conda env export > environment.yml\nconda env create -f environment.yml",
    "explanation": "导出当前环境描述，再根据文件创建环境。",
    "caution": "跨操作系统重建可能因平台专属依赖失败；检查导出内容和目标平台。",
    "source": "https://docs.conda.io/projects/conda/en/latest/commands/index.html"
  },
  {
    "id": "git-init",
    "topic": "git",
    "chapter": "基础工作流",
    "title": "git init / status · 开始追踪",
    "summary": "初始化仓库并检查工作区和暂存区状态。",
    "syntax": "git init [目录]\ngit status",
    "parameters": [
      {
        "name": "目录",
        "description": "可选的仓库目录；省略时使用当前目录。"
      },
      {
        "name": "status",
        "description": "显示分支、已暂存和未暂存的变化等。"
      },
      {
        "name": "--short",
        "description": "以精简格式显示状态。"
      }
    ],
    "example": "git init\ngit status --short",
    "explanation": "在当前目录初始化仓库，并查看精简状态。",
    "source": "https://git-scm.com/docs"
  },
  {
    "id": "git-commit",
    "topic": "git",
    "chapter": "基础工作流",
    "title": "git add / commit · 保存快照",
    "summary": "先暂存改动，再创建提交。",
    "syntax": "git add 路径\ngit commit -m \"说明\"",
    "parameters": [
      {
        "name": "add 路径",
        "description": "将指定路径的当前内容加入暂存区。"
      },
      {
        "name": "commit",
        "description": "根据暂存区内容创建提交。"
      },
      {
        "name": "-m",
        "description": "直接指定提交说明。"
      }
    ],
    "example": "git add hello.py\ngit commit -m \"Add greeting\"",
    "explanation": "暂存 hello.py 当前内容，并用说明创建提交。",
    "caution": "提交前检查暂存内容，切勿提交密码、密钥或其他敏感信息。",
    "source": "https://git-scm.com/docs"
  },
  {
    "id": "git-branch",
    "topic": "git",
    "chapter": "分支与协作",
    "title": "git branch / switch · 管理分支",
    "summary": "查看分支并切换或创建分支。",
    "syntax": "git branch\ngit switch [-c] 分支名",
    "parameters": [
      {
        "name": "branch",
        "description": "列出本地分支，当前分支通常带 *。"
      },
      {
        "name": "switch 分支名",
        "description": "切换到已有分支。"
      },
      {
        "name": "-c",
        "description": "创建新分支并切换到它。"
      }
    ],
    "example": "git branch\ngit switch -c feature/login",
    "explanation": "列出分支，创建并切换到 feature/login。",
    "caution": "切换前检查未提交的改动；冲突时 Git 可能拒绝切换。",
    "source": "https://git-scm.com/docs"
  },
  {
    "id": "git-remote",
    "topic": "git",
    "chapter": "分支与协作",
    "title": "git clone / pull / push",
    "summary": "克隆仓库、获取远程更新并推送提交。",
    "syntax": "git clone URL\ngit pull\ngit push",
    "parameters": [
      {
        "name": "clone URL",
        "description": "克隆远程仓库到新目录。"
      },
      {
        "name": "pull",
        "description": "获取远程更新并按配置整合到当前分支。"
      },
      {
        "name": "push",
        "description": "将本地提交推送到远程；通常需配置上游分支。"
      },
      {
        "name": "-u",
        "description": "push 时可设置上游跟踪关系。"
      }
    ],
    "example": "git clone https://example.com/team/project.git\ngit push -u origin feature/login",
    "explanation": "克隆仓库；在已有对应分支的仓库中，将 feature/login 推送到 origin 并设置上游。",
    "caution": "推送前确认远程地址与分支；不要随意强制推送共享分支。",
    "source": "https://git-scm.com/docs"
  },
  {
    "id": "git-history",
    "topic": "git",
    "chapter": "历史与差异",
    "title": "git log / diff · 查看变化",
    "summary": "查看提交历史以及尚未提交的差异。",
    "syntax": "git log --oneline\ngit diff [--staged]",
    "parameters": [
      {
        "name": "log --oneline",
        "description": "以每个提交一行的形式显示历史。"
      },
      {
        "name": "diff",
        "description": "默认比较工作区与暂存区。"
      },
      {
        "name": "--staged",
        "description": "比较暂存区与当前提交。"
      }
    ],
    "example": "git log --oneline\ngit diff --staged",
    "explanation": "查看精简历史，再检查已经暂存的改动。",
    "source": "https://git-scm.com/docs"
  },
  {
    "id": "linux-find",
    "topic": "linux",
    "chapter": "文件与目录",
    "title": "find · 查找文件",
    "summary": "按名称等条件查找目录中的文件。",
    "syntax": "find 路径 -name '模式'",
    "parameters": [
      {
        "name": "路径",
        "description": "搜索的起始目录，例如 . 表示当前目录。"
      },
      {
        "name": "-name 模式",
        "description": "按文件名匹配 shell 风格通配符，区分大小写。"
      },
      {
        "name": "-type f",
        "description": "仅匹配普通文件。"
      }
    ],
    "example": "find . -type f -name '*.py'",
    "explanation": "从当前目录递归查找名称以 .py 结尾的普通文件。引号避免通配符被 shell 提前展开。",
    "source": "https://www.gnu.org/software/findutils/manual/html_mono/find.html"
  },
  {
    "id": "linux-read",
    "topic": "linux",
    "chapter": "文本与管道",
    "title": "cat / head / tail · 查看文本",
    "summary": "查看文件全部内容或开头、结尾的部分内容。",
    "syntax": "cat 文件\nhead -n 行数 文件\ntail -n 行数 文件",
    "parameters": [
      {
        "name": "文件",
        "description": "要读取的文件路径。"
      },
      {
        "name": "-n 行数",
        "description": "head 或 tail 显示指定数量的行。"
      },
      {
        "name": "tail -f",
        "description": "持续跟踪文件新增内容，通常用 Ctrl+C 退出。"
      }
    ],
    "example": "head -n 5 notes.txt\ntail -f app.log",
    "explanation": "查看笔记前 5 行，再持续查看日志新增内容。",
    "caution": "日志可能包含敏感信息，分享前先检查。",
    "source": "https://www.gnu.org/software/coreutils/manual/coreutils.html"
  },
  {
    "id": "linux-tar",
    "topic": "linux",
    "chapter": "文件与目录",
    "title": "tar · 打包与解压",
    "summary": "将多个文件打包，或从归档文件中提取。",
    "syntax": "tar -czf 归档.tar.gz 目录\ntar -xzf 归档.tar.gz",
    "parameters": [
      {
        "name": "-c / -x",
        "description": "分别表示创建归档和提取归档。"
      },
      {
        "name": "-z",
        "description": "通过 gzip 压缩或解压。"
      },
      {
        "name": "-f 归档",
        "description": "指定归档文件名。"
      }
    ],
    "example": "tar -czf project.tar.gz project/\ntar -xzf project.tar.gz",
    "explanation": "将 project 目录打包压缩，再解压该归档。",
    "caution": "解压前先确认来源和内容；文件可能覆盖已有内容。可用 tar -tzf 先查看列表。",
    "source": "https://www.gnu.org/software/tar/manual/tar.html"
  },
  {
    "id": "docker-stop",
    "topic": "docker",
    "chapter": "容器",
    "title": "docker stop / rm · 停止与清理",
    "summary": "停止容器并移除不再需要的容器。",
    "syntax": "docker stop 容器\ndocker rm 容器",
    "parameters": [
      {
        "name": "容器",
        "description": "要操作的容器名称或 ID。"
      },
      {
        "name": "stop",
        "description": "向主进程请求停止，超时后强制终止。"
      },
      {
        "name": "rm",
        "description": "移除已停止的容器；不会默认移除命名卷。"
      }
    ],
    "example": "docker stop web\ndocker rm web",
    "explanation": "先停止 web 容器，然后移除该容器。",
    "caution": "容器可写层中的数据会随容器移除而丢失，重要数据应提前备份或使用卷。",
    "source": "https://docs.docker.com/reference/cli/docker/container/"
  },
  {
    "id": "docker-env",
    "topic": "docker",
    "chapter": "容器",
    "title": "docker run -e · 环境变量",
    "summary": "在创建容器时传入环境变量。",
    "syntax": "docker run -e 名称=值 镜像",
    "parameters": [
      {
        "name": "-e 名称=值",
        "description": "为容器进程设置环境变量，可以重复使用。"
      },
      {
        "name": "--env-file 文件",
        "description": "从文件读取环境变量。"
      },
      {
        "name": "镜像",
        "description": "用于创建容器的镜像。"
      }
    ],
    "example": "docker run --rm -e APP_MODE=dev alpine:3.20 printenv APP_MODE",
    "explanation": "在临时容器中设置并输出 APP_MODE，退出后移除容器。",
    "caution": "环境变量可能通过容器配置或日志暴露；不要将密码硬编码在命令或镜像中。",
    "source": "https://docs.docker.com/reference/cli/docker/container/run/"
  },
  {
    "id": "python-exceptions",
    "topic": "python",
    "chapter": "异常与文件",
    "title": "try / except · 处理异常",
    "summary": "在可能失败的操作周围处理预期异常。",
    "syntax": "try:\n    语句\nexcept 异常类型:\n    处理语句",
    "parameters": [
      {
        "name": "try",
        "description": "放置可能引发异常的代码。"
      },
      {
        "name": "except 异常类型",
        "description": "捕获指定类型的异常并执行处理代码。"
      },
      {
        "name": "finally",
        "description": "可选代码块，通常用于无论是否发生异常都需要执行的清理。"
      }
    ],
    "example": "try:\n    number = int(\"abc\")\nexcept ValueError:\n    print(\"请输入整数\")",
    "explanation": "转换失败时捕获 ValueError，给出明确提示。",
    "source": "https://docs.python.org/3/tutorial/errors.html"
  },
  {
    "id": "python-files",
    "topic": "python",
    "chapter": "异常与文件",
    "title": "with open · 读写文件",
    "summary": "用上下文管理器安全地打开和关闭文件。",
    "syntax": "with open(路径, 模式, encoding=\"utf-8\") as 文件:\n    语句",
    "parameters": [
      {
        "name": "路径",
        "description": "要打开的文件路径。"
      },
      {
        "name": "模式",
        "description": "r 读取；w 写入并截断已有文件；a 追加。"
      },
      {
        "name": "encoding",
        "description": "文本编码，例如 utf-8。"
      },
      {
        "name": "with",
        "description": "退出代码块时关闭文件，包括发生异常时。"
      }
    ],
    "example": "with open(\"notes.txt\", \"r\", encoding=\"utf-8\") as file:\n    print(file.read())",
    "explanation": "按 UTF-8 读取并输出文件内容，退出代码块后关闭文件。",
    "caution": "w 模式会清空已有文件；写入前确认路径。",
    "source": "https://docs.python.org/3/tutorial/inputoutput.html#reading-and-writing-files"
  },
  {
    "id": "python-pip",
    "topic": "python",
    "chapter": "运行与基础",
    "title": "pip · 安装 Python 包",
    "summary": "通过当前解释器运行 pip 管理第三方包。",
    "syntax": "python -m pip install 包[==版本]\npython -m pip list",
    "parameters": [
      {
        "name": "-m pip",
        "description": "使用当前 Python 解释器运行 pip 模块。"
      },
      {
        "name": "install",
        "description": "安装指定的包及所需依赖。"
      },
      {
        "name": "==版本",
        "description": "指定精确版本，例如 requests==2.32.3。"
      },
      {
        "name": "list",
        "description": "列出当前环境中已安装的包。"
      }
    ],
    "example": "python -m pip install requests==2.32.3\npython -m pip list",
    "explanation": "安装指定版本的 requests，并查看当前环境的包。",
    "caution": "仅从可信来源安装；确认所用解释器和环境，避免影响其他项目。",
    "source": "https://pip.pypa.io/en/stable/cli/"
  },
  {
    "id": "conda-list",
    "topic": "conda",
    "chapter": "包与渠道",
    "title": "conda list / remove · 查看与移除包",
    "summary": "检查当前环境的包并移除不再需要的依赖。",
    "syntax": "conda list\nconda remove 包",
    "parameters": [
      {
        "name": "list",
        "description": "列出当前环境中已安装的包。"
      },
      {
        "name": "remove 包",
        "description": "从当前环境移除指定包，并可能调整依赖。"
      },
      {
        "name": "--dry-run",
        "description": "预览将进行的更改而不实际执行。"
      }
    ],
    "example": "conda list\nconda remove --dry-run numpy",
    "explanation": "查看当前环境的包，预览移除 NumPy 的影响。",
    "caution": "移除包可能影响依赖它的其他包；先检查 Conda 给出的操作计划。",
    "source": "https://docs.conda.io/projects/conda/en/latest/commands/remove.html"
  },
  {
    "id": "conda-env-remove",
    "topic": "conda",
    "chapter": "环境管理",
    "title": "conda env remove · 删除环境",
    "summary": "删除不再需要的独立环境。",
    "syntax": "conda env remove -n 环境名",
    "parameters": [
      {
        "name": "-n 环境名",
        "description": "指定要删除的环境名称。"
      },
      {
        "name": "env list",
        "description": "删除前可用 conda env list 检查环境。"
      }
    ],
    "example": "conda deactivate\nconda env remove -n study",
    "explanation": "先退出当前环境，再删除名为 study 的环境。",
    "caution": "删除环境会移除其中的包和环境内文件；确认名称并备份需要保留的数据。",
    "source": "https://docs.conda.io/projects/conda/en/latest/commands/env/remove.html"
  },
  {
    "id": "git-merge",
    "topic": "git",
    "chapter": "分支与协作",
    "title": "git merge · 合并分支",
    "summary": "将另一个分支的历史整合到当前分支。",
    "syntax": "git switch 目标分支\ngit merge 来源分支",
    "parameters": [
      {
        "name": "目标分支",
        "description": "接收更改的分支，先使用 switch 切换到它。"
      },
      {
        "name": "来源分支",
        "description": "要整合进当前分支的分支名称。"
      },
      {
        "name": "--abort",
        "description": "在可用时中止正在进行的冲突合并。"
      }
    ],
    "example": "git switch main\ngit merge feature/login",
    "explanation": "切换到 main，再将 feature/login 合并到当前分支。",
    "caution": "合并可能产生冲突；先检查工作区并按提示解决冲突。",
    "source": "https://git-scm.com/docs/git-merge"
  },
  {
    "id": "git-stash",
    "topic": "git",
    "chapter": "基础工作流",
    "title": "git stash · 暂存未提交改动",
    "summary": "临时保存工作区中已跟踪文件的修改。",
    "syntax": "git stash push [-u] -m \"说明\"\ngit stash list\ngit stash pop",
    "parameters": [
      {
        "name": "push",
        "description": "创建一条 stash，默认保存已跟踪文件的改动。"
      },
      {
        "name": "-u",
        "description": "同时包含未跟踪文件；不包含被忽略文件。"
      },
      {
        "name": "-m",
        "description": "为 stash 指定说明。"
      },
      {
        "name": "pop",
        "description": "应用最近一条 stash；成功时将其移除。"
      }
    ],
    "example": "git stash push -u -m \"work in progress\"\ngit stash list\ngit stash pop",
    "explanation": "临时保存改动和未跟踪文件，查看列表，再恢复最近一条。",
    "caution": "恢复时可能出现冲突；stash 不是持久备份。",
    "source": "https://git-scm.com/docs/git-stash"
  }
]
