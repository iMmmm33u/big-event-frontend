# 接口文档

本文档基于当前项目代码生成，覆盖现有对外 REST 接口。统一响应结构为 `Result`：

```json
{
  "code": 0,
  "message": "操作成功",
  "data": {}
}
```

- `code`：0 成功，1 失败
- `message`：提示信息
- `data`：响应数据（可能为 null）

## 认证与通用约定

- 除 `/user/register` 与 `/user/login` 外，其余接口均需携带 `Authorization` 请求头（值为登录返回的 token）。
- token 过期或无效时返回 `401`。
- 上传文件大小限制：单个文件最大 10MB。

## 用户模块 `/user`

### 注册
- `POST /user/register`
- 参数（表单参数）
  - `username`：5–16 位非空白字符
  - `password`：5–16 位非空白字符
- 成功：`code=0`
- 失败：`用户名已被占用`

### 登录
- `POST /user/login`
- 参数（表单参数）
  - `username`：5–16 位非空白字符
  - `password`：5–16 位非空白字符
- 成功：`data` 为 token（字符串）
- 失败：`用户名错误` / `密码错误`

### 获取当前用户信息
- `GET /user/userInfo`
- 认证：需要 `Authorization`
- 成功：返回 `User`（password 字段会被忽略）

### 更新用户信息
- `PUT /user/update`
- 认证：需要 `Authorization`
- 请求体（JSON）示例：

```json
{
  "id": 1,
  "nickname": "张三",
  "email": "test@example.com",
  "userPic": "https://img.example.com/a.png"
}
```

- 校验：`id` 非空，`nickname` 1–10 位非空白字符，`email` 格式合法

### 更新头像
- `PATCH /user/updateAvatar`
- 认证：需要 `Authorization`
- 参数：`avatarUrl`（URL）

### 修改密码
- `PATCH /user/updatePwd`
- 认证：需要 `Authorization`
- 请求体（JSON）示例：

```json
{
  "old_pwd": "old12345",
  "new_pwd": "new12345",
  "re_pwd": "new12345"
}
```

- 校验：三项均非空，原密码正确，新密码两次一致
- 成功后会使当前 token 失效

## 分类模块 `/category`

### 新增分类
- `POST /category/add`
- 认证：需要 `Authorization`
- 请求体（JSON）示例：

```json
{
  "categoryName": "前端",
  "categoryAlias": "fe"
}
```

### 获取分类列表
- `GET /category/list`
- 认证：需要 `Authorization`

### 获取分类详情
- `GET /category/detail?id=1`
- 认证：需要 `Authorization`

### 更新分类
- `PUT /category/update`
- 认证：需要 `Authorization`
- 请求体（JSON）示例：

```json
{
  "id": 1,
  "categoryName": "后端",
  "categoryAlias": "be"
}
```

### 删除分类
- `DELETE /category/delete?id=1`
- 认证：需要 `Authorization`

## 文章模块 `/article`

### 新增文章
- `POST /article`
- 认证：需要 `Authorization`
- 请求体（JSON）示例：

```json
{
  "title": "标题",
  "content": "正文内容",
  "coverImg": "https://img.example.com/cover.png",
  "state": "已发布",
  "categoryId": 1
}
```

- 校验：`title` 1–10 位非空白字符，`content` 非空，`coverImg` 为 URL，`state` 只能是 `已发布` 或 `草稿`，`categoryId` 非空

### 分页查询文章
- `GET /article?pageNum=1&pageSize=10&categoryId=1&state=已发布`
- 认证：需要 `Authorization`
- 参数：
  - `pageNum`：页码
  - `pageSize`：每页大小
  - `categoryId`：可选
  - `state`：可选（`已发布`/`草稿`）
- 响应 `data` 为分页对象：

```json
{
  "total": 100,
  "items": [
    {"id": 1, "title": "..."}
  ]
}
```

## 文件上传

### 上传文件
- `POST /upload`
- 认证：需要 `Authorization`
- Content-Type：`multipart/form-data`
- 参数：`file`（文件）
- 成功：`data` 为文件 URL

## 错误与异常说明

- 业务失败返回：`code=1`，`message` 为具体原因
- 文件过大：`上传文件过大，单个文件不能超过10MB`
- 认证失败：HTTP 401
