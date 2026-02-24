# 🎤 AutoGLM 语音助手

> 通过语音控制手机的 Auto.js 脚本 - 基于智谱 AutoGLM

[![Auto.js](https://img.shields.io/badge/Auto.js-4.1.1-blue)](https://github.com/hyb1996/Auto.js)
[![License](https://img.shields.io/badge/license-MIT-green)](LICENSE)

## ✨ 功能特点

- 🎤 **语音输入** - 点击悬浮按钮，说话即可
- 🧠 **AI 理解** - 智谱 AutoGLM 理解你的意图
- 📱 **手机控制** - 自动执行点击、滑动、输入等操作
- 🟢 **悬浮按钮** - 随时调用，不干扰正常使用
- 🔧 **易配置** - 修改 config.js 即可

## 🚀 快速开始

### 1. 安装 Auto.js

下载并安装 Auto.js：
- GitHub: https://github.com/hyb1996/Auto.js/releases
- 推荐版本：autojs-v4.1.1-alpha2.apk

### 2. 授权设置

```
设置 → 无障碍 → Auto.js → 启用
设置 → 应用管理 → Auto.js → 权限 → 允许悬浮窗、录音
```

### 3. 配置 API Key

1. 访问 [智谱开放平台](https://open.bigmodel.cn)
2. 注册/登录账号
3. 创建应用，获取 API Key
4. 编辑 `config.js`，填入你的 API Key：

```javascript
module.exports = {
    API_KEY: "sk-xxxxxxxxxxxxxxxxxxxxxxxx",  // 替换这里
    API_URL: "https://open.bigmodel.cn/api/paas/v4/autoglm",
    // ... 其他配置
};
```

### 4. 运行脚本

```
1. 打开 Auto.js
2. 导入本项目脚本
3. 点击 ▶️ 运行
4. 屏幕右下角出现🎤按钮
5. 点击按钮开始语音输入
```

## 📖 使用示例

### 语音指令示例

| 你说 | 手机执行 |
|------|---------|
| "打开微信" | 启动微信应用 |
| "返回" | 返回上一级 |
| "回到桌面" | 回到主屏幕 |
| "向下滚动" | 向下滑动屏幕 |
| "给张三发消息说你好" | 打开聊天并输入文字 |

### 支持的命令类型

```javascript
// 点击
{ "type": "click", "x": 500, "y": 1000 }
{ "type": "click", "text": "发送" }

// 滑动
{ "type": "swipe", "x1": 500, "y1": 1500, "x2": 500, "y2": 500 }

// 输入
{ "type": "input", "text": "你好" }

// 系统操作
{ "type": "back" }
{ "type": "home" }
{ "type": "open_app", "app_name": "微信" }

// 滚动
{ "type": "scroll_down" }
{ "type": "scroll_up" }
```

## 📁 项目结构

```
autoGLM-voice/
├── autojs-voice-assistant.js  # 主脚本
├── config.js                   # 配置文件
├── README.md                   # 说明文档
└── LICENSE                     # 开源协议
```

## ⚙️ 配置说明

### config.js 配置项

| 配置项 | 说明 | 默认值 |
|--------|------|--------|
| `API_KEY` | 智谱 API Key | 必填 |
| `API_URL` | AutoGLM API 端点 | 官方地址 |
| `VOICE_LANGUAGE` | 语音识别语言 | zh-CN |
| `RECORD_MAX_DURATION` | 录音最大时长 (秒) | 10 |
| `ACTION_DELAY` | 操作间隔延迟 (ms) | 500 |
| `DEBUG` | 是否显示详细日志 | true |

## 🔧 故障排除

### 悬浮按钮不显示
- 检查悬浮窗权限是否开启
- 重启 Auto.js

### 语音识别失败
- 检查麦克风权限
- 检查网络连接
- 确认系统语音服务正常

### API 调用失败
- 检查 API Key 是否正确
- 确认智谱账户已开通 AutoGLM 服务
- 查看控制台日志获取详细错误

### 操作不执行
- 检查无障碍服务是否开启
- 某些应用可能限制自动化操作
- 尝试增加 ACTION_DELAY

## 📝 日志查看

运行脚本后，在 Auto.js 中：
```
控制台 → 查看实时日志
```

日志格式：
```
[AutoGLM-Voice] 创建悬浮按钮...
[AutoGLM-Voice] ✅ 悬浮按钮已创建
[AutoGLM-Voice] 开始录音...
[AutoGLM-Voice] 识别结果：打开微信
[AutoGLM-Voice] 发送文本：打开微信
```

## 🔐 隐私说明

- 语音识别使用安卓系统内置服务
- 语音数据不上传到本项目服务器
- AutoGLM API 调用直接发送到智谱官方
- 本项目不收集任何用户数据

## 📄 开源协议

MIT License - 详见 [LICENSE](LICENSE)

## 🙏 致谢

- [智谱 AI](https://open.bigmodel.cn) - AutoGLM API
- [Auto.js](https://github.com/hyb1996/Auto.js) - 安卓自动化框架

## 📬 反馈与支持

如有问题或建议，欢迎提 Issue！

---

**让手机听懂你的话！🎤**
