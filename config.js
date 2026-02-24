/**
 * AutoGLM 语音助手 - 配置文件
 * 
 * 使用说明：
 * 1. 将 API_KEY 替换为你的智谱 API Key
 * 2. 如需自定义 API 端点，修改 API_URL
 */

module.exports = {
    // ==================== 智谱 API 配置 ====================
    
    /**
     * 智谱 AI API Key
     * 获取方式：https://open.bigmodel.cn → 创建应用 → 复制 API Key
     */
    API_KEY: "你的智谱 API Key",
    
    /**
     * AutoGLM API 端点
     * 如果智谱官方更改 API 地址，请在此更新
     */
    API_URL: "https://open.bigmodel.cn/api/paas/v4/autoglm",
    
    // ==================== 语音识别配置 ====================
    
    /**
     * 语音识别语言
     * zh-CN: 中文
     * en-US: 英文
     */
    VOICE_LANGUAGE: "zh-CN",
    
    /**
     * 录音最大时长（秒）
     * 超过此时长会自动停止录音
     */
    RECORD_MAX_DURATION: 10,
    
    // ==================== 执行配置 ====================
    
    /**
     * 每个操作之间的延迟（毫秒）
     * 如果手机性能较差，可以适当增加
     */
    ACTION_DELAY: 500,
    
    /**
     * 是否显示详细日志
     * true: 显示所有日志
     * false: 只显示关键日志
     */
    DEBUG: true
};
