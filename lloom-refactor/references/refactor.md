# lloom 交互重构

用于直接编辑 `.lloom` 源文件，同时用 lloom 工具理解和验证结构。

## 推荐流程

1. 使用 `lloom.outline` 定位 Region 和图层。
2. 使用 `lloom.inspect` 读取状态、事件和源码片段。
3. 使用 `lloom.inspect_graph` 获取状态、事件、`@setState`、实例和引用关系。
4. 使用 `lloom.plan_refactor` 计算重命名、合并或提取的影响范围。
5. 直接编辑 `.lloom` 文件，保持导入、ID、状态和注解稳定。
6. 使用 `lloom.check`、`lloom.verify_flows` 和 `lloom.render` 验证结果。

修改入口是源文件编辑。`lloom.apply` 不作为默认工作流的一部分。大范围修改拆成多个可解析的小补丁，编辑后重新读取文件，不继续使用旧 revision。
