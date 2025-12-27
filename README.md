# Helpdesk Ticket Management System (React)

מערכת Helpdesk לניהול טיקטים (פניות) הבנויה ב־React ועובדת מול שרת קיים באמצעות API.  
המערכת תומכת בעבודה לפי תפקידים והרשאות, בדומה למערכת Helpdesk ארגונית אמיתית.

---

## תיאור הפרויקט

אפליקציה לניהול פניות:
- משתמשים יכולים לפתוח פניות (Tickets)
- מנהל מנתב פניות לאנשי צוות
- אנשי צוות מטפלים בסטטוסים של הפניות
- כל הנתונים מתקבלים מהשרת בלבד (JWT)

⚠️ אין שינויי שרת – העבודה מתבצעת אך ורק בצד הלקוח.

---

## סוגי משתמשים והרשאות

### Customer
- רואה רק טיקטים שהוא יצר
- יכול לפתוח טיקט חדש
- יכול להוסיף תגובות לטיקט שלו

### Agent
- רואה רק טיקטים שהוקצו אליו
- יכול לעדכן סטטוס טיקט
- יכול להוסיף תגובות

### Admin
- רואה את כל הטיקטים
- יכול לעדכן סטטוסים
- יכול להקצות טיקטים ל־Agents
- יכול לצפות ולהוסיף משתמשים

---

## ניתובים (Routes)

| נתיב | תיאור |
| ---- | ------ |
| `/login` | התחברות / הרשמה |
| `/dashboard` | דשבורד פתיחה מותאם לפי role |
| `/tickets` | רשימת טיקטים |
| `/tickets/:id` | פרטי טיקט + תגובות |
| `/tickets/new` | פתיחת טיקט (Customer בלבד) |
| `*` | דף 404 |

---

## Route Guard והרשאות

- משתמש לא מחובר מועבר אוטומטית ל־`/login`
- גישה למסכים נחסמת לפי role בצד הלקוח
- לאחר התחברות / הרשמה – מעבר אוטומטי ל־Dashboard

---

## עבודה מול השרת

- השרת מסופק מראש ואסור לשנותו
- קישור ל־API: [GitHub Helpdesk API](https://github.com/sarataber/helpdesk-api)
- בדיקות בוצעו באמצעות Swagger / Postman
- אימות משתמשים מבוסס JWT
- כל המידע מגיע מה־API בלבד

---

## ניהול מצב גלובלי (State Management)

- Context API + useReducer
- ניהול:
  - Authentication (login / logout)
  - Token
  - פרטי משתמש מחובר
  - טעינה ושמירת טיקטים

---

## עיצוב וחוויית משתמש

- שימוש ב־Material UI (MUI)
- עיצוב נקי, מינימלי ומקצועי
- טיפול במצבי:
  - טעינה (Loading)
  - שגיאות
  - “אין נתונים”

---

## טכנולוגיות

- React + TypeScript
- React Router
- React Hook Form
- Material UI (MUI)
- Context API + useReducer
- JWT Authentication

---

## הרצת הפרויקט

### דרישות מקדימות
- Node.js (v16 ומעלה)
- npm או yarn

### שלבי התקנה

1. שכפול הריפוזיטורי:
```bash
git clone <repository-url>
cd project!!!
```

2. התקנת תלויות:
```bash
npm install
```

3. הרצה בתצורת פיתוח:
```bash
npm run dev
```

האפליקציה תופעל על: `http://localhost:5173`

4. בנייה לייצור:
```bash
npm run build
```

5. תצוגה מקדימה של הבנייה:
```bash
npm run preview
```

---

## Endpoints עיקריים של API

### Authentication
- `POST /auth/login` – התחברות
- `POST /auth/register` – הרשמה

### Tickets
- `GET /tickets` – קבלת רשימת טיקטים
- `GET /tickets/:id` – קבלת פרטי טיקט
- `POST /tickets` – יצירת טיקט חדש
- `PUT /tickets/:id` – עדכון טיקט
- `DELETE /tickets/:id` – מחיקת טיקט

### Comments
- `GET /tickets/:id/comments` – קבלת תגובות
- `POST /tickets/:id/comments` – הוסיפת תגובה

### Users (Admin only)
- `GET /users` – קבלת רשימת משתמשים
- `GET /users/:id` – קבלת פרטי משתמש
- `PUT /users/:id` – עדכון משתמש

---

## מבנה הפרויקט

```
src/
├── components/          # קומפוננטות React
├── pages/              # דפי האפליקציה
├── services/           # שירותי API
├── context/            # Context API + State Management
├── interfaces.ts       # הגדרת TypeScript interfaces
├── routes.tsx          # הגדרת ניתובים
├── config.ts           # הגדרות כלליות
└── main.tsx            # נקודת כניסה
```

---

## עבודה עם Context

### AuthContext
מטפל בניהול ה־state של ההתחברות:
```typescript
- user: משתמש מחובר
- token: JWT token
- isLoading: מצב טעינה
- error: הודעות שגיאה
- dispatch: פעולות (LOGIN, LOGOUT, SET_ERROR וכו')
```

---

## זרימת ההתחברות

1. משתמש מכניס שם משתמש + סיסמה
2. בקשה ל־`/auth/login` או `/auth/register`
3. אם הצליח – קבלת JWT token
4. עדכון ה־Context עם המידע
5. ניתוב אוטומטי ל־Dashboard

---

## טיפול בשגיאות

- בדיקת ה־token בכל בקשה
- הצגת הודעות שגיאה למשתמש

---

## שנוי טוען (Theme)

המערכת משתמשת ב־Material UI עם:
- Theme אחיד לכל האפליקציה
- צבעים עקביים
- Typography מותאם
- Responsive design

---

## הערות חשובות

⚠️ **אין שינויי שרת** – כל שינוי מתבצע בצד הלקוח בלבד

⚠️ **JWT Token** – מאוחסן ב־localStorage (לשם נוחות בפיתוח)

⚠️ **CORS** – עובד באמצעות proxy בוויט (vite.config.ts)

---

## ליצירת קשר

לשאלות או בעיות – צור issue בריפוזיטורי


