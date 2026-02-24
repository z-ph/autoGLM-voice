/**
 * AutoGLM 语音助手 - Auto.js 版本
 * 
 * 功能：语音识别 + AutoGLM AI + 手机自动化
 * 
 * 使用说明：
 * 1. 安装 Auto.js: https://github.com/hyb1996/Auto.js/releases
 * 2. 开启无障碍服务：设置 → 无障碍 → Auto.js → 启用
 * 3. 授予悬浮窗和录音权限
 * 4. 在 config.js 中配置 API Key
 * 5. 运行此脚本
 * 6. 点击屏幕上的🎤按钮开始语音输入
 * 
 * @version 1.0.0
 * @author AutoGLM Voice Team
 */

"auto";

// 导入配置
const config = require("./config.js");

// ==================== 全局变量 ====================
let floatingWindow = null;
let isRecording = false;

// ==================== 日志工具 ====================
function log(msg) {
    console.log("[AutoGLM-Voice] " + msg);
}

function toastLog(msg) {
    toast(msg);
    log(msg);
}

// ==================== 创建悬浮按钮 ====================
function createFloatingButton() {
    log("创建悬浮按钮...");
    
    floatingWindow = floaty.rawWindow(
        <frame gravity="center" bg="#4CAF50" w="60" h="60" corner="30">
            <text id="btn" text="🎤" textColor="#ffffff" textSize="30" gravity="center"/>
        </frame>
    );
    
    // 设置初始位置（右下角）
    floatingWindow.setPosition(device.width - 100, device.height - 200);
    floatingWindow.setAdjustEnabled(true);
    
    floatingWindow.btn.click(function() {
        if (!isRecording) {
            startVoiceInput();
        }
    });
    
    // 双击关闭
    floatingWindow.btn.longClick(function() {
        toast("长按退出脚本");
        exit();
    });
    
    log("✅ 悬浮按钮已创建");
    toastLog("🎤 AutoGLM 语音助手已启动");
}

// ==================== 语音识别 ====================
function startVoiceInput() {
    if (isRecording) return;
    
    isRecording = true;
    floatingWindow.btn.setText("⏺️");
    toast("正在录音...请说话");
    log("开始录音...");
    
    try {
        let recognizer = android.speech.SpeechRecognizer.createSpeechRecognizer(context);
        let intent = new android.content.Intent(android.speech.RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
        intent.putExtra(android.speech.RecognizerIntent.EXTRA_LANGUAGE_MODEL, 
                        android.speech.RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
        intent.putExtra(android.speech.RecognizerIntent.EXTRA_LANGUAGE, "zh-CN");
        intent.putExtra(android.speech.RecognizerIntent.EXTRA_MAX_RESULTS, 1);
        
        let listener = new android.speech.RecognitionListener({
            onResults: function(results) {
                let matches = results.getStringArray(android.speech.SpeechRecognizer.RESULTS_RECOGNITION);
                if (matches && matches.length > 0) {
                    let text = matches[0];
                    toastLog("识别结果：" + text);
                    sendToAutoGLM(text);
                } else {
                    toastLog("未识别到内容");
                }
                resetButton();
            },
            onError: function(error) {
                let errorMsg = getSpeechError(error);
                toastLog("识别失败：" + errorMsg);
                log("语音识别错误：" + error);
                resetButton();
            },
            onEndOfSpeech: function() {
                log("语音结束");
            },
            onReadyForSpeech: function() {
                log("准备就绪");
            },
            onBeginningOfSpeech: function() {
                log("开始说话");
            }
        });
        
        recognizer.setRecognitionListener(listener);
        recognizer.startListening(intent);
        
    } catch (e) {
        toastLog("语音识别初始化失败：" + e.message);
        log("错误：" + e);
        resetButton();
    }
}

function getSpeechError(error) {
    const errors = {
        1: "网络错误",
        2: "识别服务错误",
        3: "录音错误",
        4: "用户取消",
        5: "权限不足",
        6: "没有识别结果",
        7: "音频太短",
        8: "客户端错误"
    };
    return errors[error] || "未知错误 (" + error + ")";
}

function resetButton() {
    isRecording = false;
    if (floatingWindow && floatingWindow.btn) {
        floatingWindow.btn.setText("🎤");
    }
}

// ==================== 调用 AutoGLM API ====================
function sendToAutoGLM(text) {
    toastLog("正在发送到 AutoGLM...");
    log("发送文本：" + text);
    
    try {
        let headers = {
            "Authorization": "Bearer " + config.API_KEY,
            "Content-Type": "application/json"
        };
        
        let requestBody = {
            "query": text,
            "device_type": "android"
        };
        
        log("请求 URL: " + config.API_URL);
        log("请求体：" + JSON.stringify(requestBody));
        
        let response = http.post(config.API_URL, JSON.stringify(requestBody), {
            "headers": headers,
            "timeout": 30000
        });
        
        log("响应状态码：" + response.statusCode);
        let result = response.json;
        log("AutoGLM 响应：" + JSON.stringify(result));
        
        if (result.code && result.code !== 200) {
            toastLog("API 错误：" + (result.msg || result.message || "未知错误"));
            return;
        }
        
        // 处理响应
        if (result.commands) {
            executeCommands(result.commands);
        } else if (result.action) {
            executeAction(result.action);
        } else if (result.steps) {
            executeCommands(result.steps);
        } else {
            toastLog("✅ 执行完成");
        }
        
    } catch (e) {
        toastLog("API 调用失败：" + e.message);
        log("错误详情：" + e);
    }
}

// ==================== 执行手机操作 ====================
function executeCommands(commands) {
    if (!commands || commands.length === 0) {
        log("没有可执行的命令");
        return;
    }
    
    log("开始执行 " + commands.length + " 个命令");
    
    commands.forEach(function(cmd, index) {
        log("执行命令 " + (index + 1) + "/" + commands.length + ": " + JSON.stringify(cmd));
        toast("执行：" + (cmd.type || cmd.action || "unknown"));
        
        try {
            let cmdType = cmd.type || cmd.action || "";
            
            if (cmdType === "click") {
                if (cmd.x && cmd.y) {
                    click(cmd.x, cmd.y);
                } else if (cmd.text) {
                    clickByText(cmd.text);
                }
                sleep(500);
            } 
            else if (cmdType === "swipe") {
                swipe(cmd.x1 || cmd.fromX, cmd.y1 || cmd.fromY, 
                      cmd.x2 || cmd.toX, cmd.y2 || cmd.toY, 
                      cmd.duration || 1000);
                sleep(500);
            }
            else if (cmdType === "input" || cmdType === "type") {
                setText(cmd.text);
                sleep(500);
            }
            else if (cmdType === "back") {
                back();
                sleep(500);
            }
            else if (cmdType === "home") {
                home();
                sleep(500);
            }
            else if (cmdType === "recent") {
                recentTasks();
                sleep(500);
            }
            else if (cmdType === "open_app" || cmdType === "launch") {
                let appName = cmd.app_name || cmd.app || cmd.package || cmd.name;
                if (appName) {
                    launchApp(appName);
                }
                sleep(1000);
            }
            else if (cmdType === "scroll_down" || cmdType === "scroll" && cmd.direction === "down") {
                swipe(device.width / 2, device.height * 0.7, 
                      device.width / 2, device.height * 0.3, 800);
                sleep(500);
            }
            else if (cmdType === "scroll_up" || cmdType === "scroll" && cmd.direction === "up") {
                swipe(device.width / 2, device.height * 0.3, 
                      device.width / 2, device.height * 0.7, 800);
                sleep(500);
            }
            else {
                log("未知命令类型：" + cmdType);
            }
            
        } catch (e) {
            log("执行命令失败：" + e.message);
        }
    });
    
    toastLog("✅ 所有指令执行完成");
}

function executeAction(action) {
    executeCommands([action]);
}

// ==================== 辅助函数 ====================
function clickByText(text) {
    let obj = text(text).findOne(1000);
    if (obj) {
        obj.click();
        return true;
    }
    return false;
}

function setText(text) {
    let input = className("EditText").findOne(1000);
    if (input) {
        input.setText(text);
        return true;
    }
    return false;
}

// ==================== 启动 ====================
function main() {
    // 显示控制台
    console.show();
    
    // 检查配置
    if (!config.API_KEY || config.API_KEY === "你的智谱 API Key") {
        toastLog("⚠️ 请先在 config.js 中配置 API Key");
        engines.openUrl("file://" + files.path("config.js"));
        return;
    }
    
    // 创建悬浮按钮
    createFloatingButton();
    
    // 保持运行
    setInterval(() => {
        // 空循环保持脚本运行
    }, 1000);
}

// 启动主程序
main();
