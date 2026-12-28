# lloom 交互重构

1. 直接搜索本地源码并读取相关声明，追踪实例、状态、事件、`@setState`、导入和调用方。复杂关系可按需用 `lloom.inspect_graph` 核对指定 Region。
2. 直接编辑 `.lloom` 文件。保留无关的 ID 和注解，重命名时同步更新引用。大范围修改拆成可解析的小补丁。
3. 核对差异，用 `lloom.check` 检查布局，用 `lloom.verify_flows` 检查交互，用 `lloom.render` 查看受影响状态的 PNG。实际事件派发需在宿主中操作确认。
