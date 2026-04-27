## 1. Global Layout

### 1.1 Sidebar Navigation

Menu items:

1. Dashboard
2. 會員管理
3. 寵物資料
4. 預約管理
5. 活動管理
6. 內容管理
7. 行銷工具
8. 報表中心
9. 系統設定

Sidebar bottom:

- Clinic name
- Plan badge: Demo Plan
- Logout button mock

### 1.2 Top Header

Elements:

- Page title
- Global search input
- Notification icon
- Quick action button
- User avatar / admin name

Quick actions:

- 新增預約
- 新增會員
- 建立活動

## 2. Dashboard Page

Route: `/dashboard`

### Purpose

Show today’s clinic operations and overall performance.

### Sections

#### KPI Cards

- 今日預約數
- 今日報到數
- 新會員數
- 回診提醒數

#### Charts

- 近 7 日預約趨勢 Line Chart
- 服務類型占比 Pie Chart

#### Today Appointments Table

Columns:

- 時間
- 會員
- 寵物
- 醫師
- 科別
- 狀態
- 操作

#### Reminder Panel

- 疫苗到期提醒
- 久未回診會員
- 今日活動提醒

## 3. Member Management Page

Route: `/members`

### Purpose

Manage clinic members and view member relationship with pets.

### Sections

#### Filter Bar

- Search by name / phone
- Member level filter
- Tag filter
- Last visit date filter

#### Member Table

Columns:

- 會員姓名
- 電話
- Email
- 會員等級
- 標籤
- 寵物數
- 最近回診
- 操作

#### Member Detail Drawer / Page

Information:

- Basic profile
- Contact information
- Member level
- Tags
- Visit history
- Appointment history
- Linked pets
- Notes

Actions:

- 編輯會員
- 新增寵物
- 建立預約
- 發送通知 mock

## 4. Pet Profile Page

Route: `/pets`

### Purpose

Manage pet profiles and health records.

### Sections

#### Pet List / Table

Columns:

- 寵物名稱
- 主人
- 品種
- 年齡
- 體重
- 晶片號碼
- 疫苗狀態
- 操作

#### Pet Detail

Information:

- Pet avatar
- Pet basic profile
- Owner info
- Allergy note
- Last visit
- Upcoming vaccine reminder

#### Health Record Timeline

Record types:

- 電子病歷
- 疫苗紀錄
- 用藥紀錄
- 檢查報告
- 體重紀錄

Actions:

- 新增健康紀錄
- 上傳檢查報告 mock
- 查看報告 mock

## 5. Appointment Management Page

Route: `/appointments`

### Purpose

Manage appointment schedule, check-in status, and clinic flow.

### Sections

#### Calendar / Date Selector

- Today
- This week
- Date picker

#### Appointment Status Tabs

- 全部
- 已預約
- 已報到
- 看診中
- 已完成
- 已取消

#### Appointment Table

Columns:

- 預約時間
- 診號
- 會員
- 寵物
- 醫師
- 科別
- 狀態
- 備註
- 操作

Actions:

- 新增預約
- 修改預約
- 取消預約
- 更新為已報到
- 更新為看診中
- 更新為已完成

## 6. Activity Management Page

Route: `/activities`

### Purpose

Create and manage clinic campaigns, lectures, and adoption events.

### Sections

#### Activity Cards / Table

Fields:

- 活動名稱
- 活動類型
- 日期
- 名額
- 報名人數
- 狀態

Activity types:

- 線上講座
- 線下活動
- 領養活動
- 會員優惠

#### Activity Detail

- Banner preview
- Description
- Registration list
- Attendance status
- Feedback summary mock

Actions:

- 建立活動
- 編輯活動
- 發布活動
- 查看報名名單

## 7. Content Management Page

Route: `/content`

### Purpose

Manage APP banners, announcements, health articles, and community content.

### Sections

- Announcement list
- APP banner list
- Health article list
- Community review queue

Actions:

- 新增公告
- 新增文章
- 編輯 Banner
- 審核用戶發文
- 刪除違規內容

## 8. Marketing Tools Page

Route: `/marketing`

### Purpose

Support member engagement and retention campaigns.

### Sections

- Coupon list
- Point campaign mock
- Member segment list
- Push notification mock history

Actions:

- 建立優惠券
- 建立會員分群
- 發送推播 mock
- 建立回診提醒活動

## 9. Reports Page

Route: `/reports`

### Purpose

Show data analysis for clinic performance.

### Charts

- Monthly appointments
- New vs returning members
- Service ranking
- Activity conversion
- Health record usage

### KPI

- 回診率
- 預約轉換率
- 活動報名率
- APP 活躍會員數

## 10. System Settings Page

Route: `/settings`

### Sections

- Clinic profile
- Business hours
- Staff accounts
- Role permissions
- Branch settings future
- SaaS tenant settings future