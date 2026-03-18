# Simple Quiz Application - ASM2

## 📋 Mục lục

- [Giới thiệu](#giới-thiệu)
- [Cấu trúc dự án](#cấu-trúc-dự-án)
- [1. Các Template Engine sử dụng](#1-các-template-engine-sử-dụng)
  - [Handlebars (HBS)](#handlebars-hbs)
  - [EJS (Embedded JavaScript)](#ejs-embedded-javascript)
- [2. Kết hợp HBS và EJS](#2-kết-hợp-hbs-và-ejs)
  - [Kiến trúc kết hợp](#kiến-trúc-kết-hợp)
  - [Cách thức hoạt động](#cách-thức-hoạt-động)
  - [Code Implementation](#code-implementation)
- [Hướng dẫn chạy dự án](#hướng-dẫn-chạy-dự-án)

---

## Giới thiệu

Đây là ứng dụng Quiz đơn giản với kiến trúc **Frontend-Backend tách biệt**:

- **Backend**: RESTful API với Express.js + MongoDB
- **Frontend**: Server-side rendering kết hợp **Handlebars (HBS)** và **EJS**

---

## Cấu trúc dự án

```
ASM2/
├── simple-quiz-backend/          # Backend API
│   ├── src/
│   │   ├── controllers/          # Xử lý logic
│   │   ├── models/               # Mongoose models
│   │   ├── routes/               # API routes
│   │   └── config/               # Cấu hình DB, env
│   └── package.json
│
└── simple-quiz-frontend/         # Frontend UI
    ├── app.js                    # Entry point + Engine config
    ├── routes/                   # UI routes
    ├── views/
    │   ├── layouts/
    │   │   └── main.hbs          # ✨ HBS Layout chính
    │   ├── partials/
    │   │   ├── header.hbs        # ✨ HBS Header partial
    │   │   └── footer.hbs        # ✨ HBS Footer partial
    │   ├── pages/
    │   │   └── index.ejs         # 📄 EJS - Trang chủ
    │   ├── questions/
    │   │   ├── list.ejs          # 📄 EJS - Danh sách câu hỏi
    │   │   ├── create.ejs        # 📄 EJS - Tạo câu hỏi
    │   │   ├── details.ejs       # 📄 EJS - Chi tiết câu hỏi
    │   │   └── edit.ejs          # 📄 EJS - Sửa câu hỏi
    │   └── quiz/
    │       ├── list.ejs          # 📄 EJS - Danh sách quiz
    │       ├── create.ejs        # 📄 EJS - Tạo quiz
    │       ├── details.ejs       # 📄 EJS - Chi tiết quiz
    │       └── edit.ejs          # 📄 EJS - Sửa quiz
    └── package.json
```

---

## 1. Các Template Engine sử dụng

### Handlebars (HBS)

**Handlebars** là một template engine logic-less, tập trung vào việc tạo HTML với cú pháp đơn giản.

#### Đặc điểm:

- Sử dụng cú pháp `{{ }}` cho output và `{{# }}` cho logic
- Hỗ trợ **Layouts** và **Partials** mạnh mẽ
- Separation of concerns: Logic ít, tập trung vào presentation

#### Cú pháp cơ bản:

```handlebars
{{!-- Biến đơn giản --}}
<h1>{{title}}</h1>

{{!-- HTML không escape --}}
{{{htmlContent}}}

{{!-- Điều kiện --}}
{{#if isLoggedIn}}
  <p>Welcome back!</p>
{{else}}
  <p>Please login</p>
{{/if}}

{{!-- Vòng lặp --}}
{{#each items}}
  <li>{{this.name}}</li>
{{/each}}

{{!-- Include partial --}}
{{> header}}
{{> footer}}
```

#### Trong dự án này, HBS được dùng cho:

- **Layout chính** (`main.hbs`): Cấu trúc HTML cơ bản
- **Partials** (`header.hbs`, `footer.hbs`): Các thành phần dùng chung

---

### EJS (Embedded JavaScript)

**EJS** là template engine cho phép nhúng JavaScript trực tiếp vào HTML.

#### Đặc điểm:

- Sử dụng cú pháp `<% %>` để nhúng JavaScript
- Linh hoạt, có thể viết bất kỳ logic JavaScript nào
- Phù hợp cho các trang có logic phức tạp

#### Cú pháp cơ bản:

```ejs
<%# Đây là comment %>

<%-- Biến đơn giản --%>
<h1><%= title %></h1>

<%-- HTML không escape --%>
<%- htmlContent %>

<%-- Điều kiện --%>
<% if (isLoggedIn) { %>
  <p>Welcome back!</p>
<% } else { %>
  <p>Please login</p>
<% } %>

<%-- Vòng lặp --%>
<% items.forEach(item => { %>
  <li><%= item.name %></li>
<% }) %>

<%-- Include partial --%>
<%- include('partials/header') %>
```

#### Trong dự án này, EJS được dùng cho:

- **Nội dung các trang**: Hiển thị data động (questions, quizzes)
- **Forms**: Xử lý input với logic validation
- **Danh sách**: Render arrays với forEach

---

## 2. Kết hợp HBS và EJS

### Kiến trúc kết hợp

```
┌─────────────────────────────────────────────────────────────┐
│                      BROWSER REQUEST                         │
│                           ↓                                  │
├─────────────────────────────────────────────────────────────┤
│                      EXPRESS ROUTE                           │
│              res.renderWithLayout('page.ejs', data)          │
│                           ↓                                  │
├─────────────────────────────────────────────────────────────┤
│                    RENDER PIPELINE                           │
│  ┌─────────────────────────────────────────────────────┐    │
│  │  STEP 1: EJS Engine renders content                 │    │
│  │  ┌─────────────────────────────────────────────┐    │    │
│  │  │  questions/list.ejs                         │    │    │
│  │  │  ┌───────────────────────────────────────┐  │    │    │
│  │  │  │ <h2>Questions</h2>                    │  │    │    │
│  │  │  │ <% questions.forEach(q => { %>        │  │    │    │
│  │  │  │   <div><%= q.text %></div>            │  │    │    │
│  │  │  │ <% }) %>                              │  │    │    │
│  │  │  └───────────────────────────────────────┘  │    │    │
│  │  └─────────────────────────────────────────────┘    │    │
│  │                      ↓                              │    │
│  │              [HTML Content String]                  │    │
│  └─────────────────────────────────────────────────────┘    │
│                           ↓                                  │
│  ┌─────────────────────────────────────────────────────┐    │
│  │  STEP 2: HBS Engine renders layout + inject content │    │
│  │  ┌─────────────────────────────────────────────┐    │    │
│  │  │  layouts/main.hbs                           │    │    │
│  │  │  ┌───────────────────────────────────────┐  │    │    │
│  │  │  │ <!DOCTYPE html>                       │  │    │    │
│  │  │  │ <html>                                │  │    │    │
│  │  │  │   <head>...</head>                    │  │    │    │
│  │  │  │   <body>                              │  │    │    │
│  │  │  │     {{> header}}  ← HBS Partial       │  │    │    │
│  │  │  │     <main>                            │  │    │    │
│  │  │  │       {{{body}}} ← EJS Content Here   │  │    │    │
│  │  │  │     </main>                           │  │    │    │
│  │  │  │     {{> footer}}  ← HBS Partial       │  │    │    │
│  │  │  │   </body>                             │  │    │    │
│  │  │  │ </html>                               │  │    │    │
│  │  │  └───────────────────────────────────────┘  │    │    │
│  │  └─────────────────────────────────────────────┘    │    │
│  └─────────────────────────────────────────────────────┘    │
│                           ↓                                  │
├─────────────────────────────────────────────────────────────┤
│                    FINAL HTML RESPONSE                       │
└─────────────────────────────────────────────────────────────┘
```

### Cách thức hoạt động

| Bước | Engine | Mô tả                                                         |
| ---- | ------ | ------------------------------------------------------------- |
| 1    | EJS    | Render file `.ejs` với data (questions, quizzes, etc.)        |
| 2    | -      | Kết quả là HTML string chứa nội dung trang                    |
| 3    | HBS    | Render `main.hbs` layout, inject HTML string vào `{{{body}}}` |
| 4    | HBS    | Include các partials (`header.hbs`, `footer.hbs`)             |
| 5    | -      | Trả về HTML hoàn chỉnh cho browser                            |

### Code Implementation

#### 1. Cấu hình cả 2 engine trong `app.js`:

```javascript
import exphbs from 'express-handlebars'
import ejs from 'ejs'

// Handlebars - Layout engine
app.engine(
  'hbs',
  exphbs.engine({
    extname: '.hbs',
    layoutsDir: path.join(__dirname, 'views/layouts'),
    partialsDir: path.join(__dirname, 'views/partials'),
    defaultLayout: 'main',
  }),
)
app.set('view engine', 'hbs')
app.set('views', path.join(__dirname, 'views'))

// EJS - Content engine
app.engine('ejs', ejs.__express)
```

#### 2. Middleware `renderWithLayout` để kết hợp:

```javascript
app.use((req, res, next) => {
  const originalRender = res.render.bind(res)

  // Custom render method
  res.renderWithLayout = function (ejsView, data = {}, options = {}) {
    const ejsPath = path.join(__dirname, 'views', ejsView)

    // Step 1: Render EJS content
    ejs.renderFile(ejsPath, data, (err, ejsContent) => {
      if (err) return next(err)

      // Step 2: Render HBS layout with EJS content as body
      originalRender('layouts/main', {
        body: ejsContent, // EJS content injected here
        title: options.title || '',
        layout: false,
      })
    })
  }

  next()
})
```

#### 3. Sử dụng trong routes:

```javascript
// routes/question.js
router.get('/', async (req, res) => {
  const { data } = await axiosInstance.get('/v1/question')

  // Sử dụng renderWithLayout thay vì render
  res.renderWithLayout(
    'questions/list.ejs', // EJS view
    { questions: data.data }, // Data cho EJS
    { title: 'Questions' }, // Options cho HBS layout
  )
})
```

#### 4. HBS Layout (`main.hbs`):

```handlebars
<!DOCTYPE html>
<html lang="en">
<head>
  <title>{{#if title}}{{title}} - {{/if}}Simple Quiz App</title>
  <link href="bootstrap.css" rel="stylesheet">
</head>
<body>
  {{!-- HBS Partial: Header --}}
  {{> header}}

  <main class="container py-4">
    {{!-- EJS Content được inject vào đây --}}
    {{{body}}}
  </main>

  {{!-- HBS Partial: Footer --}}
  {{> footer}}

  <script src="bootstrap.js"></script>
</body>
</html>
```

#### 5. EJS Content (`questions/list.ejs`):

```ejs
<%# EJS Content - Chỉ chứa nội dung trang, không có DOCTYPE %>

<h2 class="mb-3">Questions</h2>
<a href="/questions/create" class="btn btn-primary mb-4">Create New</a>

<% if (questions.length === 0) { %>
  <p class="text-muted">No questions found.</p>
<% } %>

<div class="list-group">
  <% questions.forEach(q => { %>
    <div class="list-group-item">
      <a href="/questions/<%= q._id %>"><%= q.text %></a>
    </div>
  <% }) %>
</div>
```

---

## Tại sao kết hợp HBS và EJS?

| Tiêu chí          | HBS          | EJS            | Kết hợp                 |
| ----------------- | ------------ | -------------- | ----------------------- |
| Layout management | ✅ Tuyệt vời | ❌ Yếu         | HBS cho layout          |
| Partials          | ✅ Built-in  | ⚠️ Cần include | HBS cho partials        |
| Logic phức tạp    | ❌ Hạn chế   | ✅ Full JS     | EJS cho content         |
| Data binding      | ⚠️ Đơn giản  | ✅ Linh hoạt   | EJS cho data            |
| DRY principle     | ✅           | ❌             | Không lặp header/footer |

### Lợi ích của việc kết hợp:

1. **Separation of Concerns**:
   - HBS: Cấu trúc tổng thể (layout, navigation)3
   - EJS: Logic hiển thị data

2. **DRY (Don't Repeat Yourself)**:
   - Header/Footer chỉ viết 1 lần trong HBS partials
   - Các trang EJS chỉ chứa nội dung riêng

3. **Linh hoạt**:
   - Sử dụng điểm mạnh của từng engine
   - Dễ maintain và mở rộng

4. **Học tập**:
   - Hiểu được cách hoạt động của multiple template engines
   - Kỹ năng middleware trong Express.js

---

## Hướng dẫn chạy dự án

### Prerequisites

- Node.js >= 18
- MongoDB

### Backend

```bash
cd simple-quiz-backend
npm install
npm run dev
# API running at https://localhost:8017
```

### Frontend

```bash
cd simple-quiz-frontend
npm install
npm run dev
# UI running at http://localhost:5173
```

---

## 📚 Tài liệu tham khảo

- [Express Handlebars](https://github.com/express-handlebars/express-handlebars)
- [EJS Documentation](https://ejs.co/)
- [Express.js Guide](https://expressjs.com/en/guide/routing.html)

---

_Created for SDN302 - ASM2 | FPT University | 2025_
